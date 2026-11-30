
import mongoose from "mongoose"

export interface IReview {
  _id?: mongoose.Types.ObjectId
  medicineId: mongoose.Types.ObjectId
  userId: mongoose.Types.ObjectId
  text: string
  rating: number
  createdAt?: Date
  updatedAt?: Date
}

const reviewSchema = new mongoose.Schema<IReview>(
  {
    medicineId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Medicine",
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: {
      type: String,
      required: true,
      trim: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
  },
  { timestamps: true }
)

const Review =
  mongoose.models.Review ||
  mongoose.model<IReview>("Review", reviewSchema)

export default Review
