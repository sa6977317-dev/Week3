import mongoose from "mongoose";

const userDataSchema = new mongoose.Schema(
  {
    task: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: String, required: true },
    completed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const infoUser = mongoose.model("userTasks", userDataSchema);
export default infoUser;
