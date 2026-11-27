import {
  useCallback,
  useEffect,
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
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import {
  Delete,
  Edit,
  Refresh,
} from "@mui/icons-material";

import api from "../../services/api";

/* =====================================================
   TYPES
===================================================== */

interface ProjectManager {
  _id?: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  employeeName?: string;
  email?: string;
}

interface Employee {
  _id: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  employeeName?: string;
  email?: string;
}

type ProjectStatus =
  | "PLANNING"
  | "ACTIVE"
  | "ON_HOLD"
  | "COMPLETED"
  | "CANCELLED";

interface Project {
  _id: string;
  name: string;
  code?: string;
  description?: string;

  managerId?:
    | ProjectManager
    | string
    | null;

  startDate?: string;
  endDate?: string;
  budget?: number;
  status: ProjectStatus;
  progress?: number;
}

interface ProjectsResponse {
  success?: boolean;
  data?: Project[];
}

interface EditFormData {
  name: string;
  managerId: string;
  startDate: string;
  endDate: string;
  budget: string;
  status: ProjectStatus;
  description: string;
}

/* =====================================================
   HELPERS
===================================================== */

const formatDate = (
  value?: string
): string => {
  if (!value) {
    return "-";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "-";
  }

  return date.toLocaleDateString();
};

const getManagerName = (
  manager?: Project["managerId"]
): string => {
  if (!manager) {
    return "Not assigned";
  }

  if (typeof manager === "string") {
    return "Assigned";
  }

  if (manager.employeeName) {
    return manager.employeeName;
  }

  if (manager.name) {
    return manager.name;
  }

  if (
    manager.firstName ||
    manager.lastName
  ) {
    return [
      manager.firstName,
      manager.lastName,
    ]
      .filter(Boolean)
      .join(" ");
  }

  return manager.email || "Unknown";
};

const getManagerId = (
  manager?: Project["managerId"]
): string => {
  if (!manager) {
    return "";
  }

  if (typeof manager === "string") {
    return manager;
  }

  return manager._id || "";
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

const getStatusLabel = (
  status: ProjectStatus
): string => {
  switch (status) {
    case "ACTIVE":
      return "In Progress";

    case "COMPLETED":
      return "Completed";

    case "ON_HOLD":
      return "On Hold";

    case "CANCELLED":
      return "Cancelled";

    case "PLANNING":
    default:
      return "Planning";
  }
};

const getStatusColor = (
  status: ProjectStatus
):
  | "success"
  | "info"
  | "warning"
  | "error"
  | "default" => {
  switch (status) {
    case "COMPLETED":
      return "success";

    case "ACTIVE":
      return "info";

    case "CANCELLED":
      return "error";

    case "ON_HOLD":
      return "default";

    case "PLANNING":
    default:
      return "warning";
  }
};

const toInputDate = (
  value?: string
): string => {
  if (!value) {
    return "";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date
    .toISOString()
    .split("T")[0];
};

/* =====================================================
   COMPONENT
===================================================== */

const ProjectList = () => {
  const [projects, setProjects] =
    useState<Project[]>([]);

  const [employees, setEmployees] =
    useState<Employee[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [employeesLoading, setEmployeesLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const [success, setSuccess] =
    useState<string | null>(null);

  const [editingProject, setEditingProject] =
    useState<Project | null>(null);

  const [deleteProjectId, setDeleteProjectId] =
    useState<string | null>(null);

  const [saving, setSaving] =
    useState(false);

  const [editForm, setEditForm] =
    useState<EditFormData>({
      name: "",
      managerId: "",
      startDate: "",
      endDate: "",
      budget: "",
      status: "PLANNING",
      description: "",
    });

  /* =====================================================
     LOAD PROJECTS
  ===================================================== */

  const loadProjects =
    useCallback(async () => {
      try {
        setLoading(true);

        const response =
          await api.get("/projects");

        console.log(
          "Projects Response:",
          response.data
        );

        const responseData =
          response.data as
            | Project[]
            | ProjectsResponse;

        let data: Project[] = [];

        if (
          Array.isArray(responseData)
        ) {
          data = responseData;
        } else if (
          responseData &&
          Array.isArray(
            responseData.data
          )
        ) {
          data =
            responseData.data;
        }

        setProjects(data);
        setError(null);
      } catch (err: unknown) {
        console.error(
          "Failed to load projects:",
          err
        );

        setProjects([]);

        setError(
          "Failed to load projects."
        );
      } finally {
        setLoading(false);
      }
    }, []);

  /* =====================================================
     LOAD EMPLOYEES
  ===================================================== */

  const loadEmployees =
    useCallback(async () => {
      try {
        setEmployeesLoading(true);

        const response =
          await api.get("/hr/employees");

        console.log(
          "Employees API response:",
          response.data
        );

        const responseData =
          response.data;

        let data: Employee[] = [];

        /*
          Response:
          [
            { ...employee }
          ]
        */

        if (
          Array.isArray(responseData)
        ) {
          data = responseData;
        }

        /*
          Response:
          {
            data: [
              { ...employee }
            ]
          }
        */

        else if (
          Array.isArray(
            responseData?.data
          )
        ) {
          data =
            responseData.data;
        }

        /*
          Response:
          {
            employees: [
              { ...employee }
            ]
          }
        */

        else if (
          Array.isArray(
            responseData?.employees
          )
        ) {
          data =
            responseData.employees;
        }

        /*
          Response:
          {
            data: {
              employees: [...]
            }
          }
        */

        else if (
          Array.isArray(
            responseData?.data
              ?.employees
          )
        ) {
          data =
            responseData.data
              .employees;
        }

        console.log(
          "Employees loaded:",
          data
        );

        setEmployees(data);

        if (data.length === 0) {
          console.warn(
            "Employees API returned no employees."
          );
        }
      } catch (err: unknown) {
        console.error(
          "Failed to load employees:",
          err
        );

        setEmployees([]);

        if (
          typeof err === "object" &&
          err !== null &&
          "response" in err
        ) {
          const response =
            (
              err as {
                response?: {
                  status?: number;
                  data?: {
                    message?: string;
                  };
                };
              }
            ).response;

          console.error(
            "Employees API status:",
            response?.status
          );

          console.error(
            "Employees API error:",
            response?.data
          );

          const message =
            response?.data?.message;

          setError(
            typeof message === "string"
              ? message
              : "Unable to load employees for project manager."
          );
        } else {
          setError(
            "Unable to load employees for project manager."
          );
        }
      } finally {
        setEmployeesLoading(false);
      }
    }, []);

  /* =====================================================
     INITIAL LOAD
  ===================================================== */

  useEffect(() => {
    const timer =
      window.setTimeout(() => {
        void loadProjects();
        void loadEmployees();
      }, 0);

    return () => {
      window.clearTimeout(timer);
    };
  }, [
    loadProjects,
    loadEmployees,
  ]);

  /* =====================================================
     PROJECT CREATED EVENT
  ===================================================== */

  useEffect(() => {
    const handleProjectCreated =
      () => {
        void loadProjects();
      };

    window.addEventListener(
      "project-created",
      handleProjectCreated
    );

    return () => {
      window.removeEventListener(
        "project-created",
        handleProjectCreated
      );
    };
  }, [loadProjects]);

  /* =====================================================
     OPEN EDIT
  ===================================================== */

  const handleEdit = (
    project: Project
  ) => {
    setEditingProject(project);

    setEditForm({
      name:
        project.name || "",

      managerId:
        getManagerId(
          project.managerId
        ),

      startDate:
        toInputDate(
          project.startDate
        ),

      endDate:
        toInputDate(
          project.endDate
        ),

      budget: String(
        project.budget ?? 0
      ),

      status:
        project.status ||
        "PLANNING",

      description:
        project.description || "",
    });

    if (employees.length === 0) {
      void loadEmployees();
    }
  };

  /* =====================================================
     CLOSE EDIT
  ===================================================== */

  const handleCloseEdit =
    () => {
      if (saving) {
        return;
      }

      setEditingProject(null);
    };

  /* =====================================================
     FORM CHANGE
  ===================================================== */

  const handleEditChange = (
    field: keyof EditFormData,
    value: string
  ) => {
    setEditForm(
      (previous) => ({
        ...previous,
        [field]: value,
      })
    );
  };

  /* =====================================================
     UPDATE PROJECT
  ===================================================== */

  const handleUpdate =
    async () => {
      if (!editingProject) {
        return;
      }

      if (!editForm.name.trim()) {
        setError(
          "Project name is required."
        );
        return;
      }

      if (!editForm.startDate) {
        setError(
          "Start date is required."
        );
        return;
      }

      if (
        editForm.endDate &&
        editForm.endDate <
          editForm.startDate
      ) {
        setError(
          "End date cannot be before start date."
        );
        return;
      }

      const budget =
        Number(
          editForm.budget || 0
        );

      if (
        Number.isNaN(budget) ||
        budget < 0
      ) {
        setError(
          "Please enter a valid budget."
        );
        return;
      }

      try {
        setSaving(true);
        setError(null);

        const payload = {
          name:
            editForm.name.trim(),

          description:
            editForm.description.trim() ||
            undefined,

          startDate:
            editForm.startDate,

          endDate:
            editForm.endDate ||
            undefined,

          budget,

          status:
            editForm.status,

          managerId:
            editForm.managerId ||
            undefined,
        };

        console.log(
          "Updating project:",
          payload
        );

        await api.put(
          `/projects/${editingProject._id}`,
          payload
        );

        setSuccess(
          "Project updated successfully."
        );

        setEditingProject(null);

        await loadProjects();
      } catch (err: unknown) {
        console.error(
          "Failed to update project:",
          err
        );

        if (
          typeof err === "object" &&
          err !== null &&
          "response" in err
        ) {
          const response =
            (
              err as {
                response?: {
                  data?: {
                    message?: unknown;
                  };
                };
              }
            ).response;

          const message =
            response?.data?.message;

          setError(
            typeof message === "string"
              ? message
              : "Failed to update project."
          );
        } else {
          setError(
            "Failed to update project."
          );
        }
      } finally {
        setSaving(false);
      }
    };

  /* =====================================================
     DELETE PROJECT
  ===================================================== */

  const handleDelete =
    async () => {
      if (!deleteProjectId) {
        return;
      }

      try {
        setSaving(true);
        setError(null);

        await api.delete(
          `/projects/${deleteProjectId}`
        );

        setSuccess(
          "Project deleted successfully."
        );

        setDeleteProjectId(null);

        await loadProjects();
      } catch (err: unknown) {
        console.error(
          "Failed to delete project:",
          err
        );

        setError(
          "Failed to delete project."
        );
      } finally {
        setSaving(false);
      }
    };

  /* =====================================================
     LOADING
  ===================================================== */

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent:
            "center",
          alignItems: "center",
          mt: 8,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  /* =====================================================
     RENDER
  ===================================================== */

  return (
    <>
      <Card elevation={3}>
        <CardContent>

          {/* HEADER */}

          <Stack
            direction="row"
            sx={{
              mb: 3,
              justifyContent:
                "space-between",
              alignItems:
                "center",
            }}
          >
            <Typography
              variant="h5"
              sx={{
                fontWeight: 600,
              }}
            >
              Projects
            </Typography>

            <Button
              variant="outlined"
              startIcon={<Refresh />}
              onClick={() => {
                void loadProjects();
              }}
            >
              Refresh
            </Button>
          </Stack>

          {/* ERROR */}

          {error && (
            <Alert
              severity="error"
              sx={{ mb: 2 }}
              onClose={() =>
                setError(null)
              }
            >
              {error}
            </Alert>
          )}

          {/* SUCCESS */}

          {success && (
            <Alert
              severity="success"
              sx={{ mb: 2 }}
              onClose={() =>
                setSuccess(null)
              }
            >
              {success}
            </Alert>
          )}

          {/* PROJECT TABLE */}

          {projects.length === 0 ? (
            <Typography
              align="center"
              color="text.secondary"
              sx={{ py: 5 }}
            >
              No projects found.
            </Typography>
          ) : (
            <TableContainer
              component={Paper}
            >
              <Table>

                <TableHead>
                  <TableRow>

                    <TableCell>
                      Project
                    </TableCell>

                    <TableCell>
                      Manager
                    </TableCell>

                    <TableCell>
                      Start Date
                    </TableCell>

                    <TableCell>
                      End Date
                    </TableCell>

                    <TableCell>
                      Budget
                    </TableCell>

                    <TableCell>
                      Status
                    </TableCell>

                    <TableCell
                      align="right"
                    >
                      Actions
                    </TableCell>

                  </TableRow>
                </TableHead>

                <TableBody>
                  {projects.map(
                    (project) => (
                      <TableRow
                        key={
                          project._id
                        }
                        hover
                      >

                        {/* PROJECT */}

                        <TableCell>
                          <Typography
                            sx={{
                              fontWeight: 600,
                            }}
                          >
                            {project.name}
                          </Typography>

                          {project.code && (
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              {project.code}
                            </Typography>
                          )}
                        </TableCell>

                        {/* MANAGER */}

                        <TableCell>
                          {getManagerName(
                            project.managerId
                          )}
                        </TableCell>

                        {/* START DATE */}

                        <TableCell>
                          {formatDate(
                            project.startDate
                          )}
                        </TableCell>

                        {/* END DATE */}

                        <TableCell>
                          {formatDate(
                            project.endDate
                          )}
                        </TableCell>

                        {/* BUDGET */}

                        <TableCell>
                          ₹
                          {Number(
                            project.budget ??
                              0
                          ).toLocaleString(
                            "en-IN"
                          )}
                        </TableCell>

                        {/* STATUS */}

                        <TableCell>
                          <Chip
                            label={getStatusLabel(
                              project.status
                            )}
                            color={getStatusColor(
                              project.status
                            )}
                            size="small"
                          />
                        </TableCell>

                        {/* ACTIONS */}

                        <TableCell
                          align="right"
                        >
                          <Stack
                            direction="row"
                            spacing={1}
                            sx={{
                              justifyContent:
                                "flex-end",
                            }}
                          >

                            <IconButton
                              color="primary"
                              title="Edit Project"
                              onClick={() =>
                                handleEdit(
                                  project
                                )
                              }
                            >
                              <Edit />
                            </IconButton>

                            <IconButton
                              color="error"
                              title="Delete Project"
                              onClick={() =>
                                setDeleteProjectId(
                                  project._id
                                )
                              }
                            >
                              <Delete />
                            </IconButton>

                          </Stack>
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

      {/* =================================================
          EDIT PROJECT DIALOG
      ================================================= */}

      <Dialog
        open={Boolean(
          editingProject
        )}
        onClose={handleCloseEdit}
        fullWidth
        maxWidth="md"
      >

        <DialogTitle>
          Edit Project
        </DialogTitle>

        <DialogContent>

          <Stack
            spacing={2.5}
            sx={{ mt: 1 }}
          >

            {/* PROJECT NAME */}

            <TextField
              fullWidth
              required
              label="Project Name"
              value={
                editForm.name
              }
              onChange={(event) =>
                handleEditChange(
                  "name",
                  event.target.value
                )
              }
            />

            {/* PROJECT MANAGER */}

            <FormControl fullWidth>
              <InputLabel>
                Project Manager
              </InputLabel>

              <Select
                label="Project Manager"
                value={
                  editForm.managerId
                }
                onChange={(event) =>
                  handleEditChange(
                    "managerId",
                    event.target.value
                  )
                }
                disabled={
                  employeesLoading
                }
              >

                <MenuItem value="">
                  <em>
                    No Manager
                  </em>
                </MenuItem>

                {employees.map(
                  (employee) => (
                    <MenuItem
                      key={
                        employee._id
                      }
                      value={
                        employee._id
                      }
                    >
                      {getEmployeeName(
                        employee
                      )}
                    </MenuItem>
                  )
                )}

              </Select>
            </FormControl>

            {/* DATES */}

            <Stack
              direction={{
                xs: "column",
                sm: "row",
              }}
              spacing={2}
            >

              <TextField
                fullWidth
                required
                type="date"
                label="Start Date"
                value={
                  editForm.startDate
                }
                onChange={(event) =>
                  handleEditChange(
                    "startDate",
                    event.target.value
                  )
                }
                slotProps={{
                  inputLabel: {
                    shrink: true,
                  },
                }}
              />

              <TextField
                fullWidth
                type="date"
                label="End Date"
                value={
                  editForm.endDate
                }
                onChange={(event) =>
                  handleEditChange(
                    "endDate",
                    event.target.value
                  )
                }
                slotProps={{
                  inputLabel: {
                    shrink: true,
                  },
                }}
              />

            </Stack>

            {/* BUDGET + STATUS */}

            <Stack
              direction={{
                xs: "column",
                sm: "row",
              }}
              spacing={2}
            >

              <TextField
                fullWidth
                type="number"
                label="Budget"
                value={
                  editForm.budget
                }
                onChange={(event) =>
                  handleEditChange(
                    "budget",
                    event.target.value
                  )
                }
                slotProps={{
                  htmlInput: {
                    min: 0,
                  },
                }}
              />

              <FormControl fullWidth>
                <InputLabel>
                  Status
                </InputLabel>

                <Select
                  label="Status"
                  value={
                    editForm.status
                  }
                  onChange={(event) =>
                    handleEditChange(
                      "status",
                      event.target.value
                    )
                  }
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

                </Select>
              </FormControl>

            </Stack>

            {/* DESCRIPTION */}

            <TextField
              fullWidth
              multiline
              minRows={3}
              label="Description"
              value={
                editForm.description
              }
              onChange={(event) =>
                handleEditChange(
                  "description",
                  event.target.value
                )
              }
            />

          </Stack>

        </DialogContent>

        <DialogActions>

          <Button
            onClick={
              handleCloseEdit
            }
            disabled={saving}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={() => {
              void handleUpdate();
            }}
            disabled={saving}
          >
            {saving
              ? "Updating..."
              : "Update Project"}
          </Button>

        </DialogActions>

      </Dialog>

      {/* =================================================
          DELETE CONFIRMATION
      ================================================= */}

      <Dialog
        open={Boolean(
          deleteProjectId
        )}
        onClose={() =>
          setDeleteProjectId(
            null
          )
        }
        maxWidth="xs"
        fullWidth
      >

        <DialogTitle>
          Delete Project
        </DialogTitle>

        <DialogContent>
          <Typography>
            Are you sure you want to
            delete this project?
          </Typography>
        </DialogContent>

        <DialogActions>

          <Button
            onClick={() =>
              setDeleteProjectId(
                null
              )
            }
          >
            Cancel
          </Button>

          <Button
            color="error"
            variant="contained"
            onClick={() => {
              void handleDelete();
            }}
            disabled={saving}
          >
            Delete
          </Button>

        </DialogActions>

      </Dialog>
    </>
  );
};

export default ProjectList;