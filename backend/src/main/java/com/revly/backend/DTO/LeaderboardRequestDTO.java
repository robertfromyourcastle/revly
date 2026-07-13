package com.revly.backend.DTO;

import com.revly.backend.entity.GameMode;

public class LeaderboardRequestDTO {
    private String playerName;
    private int score;
    private GameMode gameMode;

    public String getPlayerName() {
        return playerName;
    }

    public void setPlayerName(String playerName) {
        this.playerName = playerName;
    }

    public int getScore() {
        return score;
    }

    public void setScore(int score) {
        this.score = score;
    }

    public GameMode getGameMode() {
        return gameMode;
    }

    public void setGameMode(GameMode gameMode) {
        this.gameMode = gameMode;
    }
}
