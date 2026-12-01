import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  Avatar,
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
  Grid,
  IconButton,
  MenuItem,
  Paper,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";

import {
  assignResource,
  deleteResource,
  getProjectResources,
  getProjects,
} from "../../services/projectService";
import { getEmployees } from "../../services/hrService";

interface PopulatedEmployee {
  _id?: string;
  firstName?: string;
  lastName?: string;
  designation?: string;
  email?: string;
}

interface PopulatedProject {
  _id?: string;
  name?: string;
  projectName?: string;
  code?: string;
}

interface ResourceItem {
  _id: string;
  employee?: string;
  employeeId?: string | PopulatedEmployee;
  role?: string;
  project?: string;
  projectId?: string | PopulatedProject;
  allocation?: number;
  allocationPercentage?: number;
  status?: string;
}

const getEmployeeName = (res: ResourceItem): string => {
  if (res.employee) return res.employee;
  if (res.employeeId && typeof res.employeeId === "object") {
    const full = `${res.employeeId.firstName ?? ""} ${res.employeeId.lastName ?? ""}`.trim();
    return full || res.employeeId.email || "Employee";
  }
  return typeof res.employeeId === "string" ? res.employeeId : "Employee";
};

const getRoleLabel = (res: ResourceItem): string => {
  if (res.role) return res.role;
  if (res.employeeId && typeof res.employeeId === "object") {
    return res.employeeId.designation || "Team Member";
  }
  return "Team Member";
};

const getProjectLabel = (res: ResourceItem): string => {
  if (res.project) return res.project;
  if (res.projectId && typeof res.projectId === "object") {
    return res.projectId.name || res.projectId.projectName || res.projectId.code || "-";
  }
  return typeof res.projectId === "string" ? res.projectId : "-";
};

