import connectDb from "@/config/db";
import emitEventHandler from "@/config/emitEventHandler";
import { sendMail } from "@/config/mailer";
import DeliveryAssignment from "@/models/deliveryAssignment.model";
import Order from "@/models/order.model";
import { NextRequest,NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try{
        await connectDb();
        const {orderId, otp}=await request.json();

        if(!orderId || !otp)
            return NextResponse.json({message:"orderId and otp are required"}, {status:404})

        const order= await Order.findById(orderId);
        if(!order)
            return NextResponse.json({message:"order not found otp/send api"}, {status:404})
        
        if(otp!==order.deliveryOtp)
            return NextResponse.json({message:"Entered incorrect otp"}, {status:400})

        order.status="Delivered";
        order.deliveredAt=new Date();
        order.deliveryOtpVerification=true;
        order.isPaid=true
        await order.save();

          await  emitEventHandler("order-status-update",{orderId:order._id,status:order.status})

        await DeliveryAssignment.updateOne({order:orderId},{$set:{assignedTo:null,status:"delivered"}});


        return NextResponse.json({message:" Delivery completed sucessfully with otp verifivation"}, {status:201})
    }
    catch(error){
        return NextResponse.json({message:"Internal Server Error in otp/send api"}, {status:500})
    }
}
