package com.revly.backend.controller;

import com.revly.backend.DTO.ReportRequestDTO;
import com.revly.backend.service.ReportService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/report")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @PostMapping
    public ResponseEntity<Void> submitReport(@RequestBody ReportRequestDTO request) {
        reportService.saveReport(request);
        return ResponseEntity.noContent().build(); // HTTP 204
    }
}