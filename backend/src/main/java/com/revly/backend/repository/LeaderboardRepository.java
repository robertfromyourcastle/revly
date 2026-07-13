package com.revly.backend.repository;

import com.revly.backend.entity.GameMode;
import com.revly.backend.entity.LeaderboardEntry;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LeaderboardRepository extends JpaRepository<LeaderboardEntry, Long> {
    List<LeaderboardEntry> findByGameMode(GameMode gameMode);
}
