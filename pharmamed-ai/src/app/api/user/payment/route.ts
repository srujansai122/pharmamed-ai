import connectDb from "@/config/db";
import Order from "@/models/order.model";
import User from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
    try {
        await connectDb();

        const {
            userId,
            items,
            paymentMethod,
            totalAmount,
            address
        } = await req.json();

        if (
            !items ||
            !userId ||
            !paymentMethod ||
            totalAmount === undefined ||
            !address
        ) {
            return NextResponse.json(
                { message: "Please send all fields" },
                { status: 400 }
            );
        }

        const user = await User.findById(userId);

        if (!user) {
            return NextResponse.json(
                { message: "User not found" },
                { status: 404 }
            );
        }

        const amount = Number(totalAmount);

        if (!Number.isFinite(amount) || amount <= 0) {
            return NextResponse.json(
                { message: "Invalid total amount" },
                { status: 400 }
            );
        }

        const newOrder = await Order.create({
            user: userId,
            items,
            paymentMethod,
            totalAmount: amount,
            address
        });

        const session = await stripe.checkout.sessions.create({
            mode: "payment",
            success_url:
                `${process.env.NEXT_BASE_URL}/user/stripe/order-success`,

            cancel_url:
                `${process.env.NEXT_BASE_URL}/user/stripe/order-cancel`,

            line_items: items.map((item: any) => ({
                    price_data: {
                        currency: "inr",
                        product_data: {
                            name: item.name,
                            ...(item.image && {
                                images: [item.image]
                            })
                        },
                        unit_amount: Math.round(Number(item.price) * 100)
                    },
                    quantity: Number(item.quantity)
                })),

            metadata: {
                orderId: newOrder._id.toString()
            }
        });

        return NextResponse.json(
            {
                message: "Stripe session created successfully",
                url: session.url,
                sessionId: session.id
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("Stripe Payment Error:", error);

        return NextResponse.json(
            {
                message: "Stripe payment creation failed",
                error:
                    error instanceof Error
                        ? error.message
                        : "Unknown error"
            },
            { status: 500 }
        );
    }
}
