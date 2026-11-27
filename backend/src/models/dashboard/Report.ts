import mongoose, {
  Schema,
  Document,
} from "mongoose";

/* =========================================================
   REPORT STATUS
========================================================= */

export enum ReportStatus {
  PENDING = "PENDING",
  PROCESSING = "PROCESSING",
  COMPLETED = "COMPLETED",
  FAILED = "FAILED",
}

/* =========================================================
   REPORT DOCUMENT
========================================================= */

export interface IReport
  extends Document {
  tenantId: mongoose.Types.ObjectId;

  name: string;

  description: string;

  reportType: string;

  generatedBy: mongoose.Types.ObjectId;

  status: ReportStatus;

  parameters: {
    fromDate: string;
    toDate: string;
  };

  content: Record<
    string,
    unknown
  >;

  generatedAt?: Date;

  createdAt: Date;

  updatedAt: Date;
}

/* =========================================================
   REPORT SCHEMA
========================================================= */

const ReportSchema =
  new Schema<IReport>(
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
        default: "",
        trim: true,
      },

      reportType: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
      },

      generatedBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },

      status: {
        type: String,
        enum: Object.values(
          ReportStatus
        ),
        default:
          ReportStatus.PENDING,
      },

      /* =====================================================
         REPORT PARAMETERS
      ===================================================== */

      parameters: {
        fromDate: {
          type: String,
          required: true,
        },

        toDate: {
          type: String,
          required: true,
        },
      },

      /* =====================================================
         IMPORTANT
         
         Report content is dynamic because every module
         returns different columns and rows.
      ===================================================== */

      content: {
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

/* =========================================================
   MODEL
========================================================= */

export default
  mongoose.models.Report ||
  mongoose.model<IReport>(
    "Report",
    ReportSchema
  );