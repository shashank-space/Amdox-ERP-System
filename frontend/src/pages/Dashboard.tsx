import {
  Alert,
  Box,
  Card,
  CardContent,
  CircularProgress,
  Grid,
  Typography,
} from "@mui/material";

import {
  useEffect,
  useState,
} from "react";

import EmployeeBarChart from "../components/Charts/BarChart";
import RevenueLineChart from "../components/Charts/LineChart";
import ProjectPieChart from "../components/Charts/PieChart";
import HeatmapChart from "../components/Charts/HeatmapChart";

import api from "../services/api";

// --------------------------------------------------
// Dashboard Types
// --------------------------------------------------

interface MonthlyRevenue {
  year: number;
  month: number;
  revenue: number;
}

interface ProjectStatus {
  name: string;
  value: number;
}

interface EmployeesByDepartment {
  department: string;
  employees: number;
}

interface DepartmentPerformance {
  department: string;
  employees: number;
  attendance: number;
  productivity: number | null;
  satisfaction: number | null;
  totalHours?: number;
}

interface DashboardOverview {
  employees: number;
  projects: number;
  revenue: number;
  inventory: number;
  monthlyRevenue: MonthlyRevenue[];
  projectStatus: ProjectStatus[];
  employeesByDepartment: EmployeesByDepartment[];
  departmentPerformance: DepartmentPerformance[];
}

// --------------------------------------------------
// API Response Types
// --------------------------------------------------

interface DashboardApiResponse {
  success?: boolean;
  data?: unknown;
  message?: string;
}

// --------------------------------------------------
// Type Helpers
// --------------------------------------------------

const isRecord = (
  value: unknown
): value is Record<string, unknown> => {
  return (
    typeof value === "object" &&
    value !== null
  );
};

const toNumber = (
  value: unknown
): number => {
  if (
    typeof value === "number" &&
    Number.isFinite(value)
  ) {
    return value;
  }

  if (typeof value === "string") {
    const parsed = Number(value);

    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }

  return 0;
};

const toStringValue = (
  value: unknown
): string => {
  return typeof value === "string"
    ? value
    : "";
};

// --------------------------------------------------
// Monthly Revenue Parser
// --------------------------------------------------

const parseMonthlyRevenue = (
  value: unknown
): MonthlyRevenue[] => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .filter(isRecord)
    .map((item) => ({
      year: toNumber(item.year),
      month: toNumber(item.month),
      revenue: toNumber(item.revenue),
    }));
};

// --------------------------------------------------
// Project Status Parser
// --------------------------------------------------

const parseProjectStatus = (
  value: unknown
): ProjectStatus[] => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .filter(isRecord)
    .map((item) => ({
      name: toStringValue(item.name),
      value: toNumber(item.value),
    }));
};

// --------------------------------------------------
// Employees By Department Parser
// --------------------------------------------------

const parseEmployeesByDepartment = (
  value: unknown
): EmployeesByDepartment[] => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .filter(isRecord)
    .map((item) => ({
      department: toStringValue(
        item.department
      ),

      employees: toNumber(
        item.employees
      ),
    }));
};

// --------------------------------------------------
// Department Performance Parser
// --------------------------------------------------

const parseDepartmentPerformance = (
  value: unknown
): DepartmentPerformance[] => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .filter(isRecord)
    .map((item) => {
      const productivity =
        item.productivity === null ||
        item.productivity === undefined
          ? null
          : toNumber(
              item.productivity
            );

      const satisfaction =
        item.satisfaction === null ||
        item.satisfaction === undefined
          ? null
          : toNumber(
              item.satisfaction
            );

      const totalHours =
        item.totalHours ===
        undefined
          ? undefined
          : toNumber(
              item.totalHours
            );

      return {
        department: toStringValue(
          item.department
        ),

        employees: toNumber(
          item.employees
        ),

        attendance: toNumber(
          item.attendance
        ),

        productivity,

        satisfaction,

        totalHours,
      };
    });
};

// --------------------------------------------------
// Dashboard Parser
// --------------------------------------------------

const parseDashboard = (
  value: unknown
): DashboardOverview | null => {
  if (!isRecord(value)) {
    return null;
  }

  return {
    employees: toNumber(
      value.employees
    ),

    projects: toNumber(
      value.projects
    ),

    revenue: toNumber(
      value.revenue
    ),

    inventory: toNumber(
      value.inventory
    ),

    monthlyRevenue:
      parseMonthlyRevenue(
        value.monthlyRevenue
      ),

    projectStatus:
      parseProjectStatus(
        value.projectStatus
      ),

    employeesByDepartment:
      parseEmployeesByDepartment(
        value.employeesByDepartment
      ),

    departmentPerformance:
      parseDepartmentPerformance(
        value.departmentPerformance
      ),
  };
};

// --------------------------------------------------
// Dashboard Component
// --------------------------------------------------

