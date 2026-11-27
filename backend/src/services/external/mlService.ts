import axios from "axios";

class MLService {
  private baseUrl =
    process.env.ML_SERVICE_URL ||
    "http://localhost:8000";

  async forecastDemand(data: any) {
    const response =
      await axios.post(
        `${this.baseUrl}/forecast`,
        data
      );

    return response.data;
  }

  async predictInventory(data: any) {
    const response =
      await axios.post(
        `${this.baseUrl}/inventory`,
        data
      );

    return response.data;
  }
}

export default new MLService();