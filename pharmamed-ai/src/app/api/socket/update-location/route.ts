import connectDb from "@/config/db";
import User from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest)
{
     try {
        await connectDb();
        const {userId,location}=await req.json();
        if(!userId || !location)
            return NextResponse.json({message:"user or location not found in update location api"},{status:400});
        const user=await User.findByIdAndUpdate(userId,{location:location},{returnDocument:"after"});
        if(!user)
            return NextResponse.json({message:"user not found in update location api"},{status:400});
        return NextResponse.json({message:"location updated"},{status:201});
     } catch (error) {
        return NextResponse.json({message:"update location error"},{status:500})
     }
}