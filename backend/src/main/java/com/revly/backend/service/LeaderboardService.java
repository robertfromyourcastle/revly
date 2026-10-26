package com.revly.backend.service;

import com.revly.backend.DTO.LeaderboardRequestDTO;
import com.revly.backend.DTO.LeaderboardResponseDTO;
import com.revly.backend.entity.GameMode;
import com.revly.backend.entity.LeaderboardEntry;
import com.revly.backend.repository.LeaderboardRepository;
import org.springframework.data.domain.Page;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.Optional;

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
        return mapToDTO(saved);
    }

    public Page<LeaderboardResponseDTO> getLeaderboard(GameMode gameMode, int page, int size) {
        // Default to sorting by highest score first
        Pageable pageable = PageRequest.of(page, size, Sort.by(
                /* Sort.Direction.DESC, "score" */
                Sort.Order.desc("score"),
                Sort.Order.asc("playedAt"),
                Sort.Order.asc("id")));

        Page<LeaderboardEntry> entriesPage = leaderboardRepository.findByGameMode(gameMode, pageable);

        return entriesPage.map(this::mapToDTO);
    }

    public int getUserRank(GameMode gameMode, Long entryId, String playerName) {
        Optional<LeaderboardEntry> userEntryOpt;

        if (entryId != null) {
            userEntryOpt = leaderboardRepository.findById(entryId)
                    .filter(entry -> entry.getGameMode() == gameMode);
        } else if (playerName != null && !playerName.trim().isEmpty()) {
            userEntryOpt = leaderboardRepository
                    .findTopByGameModeAndPlayerNameOrderByScoreDescPlayedAtAscIdAsc(gameMode,
                            playerName);
        } else {
            return -1;
        }

        if (userEntryOpt.isEmpty()) {
            return -1;
        }

        LeaderboardEntry entry = userEntryOpt.get();
        return (int) leaderboardRepository.calculateRank(
                gameMode,
                entry.getScore(),
                entry.getPlayedAt(),
                entry.getId());
    }

    private LeaderboardResponseDTO mapToDTO(LeaderboardEntry entry) {
        LeaderboardResponseDTO dto = new LeaderboardResponseDTO();
        dto.setId(entry.getId());
        dto.setPlayerName(entry.getPlayerName());
        dto.setScore(entry.getScore());
        dto.setGameMode(entry.getGameMode());
        dto.setPlayedAt(entry.getPlayedAt());
        return dto;
    }

}
