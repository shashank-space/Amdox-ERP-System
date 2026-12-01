
import {
  useEffect,
  useMemo,
  useState,
} from "react";


import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import { useAppDispatch } from "../../store/hooks";
import { clearError } from "../../store/slices/authSlice";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";


import {
  createEmployee,
  getEmployees,
  updateEmployee,
} from "../../services/hrService";

/* ============================================================
   TYPES
============================================================ */

interface Employee {
  _id?: string;

  employeeCode: string;

  firstName: string;

  lastName: string;

  email: string;

  phone?: string;

  department?: string;

  designation?: string;

  joiningDate: string | Date;

  basicSalary?: number;

  status:
    | "ACTIVE"
    | "INACTIVE"
    | "TERMINATED";
}

interface EmployeeForm {
  firstName: string;

  lastName: string;

  email: string;

  phone: string;

  department: string;

  designation: string;

  joiningDate: string;

  basicSalary: string;

  status:
    | "ACTIVE"
    | "INACTIVE"
    | "TERMINATED";
}

/* ============================================================
   INITIAL FORM
============================================================ */

const initialForm: EmployeeForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  department: "",
  designation: "",
  joiningDate: "",
  basicSalary: "",
  status: "ACTIVE",
};

/* ============================================================
   ERROR HELPER
============================================================ */

