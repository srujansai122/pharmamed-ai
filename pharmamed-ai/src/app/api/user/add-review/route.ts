import mongoose from "mongoose"
import { NextRequest, NextResponse } from "next/server"
import connectDb from "@/config/db"
import Review from "@/models/review.model"
import Medicine from "@/models/medicine.model"
import { auth } from "@/auth"

export async function POST(req: NextRequest) {
  try {
    await connectDb()

    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json(
        { message: "Please login first" },
        { status: 401 }
      )
    }

    const { medicineId, text, rating } = await req.json()

    if (!medicineId || !text?.trim() || !rating) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      )
    }

    if (!mongoose.Types.ObjectId.isValid(medicineId)) {
      return NextResponse.json(
        { message: "Invalid medicine ID" },
        { status: 400 }
      )
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json(
        { message: "Rating must be between 1 and 5" },
        { status: 400 }
      )
    }

    const medicine = await Medicine.findById(medicineId)

    if (!medicine) {
      return NextResponse.json(
        { message: "Medicine not found" },
        { status: 404 }
      )
    }

    const review = await Review.create({
      medicineId,
      userId: session.user.id,
      text: text.trim(),
      rating,
    })

    return NextResponse.json(
      {
        message: "Review posted successfully",
        review,
      },
      { status: 201 }
    )
  } catch (error) {
    console.log(error)

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    )
  }
}
