import { auth } from "@/auth";
import connectDb from "@/config/db";
import Message from "@/models/message.model";
import Order from "@/models/order.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDb();
 
    const { senderId,text,roomId,time} = await req.json();

    const room=await Order.findById(roomId);
    if(!room)
    {
       return NextResponse.json(
      { message: "room not found in save message api" },
      { status: 404 }
    );
    }

    const message =await Message.create({
        senderId,text,roomId,time
    })
    return NextResponse.json(message,{ status: 200 });
  } catch (error) {
    console.error("Save message Error in chat save api:", error);
    return NextResponse.json(
      { message: "Failed to save message" },
      { status: 500 }
    );
  }
}
