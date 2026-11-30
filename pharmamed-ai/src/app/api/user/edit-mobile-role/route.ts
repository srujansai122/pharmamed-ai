import { auth } from "@/auth";
import connectDb from "@/config/db";
import User from "@/models/user.model";
import { NextRequest,NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try{
        await connectDb();
        const  {role,mobile}= await request.json();
        const session= await auth(); 
        const user= await User.findOneAndUpdate({email:session?.user?.email}, {role,mobile}, {returnDocument:"after"});
        if(!user)
            return NextResponse.json({message:"User not found in edit-role-mobile"}, {status:404})
        return NextResponse.json(user,{status:200});
    }
    catch(error){
        return NextResponse.json({message:"Internal Server Error in Edit Mobile Role"}, {status:500})
    }
}
