package com.revly.backend.repository;

import com.revly.backend.entity.GameMode;
import com.revly.backend.entity.LeaderboardEntry;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.Optional;

public interface LeaderboardRepository extends JpaRepository<LeaderboardEntry, Long> {
    Page<LeaderboardEntry> findByGameMode(GameMode gameMode, Pageable pageable);
    Optional<LeaderboardEntry> findTopByGameModeAndPlayerNameOrderByScoreDesc(GameMode gameMode, String playerName);
    long countByGameModeAndScoreGreaterThan(GameMode gameMode, int score);
}
