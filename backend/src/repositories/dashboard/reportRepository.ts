import Report, {
  IReport,
  ReportStatus,
} from "../../models/dashboard/Report";

class ReportRepository {
  async create(
    data: Partial<IReport>
  ): Promise<IReport> {
    return await Report.create(data);
  }

  async findById(
    id: string
  ): Promise<IReport | null> {
    return await Report.findById(id);
  }

  async findByTenant(
    tenantId: string
  ): Promise<IReport[]> {
    return await Report.find({
      tenantId,
    }).sort({
      createdAt: -1,
    });
  }

  async update(
    id: string,
    data: Partial<IReport>
  ): Promise<IReport | null> {
    return await Report.findByIdAndUpdate(
      id,
      data,
      { new: true }
    );
  }

  async updateStatus(
    id: string,
    status: ReportStatus
  ): Promise<IReport | null> {
    return await Report.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
  }

  async delete(
    id: string
  ): Promise<IReport | null> {
    return await Report.findByIdAndDelete(id);
  }
}

export default new ReportRepository();