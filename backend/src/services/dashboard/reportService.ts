import {
  IReport,
  ReportStatus,
} from "../../models/dashboard/Report";
import reportRepository from "../../repositories/dashboard/reportRepository";

class ReportService {
  async createReport(
    data: Partial<IReport>
  ) {
    return await reportRepository.create(
      data
    );
  }

  async getReportById(
    reportId: string
  ) {
    const report =
      await reportRepository.findById(
        reportId
      );

    if (!report) {
      throw new Error(
        "Report not found"
      );
    }

    return report;
  }

  async getTenantReports(
    tenantId: string
  ) {
    return await reportRepository.findByTenant(
      tenantId
    );
  }

  async updateReport(
    reportId: string,
    data: Partial<IReport>
  ) {
    const report =
      await reportRepository.update(
        reportId,
        data
      );

    if (!report) {
      throw new Error(
        "Report not found"
      );
    }

    return report;
  }

  async updateReportStatus(
    reportId: string,
    status: ReportStatus
  ) {
    const report =
      await reportRepository.updateStatus(
        reportId,
        status
      );

    if (!report) {
      throw new Error(
        "Report not found"
      );
    }

    return report;
  }

  async deleteReport(
    reportId: string
  ) {
    const report =
      await reportRepository.delete(
        reportId
      );

    if (!report) {
      throw new Error(
        "Report not found"
      );
    }

    return report;
  }
}

export default new ReportService();