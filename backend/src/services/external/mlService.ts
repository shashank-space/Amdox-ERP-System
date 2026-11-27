import axios from "axios";

class MLService {
  private baseUrl =
    process.env.ML_SERVICE_URL ||
    "http://localhost:8000";

  async demandForecast(data: any) {
    const response = await axios.post(
      `${this.baseUrl}/forecast`,
      data
    );

    return response.data;
  }

  async inventoryRisk(data: any) {
    const response = await axios.post(
      `${this.baseUrl}/inventory-risk`,
      data
    );

    return response.data;
  }

  async supplierRisk(data: any) {
    const response = await axios.post(
      `${this.baseUrl}/supplier-risk`,
      data
    );

    return response.data;
  }
}

export default new MLService();