import { useEffect, useMemo, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import api from "../../services/api";

/* =========================================================
   TYPES
========================================================= */

interface ReportSummary {
  totalRecords: number;
  activeRecords: number;
  inactiveRecords: number;
  newRecords: number;
}

interface ReportRow {
  [key: string]: unknown;
}

interface ReportContent {
  title: string;
  description: string;

  period: {
    fromDate: string;
    toDate: string;
  };

  summary: ReportSummary;

  columns: string[];

  columnKeys: string[];

  rows: ReportRow[];
}

interface SavedReport {
  reportId: string;
  name: string;
  description: string;
  reportType: string;
  status: string;
  fromDate: string;
  toDate: string;
  content: ReportContent;
  createdAt?: string;
}

interface RawRecord {
  [key: string]: unknown;
}

/* =========================================================
   REPORT TYPES
========================================================= */

const REPORT_TYPES = [
  {
    value: "HR",
    label: "HR Report",
  },
  {
    value: "Finance",
    label: "Finance Report",
  },
  {
    value: "Projects",
    label: "Projects Report",
  },
  {
    value: "Inventory",
    label: "Inventory Report",
  },
];

const DEFAULT_DESCRIPTION: Record<
  string,
  string
> = {
  HR: "Employee and workforce report",

  Finance:
    "Financial transactions and ledger report",

  Projects:
    "Project tracking and performance report",

  Inventory:
    "Inventory and stock report",
};

/* =========================================================
   COLUMN KEYS
========================================================= */

const COLUMN_KEYS: Record<
  string,
  string[]
> = {
  HR: [
    "employeeCode",
    "name",
    "email",
    "department",
    "designation",
    "joiningDate",
    "salary",
    "status",
  ],

  Finance: [
    "entryNumber",
    "date",
    "description",
    "debitAmount",
    "creditAmount",
    "totalAmount",
  ],

  Projects: [
    "projectCode",
    "name",
    "description",
    "manager",
    "startDate",
    "endDate",
    "budget",
    "status",
  ],

  Inventory: [
    "itemCode",
    "name",
    "category",
    "quantity",
    "unitPrice",
    "totalValue",
    "status",
  ],
};

/* =========================================================
   SUMMARY LABELS
========================================================= */

const SUMMARY_LABELS: Record<
  string,
  [string, string, string, string]
> = {
  HR: [
    "Total Employees",
    "Active Employees",
    "Inactive / Terminated",
    "New Employees",
  ],

  Finance: [
    "Total Transactions",
    "Active / Posted",
    "Inactive / Cancelled",
    "New Transactions",
  ],

  Projects: [
    "Total Projects",
    "Active / In Progress",
    "Inactive / Cancelled",
    "New Projects",
  ],

  Inventory: [
    "Total Items",
    "Active Items",
    "Inactive Items",
    "New Items",
  ],
};

/* =========================================================
   TYPE HELPERS
========================================================= */

function isRecord(
  value: unknown
): value is RawRecord {
  return (
    typeof value === "object" &&
    value !== null
  );
}

function asString(
  value: unknown,
  fallback = ""
): string {
  return typeof value === "string"
    ? value
    : fallback;
}

function asNumber(
  value: unknown,
  fallback = 0
): number {
  return typeof value === "number"
    ? value
    : fallback;
}

/* =========================================================
   ERROR HANDLER
========================================================= */

function getApiErrorMessage(
  error: unknown
): string {
  if (isRecord(error)) {
    const response = error.response;

    if (isRecord(response)) {
      const data = response.data;

      if (isRecord(data)) {
        if (
          typeof data.message === "string"
        ) {
          return data.message;
        }
      }
    }

    if (
      typeof error.message === "string"
    ) {
      return error.message;
    }
  }

  return "Something went wrong.";
}

/* =========================================================
   COLUMN KEY FALLBACK
========================================================= */

function getDefaultColumnKeys(
  reportType: string,
  columns: string[]
): string[] {
  if (COLUMN_KEYS[reportType]) {
    return COLUMN_KEYS[reportType];
  }

  return columns.map((column) =>
    column
      .toLowerCase()
      .replace(
        /[^a-zA-Z0-9]+(.)/g,
        (
          _match: string,
          character: string
        ) => character.toUpperCase()
      )
  );
}

/* =========================================================
   NORMALIZE SUMMARY
========================================================= */

function normalizeSummary(
  value: unknown
): ReportSummary {
  if (!isRecord(value)) {
    return {
      totalRecords: 0,
      activeRecords: 0,
      inactiveRecords: 0,
      newRecords: 0,
    };
  }

  return {
    totalRecords: asNumber(
      value.totalRecords,
      asNumber(value.totalEmployees)
    ),

    activeRecords: asNumber(
      value.activeRecords,
      asNumber(value.activeEmployees)
    ),

    inactiveRecords: asNumber(
      value.inactiveRecords,
      asNumber(
        value.inactiveEmployees,
        asNumber(
          value.terminatedEmployees
        )
      )
    ),

    newRecords: asNumber(
      value.newRecords,
      asNumber(value.newEmployees)
    ),
  };
}

/* =========================================================
   NORMALIZE CONTENT
========================================================= */

function normalizeContent(
  value: unknown,
  reportType: string
): ReportContent {
  if (!isRecord(value)) {
    return {
      title: `${reportType} Report`,

      description:
        DEFAULT_DESCRIPTION[
          reportType
        ] ?? "Generated report",

      period: {
        fromDate: "",
        toDate: "",
      },

      summary: {
        totalRecords: 0,
        activeRecords: 0,
        inactiveRecords: 0,
        newRecords: 0,
      },

      columns: [],

      columnKeys: getDefaultColumnKeys(
        reportType,
        []
      ),

      rows: [],
    };
  }

  const columns = Array.isArray(
    value.columns
  )
    ? value.columns.filter(
        (
          item
        ): item is string =>
          typeof item === "string"
      )
    : [];

  const rowsValue = Array.isArray(
    value.rows
  )
    ? value.rows
    : Array.isArray(value.employees)
      ? value.employees
      : [];

  const rows: ReportRow[] =
    rowsValue.filter(
      (
        item
      ): item is ReportRow =>
        isRecord(item)
    );

  const periodValue = isRecord(
    value.period
  )
    ? value.period
    : {};

  const storedColumnKeys =
    Array.isArray(value.columnKeys)
      ? value.columnKeys.filter(
          (
            item
          ): item is string =>
            typeof item === "string"
        )
      : [];

  return {
    title: asString(
      value.title,
      `${reportType} Report`
    ),

    description: asString(
      value.description,
      DEFAULT_DESCRIPTION[
        reportType
      ] ?? "Generated report"
    ),

    period: {
      fromDate: asString(
        periodValue.fromDate
      ),

      toDate: asString(
        periodValue.toDate
      ),
    },

    summary: normalizeSummary(
      value.summary
    ),

    columns,

    columnKeys:
      storedColumnKeys.length > 0
        ? storedColumnKeys
        : getDefaultColumnKeys(
            reportType,
            columns
          ),

    rows,
  };
}

/* =========================================================
   NORMALIZE REPORT
========================================================= */

function normalizeReport(
  value: unknown
): SavedReport | null {
  if (!isRecord(value)) {
    return null;
  }

  const rawId =
    value._id ?? value.reportId;

  if (
    rawId === null ||
    rawId === undefined
  ) {
    return null;
  }

  const reportId = String(rawId);

  const reportType = asString(
    value.reportType,
    "HR"
  );

  const content =
    normalizeContent(
      value.content,
      reportType
    );

  const parameters = isRecord(
    value.parameters
  )
    ? value.parameters
    : {};

  const fromDate =
    asString(value.fromDate) ||
    asString(parameters.fromDate) ||
    content.period.fromDate;

  const toDate =
    asString(value.toDate) ||
    asString(parameters.toDate) ||
    content.period.toDate;

  return {
    reportId,

    name: asString(
      value.name,
      `${reportType} Report`
    ),

    description: asString(
      value.description,
      content.description
    ),

    reportType,

    status: asString(
      value.status,
      "COMPLETED"
    ),

    fromDate,

    toDate,

    content,

    createdAt:
      typeof value.createdAt ===
      "string"
        ? value.createdAt
        : undefined,
  };
}

/* =========================================================
   DISPLAY VALUE
========================================================= */

function getDisplayValue(
  value: unknown
): string {
  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return "-";
  }

  if (typeof value === "number") {
    return value.toLocaleString(
      "en-IN"
    );
  }

  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }

  if (typeof value === "string") {
    return value;
  }

  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

