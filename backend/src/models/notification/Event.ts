import { Schema, model, Document, Types } from "mongoose";

export enum EventStatus {
  PENDING = "PENDING",
  PROCESSED = "PROCESSED",
  FAILED = "FAILED",
}

export interface IEvent extends Document {
  tenantId: Types.ObjectId;
  eventType: string;
  entityType: string;
  entityId: string;
  payload: Record<string, any>;
  status: EventStatus;
  processedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const eventSchema = new Schema<IEvent>(
  {
    tenantId: {
      type: Schema.Types.ObjectId,
      ref: "Tenant",
      required: true,
      index: true,
    },

    eventType: {
      type: String,
      required: true,
    },

    entityType: {
      type: String,
      required: true,
    },

    entityId: {
      type: String,
      required: true,
    },

    payload: {
      type: Schema.Types.Mixed,
      required: true,
    },

    status: {
      type: String,
      enum: Object.values(EventStatus),
      default: EventStatus.PENDING,
    },

    processedAt: Date,
  },
  {
    timestamps: true,
  }
);

export default model<IEvent>(
  "Event",
  eventSchema
);