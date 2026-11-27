import api from "./api";

export const getReports = () =>
  api.get("/reports");

export const generateReport = (
  data: unknown
) =>
  api.post("/reports/generate", data);

export const exportPDF = (
  reportId: string
) =>
  api.get(`/reports/${reportId}/pdf`);

export const exportExcel = (
  reportId: string
) =>
  api.get(`/reports/${reportId}/excel`);

export const getAuditLogs = () =>
  api.get("/reports/audit-log");