package com.revly.backend.service;

import com.revly.backend.DTO.LeaderboardRequestDTO;
import com.revly.backend.DTO.LeaderboardResponseDTO;
import com.revly.backend.entity.GameMode;
import com.revly.backend.entity.LeaderboardEntry;
import com.revly.backend.repository.LeaderboardRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class LeaderboardService {
    private final LeaderboardRepository leaderboardRepository;

    @Autowired
    public LeaderboardService(LeaderboardRepository leaderboardRepository) {
        this.leaderboardRepository = leaderboardRepository;
    }

    public LeaderboardResponseDTO submitScore(LeaderboardRequestDTO request) {
        LeaderboardEntry newEntry = new LeaderboardEntry();
        newEntry.setPlayerName(request.getPlayerName());
        newEntry.setScore(request.getScore());
        newEntry.setGameMode(request.getGameMode());
        LeaderboardEntry saved = leaderboardRepository.save(newEntry);
        LeaderboardResponseDTO response = new LeaderboardResponseDTO();
        response.setId(saved.getId());
        response.setPlayerName(saved.getPlayerName());
        response.setScore(saved.getScore());
        response.setGameMode(saved.getGameMode());
        response.setPlayedAt(saved.getPlayedAt());
        return response;
    }

    public List<LeaderboardResponseDTO> getLeaderboard(GameMode gameMode) {
        List<LeaderboardEntry> allEntries = leaderboardRepository.findByGameMode(gameMode);
        List<LeaderboardResponseDTO> response = new ArrayList<>();
        for (LeaderboardEntry entry : allEntries) {
            LeaderboardResponseDTO entryDTO = new LeaderboardResponseDTO();
            entryDTO.setId(entry.getId());
            entryDTO.setPlayerName(entry.getPlayerName());
            entryDTO.setScore(entry.getScore());
            entryDTO.setGameMode(entry.getGameMode());
            entryDTO.setPlayedAt(entry.getPlayedAt());
            response.add(entryDTO);
        }
        return response;
    }
}
