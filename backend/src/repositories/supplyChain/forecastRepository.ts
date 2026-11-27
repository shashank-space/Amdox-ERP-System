import Forecast from "../../models/supplyChain/Forecast";
import { BaseRepository } from "../baseRepository";

class ForecastRepository extends BaseRepository<any> {
  constructor() {
    super(Forecast);
  }

  async findBySku(sku: string) {
    return Forecast.find({ sku });
  }
}

export default new ForecastRepository();