import Dashboard, {
  IDashboard,
} from "../../models/dashboard/Dashboard";

class DashboardRepository {
  async create(
    data: Partial<IDashboard>
  ): Promise<IDashboard> {
    return await Dashboard.create(data);
  }

  async findById(
    id: string
  ): Promise<IDashboard | null> {
    return await Dashboard.findById(id)
      .populate("widgets")
      .populate("createdBy");
  }

  async findByTenant(
    tenantId: string
  ): Promise<IDashboard[]> {
    return await Dashboard.find({
      tenantId,
    }).populate("widgets");
  }

  async update(
    id: string,
    data: Partial<IDashboard>
  ): Promise<IDashboard | null> {
    return await Dashboard.findByIdAndUpdate(
      id,
      data,
      { new: true }
    );
  }

  async delete(
    id: string
  ): Promise<IDashboard | null> {
    return await Dashboard.findByIdAndDelete(id);
  }
}

export default new DashboardRepository();