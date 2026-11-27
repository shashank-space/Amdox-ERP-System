import axios from "axios";

class CurrencyApiService {
  async getLatestRates(base = "USD") {
    const response = await axios.get(
      `https://api.exchangerate-api.com/v4/latest/${base}`
    );

    return response.data;
  }
}

export default new CurrencyApiService();