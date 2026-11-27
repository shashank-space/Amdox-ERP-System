import {
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from "recharts";

interface ProjectStatus {
  name: string;
  value: number;
}

interface Props {
  data: ProjectStatus[];
}

const STATUS_COLORS: Record<
  string,
  string
> = {
  ACTIVE: "#2563eb",
  COMPLETED: "#10b981",
  PLANNING: "#f59e0b",
  ON_HOLD: "#f97316",
  CANCELLED: "#ef4444",
};

const DEFAULT_COLORS = [
  "#2563eb",
  "#10b981",
  "#f59e0b",
  "#f97316",
  "#ef4444",
];

const ProjectPieChart = ({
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
          Project Status
        </Typography>

        {data.length === 0 ? (
          <Typography color="text.secondary">
            No project status data available
          </Typography>
        ) : (
          <ResponsiveContainer
            width="100%"
            height="85%"
          >
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="45%"
                outerRadius={100}
                innerRadius={45}
                paddingAngle={3}
                label
              >
                {data.map(
                  (item, index) => (
                    <Cell
                      key={`cell-${item.name}`}
                      fill={
                        STATUS_COLORS[
                          item.name
                        ] ??
                        DEFAULT_COLORS[
                          index %
                            DEFAULT_COLORS.length
                        ]
                      }
                    />
                  )
                )}
              </Pie>

              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e5e7eb",
                  borderRadius: 8,
                  boxShadow:
                    "0 4px 12px rgba(0,0,0,0.12)",
                }}
              />

              <Legend
                verticalAlign="bottom"
                height={36}
                formatter={(
                  value: string
                ) => (
                  <span
                    style={{
                      color: "#374151",
                      fontWeight: 500,
                    }}
                  >
                    {value}
                  </span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
};

export default ProjectPieChart;