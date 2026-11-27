import { Schema, model, Document, Types } from "mongoose";

export interface IBudget extends Document {
  tenantId: Types.ObjectId;
  projectId: Types.ObjectId;
  plannedBudget: number;
  actualCost: number;
  currency: string;
}

const budgetSchema = new Schema<IBudget>(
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
      unique: true,
    },

    plannedBudget: {
      type: Number,
      required: true,
    },

    actualCost: {
      type: Number,
      default: 0,
    },

    currency: {
      type: String,
      default: "USD",
    },
  },
  {
    timestamps: true,
  }
);

export default model<IBudget>("Budget", budgetSchema);