const ResourceAllocation = ({ projectId = "" }: { projectId?: string }) => {
  const [resources, setResources] = useState<ResourceItem[]>([]);
  const [projects, setProjects] = useState<PopulatedProject[]>([]);
  const [employees, setEmployees] = useState<PopulatedEmployee[]>([]);
  const [loading, setLoading] = useState(true);

  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    projectId: projectId || "",
    employeeId: "",
    allocationPercentage: "100",
    startDate: new Date().toISOString().split("T")[0],
    endDate: "",
  });

  const loadData = async () => {
    try {
      const [resResp, projResp, empResp] = await Promise.allSettled([
        getProjectResources(projectId),
        getProjects(),
        getEmployees(),
      ]);

      if (resResp.status === "fulfilled") {
        setResources(
          Array.isArray(resResp.value.data)
            ? (resResp.value.data as ResourceItem[])
            : []
        );
      }

      if (projResp.status === "fulfilled") {
        setProjects(
          Array.isArray(projResp.value.data)
            ? (projResp.value.data as PopulatedProject[])
            : []
        );
      }

      if (empResp.status === "fulfilled") {
        const rawEmps = empResp.value.data?.data ?? empResp.value.data;
        setEmployees(Array.isArray(rawEmps) ? (rawEmps as PopulatedEmployee[]) : []);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const init = async () => {
      const [resResp, projResp, empResp] = await Promise.allSettled([
        getProjectResources(projectId),
        getProjects(),
        getEmployees(),
      ]);
      if (!active) return;

      if (resResp.status === "fulfilled") {
        setResources(
          Array.isArray(resResp.value.data)
            ? (resResp.value.data as ResourceItem[])
            : []
        );
      }
      if (projResp.status === "fulfilled") {
        setProjects(
          Array.isArray(projResp.value.data)
            ? (projResp.value.data as PopulatedProject[])
            : []
        );
      }
      if (empResp.status === "fulfilled") {
        const rawEmps = empResp.value.data?.data ?? empResp.value.data;
        setEmployees(Array.isArray(rawEmps) ? (rawEmps as PopulatedEmployee[]) : []);
      }
      setLoading(false);
    };

    void init();
    return () => {
      active = false;
    };
  }, [projectId]);

  const handleAssign = async () => {
    if (!form.projectId || !form.employeeId) {
      toast.error("Please select both a project and an employee");
      return;
    }

    try {
      setSaving(true);
      await assignResource({
        projectId: form.projectId,
        employeeId: form.employeeId,
        allocationPercentage: Number(form.allocationPercentage) || 100,
        startDate: form.startDate,
        endDate: form.endDate || undefined,
      });
      toast.success("Resource assigned");
      setOpen(false);
      await loadData();
    } catch (error) {
      console.error(error);
      toast.error("Failed to assign resource");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteResource(id);
      setResources((prev) => prev.filter((r) => r._id !== id));
      toast.success("Resource removed");
    } catch (error) {
      console.error(error);
      toast.error("Failed to remove resource");
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Card elevation={3}>
        <CardContent>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              Resource Allocation
            </Typography>

            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setOpen(true)}
            >
              Assign Resource
            </Button>
          </Box>

          {resources.length === 0 ? (
            <Paper variant="outlined" sx={{ p: 4, textAlign: "center" }}>
              <Typography color="text.secondary">
                No resources allocated yet. Click "Assign Resource" to allocate team members.
              </Typography>
            </Paper>
          ) : (
            <Grid container spacing={3}>
              {resources.map((resource) => {
                const empName = getEmployeeName(resource);
                const alloc =
                  resource.allocationPercentage ?? resource.allocation ?? 0;
                const statusLabel = resource.status || "Allocated";

                return (
                  <Grid key={resource._id} size={{ xs: 12, sm: 6, md: 4 }}>
                    <Card variant="outlined" sx={{ height: "100%" }}>
                      <CardContent>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            mb: 2,
                          }}
                        >
                          <Box sx={{ display: "flex", alignItems: "center" }}>
                            <Avatar sx={{ mr: 2, width: 52, height: 52 }}>
                              {empName.charAt(0).toUpperCase()}
                            </Avatar>
                            <Box>
                              <Typography variant="h6">{empName}</Typography>
                              <Typography variant="body2" color="text.secondary">
                                {getRoleLabel(resource)}
                              </Typography>
                            </Box>
                          </Box>

                          <Tooltip title="Remove Resource">
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => void handleDelete(resource._id)}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </Box>

                        <Typography sx={{ mb: 1 }}>
                          <strong>Project:</strong> {getProjectLabel(resource)}
                        </Typography>

                        <Typography sx={{ mb: 2 }}>
                          <strong>Allocation:</strong> {alloc}%
                        </Typography>

                        <Chip
                          label={statusLabel}
                          color={statusLabel === "Allocated" ? "success" : "default"}
                          size="small"
                        />
                      </CardContent>
                    </Card>
                  </Grid>
                );
              })}
            </Grid>
          )}
        </CardContent>
      </Card>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Assign Project Resource</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2 }}>
          <TextField
            select
            label="Project"
            value={form.projectId}
            onChange={(e) => setForm({ ...form, projectId: e.target.value })}
            fullWidth
            required
          >
            {projects.length === 0 ? (
              <MenuItem value="" disabled>
                No projects available
              </MenuItem>
            ) : (
              projects.map((p) => (
                <MenuItem key={p._id} value={p._id}>
                  {p.name || p.projectName || p.code}
                </MenuItem>
              ))
            )}
          </TextField>

          <TextField
            select
            label="Employee"
            value={form.employeeId}
            onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
            fullWidth
            required
          >
            {employees.length === 0 ? (
              <MenuItem value="" disabled>
                No employees available
              </MenuItem>
            ) : (
              employees.map((emp) => (
                <MenuItem key={emp._id} value={emp._id}>
                  {emp.firstName} {emp.lastName}
                </MenuItem>
              ))
            )}
          </TextField>

          <TextField
            label="Allocation (%)"
            type="number"
            value={form.allocationPercentage}
            onChange={(e) =>
              setForm({ ...form, allocationPercentage: e.target.value })
            }
            fullWidth
            slotProps={{ htmlInput: { min: 1, max: 100 } }}
          />

          <TextField
            label="Start Date"
            type="date"
            value={form.startDate}
            onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            fullWidth
            slotProps={{ inputLabel: { shrink: true } }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            disabled={saving}
            onClick={() => void handleAssign()}
          >
            {saving ? "Assigning..." : "Assign"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ResourceAllocation;
