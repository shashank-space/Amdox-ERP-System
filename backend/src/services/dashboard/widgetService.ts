import { IWidget } from "../../models/dashboard/Widget";
import widgetRepository from "../../repositories/dashboard/widgetRepository";
import dashboardRepository from "../../repositories/dashboard/dashboardRepository";

class WidgetService {
  async createWidget(
    data: Partial<IWidget>
  ) {
    const dashboard =
      await dashboardRepository.findById(
        data.dashboardId!.toString()
      );

    if (!dashboard) {
      throw new Error(
        "Dashboard not found"
      );
    }

    return await widgetRepository.create(
      data
    );
  }

  async getWidgetById(
    widgetId: string
  ) {
    const widget =
      await widgetRepository.findById(
        widgetId
      );

    if (!widget) {
      throw new Error(
        "Widget not found"
      );
    }

    return widget;
  }

  async getDashboardWidgets(
    dashboardId: string
  ) {
    return await widgetRepository.findByDashboard(
      dashboardId
    );
  }

  async updateWidget(
    widgetId: string,
    data: Partial<IWidget>
  ) {
    const widget =
      await widgetRepository.update(
        widgetId,
        data
      );

    if (!widget) {
      throw new Error(
        "Widget not found"
      );
    }

    return widget;
  }

  async deleteWidget(
    widgetId: string
  ) {
    const widget =
      await widgetRepository.delete(
        widgetId
      );

    if (!widget) {
      throw new Error(
        "Widget not found"
      );
    }

    return widget;
  }
}

export default new WidgetService();