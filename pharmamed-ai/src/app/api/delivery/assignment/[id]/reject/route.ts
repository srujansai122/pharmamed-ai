import { auth } from "@/auth";
import connectDb from "@/config/db";
import emitEventHandler from "@/config/emitEventHandler";
import DeliveryAssignment from "@/models/deliveryAssignment.model";
import Order from "@/models/order.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
    request: NextRequest,
    context: { params: Promise<{ id: string; }>;}
) {
    try {
        await connectDb();

        const { id } = await context.params;

        const session = await auth();
        const deliveryBoyId = session?.user?.id;

        if (!deliveryBoyId) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        const assignment = await DeliveryAssignment.findById(id);

        if (!assignment) {
            return NextResponse.json(
                { message: "Assignment not found" },
                { status: 404 }
            );
        }
        if (assignment.status !== "broadcasted") {
            return NextResponse.json(
                { message: "Assignment is not in broadcasted state" },
                { status: 400 }
            );
        }

        const isBroadcasted = assignment.broadCastedTo.some(
            (boyId:any) => String(boyId) === String(deliveryBoyId)
        );

        if (!isBroadcasted) {
            return NextResponse.json(
                { message: "Assignment was not sent to you" },
                { status: 403 }
            );
        }
        assignment.broadCastedTo = assignment.broadCastedTo.filter(
            (boyId:any) => String(boyId) !== String(deliveryBoyId)
        );


        if (assignment.broadCastedTo.length > 0) {

            await assignment.save();

            return NextResponse.json(
                {
                    message: "Assignment rejected successfully",
                    allRejected: false
                },
                { status: 200 }
            );
        }

        const order = await Order.findById(assignment.order);

        if (order) {
            order.assignment = null;
            order.status = "Pending";
            await order.save();

            await emitEventHandler("order-status-update", {
                orderId: order._id,
                status: order.status
            });
        }
        await DeliveryAssignment.findByIdAndDelete(id);

        return NextResponse.json(
            {
                message: "All delivery boys rejected. Order moved to Pending.",
                allRejected: true
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("Error rejecting assignment:", error);

        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}
