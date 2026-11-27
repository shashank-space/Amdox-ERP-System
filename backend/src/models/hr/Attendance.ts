import mongoose, { Schema } from "mongoose";

const AttendanceSchema = new Schema(
  {
    employeeId: {
      type: Schema.Types.ObjectId,
      ref: "Employee",
    },

    attendanceDate: {
      type: Date,
      required: true,
    },

    checkIn: Date,

    checkOut: Date,

    totalHours: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Attendance",
  AttendanceSchema
);