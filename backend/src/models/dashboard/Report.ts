import { Schema, model, Document, Types } from "mongoose";

export enum ReportStatus {
  PENDING = "PENDING",
  PROCESSING = "PROCESSING",
  COMPLETED = "COMPLETED",
  FAILED = "FAILED",
}

export interface IReport extends Document {
  tenantId: Types.ObjectId;
  name: string;
  description?: string;
  reportType: string;
  generatedBy: Types.ObjectId;
  fileUrl?: string;
  status: ReportStatus;
  parameters: Record<string, any>;
  generatedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const reportSchema = new Schema<IReport>(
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

    reportType: {
      type: String,
      required: true,
    },

    generatedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    fileUrl: {
      type: String,
    },

    status: {
      type: String,
      enum: Object.values(ReportStatus),
      default: ReportStatus.PENDING,
    },

    parameters: {
      type: Schema.Types.Mixed,
      default: {},
    },

    generatedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

export default model<IReport>(
  "Report",
  reportSchema
);