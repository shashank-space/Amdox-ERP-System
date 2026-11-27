import { Schema, model, Document, Types } from "mongoose";

export enum WidgetType {
  KPI = "KPI",
  CHART = "CHART",
  TABLE = "TABLE",
  METRIC = "METRIC",
  REPORT = "REPORT",
}

export interface IWidget extends Document {
  tenantId: Types.ObjectId;
  dashboardId: Types.ObjectId;
  title: string;
  type: WidgetType;
  dataSource: string;
  configuration: Record<string, any>;
  position: {
    x: number;
    y: number;
    w: number;
    h: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

const widgetSchema = new Schema<IWidget>(
  {
    tenantId: {
      type: Schema.Types.ObjectId,
      ref: "Tenant",
      required: true,
      index: true,
    },

    dashboardId: {
      type: Schema.Types.ObjectId,
      ref: "Dashboard",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
      enum: Object.values(WidgetType),
      required: true,
    },

    dataSource: {
      type: String,
      required: true,
    },

    configuration: {
      type: Schema.Types.Mixed,
      default: {},
    },

    position: {
      x: {
        type: Number,
        default: 0,
      },
      y: {
        type: Number,
        default: 0,
      },
      w: {
        type: Number,
        default: 4,
      },
      h: {
        type: Number,
        default: 4,
      },
    },
  },
  {
    timestamps: true,
  }
);

export default model<IWidget>(
  "Widget",
  widgetSchema
);