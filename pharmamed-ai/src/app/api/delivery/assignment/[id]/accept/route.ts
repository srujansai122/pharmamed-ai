import { auth } from "@/auth";
import connectDb from "@/config/db";
import emitEventHandler from "@/config/emitEventHandler";
import DeliveryAssignment from "@/models/deliveryAssignment.model";
import Order from "@/models/order.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request:NextRequest, context: { params: Promise<{ id: string; }>;}) {
    try {
        await connectDb();
        const { id } = await context.params;
        const session=await auth();
        const deliveryBoyId=session?.user?.id;
        if(!deliveryBoyId)
            return NextResponse.json({message:"Unauthorized"},{status:401});

        const assignment= await DeliveryAssignment.findById(id);
        if(!assignment)
            return NextResponse.json({message:"Assignment not found"},{status:404});

        if(assignment.status!=='broadcasted')
            return NextResponse.json({message:"Assignment is not in broadcasted state"},{status:400});

        const alreadyAssigned=await DeliveryAssignment.findOne({assignedTo:deliveryBoyId,status:{$nin:['broadcasted','delivered']}});
        if(alreadyAssigned)
            return NextResponse.json({message:"You already have an active assignment"},{status:400});

        assignment.assignedTo=deliveryBoyId;
        assignment.status='assigned';
        assignment.acceptedAt=new Date();
        await assignment.save();

        const order=await Order.findById(assignment.order)
        if(!order)
            return NextResponse.json({message:"Order not found for this assignment"},{status:404});

        order.assignedDeliveryBoy=deliveryBoyId;
        await order.save();
        
        await order.populate("assignedDeliveryBoy");
        
        await emitEventHandler("order-assigned",{assignedDeliveryBoy:order.assignedDeliveryBoy,orderId:order._id});


        await DeliveryAssignment.updateMany({_id:{$ne:assignment._id},broadCastedTo:deliveryBoyId,status:'broadcasted'},
            {$pull:{broadCastedTo:deliveryBoyId}});
        
        return NextResponse.json({message:"Assignment accepted successfully",assignment,order},{status:200});
    }
    catch (error) {
        console.error("Error accepting assignment:", error);
        return NextResponse.json({message:"Internal server error"},{status:500});
    }
}