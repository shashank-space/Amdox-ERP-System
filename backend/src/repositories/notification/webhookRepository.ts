import Webhook, {
  IWebhook,
  WebhookStatus,
} from "../../models/notification/Webhook";

class WebhookRepository {
  async create(
    data: Partial<IWebhook>
  ): Promise<IWebhook> {
    return await Webhook.create(data);
  }

  async findById(
    id: string
  ): Promise<IWebhook | null> {
    return await Webhook.findById(id);
  }

  async findByTenant(
    tenantId: string
  ): Promise<IWebhook[]> {
    return await Webhook.find({
      tenantId,
    });
  }

  async findActiveByEvent(
    eventName: string
  ): Promise<IWebhook[]> {
    return await Webhook.find({
      status: WebhookStatus.ACTIVE,
      events: eventName,
    });
  }

  async update(
    id: string,
    data: Partial<IWebhook>
  ): Promise<IWebhook | null> {
    return await Webhook.findByIdAndUpdate(
      id,
      data,
      { new: true }
    );
  }

  async delete(
    id: string
  ): Promise<IWebhook | null> {
    return await Webhook.findByIdAndDelete(id);
  }
}

export default new WebhookRepository();