const Dashboard = () => {
  const [
    dashboard,
    setDashboard,
  ] = useState<DashboardOverview | null>(
    null
  );

  const [
    error,
    setError,
  ] = useState<string | null>(null);

  const [
    loading,
    setLoading,
  ] = useState(true);

  // ------------------------------------------------
  // Load Dashboard
  // ------------------------------------------------

  useEffect(() => {
    let cancelled = false;

    const loadDashboard = async () => {
      try {
        setLoading(true);
        setError(null);

        const response =
          await api.get<DashboardApiResponse>(
            "/dashboard/overview"
          );

        if (cancelled) {
          return;
        }

        const dashboardData =
          parseDashboard(
            response.data?.data
          );

        if (!dashboardData) {
          throw new Error(
            "Dashboard data is missing"
          );
        }

        setDashboard(
          dashboardData
        );
      } catch (err) {
        if (cancelled) {
          return;
        }

        console.error(
          "Failed to load dashboard:",
          err
        );

        setError(
          "Unable to load dashboard data."
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void loadDashboard();

    return () => {
      cancelled = true;
    };
  }, []);

  // ------------------------------------------------
  // Number Formatting
  // ------------------------------------------------

  const formatNumber = (
    value: number
  ): string => {
    return new Intl.NumberFormat(
      "en-IN"
    ).format(value);
  };

  // ------------------------------------------------
  // Currency Formatting
  // ------------------------------------------------

  const formatCurrency = (
    value: number
  ): string => {
    return new Intl.NumberFormat(
      "en-IN",
      {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }
    ).format(value);
  };

  // ------------------------------------------------
  // Statistics Cards
  // ------------------------------------------------

  const statsCards = [
    {
      title: "Employees",

      value: dashboard
        ? formatNumber(
            dashboard.employees
          )
        : "—",

      color: "#2563EB",
    },

    {
      title: "Projects",

      value: dashboard
        ? formatNumber(
            dashboard.projects
          )
        : "—",

      color: "#10B981",
    },

    {
      title: "Revenue",

      value: dashboard
        ? formatCurrency(
            dashboard.revenue
          )
        : "—",

      color: "#F59E0B",
    },

    {
      title: "Inventory",

      value: dashboard
        ? formatNumber(
            dashboard.inventory
          )
        : "—",

      color: "#EF4444",
    },
  ];

  // ------------------------------------------------
  // Chart Data
  // ------------------------------------------------

  const chartMonthlyRevenue =
    dashboard?.monthlyRevenue ?? [];

  const chartProjectStatus =
    dashboard?.projectStatus ?? [];

  const chartEmployeesByDepartment =
    dashboard?.employeesByDepartment ??
    [];

  const chartDepartmentPerformance =
    dashboard?.departmentPerformance ??
    [];

  // ------------------------------------------------
  // Render
  // ------------------------------------------------

  return (
    <Box>
      <Typography
        component="h1"
        variant="h3"
        sx={{
          fontWeight: 700,
          mb: 1,
        }}
      >
        Dashboard
      </Typography>

      <Typography
        component="p"
        color="text.secondary"
        sx={{
          mb: 4,
        }}
      >
        Welcome to Amdox ERP
      </Typography>

      {error && (
        <Alert
          severity="error"
          sx={{
            mb: 3,
          }}
        >
          {error}
        </Alert>
      )}

      {loading && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: 200,
          }}
        >
          <CircularProgress />
        </Box>
      )}

      {!loading && dashboard && (
        <>
          {/* --------------------------------------
              Statistics
          -------------------------------------- */}

          <Grid
            container
            spacing={3}
          >
            {statsCards.map(
              (item) => (
                <Grid
                  key={item.title}
                  size={{
                    xs: 12,
                    sm: 6,
                    lg: 3,
                  }}
                >
                  <Card
                    elevation={3}
                    sx={{
                      height: "100%",
                      borderRadius: 3,
                      transition:
                        "0.3s",

                      "&:hover": {
                        transform:
                          "translateY(-4px)",

                        boxShadow: 8,
                      },
                    }}
                  >
                    <CardContent>
                      <Typography
                        color="text.secondary"
                        sx={{
                          fontSize: 16,
                          fontWeight: 500,
                        }}
                      >
                        {item.title}
                      </Typography>

                      <Typography
                        variant="h4"
                        sx={{
                          mt: 2,
                          fontWeight: 700,
                          color:
                            item.color,
                        }}
                      >
                        {item.value}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              )
            )}
          </Grid>

          {/* --------------------------------------
              Revenue + Project Status
          -------------------------------------- */}

          <Grid
            container
            spacing={3}
            sx={{
              mt: 2,
            }}
          >
            <Grid
              size={{
                xs: 12,
                lg: 8,
              }}
            >
              <RevenueLineChart
                data={
                  chartMonthlyRevenue
                }
              />
            </Grid>

            <Grid
              size={{
                xs: 12,
                lg: 4,
              }}
            >
              <ProjectPieChart
                data={
                  chartProjectStatus
                }
              />
            </Grid>
          </Grid>

          {/* --------------------------------------
              Employees + Performance
          -------------------------------------- */}

          <Grid
            container
            spacing={3}
            sx={{
              mt: 2,
            }}
          >
            <Grid
              size={{
                xs: 12,
                lg: 6,
              }}
            >
              <EmployeeBarChart
                data={
                  chartEmployeesByDepartment
                }
              />
            </Grid>

            <Grid
              size={{
                xs: 12,
                lg: 6,
              }}
            >
              <HeatmapChart
                data={
                  chartDepartmentPerformance
                }
              />
            </Grid>
          </Grid>
        </>
      )}
    </Box>
  );
};

export default Dashboard;