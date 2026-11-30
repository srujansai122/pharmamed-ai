import { auth } from "@/auth";
import connectDb from "@/config/db";
import Message from "@/models/message.model";
import Order from "@/models/order.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDb();
    const {roomId} = await req.json();
    const room=await Order.findById(roomId);
    if(!room)
    {
       return NextResponse.json(
      { message: "room not found in save message api" },
      { status: 404 }
    );
    }

    const messages =await Message.find({roomId:room._id})
    return NextResponse.json(messages,{ status: 200 });
  } catch (error) {
    console.error("get all messages of a chat room error:", error);
    return NextResponse.json(
      { message: "Failed to get all messages in chatroom" },
      { status: 500 }
    );
  }
}
