import tenantRepository from "../repositories/tenantRepository";

interface TenantSettingsInput {
  companyName?: string;
  email?: string;
  phone?: string;
  address?: string;
  enableMultiTenant?: boolean;
}

class TenantService {
  /* =====================================================
     ALL TENANTS
  ===================================================== */

  async getAllTenants() {
    return tenantRepository.findAll();
  }

  /* =====================================================
     TENANT BY ID
  ===================================================== */

  async getTenantById(
    id: string
  ) {
    return tenantRepository.findById(id);
  }

  /* =====================================================
     CREATE TENANT
  ===================================================== */

  async createTenant(
    data: any
  ) {
    return tenantRepository.create(
      data
    );
  }

  /* =====================================================
     UPDATE TENANT
  ===================================================== */

  async updateTenant(
    id: string,
    data: any
  ) {
    return tenantRepository.update(
      id,
      data
    );
  }

  /* =====================================================
     DELETE TENANT
  ===================================================== */

  async deleteTenant(
    id: string
  ) {
    return tenantRepository.delete(id);
  }

  /* =====================================================
     GET CURRENT TENANT SETTINGS
  ===================================================== */

  async getCurrentTenant(
    tenantId: string
  ) {
    return tenantRepository.findCurrentTenant(
      tenantId
    );
  }

  /* =====================================================
     UPDATE CURRENT TENANT SETTINGS
  ===================================================== */

  async updateCurrentTenant(
    tenantId: string,
    data: TenantSettingsInput
  ) {
    const allowedData: TenantSettingsInput =
      {};

    if (
      typeof data.companyName ===
      "string"
    ) {
      allowedData.companyName =
        data.companyName.trim();
    }

    if (
      typeof data.email ===
      "string"
    ) {
      allowedData.email =
        data.email.trim().toLowerCase();
    }

    if (
      typeof data.phone ===
      "string"
    ) {
      allowedData.phone =
        data.phone.trim();
    }

    if (
      typeof data.address ===
      "string"
    ) {
      allowedData.address =
        data.address.trim();
    }

    if (
      typeof data.enableMultiTenant ===
      "boolean"
    ) {
      allowedData.enableMultiTenant =
        data.enableMultiTenant;
    }

    return tenantRepository.updateCurrentTenant(
      tenantId,
      allowedData
    );
  }
}

export default new TenantService();