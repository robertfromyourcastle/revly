package com.revly.backend.controller;

import com.revly.backend.DTO.LeaderboardRequestDTO;
import com.revly.backend.DTO.LeaderboardResponseDTO;
import com.revly.backend.entity.GameMode;
import com.revly.backend.service.LeaderboardService;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

@RestController
@RequestMapping("/api/leaderboard")
public class LeaderboardController {
    private final LeaderboardService leaderboardService;

    public LeaderboardController(LeaderboardService leaderboardService) {
        this.leaderboardService = leaderboardService;
    }

    @PostMapping
    public LeaderboardResponseDTO submitScore(
            @RequestBody LeaderboardRequestDTO request) {
        return leaderboardService.submitScore(request);
    }

    @GetMapping
    public Page<LeaderboardResponseDTO> getLeaderboard(
            @RequestParam("gameMode") GameMode gameMode,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "25") int size) {
        return leaderboardService.getLeaderboard(gameMode, page, size);
    }

    @GetMapping("/user-rank")
    public ResponseEntity<Integer> getLeaderboardBasedOnPlayerName(
            @RequestParam("gameMode") GameMode gameMode,
            @RequestParam(value = "entryId", required = false) Long entryId,
            @RequestParam(value = "playerName", required = false) String playerName) {
        int rank = leaderboardService.getUserRank(gameMode, entryId, playerName);

        if (rank == -1) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(rank);
    }

}
