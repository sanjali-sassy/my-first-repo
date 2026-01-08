import mongoose, { Schema } from "mongoose";

const FormSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
  },
  { timestamps: true }
);

export const FormSubmission =
  mongoose.models.FormSubmission ||
  mongoose.model("FormSubmission", FormSchema);
