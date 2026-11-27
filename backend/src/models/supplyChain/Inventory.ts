import mongoose, {
  Schema,
} from "mongoose";

/* =========================================================
   INVENTORY SCHEMA
========================================================= */

const InventorySchema =
  new Schema(
    {
      sku: {
        type: String,
        required: true,
        unique: true,
        trim: true,
      },

      itemName: {
        type: String,
        required: true,
        trim: true,
      },

      quantity: {
        type: Number,
        default: 0,
        min: 0,
      },

      reorderLevel: {
        type: Number,
        default: 10,
        min: 0,
      },

      unitCost: {
        type: Number,
        default: 0,
        min: 0,
      },

      tenantId: {
        type: Schema.Types.ObjectId,
        ref: "Tenant",
        required: true,
        index: true,
      },
    },
    {
      timestamps: true,
    }
  );

/* =========================================================
   MODEL
========================================================= */

export default
  mongoose.models.Inventory ||
  mongoose.model(
    "Inventory",
    InventorySchema
  );