package com.revly.backend.DTO;

import com.revly.backend.entity.EngineType;

public class ClipGuessResponseDTO {
    private boolean isCorrect;
    private EngineType actualEngineType;

    public boolean isCorrect() {
        return isCorrect;
    }

    public void setCorrect(boolean correct) {
        isCorrect = correct;
    }

    public EngineType getActualEngineType() {
        return actualEngineType;
    }

    public void setActualEngineType(EngineType actualEngineType) {
        this.actualEngineType = actualEngineType;
    }
}
