export type WidgetType =
  | "kpi"
  | "line-chart"
  | "bar-chart"
  | "pie-chart"
  | "table"
  | "activity"
  | "custom";

export interface KPICard {
  title: string;

  value: number | string;

  change: number;

  changeType: "increase" | "decrease" | "neutral";

  icon?: string;

  color?: string;
}

export interface DashboardWidget {
  _id: string;

  title: string;

  type: WidgetType;

  width: number;

  height: number;

  position: number;

  visible: boolean;
}

export interface ChartData {
  label: string;

  value: number;
}

export interface DashboardChart {
  title: string;

  type: "line" | "bar" | "pie" | "area";

  data: ChartData[];
}

export interface RecentActivity {
  _id: string;

  user: string;

  module: string;

  action: string;

  description: string;

  timestamp: string;
}

export interface DashboardSummary {
  totalEmployees: number;

  activeProjects: number;

  totalRevenue: number;

  inventoryValue: number;

  pendingApprovals: number;

  unreadNotifications: number;
}

export interface ExecutiveDashboard {
  summary: DashboardSummary;

  kpis: KPICard[];

  widgets: DashboardWidget[];

  charts: DashboardChart[];

  recentActivities: RecentActivity[];
}