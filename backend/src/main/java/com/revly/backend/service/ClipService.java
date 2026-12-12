package com.revly.backend.service;

import com.revly.backend.DTO.ClipGuessResponseDTO;
import com.revly.backend.DTO.ClipResponseDTO;
import com.revly.backend.entity.Clip;
import com.revly.backend.entity.EngineType;
import com.revly.backend.repository.ClipRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Random;

@Service
public class ClipService {
    private static final Logger logger = LoggerFactory.getLogger(ClipService.class);
    private final ClipRepository clipRepository;
    private final RestClient supabaseStorageRestClient;
    private final String supabaseStorageBucket;
    private final List<Clip> allClips;
    private static final String SHUFFLE_SEED = "engine-daily-clips-v1";

    public ClipService(
            ClipRepository clipRepository,
            @Qualifier("supabaseStorageRestClient") RestClient supabaseStorageRestClient,
            @Value("${supabase.storage.bucket:engine-sounds}") String supabaseStorageBucket
    ) {
        this.clipRepository = clipRepository;
        this.supabaseStorageRestClient = supabaseStorageRestClient;
        this.supabaseStorageBucket = supabaseStorageBucket;
        List<Clip> clips = clipRepository.findAll(Sort.by("id"));
        long seed = SHUFFLE_SEED.hashCode();
        Collections.shuffle(clips, new Random(seed));
        this.allClips = Collections.unmodifiableList(clips);
    }

    public ClipResponseDTO getDailyClip() {
        int todaysIndex = computeDailyIndex(LocalDate.now(), allClips.size());
        Clip todaysClip = allClips.get(todaysIndex);
        return toClipResponseDTO(todaysClip);
    }

    public List<ClipResponseDTO> getRandomClips(int count) {
        List<Clip> copyOfAllClips = new ArrayList<>(allClips);
        Collections.shuffle(copyOfAllClips);
        int limit = Math.min(count, copyOfAllClips.size());
        List<ClipResponseDTO> responseList = new ArrayList<>();
        for (int i = 0; i < limit; i++) {
            responseList.add(toClipResponseDTO(copyOfAllClips.get(i)));
        }
        return responseList;
    }

    public ClipResponseDTO getRandomClip() {
        List<Clip> copyOfAllClips = new ArrayList<>(allClips);
        Collections.shuffle(copyOfAllClips);
        return toClipResponseDTO(copyOfAllClips.getFirst());
    }

    public byte[] getClipAudio(long clipId) {
        Clip clip = findClipOrThrow(clipId);
        String fileName = requireFileName(clip.getFileName(), clipId);

        byte[] audio;
        try {
            audio = supabaseStorageRestClient.get()
                    .uri(
                            "/storage/v1/object/authenticated/{bucket}/{path}",
                            supabaseStorageBucket,
                            fileName
                    )
                    .retrieve()
                    .body(byte[].class);
        } catch (RestClientException exception) {
            logger.warn("Failed to retrieve audio for clip {}", clipId, exception);
            throw audioUnavailable();
        }

        if (audio == null || audio.length == 0) {
            logger.warn("Received empty audio for clip {}", clipId);
            throw audioUnavailable();
        }

        return audio;
    }

    public ClipGuessResponseDTO checkGuess(long clipId, EngineType guessedEngineType) {
        Clip clip = findClipOrThrow(clipId);
        ClipGuessResponseDTO response = new ClipGuessResponseDTO();
        response.setActualEngineType(clip.getEngineType());
        response.setCorrect(guessedEngineType == clip.getEngineType());
        return response;
    }

    static String requireFileName(String fileName, long clipId) {
        if (fileName == null || fileName.isBlank() || fileName.contains("/") || fileName.contains("\\")) {
            logger.error("Clip {} has an invalid file_name", clipId);
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Clip file name is invalid"
            );
        }
        return fileName;
    }

    private Clip findClipOrThrow(long clipId) {
        return clipRepository.findById(clipId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Clip not found"));
    }

    private ResponseStatusException audioUnavailable() {
        return new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Audio is temporarily unavailable");
    }

    private int computeDailyIndex(LocalDate date, long totalCount) {
        if (totalCount == 0) {
            throw new IllegalStateException("No clips found");
        }
        return Math.toIntExact(date.toEpochDay() % totalCount);
    }

    private ClipResponseDTO toClipResponseDTO(Clip clip) {
        ClipResponseDTO response = new ClipResponseDTO();
        response.setId(clip.getId());
        response.setFileName(clip.getFileName());
        response.setDifficulty(clip.getDifficulty());
        return response;
    }
}
