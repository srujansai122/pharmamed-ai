import connectDb from "@/config/db";
import Order from "@/models/order.model";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ orderId: string; }>;} 
) {
  try {
    await connectDb();

    const { orderId } = await context.params;

    const order = await Order.findById(orderId)
      .populate("assignedDeliveryBoy")
      .populate("assignment");

    if (!order) {
      return NextResponse.json(
        { message: "Order not found" },
        { status: 404 }
      );
    }
    return NextResponse.json(
        order,
      { status: 200 }
    );

  } catch (error) {
    console.error("Get Order Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch order" },
      { status: 500 }
    );
  }
}
