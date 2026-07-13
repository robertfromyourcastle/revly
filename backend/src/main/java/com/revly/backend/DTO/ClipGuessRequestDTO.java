package com.revly.backend.DTO;

import com.revly.backend.entity.EngineType;

public class ClipGuessRequestDTO {
    private EngineType guessedEngineType;

    public EngineType getGuessedEngineType() {
        return guessedEngineType;
    }

    public void setGuessedEngineType(EngineType guessedEngineType) {
        this.guessedEngineType = guessedEngineType;
    }
}