/* =========================================================
   COMPONENT
========================================================= */

export default function ReportBuilder() {
  const [reportType, setReportType] =
    useState("HR");

  const [description, setDescription] =
    useState(
      DEFAULT_DESCRIPTION.HR
    );

  const [fromDate, setFromDate] =
    useState("");

  const [toDate, setToDate] =
    useState("");

  const [savedReports, setSavedReports] =
    useState<SavedReport[]>([]);

  const [
    selectedReportId,
    setSelectedReportId,
  ] = useState<string | null>(null);

  const [
    editingReportId,
    setEditingReportId,
  ] = useState<string | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [
    loadingReports,
    setLoadingReports,
  ] = useState(true);

  const [error, setError] =
    useState("");

  /* =======================================================
     SELECTED REPORT
  ======================================================= */

  const selectedReport = useMemo(
    () =>
      savedReports.find(
        (report) =>
          report.reportId ===
          selectedReportId
      ) ?? null,

    [
      savedReports,
      selectedReportId,
    ]
  );

  /* =======================================================
     LOAD SAVED REPORTS
  ======================================================= */

  useEffect(() => {
    let cancelled = false;

    void api
      .get<unknown>("/reports")

      .then((response) => {
        if (cancelled) {
          return;
        }

        const payload =
          response.data;

        const data = isRecord(
          payload
        )
          ? payload.data
          : undefined;

        const items = Array.isArray(
          data
        )
          ? data
          : [];

        const normalized =
          items
            .map(normalizeReport)
            .filter(
              (
                item
              ): item is SavedReport =>
                item !== null
            );

        setSavedReports(
          normalized
        );

        setSelectedReportId(
          (current) =>
            current ??
            normalized[0]
              ?.reportId ??
            null
        );

        setLoadingReports(
          false
        );
      })

      .catch(
        (
          requestError: unknown
        ) => {
          if (cancelled) {
            return;
          }

          setError(
            getApiErrorMessage(
              requestError
            )
          );

          setLoadingReports(
            false
          );
        }
      );

    return () => {
      cancelled = true;
    };
  }, []);

  /* =======================================================
     GENERATE REPORT
  ======================================================= */

  const handleGenerate =
    async () => {
      setError("");

      if (
        !fromDate ||
        !toDate
      ) {
        setError(
          "Please select both From Date and To Date."
        );

        return;
      }

      if (
        new Date(fromDate) >
        new Date(toDate)
      ) {
        setError(
          "From Date cannot be after To Date."
        );

        return;
      }

      try {
        setLoading(true);

        const response =
          await api.post<unknown>(
            "/reports/generate",
            {
              reportType,
              fromDate,
              toDate,
              description,
            }
          );

        const payload =
          response.data;

        const rawReport =
          isRecord(payload)
            ? payload.data
            : undefined;

        const generatedReport =
          normalizeReport(
            rawReport
          );

        if (!generatedReport) {
          throw new Error(
            "Invalid report returned by server."
          );
        }

        setSavedReports(
          (current) => [
            generatedReport,

            ...current.filter(
              (item) =>
                item.reportId !==
                generatedReport.reportId
            ),
          ]
        );

        setSelectedReportId(
          generatedReport.reportId
        );

        setEditingReportId(
          null
        );
      } catch (
        requestError: unknown
      ) {
        setError(
          getApiErrorMessage(
            requestError
          )
        );
      } finally {
        setLoading(false);
      }
    };

  /* =======================================================
     EDIT REPORT
  ======================================================= */

  const handleEdit = (
    report: SavedReport
  ) => {
    setEditingReportId(
      report.reportId
    );

    setSelectedReportId(
      report.reportId
    );

    setReportType(
      report.reportType
    );

    setDescription(
      report.description
    );

    setFromDate(
      report.fromDate
    );

    setToDate(
      report.toDate
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* =======================================================
     UPDATE REPORT
  ======================================================= */

  const handleUpdate =
    async () => {
      if (!editingReportId) {
        return;
      }

      setError("");

      if (
        !fromDate ||
        !toDate
      ) {
        setError(
          "Please select both From Date and To Date."
        );

        return;
      }

      if (
        new Date(fromDate) >
        new Date(toDate)
      ) {
        setError(
          "From Date cannot be after To Date."
        );

        return;
      }

      try {
        setLoading(true);

        const response =
          await api.put<unknown>(
            `/reports/${editingReportId}`,
            {
              reportType,
              fromDate,
              toDate,
              description,
            }
          );

        const payload =
          response.data;

        const rawReport =
          isRecord(payload)
            ? payload.data
            : undefined;

        const updatedReport =
          normalizeReport(
            rawReport
          );

        if (!updatedReport) {
          throw new Error(
            "Invalid updated report returned by server."
          );
        }

        setSavedReports(
          (current) =>
            current.map(
              (item) =>
                item.reportId ===
                updatedReport.reportId
                  ? updatedReport
                  : item
            )
        );

        setSelectedReportId(
          updatedReport.reportId
        );

        setEditingReportId(
          null
        );
      } catch (
        requestError: unknown
      ) {
        setError(
          getApiErrorMessage(
            requestError
          )
        );
      } finally {
        setLoading(false);
      }
    };

  /* =======================================================
     CANCEL EDIT
  ======================================================= */

  const handleCancelEdit =
    () => {
      setEditingReportId(
        null
      );

      setReportType("HR");

      setDescription(
        DEFAULT_DESCRIPTION.HR
      );

      setFromDate("");

      setToDate("");
    };

  /* =======================================================
     DELETE REPORT
  ======================================================= */

  const handleDelete = async (
    reportId: string
  ) => {
    const confirmed =
      window.confirm(
        "Are you sure you want to delete this report?"
      );

    if (!confirmed) {
      return;
    }

    setError("");

    try {
      await api.delete(
        `/reports/${reportId}`
      );

      const remaining =
        savedReports.filter(
          (report) =>
            report.reportId !==
            reportId
        );

      setSavedReports(
        remaining
      );

      if (
        selectedReportId ===
        reportId
      ) {
        setSelectedReportId(
          remaining[0]
            ?.reportId ?? null
        );
      }

      if (
        editingReportId ===
        reportId
      ) {
        handleCancelEdit();
      }
    } catch (
      requestError: unknown
    ) {
      setError(
        getApiErrorMessage(
          requestError
        )
      );
    }
  };

  /* =======================================================
     SUMMARY
  ======================================================= */

  const currentReportType =
    selectedReport?.reportType ??
    reportType;

  const summaryLabels =
    SUMMARY_LABELS[
      currentReportType
    ] ?? [
      "Total Records",
      "Active Records",
      "Inactive Records",
      "New Records",
    ];

  const summaryValues =
    selectedReport
      ? [
          selectedReport.content
            .summary
            .totalRecords,

          selectedReport.content
            .summary
            .activeRecords,

          selectedReport.content
            .summary
            .inactiveRecords,

          selectedReport.content
            .summary
            .newRecords,
        ]
      : [0, 0, 0, 0];

  /* =======================================================
     UI
  ======================================================= */

  return (
    <Box sx={{ p: 3 }}>
      {/* =================================================
          PAGE HEADER
      ================================================= */}

      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          mb: 1,
        }}
      >
        Report Builder
      </Typography>

      <Typography
        variant="body1"
        color="text.secondary"
        sx={{ mb: 3 }}
      >
        Generate, save, edit and manage
        reports for every module.
      </Typography>

      {/* =================================================
          ERROR
      ================================================= */}

      {error && (
        <Alert
          severity="error"
          sx={{ mb: 3 }}
          onClose={() =>
            setError("")
          }
        >
          {error}
        </Alert>
      )}

      {/* =================================================
          CREATE / EDIT FORM
      ================================================= */}

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              mb: 2,
            }}
          >
            {editingReportId
              ? "Edit Report"
              : "Create New Report"}
          </Typography>

          <Grid
            container
            spacing={2}
          >
            {/* REPORT TYPE */}

            <Grid
              size={{
                xs: 12,
                md: 4,
              }}
            >
              <FormControl
                fullWidth
              >
                <InputLabel>
                  Report Module
                </InputLabel>

                <Select
                  value={
                    reportType
                  }
                  label="Report Module"
                  onChange={(
                    event
                  ) => {
                    const value =
                      String(
                        event
                          .target
                          .value
                      );

                    setReportType(
                      value
                    );

                    if (
                      !editingReportId
                    ) {
                      setDescription(
                        DEFAULT_DESCRIPTION[
                          value
                        ] ??
                          "Generated report"
                      );
                    }
                  }}
                >
                  {REPORT_TYPES.map(
                    (type) => (
                      <MenuItem
                        key={
                          type.value
                        }
                        value={
                          type.value
                        }
                      >
                        {
                          type.label
                        }
                      </MenuItem>
                    )
                  )}
                </Select>
              </FormControl>
            </Grid>

            {/* FROM DATE */}

            <Grid
              size={{
                xs: 12,
                md: 4,
              }}
            >
              <TextField
                fullWidth
                label="From Date"
                type="date"
                value={
                  fromDate
                }
                onChange={(
                  event
                ) =>
                  setFromDate(
                    event.target
                      .value
                  )
                }
                slotProps={{
                  inputLabel: {
                    shrink: true,
                  },
                }}
              />
            </Grid>

            {/* TO DATE */}

            <Grid
              size={{
                xs: 12,
                md: 4,
              }}
            >
              <TextField
                fullWidth
                label="To Date"
                type="date"
                value={
                  toDate
                }
                onChange={(
                  event
                ) =>
                  setToDate(
                    event.target
                      .value
                  )
                }
                slotProps={{
                  inputLabel: {
                    shrink: true,
                  },
                }}
              />
            </Grid>

            {/* DESCRIPTION */}

            <Grid
              size={{
                xs: 12,
              }}
            >
              <TextField
                fullWidth
                multiline
                minRows={3}
                label="Report Description"
                value={
                  description
                }
                onChange={(
                  event
                ) =>
                  setDescription(
                    event.target
                      .value
                  )
                }
                placeholder="Describe what this report contains..."
              />
            </Grid>

            {/* BUTTONS */}

            <Grid
              size={{
                xs: 12,
              }}
            >
              <Box
                sx={{
                  display:
                    "flex",
                  gap: 2,
                }}
              >
                <Button
                  variant="contained"
                  onClick={
                    editingReportId
                      ? handleUpdate
                      : handleGenerate
                  }
                  disabled={
                    loading
                  }
                >
                  {loading ? (
                    <CircularProgress
                      size={22}
                      color="inherit"
                    />
                  ) : editingReportId ? (
                    "Update Report"
                  ) : (
                    "Generate Report"
                  )}
                </Button>

                {editingReportId && (
                  <Button
                    variant="outlined"
                    onClick={
                      handleCancelEdit
                    }
                    disabled={
                      loading
                    }
                  >
                    Cancel
                  </Button>
                )}
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* =================================================
          SAVED REPORTS
      ================================================= */}

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              mb: 2,
            }}
          >
            Saved Reports
          </Typography>

          {loadingReports ? (
            <Box
              sx={{
                display:
                  "flex",
                justifyContent:
                  "center",
                py: 3,
              }}
            >
              <CircularProgress />
            </Box>
          ) : savedReports.length ===
            0 ? (
            <Typography
              color="text.secondary"
            >
              No reports saved yet.
            </Typography>
          ) : (
            <Grid
              container
              spacing={2}
            >
              {savedReports.map(
                (report) => (
                  <Grid
                    key={
                      report.reportId
                    }
                    size={{
                      xs: 12,
                      md: 6,
                    }}
                  >
                    <Paper
                      sx={{
                        p: 2,

                        border:
                          selectedReportId ===
                          report.reportId
                            ? "2px solid"
                            : "1px solid",

                        borderColor:
                          selectedReportId ===
                          report.reportId
                            ? "primary.main"
                            : "divider",
                      }}
                    >
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 600,
                        }}
                      >
                        {
                          report.name
                        }
                      </Typography>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mt: 0.5,
                        }}
                      >
                        {
                          report.reportType
                        }
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{
                          mt: 1,
                        }}
                      >
                        {
                          report.description ||
                          "No description"
                        }
                      </Typography>

                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                          display:
                            "block",
                          mt: 1,
                        }}
                      >
                        {
                          report.fromDate
                        }{" "}
                        →{" "}
                        {
                          report.toDate
                        }
                      </Typography>

                      <Box
                        sx={{
                          display:
                            "flex",
                          gap: 1,
                          mt: 2,
                        }}
                      >
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() =>
                            setSelectedReportId(
                              report.reportId
                            )
                          }
                        >
                          View
                        </Button>

                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() =>
                            handleEdit(
                              report
                            )
                          }
                        >
                          Edit
                        </Button>

                        <Button
                          size="small"
                          color="error"
                          variant="outlined"
                          onClick={() =>
                            void handleDelete(
                              report.reportId
                            )
                          }
                        >
                          Delete
                        </Button>
                      </Box>
                    </Paper>
                  </Grid>
                )
              )}
            </Grid>
          )}
        </CardContent>
      </Card>

      {/* =================================================
          SELECTED REPORT
      ================================================= */}

      {selectedReport && (
        <>
          {/* REPORT DESCRIPTION */}

          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  mb: 1,
                }}
              >
                {
                  selectedReport
                    .content.title
                }
              </Typography>

              <Typography
                variant="body1"
                color="text.secondary"
                sx={{
                  mb: 1,
                }}
              >
                {
                  selectedReport
                    .content
                    .description
                }
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                Period:{" "}
                {
                  selectedReport
                    .content
                    .period
                    .fromDate
                }{" "}
                →{" "}
                {
                  selectedReport
                    .content
                    .period
                    .toDate
                }
              </Typography>
            </CardContent>
          </Card>

          {/* =================================================
              SUMMARY CARDS
          ================================================= */}

          <Grid
            container
            spacing={2}
            sx={{ mb: 3 }}
          >
            {summaryValues.map(
              (
                value,
                index
              ) => (
                <Grid
                  key={
                    summaryLabels[
                      index
                    ]
                  }
                  size={{
                    xs: 12,
                    sm: 6,
                    md: 3,
                  }}
                >
                  <Card>
                    <CardContent>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                      >
                        {
                          summaryLabels[
                            index
                          ]
                        }
                      </Typography>

                      <Typography
                        variant="h4"
                        sx={{
                          fontWeight: 700,
                          mt: 1,
                        }}
                      >
                        {
                          value
                        }
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              )
            )}
          </Grid>

          {/* =================================================
              REPORT DATA TABLE
          ================================================= */}

          <Card>
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 600,
                  mb: 2,
                }}
              >
                Report Data
              </Typography>

              {selectedReport
                .content
                .rows
                .length ===
              0 ? (
                <Typography
                  color="text.secondary"
                >
                  No records found for
                  this report period.
                </Typography>
              ) : (
                <TableContainer
                  component={
                    Paper
                  }
                  variant="outlined"
                >
                  <Table
                    size="small"
                    stickyHeader
                  >
                    <TableHead>
                      <TableRow>
                        {selectedReport.content.columns.map(
                          (
                            column
                          ) => (
                            <TableCell
                              key={
                                column
                              }
                              sx={{
                                fontWeight:
                                  700,
                              }}
                            >
                              {
                                column
                              }
                            </TableCell>
                          )
                        )}
                      </TableRow>
                    </TableHead>

                    <TableBody>
                      {selectedReport.content.rows.map(
                        (
                          row,
                          rowIndex
                        ) => (
                          <TableRow
                            key={`row-${rowIndex}`}
                            hover
                          >
                            {selectedReport.content.columnKeys.map(
                              (
                                columnKey
                              ) => (
                                <TableCell
                                  key={`${rowIndex}-${columnKey}`}
                                >
                                  {getDisplayValue(
                                    row[
                                      columnKey
                                    ]
                                  )}
                                </TableCell>
                              )
                            )}
                          </TableRow>
                        )
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </Box>
  );
}