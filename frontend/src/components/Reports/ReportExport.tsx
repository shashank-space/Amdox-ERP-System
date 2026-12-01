import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";

import DownloadIcon from "@mui/icons-material/Download";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import TableChartIcon from "@mui/icons-material/TableChart";
import DescriptionIcon from "@mui/icons-material/Description";

import { getReports } from "../../services/reportService";
import { exportToExcel } from "../../utils/excelExport";
import { exportToPdf, exportTextPdf } from "../../utils/pdfExport";

interface ReportItem {
  _id?: string;
  reportId?: string;
  name: string;
  reportType?: string;
  description?: string;
  createdAt?: string;
  content?: {
    title?: string;
    columns?: string[];
    columnKeys?: string[];
    rows?: Record<string, unknown>[];
  };
}

const downloadWordDocument = (
  title: string,
  headers: string[],
  rows: Record<string, unknown>[],
  keys: string[],
  fileName: string
) => {
  const tableRows = rows
    .map(
      (row) =>
        `<tr>${keys
          .map((k) => `<td style="border:1px solid #ccc;padding:6px;">${String(row[k] ?? "-")}</td>`)
          .join("")}</tr>`
    )
    .join("");

  const html = `
    <html>
      <head><meta charset="utf-8"><title>${title}</title></head>
      <body style="font-family:Arial,sans-serif;">
        <h1>${title}</h1>
        <p>Generated on: ${new Date().toLocaleString()}</p>
        <table style="border-collapse:collapse;width:100%;">
          <thead>
            <tr>${headers
              .map((h) => `<th style="border:1px solid #ccc;padding:6px;background:#f0f4f8;">${h}</th>`)
              .join("")}</tr>
          </thead>
          <tbody>${tableRows}</tbody>
        </table>
      </body>
    </html>`;

  const blob = new Blob(["\ufeff", html], { type: "application/msword" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${fileName}.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

const ReportExport = () => {
  const [format, setFormat] = useState("PDF");
  const [reports, setReports] = useState<ReportItem[]>([]);
  const [selectedReportId, setSelectedReportId] = useState("summary");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadReports = async () => {
      try {
        const res = await getReports();
        const raw = res.data?.data ?? res.data;
        if (Array.isArray(raw)) {
          setReports(raw as ReportItem[]);
        }
      } catch (error) {
        console.error("Failed to fetch reports for export:", error);
      } finally {
        setLoading(false);
      }
    };

    void loadReports();
  }, []);

  const handleExport = () => {
    const chosen = reports.find(
      (r) => (r.reportId || r._id) === selectedReportId
    );

    const fileName = chosen
      ? `${chosen.name.replace(/[^a-z0-9-_]+/gi, "_")}`
      : `Amdox_ERP_Summary_${new Date().toISOString().slice(0, 10)}`;

    const title = chosen?.content?.title || chosen?.name || "Amdox ERP Report Summary";

    const fallbackRows: Record<string, unknown>[] =
      reports.length > 0
        ? reports.map((r) => ({
            Name: r.name,
            Type: r.reportType || "General",
            Description: r.description || "-",
            Created: r.createdAt ? new Date(r.createdAt).toLocaleDateString() : "-",
          }))
        : [
            {
              Report: "Workspace ERP Summary",
              GeneratedAt: new Date().toLocaleString(),
              Status: "Ready",
            },
          ];

    const rows =
      chosen?.content?.rows && chosen.content.rows.length > 0
        ? chosen.content.rows
        : fallbackRows;

    const keys =
      chosen?.content?.columnKeys && chosen.content.columnKeys.length > 0
        ? chosen.content.columnKeys
        : Object.keys(rows[0] || {});

    const headers =
      chosen?.content?.columns && chosen.content.columns.length > 0
        ? chosen.content.columns
        : keys;

    try {
      if (format === "PDF") {
        if (keys.length > 0 && rows.length > 0) {
          exportToPdf(
            title,
            keys.map((k, idx) => ({
              header: headers[idx] || k,
              dataKey: k,
            })),
            rows,
            fileName
          );
        } else {
          exportTextPdf(title, "No tabular rows available.", fileName);
        }
      } else if (format === "Excel") {
        exportToExcel(rows, fileName, "Report");
      } else {
        downloadWordDocument(title, headers, rows, keys, fileName);
      }

      toast.success(`Downloaded ${fileName} as ${format}`);
    } catch (error) {
      console.error(error);
      toast.error(`Failed to export ${format} report`);
    }
  };

  return (
    <Card elevation={3}>
      <CardContent>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
          Export Reports
        </Typography>

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <FormControl fullWidth>
              <InputLabel>Select Report</InputLabel>
              <Select
                value={selectedReportId}
                label="Select Report"
                onChange={(e) => setSelectedReportId(e.target.value)}
              >
                <MenuItem value="summary">
                  All Saved Reports Summary ({reports.length})
                </MenuItem>
                {reports.map((report) => {
                  const id = report.reportId || report._id || report.name;
                  return (
                    <MenuItem key={id} value={id}>
                      {report.name} ({report.reportType || "Report"})
                    </MenuItem>
                  );
                })}
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Export Format</InputLabel>

              <Select
                value={format}
                label="Export Format"
                onChange={(e) => setFormat(e.target.value)}
              >
                <MenuItem value="PDF">
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <PictureAsPdfIcon color="error" />
                    PDF
                  </Box>
                </MenuItem>

                <MenuItem value="Excel">
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <TableChartIcon color="success" />
                    Excel
                  </Box>
                </MenuItem>

                <MenuItem value="Word">
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <DescriptionIcon color="primary" />
                    Word
                  </Box>
                </MenuItem>
              </Select>
            </FormControl>

            <Button
              variant="contained"
              size="large"
              startIcon={<DownloadIcon />}
              onClick={handleExport}
            >
              Export Report
            </Button>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default ReportExport;
