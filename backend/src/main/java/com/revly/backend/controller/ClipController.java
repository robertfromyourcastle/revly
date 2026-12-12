package com.revly.backend.controller;

import com.revly.backend.DTO.ClipGuessRequestDTO;
import com.revly.backend.DTO.ClipGuessResponseDTO;
import com.revly.backend.DTO.ClipResponseDTO;
import com.revly.backend.service.ClipService;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/clips")
public class ClipController {

    private final ClipService clipService;

    public ClipController(ClipService clipService) {
        this.clipService = clipService;
    }

    @GetMapping("/revle")
    public ClipResponseDTO getDailyClip() {
        return clipService.getDailyClip();
    }

    @GetMapping("/random")
    public List<ClipResponseDTO> getRandomClips(
            @RequestParam(name = "count", defaultValue = "5") int count
    ) {
        return clipService.getRandomClips(count);
    }

    @GetMapping("/five-rounds")
    public ClipResponseDTO getRandomClip() {
        return clipService.getRandomClip();
    }

    @GetMapping("/{id}/audio")
    public ResponseEntity<byte[]> getClipAudio(@PathVariable("id") long clipId) {
        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType("audio/mpeg"))
                .body(clipService.getClipAudio(clipId));
    }

    @PostMapping("/{id}/guess")
    public ClipGuessResponseDTO checkGuess(
            @PathVariable("id") long clipId,
            @RequestBody ClipGuessRequestDTO request
    ) {
        return clipService.checkGuess(clipId, request.getGuessedEngineType());
    }

}