const getErrorMessage = (
  error: unknown,
  fallback: string
): string => {
  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error
  ) {
    const response = (
      error as {
        response?: {
          data?: {
            message?: string;
          };
        };
      }
    ).response;

    if (response?.data?.message) {
      return response.data.message;
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
};

/* ============================================================
   COMPONENT
============================================================ */

const Employees = () => {
  const dispatch = useAppDispatch();
  // Clear any lingering auth errors when entering HR Employees page
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);
  const [employees, setEmployees] =
    useState<Employee[]>([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [open, setOpen] =
    useState(false);

  const [editingId, setEditingId] =
    useState<string | null>(null);

  const [form, setForm] =
    useState<EmployeeForm>(initialForm);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  /* ==========================================================
     LOAD EMPLOYEES
  ========================================================== */

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        const response =
          await getEmployees();

        if (!mounted) {
          return;
        }

        setEmployees(
          response.data?.data || []
        );
      } catch (error: unknown) {
        if (!mounted) {
          return;
        }

        console.error(
          "Failed to load employees:",
          error
        );

        setError(
          getErrorMessage(
            error,
            "Failed to load employees"
          )
        );
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    void load();

    return () => {
      mounted = false;
    };
  }, []);

  /* ==========================================================
     RELOAD EMPLOYEES
  ========================================================== */

  const reloadEmployees = async () => {
    try {
      const response =
        await getEmployees();

      setEmployees(
        response.data?.data || []
      );
    } catch (error: unknown) {
      console.error(
        "Failed to reload employees:",
        error
      );

      setError(
        getErrorMessage(
          error,
          "Failed to reload employees"
        )
      );
    }
  };

  /* ==========================================================
     ADD EMPLOYEE
  ========================================================== */

  const handleAdd = () => {
    setEditingId(null);

    setForm({
      ...initialForm,
    });

    setError("");

    setOpen(true);
  };

  /* ==========================================================
     EDIT EMPLOYEE
  ========================================================== */

  const handleEdit = (
    employee: Employee
  ) => {
    if (!employee._id) {
      setError(
        "Employee ID is missing"
      );

      return;
    }

    let joiningDate = "";

    if (employee.joiningDate) {
      const date = new Date(
        employee.joiningDate
      );

      if (!Number.isNaN(date.getTime())) {
        joiningDate = date
          .toISOString()
          .split("T")[0];
      }
    }

    setEditingId(employee._id);

    setForm({
      firstName:
        employee.firstName || "",

      lastName:
        employee.lastName || "",

      email:
        employee.email || "",

      phone:
        employee.phone || "",

      department:
        employee.department || "",

      designation:
        employee.designation || "",

      joiningDate,

      basicSalary:
        employee.basicSalary !== undefined &&
        employee.basicSalary !== null
          ? String(
              employee.basicSalary
            )
          : "",

      status:
        employee.status || "ACTIVE",
    });

    setError("");

    setOpen(true);
  };

  /* ==========================================================
     CLOSE DIALOG
  ========================================================== */

  const handleClose = () => {
    if (saving) {
      return;
    }

    setOpen(false);

    setEditingId(null);

    setForm({
      ...initialForm,
    });
  };

  /* ==========================================================
     FORM CHANGE
  ========================================================== */

  const handleChange = (
    field: keyof EmployeeForm,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  /* ==========================================================
     VALIDATE
  ========================================================== */

  const validateForm = (): boolean => {
    if (!form.firstName.trim()) {
      setError(
        "First name is required"
      );

      return false;
    }

    if (!form.lastName.trim()) {
      setError(
        "Last name is required"
      );

      return false;
    }

    if (!form.email.trim()) {
      setError(
        "Email is required"
      );

      return false;
    }

    if (!form.department.trim()) {
      setError(
        "Department is required"
      );

      return false;
    }

    if (!form.designation.trim()) {
      setError(
        "Designation is required"
      );

      return false;
    }

    if (!form.joiningDate) {
      setError(
        "Joining date is required"
      );

      return false;
    }

    return true;
  };

  /* ==========================================================
     SUBMIT
  ========================================================== */

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      setSaving(true);

      setError("");

      const employeeData = {
        firstName:
          form.firstName.trim(),

        lastName:
          form.lastName.trim(),

        email:
          form.email.trim(),

        phone:
          form.phone.trim(),

        department:
          form.department.trim(),

        designation:
          form.designation.trim(),

        joiningDate:
          form.joiningDate,

        basicSalary:
          form.basicSalary
            ? Number(
                form.basicSalary
              )
            : undefined,

        status:
          form.status,
      };

      /* ======================================================
         UPDATE
      ====================================================== */

      if (editingId) {
        await updateEmployee(
          editingId,
          employeeData
        );

        setSuccess(
          "Employee updated successfully"
        );
      }

      /* ======================================================
         CREATE
      ====================================================== */

      else {
        const employeeCode =
          `EMP-${Date.now()}`;

        await createEmployee({
          employeeCode,

          ...employeeData,
        });

        setSuccess(
          "Employee created successfully"
        );
      }

      setOpen(false);

      setEditingId(null);

      setForm({
        ...initialForm,
      });

      await reloadEmployees();
    } catch (error: unknown) {
      console.error(
        "Employee save failed:",
        error
      );

      setError(
        getErrorMessage(
          error,
          "Failed to save employee"
        )
      );
    } finally {
      setSaving(false);
    }
  };

  /* ==========================================================
     SEARCH
  ========================================================== */

  const filteredEmployees =
    useMemo(() => {
      const value = search
        .trim()
        .toLowerCase();

      if (!value) {
        return employees;
      }

      return employees.filter(
        (employee) => {
          const fullName =
            `${employee.firstName} ${employee.lastName}`
              .toLowerCase();

          return (
            fullName.includes(value) ||
            employee.email
              ?.toLowerCase()
              .includes(value) ||
            employee.employeeCode
              ?.toLowerCase()
              .includes(value) ||
            employee.department
              ?.toLowerCase()
              .includes(value) ||
            employee.designation
              ?.toLowerCase()
              .includes(value)
          );
        }
      );
    }, [employees, search]);

  /* ==========================================================
     STATUS COLOR
  ========================================================== */

  const getStatusColor = (
    status: Employee["status"]
  ) => {
    switch (status) {
      case "ACTIVE":
        return "success";

      case "INACTIVE":
        return "warning";

      case "TERMINATED":
        return "error";

      default:
        return "default";
    }
  };

  /* ==========================================================
     FORMAT DATE
  ========================================================== */

  const formatDate = (
    value: string | Date
  ) => {
    if (!value) {
      return "-";
    }

    const date = new Date(value);

    if (
      Number.isNaN(
        date.getTime()
      )
    ) {
      return "-";
    }

    return date.toLocaleDateString();
  };

  /* ==========================================================
     UI
  ========================================================== */

  return (
    <Box>
      {/* ======================================================
          HEADER
      ====================================================== */}

      <Box
        sx={{
          display: "flex",

          justifyContent:
            "space-between",

          alignItems: "center",

          mb: 3,

          gap: 2,

          flexWrap: "wrap",
        }}
      >
        <Box>
          <Typography
            variant="h4"
            component="h1"
            sx={{
              fontWeight: 700,
            }}
          >
            Employees
          </Typography>

          <Typography
            variant="body2"
            component="p"
            color="text.secondary"
            sx={{
              mt: 0.5,
            }}
          >
            Manage your
            organization's employees
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAdd}
        >
          Add Employee
        </Button>
      </Box>

      {/* ======================================================
          EMPLOYEE CARD
      ====================================================== */}

      <Card>
        <CardContent>
          {/* ==================================================
              SEARCH
          ================================================== */}

          <TextField
            fullWidth
            placeholder="Search employee..."
            value={search}
            onChange={(event) =>
              setSearch(
                event.target.value
              )
            }
            sx={{
              mb: 3,
            }}
          />

          {/* ==================================================
              LOADING
          ================================================== */}

          {loading ? (
            <Box
              sx={{
                display: "flex",

                justifyContent:
                  "center",

                alignItems: "center",

                py: 6,
              }}
            >
              <CircularProgress />
            </Box>
          ) : filteredEmployees.length ===
            0 ? (
            /* ==================================================
               EMPTY
            ================================================== */

            <Box
              sx={{
                textAlign: "center",

                py: 6,
              }}
            >
              <Typography
                variant="h6"
                component="h2"
                color="text.secondary"
              >
                No employees found
              </Typography>

              <Typography
                variant="body2"
                component="p"
                color="text.secondary"
                sx={{
                  mt: 1,
                }}
              >
                {search
                  ? "Try changing your search"
                  : "Add your first employee"}
              </Typography>
            </Box>
          ) : (
            /* ==================================================
               TABLE
            ================================================== */

            <TableContainer
              component={Paper}
              variant="outlined"
            >
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>
                      <Typography
                        component="span"
                        sx={{
                          fontWeight: 700,
                        }}
                      >
                        ID
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography
                        component="span"
                        sx={{
                          fontWeight: 700,
                        }}
                      >
                        Name
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography
                        component="span"
                        sx={{
                          fontWeight: 700,
                        }}
                      >
                        Email
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography
                        component="span"
                        sx={{
                          fontWeight: 700,
                        }}
                      >
                        Department
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography
                        component="span"
                        sx={{
                          fontWeight: 700,
                        }}
                      >
                        Designation
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography
                        component="span"
                        sx={{
                          fontWeight: 700,
                        }}
                      >
                        Joining Date
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography
                        component="span"
                        sx={{
                          fontWeight: 700,
                        }}
                      >
                        Status
                      </Typography>
                    </TableCell>

                    <TableCell align="center">
                      <Typography
                        component="span"
                        sx={{
                          fontWeight: 700,
                        }}
                      >
                        Actions
                      </Typography>
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {filteredEmployees.map(
                    (employee) => (
                      <TableRow
                        key={
                          employee._id ||
                          employee.employeeCode
                        }
                        hover
                      >
                        {/* ID */}

                        <TableCell>
                          {employee.employeeCode}
                        </TableCell>

                        {/* NAME */}

                        <TableCell>
                          <Typography
                            component="span"
                            sx={{
                              fontWeight: 600,
                            }}
                          >
                            {
                              employee.firstName
                            }{" "}
                            {
                              employee.lastName
                            }
                          </Typography>
                        </TableCell>

                        {/* EMAIL */}

                        <TableCell>
                          {employee.email}
                        </TableCell>

                        {/* DEPARTMENT */}

                        <TableCell>
                          {employee.department ||
                            "-"}
                        </TableCell>

                        {/* DESIGNATION */}

                        <TableCell>
                          {employee.designation ||
                            "-"}
                        </TableCell>

                        {/* JOINING DATE */}

                        <TableCell>
                          {formatDate(
                            employee.joiningDate
                          )}
                        </TableCell>

                        {/* STATUS */}

                        <TableCell>
                          <Chip
                            label={
                              employee.status
                            }
                            color={getStatusColor(
                              employee.status
                            )}
                            size="small"
                          />
                        </TableCell>

                        {/* ACTION */}

                        <TableCell align="center">
                          <Button
                            variant="outlined"
                            size="small"
                            startIcon={
                              <EditIcon />
                            }
                            onClick={() =>
                              handleEdit(
                                employee
                              )
                            }
                          >
                            Edit
                          </Button>
                        </TableCell>
                      </TableRow>
                    )
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      {/* ======================================================
          ADD / EDIT DIALOG
      ====================================================== */}

      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="md"
      >
        <DialogTitle>
          {editingId
            ? "Edit Employee"
            : "Add Employee"}
        </DialogTitle>

        <DialogContent dividers>
          <Box
            sx={{
              display: "grid",

              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
              },

              gap: 2,

              pt: 1,
            }}
          >
            {/* FIRST NAME */}

            <TextField
              label="First Name"
              required
              fullWidth
              value={form.firstName}
              onChange={(event) =>
                handleChange(
                  "firstName",
                  event.target.value
                )
              }
            />

            {/* LAST NAME */}

            <TextField
              label="Last Name"
              required
              fullWidth
              value={form.lastName}
              onChange={(event) =>
                handleChange(
                  "lastName",
                  event.target.value
                )
              }
            />

            {/* EMAIL */}

            <TextField
              label="Email"
              type="email"
              required
              fullWidth
              value={form.email}
              onChange={(event) =>
                handleChange(
                  "email",
                  event.target.value
                )
              }
            />

            {/* PHONE */}

            <TextField
              label="Phone"
              fullWidth
              value={form.phone}
              onChange={(event) =>
                handleChange(
                  "phone",
                  event.target.value
                )
              }
            />

            {/* DEPARTMENT */}

            <TextField
              label="Department"
              required
              fullWidth
              value={form.department}
              onChange={(event) =>
                handleChange(
                  "department",
                  event.target.value
                )
              }
            />

            {/* DESIGNATION */}

            <TextField
              label="Designation"
              required
              fullWidth
              value={form.designation}
              onChange={(event) =>
                handleChange(
                  "designation",
                  event.target.value
                )
              }
            />

            {/* JOINING DATE */}

            <TextField
              label="Joining Date"
              type="date"
              required
              fullWidth
              value={form.joiningDate}
              onChange={(event) =>
                handleChange(
                  "joiningDate",
                  event.target.value
                )
              }
            />

            {/* BASIC SALARY */}

            <TextField
              label="Basic Salary"
              type="number"
              fullWidth
              value={form.basicSalary}
              onChange={(event) =>
                handleChange(
                  "basicSalary",
                  event.target.value
                )
              }
            />

            {/* STATUS */}

            <FormControl fullWidth>
              <InputLabel>
                Status
              </InputLabel>

              <Select
                value={form.status}
                label="Status"
                onChange={(event) =>
                  handleChange(
                    "status",
                    event.target.value
                  )
                }
              >
                <MenuItem value="ACTIVE">
                  Active
                </MenuItem>

                <MenuItem value="INACTIVE">
                  Inactive
                </MenuItem>

                <MenuItem value="TERMINATED">
                  Terminated
                </MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>

        {/* ==================================================
            ACTIONS
        ================================================== */}

        <DialogActions>
          <Button
            onClick={handleClose}
            disabled={saving}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={saving}
          >
            {saving ? (
              <CircularProgress
                size={22}
                color="inherit"
              />
            ) : editingId ? (
              "Update Employee"
            ) : (
              "Save Employee"
            )}
          </Button>
        </DialogActions>
      </Dialog>

      {/* ======================================================
          ERROR SNACKBAR
      ====================================================== */}

      <Snackbar
        open={Boolean(error)}
        autoHideDuration={5000}
        onClose={() => setError("")}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
      >
        <Alert
          severity="error"
          onClose={() => setError("")}
          sx={{
            width: "100%",
          }}
        >
          {error}
        </Alert>
      </Snackbar>

      {/* ======================================================
          SUCCESS SNACKBAR
      ====================================================== */}

      <Snackbar
        open={Boolean(success)}
        autoHideDuration={3000}
        onClose={() => setSuccess("")}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
      >
        <Alert
          severity="success"
          onClose={() => setSuccess("")}
          sx={{
            width: "100%",
          }}
        >
          {success}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Employees;