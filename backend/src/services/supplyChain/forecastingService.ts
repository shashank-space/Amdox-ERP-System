import forecastRepository from "../../repositories/supplyChain/forecastRepository";

class ForecastingService {
  async getForecasts() {
    return forecastRepository.findAll();
  }

  async createForecast(data: any) {
    return forecastRepository.create(data);
  }

  async predictDemand(
    averageSales: number
  ) {
    return Math.round(
      averageSales * 1.15
    );
  }
}

export default new ForecastingService();