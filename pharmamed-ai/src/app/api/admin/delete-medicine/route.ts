import { auth } from "@/auth";
import connectDb from "@/config/db";
import Medicine from "@/models/medicine.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        await connectDb();
        const {medicineId}=await request.json();
        await Medicine.findByIdAndDelete(medicineId);
        return NextResponse.json({message:"Medicine deleted Sucessfully"}, { status: 200 });
    }
    catch (error) {
        console.error("Error processing the request:", error);
        return NextResponse.json({message:"Internal Server Error in delete medicine by admin"}, {status:500});
    }
}



