package com.revly.backend.entity;

import com.fasterxml.jackson.annotation.JsonCreator;

public enum GameMode {
    DAILY,
    FIVE_ROUNDS;

    @JsonCreator
    public static GameMode fromString(String value) {
        if (value == null) return null;
        String normalized = value.trim().toUpperCase().replace("-", "_");
        if ("REVLE".equals(normalized)) {
            return DAILY;
        }
        return GameMode.valueOf(normalized);
    }
}
