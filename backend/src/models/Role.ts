import mongoose, { Schema } from "mongoose";

const RoleSchema = new Schema(
  {
    name: String,

    permissions: [
      {
        type: Schema.Types.ObjectId,
        ref: "Permission"
      }
    ]
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Role", RoleSchema);