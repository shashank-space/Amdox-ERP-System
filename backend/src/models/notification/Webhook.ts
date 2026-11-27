import { Schema, model, Document, Types } from "mongoose";

export enum WebhookStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}

export interface IWebhook extends Document {
  tenantId: Types.ObjectId;
  name: string;
  url: string;
  events: string[];
  secret?: string;
  status: WebhookStatus;
  lastTriggeredAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const webhookSchema = new Schema<IWebhook>(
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

    url: {
      type: String,
      required: true,
      trim: true,
    },

    events: [
      {
        type: String,
        required: true,
      },
    ],

    secret: {
      type: String,
    },

    status: {
      type: String,
      enum: Object.values(WebhookStatus),
      default: WebhookStatus.ACTIVE,
    },

    lastTriggeredAt: Date,
  },
  {
    timestamps: true,
  }
);

export default model<IWebhook>(
  "Webhook",
  webhookSchema
);