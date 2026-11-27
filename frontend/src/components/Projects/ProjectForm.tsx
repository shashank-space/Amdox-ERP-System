import {
  useEffect,
  useState,
} from "react";

import {
  Alert,
  Autocomplete,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Grid,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import api from "../../services/api";

interface Employee {
  _id: string;
  firstName?: string;
  lastName?: string;
  name?: string;
  employeeName?: string;
  email?: string;
}

type ProjectStatus =
  | "PLANNING"
  | "ACTIVE"
  | "ON_HOLD"
  | "COMPLETED"
  | "CANCELLED";

interface ProjectFormData {
  name: string;
  managerId: string;
  startDate: string;
  endDate: string;
  budget: string;
  status: ProjectStatus;
  description: string;
}

const initialFormData: ProjectFormData = {
  name: "",
  managerId: "",
  startDate: "",
  endDate: "",
  budget: "",
  status: "PLANNING",
  description: "",
};

const generateProjectCode = (): string => {
  const random = Math.random()
    .toString(36)
    .substring(2, 8)
    .toUpperCase();

  const date = new Date()
    .toISOString()
    .slice(0, 10)
    .replace(/-/g, "");

  return `PRJ-${date}-${random}`;
};

const getEmployeeName = (
  employee: Employee
): string => {
  if (employee.employeeName) {
    return employee.employeeName;
  }

  if (employee.name) {
    return employee.name;
  }

  const fullName = [
    employee.firstName,
    employee.lastName,
  ]
    .filter(Boolean)
    .join(" ")
    .trim();

  if (fullName) {
    return fullName;
  }

  return employee.email || "Unnamed Employee";
};

const ProjectForm = () => {
  const [formData, setFormData] =
    useState<ProjectFormData>(
      initialFormData
    );

  const [employees, setEmployees] =
    useState<Employee[]>([]);

  const [employeesLoading, setEmployeesLoading] =
    useState<boolean>(true);

  const [saving, setSaving] =
    useState<boolean>(false);

  const [error, setError] =
    useState<string | null>(null);

  const [success, setSuccess] =
    useState<string | null>(null);

  /*
   * Load employees
   */
  useEffect(() => {
    let isMounted = true;

    const loadEmployees = async (): Promise<void> => {
      try {
        setEmployeesLoading(true);

        const response =
          await api.get("/hr/employees");

        console.log(
          "Employees API response:",
          response.data
        );

        const data =
          response.data?.data;

        if (!isMounted) {
          return;
        }

        if (Array.isArray(data)) {
          console.log(
            "Employees loaded:",
            data
          );

          setEmployees(data);
        } else {
          console.warn(
            "Employee data is not an array:",
            data
          );

          setEmployees([]);
        }
      } catch (error) {
        console.error(
          "Failed to load employees:",
          error
        );

        if (!isMounted) {
          return;
        }

        setEmployees([]);

        setError(
          "Unable to load employees for project manager."
        );
      } finally {
        if (isMounted) {
          setEmployeesLoading(false);
        }
      }
    };

    void loadEmployees();

    return () => {
      isMounted = false;
    };
  }, []);

  /*
   * Handle normal form fields
   */
  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    const {
      name,
      value,
    } = event.target;

    setFormData(
      (previous) => ({
        ...previous,
        [name]: value,
      })
    );

    setError(null);
    setSuccess(null);
  };

  /*
   * Handle project manager selection
   */
  const handleManagerChange = (
    employee: Employee | null
  ) => {
    setFormData(
      (previous) => ({
        ...previous,
        managerId:
          employee?._id || "",
      })
    );

    setError(null);
    setSuccess(null);
  };

  /*
   * Submit project
   */
  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError(null);
    setSuccess(null);

    const name =
      formData.name.trim();

    /*
     * Project name validation
     */
    if (!name) {
      setError(
        "Project name is required."
      );
      return;
    }

    /*
     * Start date validation
     */
    if (!formData.startDate) {
      setError(
        "Start date is required."
      );
      return;
    }

    /*
     * End date validation
     */
    if (
      formData.endDate &&
      formData.endDate <
        formData.startDate
    ) {
      setError(
        "End date cannot be before the start date."
      );
      return;
    }

    /*
     * Budget validation
     */
    const budget =
      Number(formData.budget || 0);

    if (
      Number.isNaN(budget) ||
      budget < 0
    ) {
      setError(
        "Please enter a valid budget."
      );
      return;
    }

    /*
     * Manager is optional
     */
    const managerId =
      formData.managerId || undefined;

    setSaving(true);

    try {
      const payload = {
        name,

        code: generateProjectCode(),

        description:
          formData.description.trim() ||
          undefined,

        startDate:
          formData.startDate,

        endDate:
          formData.endDate || undefined,

        budget,

        status:
          formData.status,

        managerId,

        progress: 0,
      };

      console.log(
        "Creating project:",
        payload
      );

      await api.post(
        "/projects",
        payload
      );

      setSuccess(
        "Project created successfully."
      );

      /*
       * Reset form
       */
      setFormData({
        ...initialFormData,
      });

      /*
       * Notify ProjectList
       */
      window.dispatchEvent(
        new Event(
          "project-created"
        )
      );
    } catch (error: unknown) {
      console.error(
        "Failed to create project:",
        error
      );

      if (
        typeof error === "object" &&
        error !== null &&
        "response" in error
      ) {
        const response =
          (
            error as {
              response?: {
                data?: {
                  message?: unknown;
                };
              };
            }
          ).response;

        const message =
          response?.data?.message;

        if (
          typeof message === "string"
        ) {
          setError(message);
        } else {
          setError(
            "Failed to create project."
          );
        }
      } else if (
        error instanceof Error
      ) {
        setError(error.message);
      } else {
        setError(
          "Failed to create project."
        );
      }
    } finally {
      setSaving(false);
    }
  };

  /*
   * Current selected manager
   */
  const selectedManager =
    employees.find(
      (employee) =>
        employee._id ===
        formData.managerId
    ) || null;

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
          Create Project
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
        >
          <Grid
            container
            spacing={3}
          >
            {/* PROJECT NAME */}
            <Grid
              size={{
                xs: 12,
                md: 6,
              }}
            >
              <TextField
                fullWidth
                required
                label="Project Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                disabled={saving}
              />
            </Grid>

            {/* PROJECT MANAGER */}
            <Grid
              size={{
                xs: 12,
                md: 6,
              }}
            >
              <Autocomplete<Employee>
                fullWidth
                options={employees}
                value={selectedManager}
                loading={employeesLoading}
                disabled={
                  employeesLoading ||
                  saving
                }
                onChange={(
                  _event,
                  value
                ) => {
                  handleManagerChange(
                    value
                  );
                }}
                getOptionLabel={(
                  employee
                ) =>
                  getEmployeeName(
                    employee
                  )
                }
                isOptionEqualToValue={(
                  option,
                  value
                ) =>
                  option._id ===
                  value._id
                }
                noOptionsText={
                  employeesLoading
                    ? "Loading employees..."
                    : "No employees found"
                }
                loadingText="Loading employees..."
                renderOption={(
                  props,
                  employee
                ) => (
                  <li
                    {...props}
                    key={
                      employee._id
                    }
                  >
                    <Box>
                      <Typography
                        variant="body1"
                        sx={{
                          fontWeight: 500,
                        }}
                      >
                        {getEmployeeName(
                          employee
                        )}
                      </Typography>

                      {employee.email && (
                        <Typography
                          variant="caption"
                          color="text.secondary"
                        >
                          {
                            employee.email
                          }
                        </Typography>
                      )}
                    </Box>
                  </li>
                )}
                renderInput={(
                  params
                ) => (
                  <TextField
                    {...params}
                    label="Project Manager"
                    placeholder={
                      employeesLoading
                        ? "Loading employees..."
                        : "Search employee"
                    }
                    helperText={
                      employeesLoading
                        ? "Loading employees..."
                        : employees.length ===
                          0
                        ? "No employees available"
                        : `${employees.length} employee${
                            employees.length !==
                            1
                              ? "s"
                              : ""
                          } available`
                    }
                  />
                )}
              />
            </Grid>

            {/* START DATE */}
            <Grid
              size={{
                xs: 12,
                md: 6,
              }}
            >
              <TextField
                fullWidth
                required
                type="date"
                label="Start Date"
                name="startDate"
                value={
                  formData.startDate
                }
                onChange={handleChange}
                disabled={saving}
                slotProps={{
                  inputLabel: {
                    shrink: true,
                  },
                }}
              />
            </Grid>

            {/* END DATE */}
            <Grid
              size={{
                xs: 12,
                md: 6,
              }}
            >
              <TextField
                fullWidth
                type="date"
                label="End Date"
                name="endDate"
                value={
                  formData.endDate
                }
                onChange={handleChange}
                disabled={saving}
                slotProps={{
                  inputLabel: {
                    shrink: true,
                  },
                }}
              />
            </Grid>

            {/* BUDGET */}
            <Grid
              size={{
                xs: 12,
                md: 6,
              }}
            >
              <TextField
                fullWidth
                type="number"
                label="Budget"
                name="budget"
                value={
                  formData.budget
                }
                onChange={handleChange}
                disabled={saving}
                slotProps={{
                  htmlInput: {
                    min: 0,
                  },
                }}
              />
            </Grid>

            {/* STATUS */}
            <Grid
              size={{
                xs: 12,
                md: 6,
              }}
            >
              <TextField
                select
                fullWidth
                label="Status"
                name="status"
                value={
                  formData.status
                }
                onChange={handleChange}
                disabled={saving}
              >
                <MenuItem value="PLANNING">
                  Planning
                </MenuItem>

                <MenuItem value="ACTIVE">
                  In Progress
                </MenuItem>

                <MenuItem value="ON_HOLD">
                  On Hold
                </MenuItem>

                <MenuItem value="COMPLETED">
                  Completed
                </MenuItem>

                <MenuItem value="CANCELLED">
                  Cancelled
                </MenuItem>
              </TextField>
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
                label="Description"
                name="description"
                value={
                  formData.description
                }
                onChange={handleChange}
                disabled={saving}
              />
            </Grid>

            {/* ERROR */}
            {error && (
              <Grid
                size={{
                  xs: 12,
                }}
              >
                <Alert
                  severity="error"
                  onClose={() =>
                    setError(null)
                  }
                >
                  {error}
                </Alert>
              </Grid>
            )}

            {/* SUCCESS */}
            {success && (
              <Grid
                size={{
                  xs: 12,
                }}
              >
                <Alert
                  severity="success"
                  onClose={() =>
                    setSuccess(null)
                  }
                >
                  {success}
                </Alert>
              </Grid>
            )}

            {/* SAVE BUTTON */}
            <Grid
              size={{
                xs: 12,
              }}
            >
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={saving}
                startIcon={
                  saving ? (
                    <CircularProgress
                      size={18}
                    />
                  ) : undefined
                }
              >
                {saving
                  ? "Saving..."
                  : "Save Project"}
              </Button>
            </Grid>
          </Grid>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProjectForm;