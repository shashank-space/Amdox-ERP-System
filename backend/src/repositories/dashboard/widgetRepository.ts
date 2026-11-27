import Widget, {
  IWidget,
} from "../../models/dashboard/Widget";

class WidgetRepository {
  async create(
    data: Partial<IWidget>
  ): Promise<IWidget> {
    return await Widget.create(data);
  }

  async findById(
    id: string
  ): Promise<IWidget | null> {
    return await Widget.findById(id);
  }

  async findByDashboard(
    dashboardId: string
  ): Promise<IWidget[]> {
    return await Widget.find({
      dashboardId,
    });
  }

  async update(
    id: string,
    data: Partial<IWidget>
  ): Promise<IWidget | null> {
    return await Widget.findByIdAndUpdate(
      id,
      data,
      { new: true }
    );
  }

  async delete(
    id: string
  ): Promise<IWidget | null> {
    return await Widget.findByIdAndDelete(id);
  }
}

export default new WidgetRepository();