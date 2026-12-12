package com.revly.backend.service;

import org.junit.jupiter.api.Test;
import org.springframework.web.server.ResponseStatusException;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class ClipServiceTest {

    @Test
    void acceptsFileName() {
        assertEquals("i6_02.mp3", ClipService.requireFileName("i6_02.mp3", 106));
    }

    @Test
    void rejectsFullUrlInsteadOfFileName() {
        assertThrows(
                ResponseStatusException.class,
                () -> ClipService.requireFileName(
                        "https://example.supabase.co/storage/v1/object/public/engine-sounds/i6_02.mp3",
                        106
                )
        );
    }

    @Test
    void rejectsEmptyFileName() {
        assertThrows(
                ResponseStatusException.class,
                () -> ClipService.requireFileName(" ", 106)
        );
    }
}
