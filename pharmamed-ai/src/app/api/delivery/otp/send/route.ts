import { auth } from "@/auth";
import connectDb from "@/config/db";
import { sendMail } from "@/config/mailer";
import Order from "@/models/order.model";
import { NextRequest,NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try{
        await connectDb();
        const {orderId}=await request.json();

        const order= await Order.findById(orderId).populate("user");
        if(!order)
            return NextResponse.json({message:"order not found otp/send api"}, {status:404})

        const otp=Math.floor(Math.random()*9000+1000).toString();
        order.deliveryOtp=otp;
        await order.save();

        await sendMail(order.user.email,"Your delivery Otp",`<h2>Your Delivery otp is <strong>${otp}</strong></h2>`);

        return NextResponse.json({message:"otp sent sucessfully"}, {status:201})
    }
    catch(error){
        return NextResponse.json({message:"Internal Server Error in otp/send api"}, {status:500})
    }
}
