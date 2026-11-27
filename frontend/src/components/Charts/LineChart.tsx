import {
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface MonthlyRevenue {
  year: number;
  month: number;
  revenue: number;
}

interface Props {
  data: MonthlyRevenue[];
}

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const RevenueLineChart = ({
  data,
}: Props) => {
  const chartData = data.map((item) => ({
    month:
      monthNames[item.month - 1] ??
      String(item.month),

    year: item.year,

    revenue: Number(item.revenue ?? 0),
  }));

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
          Monthly Revenue
        </Typography>

        {chartData.length === 0 ? (
          <Typography color="text.secondary">
            No revenue data available
          </Typography>
        ) : (
          <ResponsiveContainer
            width="100%"
            height="85%"
          >
            <LineChart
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
                dataKey="month"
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
                tick={{
                  fill: "#374151",
                  fontSize: 12,
                }}
                axisLine={{
                  stroke: "#d1d5db",
                }}
                tickLine={false}
                tickFormatter={(value) =>
                  `₹${Number(value).toLocaleString(
                    "en-IN"
                  )}`
                }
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
                formatter={(value) =>
                  `₹${Number(value ?? 0).toLocaleString(
                    "en-IN"
                  )}`
                }
              />

              <Line
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#f59e0b"
                strokeWidth={3}
                dot={{
                  r: 5,
                  fill: "#f59e0b",
                  stroke: "#ffffff",
                  strokeWidth: 2,
                }}
                activeDot={{
                  r: 7,
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
};

export default RevenueLineChart;