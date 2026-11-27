import {
  IDashboard,
} from "../../models/dashboard/Dashboard";

import dashboardRepository from "../../repositories/dashboard/dashboardRepository";

class DashboardService {
  async createDashboard(
    data: Partial<IDashboard>
  ) {
    return dashboardRepository.create(
      data
    );
  }

  async getDashboardById(
    dashboardId: string
  ) {
    const dashboard =
      await dashboardRepository.findById(
        dashboardId
      );

    if (!dashboard) {
      throw new Error(
        "Dashboard not found"
      );
    }

    return dashboard;
  }

  async getTenantDashboards(
    tenantId: string
  ) {
    return dashboardRepository.findByTenant(
      tenantId
    );
  }

  async updateDashboard(
    dashboardId: string,
    data: Partial<IDashboard>
  ) {
    const dashboard =
      await dashboardRepository.update(
        dashboardId,
        data
      );

    if (!dashboard) {
      throw new Error(
        "Dashboard not found"
      );
    }

    return dashboard;
  }

  async deleteDashboard(
    dashboardId: string
  ) {
    const dashboard =
      await dashboardRepository.delete(
        dashboardId
      );

    if (!dashboard) {
      throw new Error(
        "Dashboard not found"
      );
    }

    return dashboard;
  }

  async getDashboardOverview(
    tenantId: string
  ) {
    return dashboardRepository.getOverview(
      tenantId
    );
  }
}

export default new DashboardService();