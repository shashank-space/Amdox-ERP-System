import axios from "axios";

class WebhookDeliveryService {
  async send(
    url: string,
    payload: Record<string, any>
  ): Promise<void> {
    await axios.post(url, payload, {
      timeout: 10000,
    });
  }
}

export default new WebhookDeliveryService();