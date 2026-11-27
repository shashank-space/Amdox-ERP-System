import mongoose, { Schema } from "mongoose";

const SettingSchema =
  new Schema(
    {
      key: {
        type: String,
        required: true,
        unique: true,
      },

      value: {
        type: Schema.Types.Mixed,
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
  "Setting",
  SettingSchema
);