import {
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface EmployeeDepartment {
  department: string;
  employees: number;
}

interface Props {
  data: EmployeeDepartment[];
}

const EmployeeBarChart = ({
  data,
}: Props) => {
  return (
    <Card
      elevation={3}
      sx={{
        height: 380,
        borderRadius: 3,
      }}
    >
      <CardContent
        sx={{
          height: "100%",
        }}
      >
        <Typography
          component="h2"
          variant="h6"
          sx={{
            mb: 2,
            fontWeight: 700,
          }}
        >
          Employees by Department
        </Typography>

        {data.length === 0 ? (
          <Typography color="text.secondary">
            No employee department data available
          </Typography>
        ) : (
          <ResponsiveContainer
            width="100%"
            height="85%"
          >
            <BarChart
              data={data}
              margin={{
                top: 10,
                right: 20,
                left: 0,
                bottom: 10,
              }}
            >
              <CartesianGrid
                stroke="#e5e7eb"
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="department"
                tick={{
                  fill: "#374151",
                  fontSize: 12,
                }}
                axisLine={{
                  stroke: "#d1d5db",
                }}
                tickLine={false}
              />

              <YAxis
                allowDecimals={false}
                tick={{
                  fill: "#374151",
                  fontSize: 12,
                }}
                axisLine={{
                  stroke: "#d1d5db",
                }}
                tickLine={false}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e5e7eb",
                  borderRadius: 8,
                  boxShadow:
                    "0 4px 12px rgba(0,0,0,0.12)",
                }}
                labelStyle={{
                  color: "#111827",
                  fontWeight: 600,
                }}
              />

              <Bar
                dataKey="employees"
                name="Employees"
                fill="#2563eb"
                radius={[
                  6,
                  6,
                  0,
                  0,
                ]}
                barSize={42}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
};

export default EmployeeBarChart;