import api from "./api";

export interface TenantSettings {
  _id: string;

  companyName: string;

  companyCode?: string;

  email?: string;

  phone?: string;

  address?: string;

  enableMultiTenant: boolean;

  status?: string;

  createdAt?: string;

  updatedAt?: string;
}

export interface UpdateTenantSettingsInput {
  companyName: string;

  email: string;

  phone: string;

  address: string;

  enableMultiTenant: boolean;
}

/* =========================================================
   GET CURRENT TENANT
========================================================= */

export const getCurrentTenant =
  async () => {
    const response =
      await api.get<{
        success: boolean;
        data: TenantSettings;
        message?: string;
      }>("/tenants/me");

    return response.data;
  };

/* =========================================================
   UPDATE CURRENT TENANT
========================================================= */

export const updateCurrentTenant =
  async (
    data: UpdateTenantSettingsInput
  ) => {
    const response =
      await api.put<{
        success: boolean;
        data: TenantSettings;
        message?: string;
      }>(
        "/tenants/me",
        data
      );

    return response.data;
  };