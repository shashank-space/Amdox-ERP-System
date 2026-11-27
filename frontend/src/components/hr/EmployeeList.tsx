import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  IconButton,
  InputAdornment,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";

import {
  useAppDispatch,
  useAppSelector,
} from "../../store/hooks";

import {
  fetchEmployees,
  deleteEmployee,
  selectEmployees,
} from "../../store/slices/hrSlice";

const EmployeeList = () => {
  const dispatch = useAppDispatch();

  const employees = useAppSelector(selectEmployees);

  const { loading, error } = useAppSelector(
    (state) => state.hr
  );

  const [search, setSearch] = useState("");

  const [page, setPage] = useState(0);

  const [rowsPerPage, setRowsPerPage] =
    useState(10);

  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);

  const filteredEmployees = employees.filter(
    (employee) =>
      `${employee.firstName} ${employee.lastName}`
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 8,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ mt: 4 }}>
        <Typography color="error">
          {error}
        </Typography>
      </Box>
    );
  }

  return (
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
          <Typography
            variant="h5"
            sx={{
              fontWeight: 600,
            }}
          >
            Employees
          </Typography>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
          >
            Add Employee
          </Button>
        </Box>

        <TextField
          fullWidth
          placeholder="Search Employee"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            },
          }}
          sx={{
            mb: 3,
          }}
        />

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Department</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="center">
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredEmployees
                .slice(
                  page * rowsPerPage,
                  page * rowsPerPage +
                    rowsPerPage
                )
                .map((employee) => (
                  <TableRow
                    key={employee._id}
                  >
                    <TableCell>
                      {employee.firstName}{" "}
                      {employee.lastName}
                    </TableCell>

                    <TableCell>
                      {employee.email}
                    </TableCell>

                    <TableCell>
                      {employee.departmentId}
                    </TableCell>

                    <TableCell>
                      {employee.designation}
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={employee.status}
                        color={
                          employee.status === "active"
                            ? "success"
                            : employee.status === "inactive"
                            ? "default"
                            : "error"
                        }
                        size="small"
                      />
                    </TableCell>

                    <TableCell align="center">
                      <IconButton
                        color="primary"
                      >
                        <EditIcon />
                      </IconButton>

                      <IconButton
                        color="error"
                        onClick={() =>
                          dispatch(
                            deleteEmployee(
                              employee._id
                            )
                          )
                        }
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={
            filteredEmployees.length
          }
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={(
            _,
            newPage
          ) => setPage(newPage)}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(
              Number(e.target.value)
            );
            setPage(0);
          }}
        />
      </CardContent>
    </Card>
  );
};

export default EmployeeList;