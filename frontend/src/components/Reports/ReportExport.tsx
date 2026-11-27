import { useState } from "react";
import { toast } from "react-toastify";

import {
  Box,
  Button,
  Card,
  CardContent,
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

const ReportExport = () => {
  const [format, setFormat] = useState("PDF");

  const handleExport = () => {
    toast.success(`Preparing ${format} report export`);
  };

  return (
    <Card elevation={3}>
      <CardContent>

        <Typography
          variant="h5"
          sx={{
            mb: 3,
            fontWeight: 600,
          }}
        >
          Export Reports
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          <FormControl fullWidth>
            <InputLabel>
              Export Format
            </InputLabel>

            <Select
              value={format}
              label="Export Format"
              onChange={(e) =>
                setFormat(e.target.value)
              }
            >
              <MenuItem value="PDF">
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <PictureAsPdfIcon color="error" />
                  PDF
                </Box>
              </MenuItem>

              <MenuItem value="Excel">
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <TableChartIcon color="success" />
                  Excel
                </Box>
              </MenuItem>

              <MenuItem value="Word">
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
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

      </CardContent>
    </Card>
  );
};

export default ReportExport;