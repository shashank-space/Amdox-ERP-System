import mongoose, { Schema, Document } from "mongoose";

export interface IPermission extends Document {
  name: string;
  description?: string;
}

const permissionSchema = new Schema<IPermission>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    description: String,
  },
  {
    timestamps: true,
  }
);

export default (mongoose.models.Permission as mongoose.Model<IPermission>) ||
  mongoose.model<IPermission>("Permission", permissionSchema);