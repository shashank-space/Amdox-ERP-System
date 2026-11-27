import api from "./api";


export const createDashboard = (
  data: unknown
) =>
  api.post(
    "/dashboard",
    data
  );


export const getDashboards = () =>
  api.get(
    "/dashboard"
  );


export const getDashboardById = (
  id: string
) =>
  api.get(
    `/dashboard/${id}`
  );


export const updateDashboard = (
  id: string,
  data: unknown
) =>
  api.put(
    `/dashboard/${id}`,
    data
  );


export const deleteDashboard = (
  id: string
) =>
  api.delete(
    `/dashboard/${id}`
  );