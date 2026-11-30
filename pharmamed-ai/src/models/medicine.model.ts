import mongoose from "mongoose"

interface IMedicine {
  _id?: mongoose.Types.ObjectId
  name: string
  description: string
  price: string
  quantity: string
  image?: string
  category: 
    | "Antibiotics"
    | "Pain Relief"
    | "Vitamins & Supplements"
    | "Cardiac Care"
    | "Diabetes Care"
    | "Respiratory Care"
    | "Dermatology"
    | "Neurology"
    | "Pediatrics"
    | "General OTC"
  manufacturer?: string
  expiryDate?: Date
  createdAt?: Date
  updatedAt?: Date
}

const medicineSchema = new mongoose.Schema<IMedicine>(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: String, required: true },
    quantity: { type: String, required: true },
    image: { type: String },
    category: {
      type: String,
      required: true,
      enum: [
        "Antibiotics",
        "Pain Relief",
        "Vitamins & Supplements",
        "Cardiac Care",
        "Diabetes Care",
        "Respiratory Care",
        "Dermatology",
        "Neurology",
        "Pediatrics",
        "General OTC",
      ],
    },
    manufacturer: { type: String },
    expiryDate: { type: Date },
  },
  { timestamps: true }
)

const Medicine =mongoose.models.Medicine || mongoose.model<IMedicine>("Medicine", medicineSchema)

export default Medicine
