package com.revly.backend.repository;

import com.revly.backend.entity.BugReport;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReportRepository extends JpaRepository<BugReport, Long> {
}
