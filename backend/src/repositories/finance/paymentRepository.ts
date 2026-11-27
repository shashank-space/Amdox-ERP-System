import Payment from "../../models/finance/Payment";
import { BaseRepository } from "../baseRepository";

class PaymentRepository extends BaseRepository<any> {
  constructor() {
    super(Payment);
  }
}

export default new PaymentRepository();