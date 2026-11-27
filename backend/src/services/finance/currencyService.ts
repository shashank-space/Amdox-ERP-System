import Currency from "../../models/finance/Currency";

class CurrencyService {
  async getCurrencies() {
    return Currency.find();
  }

  async createCurrency(data: any) {
    return Currency.create(data);
  }

  async convert(
    amount: number,
    fromRate: number,
    toRate: number
  ) {
    const baseAmount =
      amount / fromRate;

    return baseAmount * toRate;
  }
}

export default new CurrencyService();