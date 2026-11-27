import { useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

interface ScheduledReport {
  id: number;
  name: string;
  frequency: string;
  nextRun: string;
  status: "Active" | "Paused";
}

const ScheduledReports = () => {
  const [reports, setReports] = useState<ScheduledReport[]>([
    {
      id: 1,
      name: "Monthly HR Report",
      frequency: "Monthly",
      nextRun: "2026-08-01",
      status: "Active",
    },
    {
      id: 2,
      name: "Finance Summary",
      frequency: "Weekly",
      nextRun: "2026-08-03",
      status: "Paused",
    },
  ]);

  const [reportName, setReportName] = useState("");
  const [frequency, setFrequency] = useState("Daily");

  const addReport = () => {
    if (!reportName.trim()) return;

    setReports([
      ...reports,
      {
        id: Date.now(),
        name: reportName,
        frequency,
        nextRun: "Not Scheduled",
        status: "Active",
      },
    ]);

    setReportName("");
    setFrequency("Daily");
  };

  return (
    <Card elevation={3}>
      <CardContent>

        <Typography
          variant="h5"
          sx={{
            fontWeight: 600,
            mb: 3,
          }}
        >
          Scheduled Reports
        </Typography>

        <Grid container spacing={2} sx={{ mb: 4 }}>

          <Grid
            size={{
              xs: 12,
              md: 5,
            }}
          >
            <TextField
              fullWidth
              label="Report Name"
              value={reportName}
              onChange={(e) =>
                setReportName(e.target.value)
              }
            />
          </Grid>

          <Grid
            size={{
              xs: 12,
              md: 4,
            }}
          >
            <TextField
              select
              fullWidth
              label="Frequency"
              value={frequency}
              onChange={(e) =>
                setFrequency(e.target.value)
              }
            >
              <MenuItem value="Daily">
                Daily
              </MenuItem>

              <MenuItem value="Weekly">
                Weekly
              </MenuItem>

              <MenuItem value="Monthly">
                Monthly
              </MenuItem>
            </TextField>
          </Grid>

          <Grid
            size={{
              xs: 12,
              md: 3,
            }}
          >
            <Button
              fullWidth
              variant="contained"
              sx={{ height: "100%" }}
              onClick={addReport}
            >
              Schedule
            </Button>
          </Grid>

        </Grid>

        {reports.map((report) => (
          <Box
            key={report.id}
            sx={{
              border: "1px solid #e0e0e0",
              borderRadius: 2,
              p: 2,
              mb: 2,
            }}
          >
            <Typography variant="h6">
              {report.name}
            </Typography>

            <Typography color="text.secondary">
              Frequency: {report.frequency}
            </Typography>

            <Typography color="text.secondary">
              Next Run: {report.nextRun}
            </Typography>

            <Box sx={{ mt: 1 }}>
              <Chip
                label={report.status}
                color={
                  report.status === "Active"
                    ? "success"
                    : "warning"
                }
              />
            </Box>
          </Box>
        ))}

      </CardContent>
    </Card>
  );
};

export default ScheduledReports;