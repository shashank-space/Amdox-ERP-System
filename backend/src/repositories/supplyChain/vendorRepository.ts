import Vendor from "../../models/supplyChain/Vendor";
import { BaseRepository } from "../baseRepository";

class VendorRepository extends BaseRepository<any> {
  constructor() {
    super(Vendor);
  }

  async getActiveVendors() {
    return Vendor.find({
      status: "ACTIVE",
    });
  }
}

export default new VendorRepository();