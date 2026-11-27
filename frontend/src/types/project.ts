export interface Project {
  _id: string;

  projectCode: string;
  projectName: string;

  description?: string;

  clientName?: string;

  startDate: string;
  endDate: string;

  budget: number;

  managerId: string;

  status:
    | "Planning"
    | "In Progress"
    | "On Hold"
    | "Completed"
    | "Cancelled";

  progress: number;

  createdAt: string;
  updatedAt: string;
}

export interface Task {
  _id: string;

  projectId: string;

  title: string;

  description?: string;

  assignedTo: string;

  priority:
    | "Low"
    | "Medium"
    | "High"
    | "Critical";

  status:
    | "Todo"
    | "In Progress"
    | "Review"
    | "Completed";

  startDate: string;

  dueDate: string;

  createdAt: string;
  updatedAt: string;
}

export interface Resource {
  _id: string;

  employeeId: string;

  projectId: string;

  allocationPercentage: number;

  role: string;

  startDate: string;

  endDate?: string;

  createdAt: string;
  updatedAt: string;
}

export interface Budget {
  _id: string;

  projectId: string;

  estimatedCost: number;

  actualCost: number;

  remainingBudget: number;

  currency: string;

  createdAt: string;
  updatedAt: string;
}

export interface Milestone {
  _id: string;

  projectId: string;

  title: string;

  description?: string;

  dueDate: string;

  completed: boolean;

  completedAt?: string;

  createdAt: string;
  updatedAt: string;
}

export interface ProjectDashboard {
  totalProjects: number;

  activeProjects: number;

  completedProjects: number;

  delayedProjects: number;

  totalTasks: number;

  completedTasks: number;

  resourceUtilization: number;

  budgetUtilization: number;
}