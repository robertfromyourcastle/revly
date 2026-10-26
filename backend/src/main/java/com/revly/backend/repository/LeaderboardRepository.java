package com.revly.backend.repository;

import com.revly.backend.entity.GameMode;
import com.revly.backend.entity.LeaderboardEntry;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.time.OffsetDateTime;
import java.util.Optional;

public interface LeaderboardRepository extends JpaRepository<LeaderboardEntry, Long> {
    Page<LeaderboardEntry> findByGameMode(GameMode gameMode, Pageable pageable);

    Optional<LeaderboardEntry> findTopByGameModeAndPlayerNameOrderByScoreDescPlayedAtAscIdAsc(GameMode gameMode,
            String playerName);

    // long countByGameModeAndScoreGreaterThan(GameMode gameMode, int score);

    @Query("""
                SELECT COUNT(e) + 1
                FROM LeaderboardEntry e
                WHERE e.gameMode = :gameMode
                  AND (
                      e.score > :score
                      OR (e.score = :score AND e.playedAt < :playedAt)
                      OR (e.score = :score AND e.playedAt = :playedAt AND e.id < :id)
                  )
            """)
    long calculateRank(
            @Param("gameMode") GameMode gameMode,
            @Param("score") int score,
            @Param("playedAt") OffsetDateTime playedAt,
            @Param("id") Long id);
}
