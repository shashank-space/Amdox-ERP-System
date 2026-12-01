import api from "./api";

const unwrapList = <T>(payload: unknown): T[] => {
  if (Array.isArray(payload)) return payload as T[];
  if (
    typeof payload === "object" &&
    payload !== null &&
    "data" in payload &&
    Array.isArray((payload as { data?: unknown }).data)
  ) {
    return (payload as { data: T[] }).data;
  }
  return [];
};

export const getProjects = async () => {
  const response = await api.get("/projects");
  return { ...response, data: unwrapList(response.data) };
};

export const getProject = (id: string) => api.get(`/projects/${id}`);

export const createProject = (data: unknown) => api.post("/projects", data);

export const updateProject = (id: string, data: unknown) =>
  api.put(`/projects/${id}`, data);

export const deleteProject = (id: string) => api.delete(`/projects/${id}`);

export const getProjectResources = async (projectId?: string) => {
  if (projectId) {
    const response = await api.get(`/resources/project/${projectId}`);
    return { ...response, data: unwrapList(response.data) };
  }

  try {
    const response = await api.get("/resources");
    return { ...response, data: unwrapList(response.data) };
  } catch {
    // Fallback for deployed backend: aggregate resources across all projects
    const projectsRes = await getProjects();
    const projects = projectsRes.data as Array<{ _id: string }>;
    const all = await Promise.allSettled(
      projects.map((p) => api.get(`/resources/project/${p._id}`))
    );
    const merged = all.flatMap((res) =>
      res.status === "fulfilled" ? unwrapList(res.value.data) : []
    );
    return { ...projectsRes, data: merged };
  }
};

export const assignResource = (data: {
  projectId: string;
  employeeId: string;
  allocationPercentage: number;
  startDate: string;
  endDate?: string;
}) => api.post("/resources", data);

export const updateResource = (id: string, data: unknown) =>
  api.put(`/resources/${id}`, data);

export const deleteResource = (id: string) =>
  api.delete(`/resources/${id}`);
