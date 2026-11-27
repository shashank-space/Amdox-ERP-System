import { useEffect } from "react";

import {
  Box,
  Button,
  Grid,
  MenuItem,
  TextField,
} from "@mui/material";

import {
  Controller,
  useForm,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { z } from "zod";

import {
  useAppDispatch,
  useAppSelector,
} from "../../store/hooks";

import {
  createEmployee,
  fetchDepartments,
  selectDepartments,
} from "../../store/slices/hrSlice";

const employeeSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().optional(),
  departmentId: z.string().min(1, "Department is required"),
  designation: z.string().min(2, "Designation is required"),
  joiningDate: z.string().min(1, "Joining date is required"),
  salary: z.number().min(1, "Salary must be greater than 0"),
});

type EmployeeFormData = z.infer<typeof employeeSchema>;

const EmployeeForm = () => {
  const dispatch = useAppDispatch();

  const departments = useAppSelector(selectDepartments);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<EmployeeFormData>({
    resolver: zodResolver(employeeSchema),
  });

  useEffect(() => {
    dispatch(fetchDepartments());
  }, [dispatch]);

  const onSubmit = (data: EmployeeFormData) => {
    dispatch(createEmployee(data));
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)}>
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Controller
            name="firstName"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="First Name"
                error={!!errors.firstName}
                helperText={errors.firstName?.message}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Controller
            name="lastName"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Last Name"
                error={!!errors.lastName}
                helperText={errors.lastName?.message}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Controller
            name="email"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Email"
                error={!!errors.email}
                helperText={errors.email?.message}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Controller
            name="phone"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Phone"
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Controller
            name="departmentId"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                select
                label="Department"
                error={!!errors.departmentId}
                helperText={errors.departmentId?.message}
              >
                {departments.map((department) => (
                  <MenuItem
                    key={department._id}
                    value={department._id}
                  >
                    {department.name}
                  </MenuItem>
                ))}
              </TextField>
            )}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Controller
            name="designation"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Designation"
                error={!!errors.designation}
                helperText={errors.designation?.message}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Controller
            name="joiningDate"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <TextField
                {...field}
                type="date"
                fullWidth
                label="Joining Date"
                slotProps={{
                  inputLabel: {
                    shrink: true,
                  },
                }}
                error={!!errors.joiningDate}
                helperText={errors.joiningDate?.message}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Controller
            name="salary"
            control={control}
            defaultValue={0}
            render={({ field }) => (
              <TextField
                {...field}
                type="number"
                fullWidth
                label="Salary"
                onChange={(e) =>
                  field.onChange(Number(e.target.value))
                }
                error={!!errors.salary}
                helperText={errors.salary?.message}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Button
            type="submit"
            variant="contained"
            size="large"
          >
            Save Employee
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default EmployeeForm;