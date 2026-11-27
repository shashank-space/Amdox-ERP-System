import { useEffect, useState } from "react";

import {
  Add,
  Delete,
  Edit,
  Dashboard as DashboardIcon,
  Refresh,
} from "@mui/icons-material";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../store/hooks";

import {
  createDashboard,
  deleteDashboard,
  fetchDashboards,
  updateDashboard,
} from "../../store/slices/dashboardSlice";


const DashboardBuilder = () => {
  const dispatch = useAppDispatch();

  const {
    dashboards,
    loading,
    error,
  } = useAppSelector((state) => state.dashboard);

  const [openDialog, setOpenDialog] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);

  const [name, setName] = useState("");

  const [description, setDescription] = useState("");

  const [actionLoading, setActionLoading] = useState(false);


  useEffect(() => {
    dispatch(fetchDashboards());
  }, [dispatch]);


  const handleOpenCreate = () => {
    setEditingId(null);
    setName("");
    setDescription("");
    setOpenDialog(true);
  };


  const handleOpenEdit = (
    id: string,
    dashboardName: string,
    dashboardDescription?: string
  ) => {
    setEditingId(id);
    setName(dashboardName);
    setDescription(dashboardDescription ?? "");
    setOpenDialog(true);
  };


  const handleCloseDialog = () => {
    if (actionLoading) return;

    setOpenDialog(false);
    setEditingId(null);
    setName("");
    setDescription("");
  };


  const handleSave = async () => {
    if (!name.trim()) {
      return;
    }

    setActionLoading(true);

    try {
      if (editingId) {
        await dispatch(
          updateDashboard({
            id: editingId,
            data: {
              name: name.trim(),
              description: description.trim(),
            },
          })
        ).unwrap();
      } else {
        await dispatch(
          createDashboard({
            name: name.trim(),
            description: description.trim(),
            isDefault: dashboards.length === 0,
            widgets: [],
          })
        ).unwrap();
      }

      handleCloseDialog();
    } catch (err) {
      console.error("Dashboard save failed:", err);
    } finally {
      setActionLoading(false);
    }
  };


  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this dashboard?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await dispatch(deleteDashboard(id)).unwrap();
    } catch (err) {
      console.error("Dashboard delete failed:", err);
    }
  };


  const handleRefresh = () => {
    dispatch(fetchDashboards());
  };


  return (
    <Box sx={{ width: "100%" }}>

      {/* HEADER */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: {
            xs: "flex-start",
            sm: "center",
          },
          flexDirection: {
            xs: "column",
            sm: "row",
          },
          gap: 2,
          mb: 3,
        }}
      >

        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
            }}
          >
            Dashboard Builder
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 0.5 }}
          >
            Create and manage your ERP dashboards
          </Typography>
        </Box>


        <Stack
          direction="row"
          spacing={1}
        >

          <Tooltip title="Refresh dashboards">

            <IconButton
              onClick={handleRefresh}
              disabled={loading}
            >
              <Refresh />
            </IconButton>

          </Tooltip>


          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleOpenCreate}
          >
            Add Dashboard
          </Button>

        </Stack>

      </Box>


      {/* ERROR */}
      {error && (
        <Alert
          severity="error"
          sx={{ mb: 3 }}
        >
          {error}
        </Alert>
      )}


      {/* LOADING */}
      {loading && dashboards.length === 0 ? (

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            py: 8,
          }}
        >
          <CircularProgress />
        </Box>

      ) : dashboards.length === 0 ? (

        /* EMPTY STATE */
        <Card>

          <CardContent
            sx={{
              textAlign: "center",
              py: 8,
            }}
          >

            <DashboardIcon
              sx={{
                fontSize: 70,
                color: "text.secondary",
                mb: 2,
              }}
            />

            <Typography
              variant="h6"
              sx={{ mb: 1 }}
            >
              No dashboards yet
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 3 }}
            >
              Create your first dashboard to get started.
            </Typography>

            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleOpenCreate}
            >
              Create Dashboard
            </Button>

          </CardContent>

        </Card>

      ) : (

        /* DASHBOARD LIST */
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
            },
            gap: 3,
          }}
        >

          {dashboards.map((dashboard) => (

            <Card
              key={dashboard._id}
              sx={{
                height: "100%",
                borderRadius: 3,
                transition: "0.2s",
                "&:hover": {
                  transform: "translateY(-3px)",
                  boxShadow: 5,
                },
              }}
            >

              <CardContent>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >

                    <DashboardIcon />

                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 600,
                      }}
                    >
                      {dashboard.name}
                    </Typography>

                  </Box>


                  <Stack
                    direction="row"
                    spacing={0.5}
                  >

                    <Tooltip title="Edit">

                      <IconButton
                        size="small"
                        onClick={() =>
                          handleOpenEdit(
                            dashboard._id,
                            dashboard.name,
                            dashboard.description
                          )
                        }
                      >
                        <Edit fontSize="small" />
                      </IconButton>

                    </Tooltip>


                    <Tooltip title="Delete">

                      <IconButton
                        size="small"
                        color="error"
                        onClick={() =>
                          handleDelete(dashboard._id)
                        }
                      >
                        <Delete fontSize="small" />
                      </IconButton>

                    </Tooltip>

                  </Stack>

                </Box>


                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mt: 2,
                    minHeight: 40,
                  }}
                >
                  {dashboard.description ||
                    "No description provided."}
                </Typography>


                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mt: 3,
                  }}
                >

                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    Widgets:{" "}
                    {dashboard.widgets?.length ?? 0}
                  </Typography>


                  {dashboard.isDefault && (

                    <Typography
                      variant="caption"
                      sx={{
                        px: 1.5,
                        py: 0.5,
                        borderRadius: 2,
                        backgroundColor: "success.light",
                        color: "success.dark",
                        fontWeight: 600,
                      }}
                    >
                      Default
                    </Typography>

                  )}

                </Box>

              </CardContent>

            </Card>

          ))}

        </Box>

      )}


      {/* CREATE / EDIT DIALOG */}
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        fullWidth
        maxWidth="sm"
      >

        <DialogTitle>
          {editingId
            ? "Edit Dashboard"
            : "Create Dashboard"}
        </DialogTitle>


        <DialogContent>

          <TextField
            fullWidth
            label="Dashboard Name"
            value={name}
            onChange={(event) =>
              setName(event.target.value)
            }
            margin="normal"
            required
            autoFocus
          />


          <TextField
            fullWidth
            label="Description"
            value={description}
            onChange={(event) =>
              setDescription(event.target.value)
            }
            margin="normal"
            multiline
            rows={3}
          />

        </DialogContent>


        <DialogActions>

          <Button
            onClick={handleCloseDialog}
            disabled={actionLoading}
          >
            Cancel
          </Button>


          <Button
            variant="contained"
            onClick={handleSave}
            disabled={
              actionLoading ||
              !name.trim()
            }
          >

            {actionLoading ? (
              <CircularProgress size={22} />
            ) : editingId ? (
              "Update"
            ) : (
              "Create"
            )}

          </Button>

        </DialogActions>

      </Dialog>

    </Box>
  );
};


export default DashboardBuilder;