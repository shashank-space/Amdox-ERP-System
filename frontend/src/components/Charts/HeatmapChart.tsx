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
  Legend,
} from "recharts";

interface DepartmentPerformance {
  department: string;
  employees: number;
  attendance: number;
  productivity: number | null;
  satisfaction: number | null;
}

interface Props {
  data: DepartmentPerformance[];
}

const HeatmapChart = ({
  data,
}: Props) => {
  const chartData = data.map((item) => ({
    department: item.department,

    employees: Number(
      item.employees ?? 0
    ),

    attendance: Number(
      item.attendance ?? 0
    ),
  }));

  console.log(
    "Department Performance data:",
    data
  );

  console.log(
    "Department Performance chartData:",
    chartData
  );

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
          Department Performance
        </Typography>

        {chartData.length === 0 ? (
          <Typography color="text.secondary">
            No department performance data available
          </Typography>
        ) : (
          <ResponsiveContainer
            width="100%"
            height="85%"
          >
            <BarChart
              data={chartData}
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
                yAxisId="left"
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

              <YAxis
                yAxisId="right"
                orientation="right"
                domain={[0, 100]}
                tick={{
                  fill: "#374151",
                  fontSize: 12,
                }}
                axisLine={{
                  stroke: "#d1d5db",
                }}
                tickLine={false}
                tickFormatter={(value) =>
                  `${Number(value)}%`
                }
              />

              <Tooltip
                contentStyle={{
                  backgroundColor:
                    "#ffffff",
                  border:
                    "1px solid #e5e7eb",
                  borderRadius: 8,
                  boxShadow:
                    "0 4px 12px rgba(0,0,0,0.12)",
                }}
                labelStyle={{
                  color: "#111827",
                  fontWeight: 600,
                }}
                formatter={(
                  value,
                  name
                ) => {
                  if (
                    name === "Attendance"
                  ) {
                    return [
                      `${Number(
                        value ?? 0
                      ).toFixed(1)}%`,
                      name,
                    ];
                  }

                  return [
                    Number(value ?? 0),
                    name,
                  ];
                }}
              />

              <Legend />

              <Bar
                yAxisId="left"
                dataKey="employees"
                name="Employees"
                fill="#2563eb"
                radius={[
                  6,
                  6,
                  0,
                  0,
                ]}
                barSize={30}
              />

              <Bar
                yAxisId="right"
                dataKey="attendance"
                name="Attendance"
                fill="#10b981"
                radius={[
                  6,
                  6,
                  0,
                  0,
                ]}
                barSize={30}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
};

export default HeatmapChart;