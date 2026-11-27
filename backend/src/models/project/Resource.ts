import { Schema, model, Document, Types } from "mongoose";

export interface IResource extends Document {
  tenantId: Types.ObjectId;
  projectId: Types.ObjectId;
  employeeId: Types.ObjectId;
  allocationPercentage: number;
  startDate: Date;
  endDate?: Date;
}

const resourceSchema = new Schema<IResource>(
  {
    tenantId: {
      type: Schema.Types.ObjectId,
      ref: "Tenant",
      required: true,
    },

    projectId: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },

    employeeId: {
      type: Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },

    allocationPercentage: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },

    startDate: {
      type: Date,
      required: true,
    },

    endDate: Date,
  },
  {
    timestamps: true,
  }
);

export default model<IResource>("Resource", resourceSchema);