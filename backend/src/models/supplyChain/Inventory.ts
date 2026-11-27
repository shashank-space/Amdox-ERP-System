import mongoose, { Schema } from "mongoose";

const InventorySchema = new Schema(
  {
    sku: {
      type: String,
      required: true,
      unique: true,
    },

    itemName: {
      type: String,
      required: true,
    },

    quantity: {
      type: Number,
      default: 0,
    },

    reorderLevel: {
      type: Number,
      default: 10,
    },

    unitCost: {
      type: Number,
      default: 0,
    },

    tenantId: {
      type: Schema.Types.ObjectId,
      ref: "Tenant",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Inventory",
  InventorySchema
);