
import { auth } from "@/auth";
import connectDb from "@/config/db";
import DeliveryAssignment from "@/models/deliveryAssignment.model";
import Order from "@/models/order.model";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        await connectDb();

        const session = await auth();
        const deliveryBoyId = session?.user?.id;
        if (!deliveryBoyId) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        const activeDeliveryAssignment = await DeliveryAssignment.findOne({
            assignedTo: deliveryBoyId,
            status: "assigned"
        })
            .populate({
                path: "order",
                model: Order
            })
            .lean();

        if (!activeDeliveryAssignment) {
            return NextResponse.json(
                {
                    active: false,
                    assignment: null
                },
                { status: 200 }
            );
        }

        return NextResponse.json(
            {
                active: true,
                assignment: activeDeliveryAssignment
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("CURRENT ORDER API ERROR:", error);

        return NextResponse.json(
            {
                message: "Internal Server Error",
                error: error instanceof Error
                    ? error.message
                    : "Unknown error"
            },
            { status: 500 }
        );
    }
}
