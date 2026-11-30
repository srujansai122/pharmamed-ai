import connectDb from "@/config/db";
import Medicine from "@/models/medicine.model";

import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest) {
    try {
        await connectDb();
        const medicines=await Medicine.find({});
        if(!medicines)
            return NextResponse.json({message:"medicines not found"},{status:400});
    
        return NextResponse.json(medicines,{status:200});
    } catch (error) {
          return NextResponse.json({message:"Internal server error"},{status:500});
    }
}