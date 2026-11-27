import PurchaseOrder from "../../models/supplyChain/PurchaseOrder";
import { BaseRepository } from "../baseRepository";

class PORepository extends BaseRepository<any> {
  constructor() {
    super(PurchaseOrder);
  }

  async findByVendor(vendorId: string) {
    return PurchaseOrder.find({ vendorId });
  }
}

export default new PORepository();