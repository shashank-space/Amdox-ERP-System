import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  IconButton,
  MenuItem,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import PauseIcon from "@mui/icons-material/Pause";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import ScheduleSendIcon from "@mui/icons-material/ScheduleSend";

interface ScheduledReport {
  id: number;
  name: string;
  frequency: string;
  nextRun: string;
  status: "Active" | "Paused";
}

const STORAGE_KEY = "amdox_scheduled_reports";

const DEFAULT_REPORTS: ScheduledReport[] = [
  {
    id: 1,
    name: "Monthly HR Report",
    frequency: "Monthly",
    nextRun: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
    status: "Active",
  },
  {
    id: 2,
    name: "Finance Summary",
    frequency: "Weekly",
    nextRun: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
    status: "Paused",
  },
];

const computeNextRun = (frequency: string): string => {
  const now = new Date();
  if (frequency === "Daily") {
    now.setDate(now.getDate() + 1);
  } else if (frequency === "Weekly") {
    now.setDate(now.getDate() + 7);
  } else {
    now.setMonth(now.getMonth() + 1);
  }
  return now.toISOString().slice(0, 10);
};

const ScheduledReports = () => {
  const [reports, setReports] = useState<ScheduledReport[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed as ScheduledReport[];
      }
    } catch {
      // fallback to defaults
    }
    return DEFAULT_REPORTS;
  });

  const [reportName, setReportName] = useState("");
  const [frequency, setFrequency] = useState("Daily");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
    } catch {
      // ignore storage errors
    }
  }, [reports]);

  const addReport = () => {
    if (!reportName.trim()) {
      toast.error("Please enter a report name");
      return;
    }

    const nextRun = computeNextRun(frequency);
    setReports((prev) => [
      {
        id: Date.now(),
        name: reportName.trim(),
        frequency,
        nextRun,
        status: "Active",
      },
      ...prev,
    ]);

    toast.success(`Scheduled "${reportName.trim()}" (${frequency})`);
    setReportName("");
    setFrequency("Daily");
  };

  const toggleStatus = (id: number) => {
    setReports((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, status: r.status === "Active" ? "Paused" : "Active" }
          : r
      )
    );
    toast.info("Schedule status updated");
  };

  const runNow = (report: ScheduledReport) => {
    setReports((prev) =>
      prev.map((r) =>
        r.id === report.id
          ? { ...r, nextRun: computeNextRun(r.frequency) }
          : r
      )
    );
    toast.success(`Executed "${report.name}" successfully`);
  };

  const deleteSchedule = (id: number) => {
    setReports((prev) => prev.filter((r) => r.id !== id));
    toast.info("Scheduled report removed");
  };

  return (
    <Card elevation={3}>
      <CardContent>
        <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
          Scheduled Reports
        </Typography>

        <Grid container spacing={2} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <TextField
              fullWidth
              label="Report Name"
              value={reportName}
              onChange={(e) => setReportName(e.target.value)}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              select
              fullWidth
              label="Frequency"
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
            >
              <MenuItem value="Daily">Daily</MenuItem>
              <MenuItem value="Weekly">Weekly</MenuItem>
              <MenuItem value="Monthly">Monthly</MenuItem>
            </TextField>
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <Button
              fullWidth
              variant="contained"
              sx={{ height: "100%", minHeight: 56 }}
              onClick={addReport}
            >
              Schedule
            </Button>
          </Grid>
        </Grid>

        {reports.length === 0 ? (
          <Typography color="text.secondary" align="center" sx={{ py: 3 }}>
            No scheduled reports configured.
          </Typography>
        ) : (
          reports.map((report) => (
            <Box
              key={report.id}
              sx={{
                border: "1px solid #e0e0e0",
                borderRadius: 2,
                p: 2,
                mb: 2,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 2,
              }}
            >
              <Box>
                <Typography variant="h6">{report.name}</Typography>
                <Typography color="text.secondary">
                  Frequency: {report.frequency}
                </Typography>
                <Typography color="text.secondary">
                  Next Run: {report.nextRun}
                </Typography>
                <Box sx={{ mt: 1 }}>
                  <Chip
                    label={report.status}
                    color={report.status === "Active" ? "success" : "warning"}
                    size="small"
                  />
                </Box>
              </Box>

              <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<ScheduleSendIcon />}
                  onClick={() => runNow(report)}
                >
                  Run Now
                </Button>
                <Button
                  size="small"
                  variant="outlined"
                  color={report.status === "Active" ? "warning" : "success"}
                  startIcon={
                    report.status === "Active" ? <PauseIcon /> : <PlayArrowIcon />
                  }
                  onClick={() => toggleStatus(report.id)}
                >
                  {report.status === "Active" ? "Pause" : "Resume"}
                </Button>
                <Tooltip title="Delete Schedule">
                  <IconButton
                    color="error"
                    onClick={() => deleteSchedule(report.id)}
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>
          ))
        )}
      </CardContent>
    </Card>
  );
};

export default ScheduledReports;
