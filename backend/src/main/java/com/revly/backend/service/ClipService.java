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

@Service
public class ClipService {
    private final ClipRepository clipRepository;

    @Autowired
    public ClipService(ClipRepository clipRepository) {
        this.clipRepository = clipRepository;
    }

    public ClipResponseDTO getDailyClip() {
        List<Clip> allClips = clipRepository.findAll(Sort.by("id"));
        int todaysIndex = computeDailyIndex(LocalDate.now(), allClips.size());
        Clip todaysClip = allClips.get(todaysIndex);
        ClipResponseDTO response = new ClipResponseDTO();
        response.setId(todaysClip.getId());
        response.setFileUrl(todaysClip.getFileUrl());
        response.setDifficulty(todaysClip.getDifficulty());
        return response;
    }

    public List<ClipResponseDTO> getRandomClips(int count) {
        List<Clip> allClips = clipRepository.findAll();
        Collections.shuffle(allClips);
        int limit = Math.min(count, allClips.size());
        List<ClipResponseDTO> responseList = new ArrayList<ClipResponseDTO>();
        for (int i = 0; i < limit; i++) {
            ClipResponseDTO response = new ClipResponseDTO();
            response.setId(allClips.get(i).getId());
            response.setFileUrl(allClips.get(i).getFileUrl());
            response.setDifficulty(allClips.get(i).getDifficulty());
            responseList.add(response);
        }
        return responseList;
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
