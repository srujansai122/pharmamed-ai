
import mongoose from "mongoose"
import { NextRequest, NextResponse } from "next/server"
import connectDb from "@/config/db"
import Review from "@/models/review.model"

interface IProps {
  params: Promise<{
    medicineId: string
  }>
}

export async function GET(
  req: NextRequest,
  { params }: IProps
) {
  try {
    await connectDb()

    const { medicineId } = await params

    if (!mongoose.Types.ObjectId.isValid(medicineId)) {
      return NextResponse.json(
        { message: "Invalid medicine ID" },
        { status: 400 }
      )
    }

    const reviews = await Review.find({ medicineId })
      .populate("userId", "name image")
      .sort({ createdAt: -1 })

    return NextResponse.json(
      {
        message: "Reviews fetched successfully",
        reviews,
      },
      { status: 200 }
    )
  } catch (error) {
    console.log(error)

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    )
  }
}
