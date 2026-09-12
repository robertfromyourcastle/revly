package com.revly.backend.service;

import com.revly.backend.DTO.ReportRequestDTO;
import com.revly.backend.entity.BugReport;
import com.revly.backend.repository.ReportRepository;
import org.springframework.stereotype.Service;

@Service
public class ReportService {

    private final ReportRepository reportRepository;

    public ReportService(ReportRepository reportRepository) {
        this.reportRepository = reportRepository;
    }

    public void saveReport(ReportRequestDTO request) {
        BugReport report = new BugReport();
        report.setMessage(request.getMessage());
        reportRepository.save(report);
    }

}
