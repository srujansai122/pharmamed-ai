import { auth } from "@/auth";
import uploadOnCloudinary from "@/config/cloudinary";
import connectDb from "@/config/db";
import Medicine from "@/models/medicine.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        await connectDb();
        const session= await auth();
        if(!session || session?.user?.role !== "admin"){
            return NextResponse.json({message:"Unauthorized"}, {status:401})
        }

        const formData = await request.formData();
        const name = formData.get("name") as string;

        const medicineId = formData.get("medicineId") as string;
        const description = formData.get("description") as string;
        const price = parseFloat(formData.get("price") as string);
        const file = formData.get("image") as Blob | null;
        const category = formData.get("category") as string;
        const quantity = parseInt(formData.get("quantity") as string, 10);
        const expiryDate = formData.get("expiryDate") as string | null;
        const manufacturer = formData.get("manufacturer") as string | null;
        let imageUrl;
        if(file)
        {
            imageUrl = await uploadOnCloudinary(file);
        }

        const medicine = await Medicine.findByIdAndUpdate(medicineId,{
            name,
            description,
            price,
            quantity,
            image: imageUrl,
            category,
            manufacturer: manufacturer || undefined,
            expiryDate: expiryDate ? new Date(expiryDate) : undefined,
        });
        await medicine.save();
        return NextResponse.json(medicine, { status: 201 });
    }
    catch (error) {
        console.error("Error processing the request:", error);
        return NextResponse.json({message:"Internal Server Error in edit medicine by admin"}, {status:500});
    }
}



