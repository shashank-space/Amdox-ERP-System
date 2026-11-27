import { Schema, model, Document, Types } from "mongoose";

export enum TaskStatus {
  TODO = "TODO",
  IN_PROGRESS = "IN_PROGRESS",
  REVIEW = "REVIEW",
  DONE = "DONE",
}

export interface ITask extends Document {
  tenantId: Types.ObjectId;
  projectId: Types.ObjectId;
  title: string;
  description?: string;
  assigneeId?: Types.ObjectId;
  status: TaskStatus;
  dueDate?: Date;
  estimatedHours: number;
  actualHours: number;
}

const taskSchema = new Schema<ITask>(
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

    title: {
      type: String,
      required: true,
    },

    description: String,

    assigneeId: {
      type: Schema.Types.ObjectId,
      ref: "Employee",
    },

    status: {
      type: String,
      enum: Object.values(TaskStatus),
      default: TaskStatus.TODO,
    },

    dueDate: Date,

    estimatedHours: {
      type: Number,
      default: 0,
    },

    actualHours: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default model<ITask>("Task", taskSchema);