import { Breadcrumbs, Typography, Link, Box } from "@mui/material";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { Link as RouterLink, useLocation } from "react-router-dom";

const SEGMENT_LABELS: Record<string, string> = {
  dashboard: "Dashboard",
  profile: "Profile",
  notifications: "Notifications",
  hr: "HR",
  employees: "Employees",
  attendance: "Attendance",
  leave: "Leave",
  payroll: "Payroll",
  finance: "Finance",
  ledger: "General Ledger",
  payables: "Accounts Payable",
  receivables: "Accounts Receivable",
  reports: "Reports",
  "supply-chain": "Supply Chain",
  inventory: "Inventory",
  "purchase-orders": "Purchase Orders",
  vendors: "Vendors",
  forecasting: "Forecasting",
  projects: "Projects",
  list: "All Projects",
  details: "Project Details",
  resources: "Resource Planning",
  builder: "Report Builder",
  export: "Report Export",
  "audit-log": "Audit Log",
  scheduled: "Scheduled Reports",
  settings: "Settings",
  general: "General",
  integrations: "Integrations",
  roles: "Roles & Permissions",
  users: "Users",
};

const formatSegment = (segment: string): string => {
  if (SEGMENT_LABELS[segment]) {
    return SEGMENT_LABELS[segment];
  }

  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const Navbar = () => {
  const location = useLocation();

  const pathnames = location.pathname.split("/").filter(Boolean);
  const displaySegments =
    pathnames.length === 1 && pathnames[0] === "dashboard" ? [] : pathnames;

  return (
    <Box sx={{ mb: 0 }}>
      <Breadcrumbs
        separator={<NavigateNextIcon fontSize="small" />}
        aria-label="breadcrumb"
      >
        {displaySegments.length === 0 ? (
          <Typography color="text.primary" sx={{ fontWeight: 600, fontSize: 14 }}>
            Dashboard
          </Typography>
        ) : (
          <Link
            component={RouterLink}
            to="/dashboard"
            underline="hover"
            color="text.secondary"
            sx={{ fontSize: 14 }}
          >
            Dashboard
          </Link>
        )}

        {displaySegments.map((segment, index) => {
          const isLast = index === displaySegments.length - 1;
          const label = formatSegment(segment);

          return (
            <Typography
              key={`${segment}-${index}`}
              color={isLast ? "text.primary" : "text.secondary"}
              sx={{
                fontWeight: isLast ? 600 : 400,
                fontSize: 14,
              }}
            >
              {label}
            </Typography>
          );
        })}
      </Breadcrumbs>
    </Box>
  );
};

export default Navbar;