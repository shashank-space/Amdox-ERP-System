import { IWebhook } from "../../models/notification/Webhook";

import webhookRepository from "../../repositories/notification/webhookRepository";

class WebhookService {
  async createWebhook(
    data: Partial<IWebhook>
  ) {
    return await webhookRepository.create(
      data
    );
  }

  async getWebhookById(
    webhookId: string
  ) {
    const webhook =
      await webhookRepository.findById(
        webhookId
      );

    if (!webhook) {
      throw new Error(
        "Webhook not found"
      );
    }

    return webhook;
  }

  async getTenantWebhooks(
    tenantId: string
  ) {
    return await webhookRepository.findByTenant(
      tenantId
    );
  }

  async getWebhooksByEvent(
    eventName: string
  ) {
    return await webhookRepository.findActiveByEvent(
      eventName
    );
  }

  async updateWebhook(
    webhookId: string,
    data: Partial<IWebhook>
  ) {
    const webhook =
      await webhookRepository.update(
        webhookId,
        data
      );

    if (!webhook) {
      throw new Error(
        "Webhook not found"
      );
    }

    return webhook;
  }

  async deleteWebhook(
    webhookId: string
  ) {
    const webhook =
      await webhookRepository.delete(
        webhookId
      );

    if (!webhook) {
      throw new Error(
        "Webhook not found"
      );
    }

    return webhook;
  }
}

export default new WebhookService();