package com.revly.backend.service;

import com.revly.backend.DTO.ClipGuessResponseDTO;
import com.revly.backend.DTO.ClipResponseDTO;
import com.revly.backend.entity.Clip;
import com.revly.backend.entity.EngineType;
import com.revly.backend.repository.ClipRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Random;

@Service
public class ClipService {
    private final ClipRepository clipRepository;
    private final List<Clip> allClips;
    private static final String SHUFFLE_SEED = "engine-daily-clips-v1";

    @Autowired
    public ClipService(ClipRepository clipRepository) {
        this.clipRepository = clipRepository;
        List<Clip> clips = clipRepository.findAll(Sort.by("id"));
        long seed = SHUFFLE_SEED.hashCode();
        Collections.shuffle(clips, new Random(seed));
        this.allClips = Collections.unmodifiableList(clips);
    }

    public ClipResponseDTO getDailyClip() {
        int todaysIndex = computeDailyIndex(LocalDate.now(), allClips.size());
        Clip todaysClip = allClips.get(todaysIndex);
        ClipResponseDTO response = new ClipResponseDTO();
        response.setId(todaysClip.getId());
        response.setFileUrl(todaysClip.getFileUrl());
        response.setDifficulty(todaysClip.getDifficulty());
        return response;
    }

    public List<ClipResponseDTO> getRandomClips(int count) {
        List<Clip> copyOfAllClips = new ArrayList<>(allClips);
        Collections.shuffle(copyOfAllClips);
        int limit = Math.min(count, copyOfAllClips.size());
        List<ClipResponseDTO> responseList = new ArrayList<>();
        for (int i = 0; i < limit; i++) {
            ClipResponseDTO response = new ClipResponseDTO();
            response.setId(copyOfAllClips.get(i).getId());
            response.setFileUrl(copyOfAllClips.get(i).getFileUrl());
            response.setDifficulty(copyOfAllClips.get(i).getDifficulty());
            responseList.add(response);
        }
        return responseList;
    }

    public ClipResponseDTO getRandomClip() {
        List<Clip> copyOfAllClips = new ArrayList<>(allClips);
        Collections.shuffle(copyOfAllClips);
        ClipResponseDTO response = new ClipResponseDTO();
        response.setId(copyOfAllClips.getFirst().getId());
        response.setFileUrl(copyOfAllClips.getFirst().getFileUrl());
        response.setDifficulty(copyOfAllClips.getFirst().getDifficulty());
        return response;
    }

    public ClipGuessResponseDTO checkGuess(long clipId, EngineType guessedEngineType) {
        Clip clip = clipRepository.findById(clipId).orElseThrow();
        ClipGuessResponseDTO response = new ClipGuessResponseDTO();
        response.setActualEngineType(clip.getEngineType());
        response.setCorrect(guessedEngineType == clip.getEngineType());
        return response;
    }

    private int computeDailyIndex(LocalDate date, long totalCount) {
        if (totalCount == 0) {
            throw new IllegalStateException("No clips found");
        }
        return Math.toIntExact(date.toEpochDay() % totalCount);
    }
}
