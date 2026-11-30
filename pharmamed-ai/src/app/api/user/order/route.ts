import connectDb from "@/config/db";
import emitEventHandler from "@/config/emitEventHandler";
import Order from "@/models/order.model";
import User from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest)
{
    try {
        await connectDb();
        const {userId,items,paymentMethod,totalAmount,address}=await req.json();
        if(!items || !userId || !paymentMethod || !totalAmount || !address)
            return NextResponse.json({message:"Please send all fields"},{status:400})
        const user=await User.findById(userId);
        if(!user)
            return NextResponse.json({message:"User not found"},{status:400});


        const newOrder= await Order.create({
            user:userId,
            items,
            paymentMethod,
            totalAmount,
            address
        })

        await emitEventHandler("new-order",newOrder)

        return NextResponse.json(newOrder,{status:201})

    } catch (error) {
        return NextResponse.json({message:"Order api Internal server error"},{status:500})
    }    
}