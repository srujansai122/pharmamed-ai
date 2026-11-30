import connectDb from "@/config/db";
import User from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest)
{
     try {
        await connectDb();
        const {userId,socketId}=await req.json();
        const user=await User.findByIdAndUpdate(userId,{socketId,isOnline:true},{returnDocument:"after"});
        if(!user)
            return NextResponse.json({message:"user not found in socket api"},{status:400});
        return NextResponse.json({success:true},{status:201});
     } catch (error) {
        return NextResponse.json({success:false},{status:500})
     }
}