import connectDb from "@/config/db";
import Order from "@/models/order.model";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest) {
    try {
        await connectDb();
        const orders=await Order.find({}).populate("user assignedDeliveryBoy").sort({createdAt:-1});
    
        if(!orders)
            return NextResponse.json({message:"Orders not found in admin manage orders"},{status:400});
    
        return NextResponse.json(orders,{status:200});
    } catch (error) {
          return NextResponse.json({message:"Orders in manage orders admin error"},{status:500});
    }
}