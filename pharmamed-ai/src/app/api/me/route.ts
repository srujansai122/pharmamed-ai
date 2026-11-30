import { auth } from "@/auth";
import connectDb from "@/config/db";
import User from "@/models/user.model";
import { NextRequest,NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try{
        await connectDb();
        const session= await auth(); 
        if(!session || !session.user)
            return NextResponse.json({message:"User is not authenticated"}, {status:400})
        const user= await User.findOne({email:session.user.email}).select("-password");
        if(user)
            return NextResponse.json(user,{status:200});
        else NextResponse.json({message:"user not found (api/me)"}, {status:404})
    }
    catch(error){
        return NextResponse.json({message:"Internal Server Error in api/me"}, {status:500})
    }
}
