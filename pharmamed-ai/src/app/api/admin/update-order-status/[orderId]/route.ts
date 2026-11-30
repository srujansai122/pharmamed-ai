import connectDb from "@/config/db";
import emitEventHandler from "@/config/emitEventHandler";
import DeliveryAssignment from "@/models/deliveryAssignment.model";
import Order from "@/models/order.model";
import User from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest, context: { params: Promise<{ orderId: string; }>;}){
    try {
        await connectDb();
        const {orderId}=await context.params
        const {status}= await req.json()
        
        const order=await Order.findById(orderId).populate('user');

        if(!order)
            return NextResponse.json({message:"Order not found in update order stataus"},{status:400});

        order.status=status;
        let deliveryBoysPayload:any=[]
        if(status==='Out for delivery' && !order.assignment)
        {
          const {latitude,longitude}=order.address;
          const nearbyDeliveryBoys=await User.find({
            role:'deliveryBoy',
            location:{
                $near:{
                    $geometry:{
                        type:"Point",
                        coordinates:[Number(longitude),Number(latitude)]
                    },
                    $maxDistance:10000
                }
            }})
            const nearByDeliveryBoysIds=nearbyDeliveryBoys.map((deliveryBoy)=>deliveryBoy._id);
            const busyIds=await DeliveryAssignment.find({assignedTo:{$in:nearByDeliveryBoysIds},status:{$nin:['broadcasted','delivered']}}).distinct('assignedTo');
            const busyIdsSet=new Set(busyIds.map(id=>String(id)));
            const availableDeliveryBoys=nearbyDeliveryBoys.filter((deliveryBoy:any)=>!busyIdsSet.has(String(deliveryBoy._id)));
            const candidates=availableDeliveryBoys.map((deliveryBoy)=>deliveryBoy._id);

            if(candidates.length==0)
            {
                await order.save();
                await  emitEventHandler("order-status-update",{orderId:order._id,status:order.status})
                console.log("No available delivery boys found for this order");
                return NextResponse.json({message:"No available delivery boys found for this order"}, {status:200});
            }

            const deliveryAssignment=await DeliveryAssignment.create({
                order:order._id,
                broadCastedTo:candidates,
                status:'broadcasted'
            });

            await deliveryAssignment.populate('order');
            for(const deliveryBoyId of candidates)
            {
                const boy=await User.findById(deliveryBoyId);
                if(boy.socketId)
                {
                    await emitEventHandler("new-order-assignment",deliveryAssignment,boy.socketId);
                }
            }

            order.assignment=deliveryAssignment._id;
            deliveryBoysPayload=availableDeliveryBoys.map(deliveryBoy=>({
                id:deliveryBoy._id,
                mobile:deliveryBoy.mobile,
                name:deliveryBoy.name,
                latitude:deliveryBoy.location.coordinates[1],
                longitude:deliveryBoy.location.coordinates[0]
            }));
            await deliveryAssignment.populate("order");
        };
        await order.save();
        await order.populate('user');
        await  emitEventHandler("order-status-update",{orderId:order._id,status:order.status})
        return NextResponse.json({assignment:order.assignment?._id,availableBoys:deliveryBoysPayload}, {status:200});

    } catch (error) {
        return NextResponse.json({message:"Error updating order status",error:error},{status:500})
    }
}