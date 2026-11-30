import { auth } from "@/auth";
import connectDb from "@/config/db";
import DeliveryAssignment from "@/models/deliveryAssignment.model";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest) {
    try {
        await connectDb();
        const session= await auth();
        const assignments=await DeliveryAssignment.find({
            broadCastedTo:session?.user?.id,
            status:"broadcasted"
        }).populate('order');
        console.log(assignments)
        return NextResponse.json(assignments, {status:200});
    } catch (error) {
        console.log(error)
        return NextResponse.json({message:"Error in get-assignments",error:error},{status:500})
    }
}


