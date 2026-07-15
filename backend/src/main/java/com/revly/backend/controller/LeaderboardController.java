package com.revly.backend.controller;

import com.revly.backend.DTO.LeaderboardRequestDTO;
import com.revly.backend.DTO.LeaderboardResponseDTO;
import com.revly.backend.entity.GameMode;
import com.revly.backend.service.LeaderboardService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaderboard")
public class LeaderboardController {
    private final LeaderboardService leaderboardService;

    public LeaderboardController(LeaderboardService leaderboardService) {
        this.leaderboardService = leaderboardService;
    }

    @PostMapping
    public LeaderboardResponseDTO submitScore(
            @RequestBody LeaderboardRequestDTO request
    ) {
        return leaderboardService.submitScore(request);
    }

    @GetMapping
    public List<LeaderboardResponseDTO> getLeaderboard(
            @RequestParam("gameMode") GameMode gameMode
    ) {
        return leaderboardService.getLeaderboard(gameMode);
    }
}
