import { Schema, model, Document, Types } from "mongoose";

export interface IDashboard extends Document {
  tenantId: Types.ObjectId;
  name: string;
  description?: string;
  isDefault: boolean;
  widgets: Types.ObjectId[];
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const dashboardSchema = new Schema<IDashboard>(
  {
    tenantId: {
      type: Schema.Types.ObjectId,
      ref: "Tenant",
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    isDefault: {
      type: Boolean,
      default: false,
    },
    widgets: [
      {
        type: Schema.Types.ObjectId,
        ref: "Widget",
      },
    ],
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default model<IDashboard>(
  "Dashboard",
  dashboardSchema
);