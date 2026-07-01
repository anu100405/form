import mongoose from "mongoose";

const detailsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: { type: String, required: true },
    age: { type: Number, required: true },
    address: { type: String, required: true },
    gender: { type: String, required: true },
    otherDetails: { type: String },
  },
  { timestamps: true },
);

const Details = mongoose.model("Details", detailsSchema);
export default Details;
