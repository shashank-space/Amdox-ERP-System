import mongoose from "mongoose";

import Tenant from "../models/Tenant";

class TenantRepository {
  async findAll() {
    return Tenant.find().sort({
      createdAt: -1,
    });
  }

  async findById(id: string) {
    if (
      !mongoose.Types.ObjectId.isValid(id)
    ) {
      return null;
    }

    return Tenant.findById(id);
  }

  async create(data: any) {
    return Tenant.create(data);
  }

  async update(
    id: string,
    data: any
  ) {
    if (
      !mongoose.Types.ObjectId.isValid(id)
    ) {
      return null;
    }

    return Tenant.findByIdAndUpdate(
      id,
      {
        $set: data,
      },
      {
        new: true,
        runValidators: true,
      }
    );
  }

  async delete(id: string) {
    if (
      !mongoose.Types.ObjectId.isValid(id)
    ) {
      return null;
    }

    return Tenant.findByIdAndDelete(id);
  }

  /* =====================================================
     GET CURRENT TENANT
  ===================================================== */

  async findCurrentTenant(
    tenantId: string
  ) {
    if (
      !mongoose.Types.ObjectId.isValid(
        tenantId
      )
    ) {
      return null;
    }

    return Tenant.findById(
      new mongoose.Types.ObjectId(
        tenantId
      )
    );
  }

  /* =====================================================
     UPDATE CURRENT TENANT
  ===================================================== */

  async updateCurrentTenant(
    tenantId: string,
    data: any
  ) {
    if (
      !mongoose.Types.ObjectId.isValid(
        tenantId
      )
    ) {
      return null;
    }

    return Tenant.findByIdAndUpdate(
      new mongoose.Types.ObjectId(
        tenantId
      ),
      {
        $set: data,
      },
      {
        new: true,
        runValidators: true,
      }
    );
  }
}

export default new TenantRepository();