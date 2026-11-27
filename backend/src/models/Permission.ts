import mongoose, { Schema } from "mongoose";

const PermissionSchema = new Schema(
  {
    name: String,

    module: String,

    action: String
  },
  {
    timestamps: true
  }
);

export default mongoose.model(
  "Permission",
  PermissionSchema
);