"use client";

import axios from "axios";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Package,
  ArrowLeft,
} from "lucide-react";
import { useRouter } from "next/navigation";
import UserOrderCard from "@/components/user/UserOrderCard";
import { getSocket } from "@/config/socket";
import mongoose from "mongoose";


interface IUser{
    _id?:mongoose.Types.ObjectId,
    name:string,
    email:string,
    password?:string,
    mobile?:string,
    image?:string,
    role:"user"|"deliveryBoy"| "admin",
    location?: {
        type: {
        type: StringConstructor;
        enum: string[];
        default: string;
        };
        coordinates: {
        type: NumberConstructor[];
        default: number[];
        };
    },
    socketId:string | null,
    isOnline:boolean
}


export interface IOrder {
  _id?: mongoose.Types.ObjectId;

  user: mongoose.Types.ObjectId;

  items: [
    {
      medicine: mongoose.Types.ObjectId;
      quantity: number;
      name: string;
      image: string;
      price:number;
    }
  ];

  totalAmount: number;

  paymentMethod: "COD" | "STRIPE";

  address: {
    fullName: string;
    mobile:string;
    city: string;
    pincode: string;
    state: string;
    location: string;
    latitude: number;
    longitude: number;
  };

  status: "Pending" | "Out for delivery" | "Delivered";
  assignment?: mongoose.Types.ObjectId | null;
  assignedDeliveryBoy?: IUser | null;
  createdAt?: Date;
  updatedAt?: Date;
  isPaid:boolean
}

const Myorders = () => {
  const router = useRouter();

  const [orders, setOrders] = useState<IOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getMyOrders = async () => {
      try {
        const res = await axios.get("/api/user/my-orders");

        setOrders(res.data);

        console.log(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getMyOrders();
  }, []);

  const getStatusStyle = (status: IOrder["status"]) => {
    if (status === "Delivered") {
      return "bg-green-100 text-green-700 border-green-200";
    }

    if (status === "Out for delivery") {
      return "bg-blue-100 text-blue-700 border-blue-200";
    }

    return "bg-yellow-100 text-amber-700 border-yellow-200";
  };


  useEffect(()=>{
    const socket=getSocket();
    socket.on("order-assigned",({assignedDeliveryBoy,orderId})=>{
       setOrders((prev)=>prev?.map((o)=>(
            o._id?.toString()===orderId.toString()?{...o,assignedDeliveryBoy}:o    
          )))
    })
    return ()=>{socket.off("order-assigned")}
  },[])




  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-11 h-11 border-4 border-yellow-200 border-t-amber-500 rounded-full animate-spin mx-auto" />

          <p className="mt-4 text-sm text-gray-500">
            Loading your orders...
          </p>
        </div>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">

        <button
          onClick={() => router.push("/")}
          className="mb-6 w-11 h-11 rounded-xl bg-white border border-yellow-200 shadow-sm flex items-center justify-center text-gray-700 hover:bg-yellow-50 hover:text-amber-600 hover:shadow-md transition-all"
          aria-label="Go to home"
        >
          <ArrowLeft size={20} />
        </button>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center shadow-sm">
              <Package size={25} className="text-white" />
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                My Orders
              </h1>

              <p className="text-gray-500 mt-1">
                Track and manage your medicine orders
              </p>
            </div>
          </div>
        </motion.div>

        {orders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl border border-yellow-100 shadow-xl p-10 sm:p-16 text-center"
          >
            <div className="w-20 h-20 rounded-full bg-yellow-100 flex items-center justify-center mx-auto">
              <Package size={38} className="text-amber-500" />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-gray-900">
              No Orders Yet
            </h2>

            <p className="mt-2 text-gray-500">
              You haven't placed any medicine orders yet.
            </p>

            <button
              onClick={() => router.push("/")}
              className="mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 text-gray-900 font-semibold hover:from-yellow-500 hover:to-amber-600 transition-all"
            >
              Start Shopping
            </button>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <motion.div
                key={order._id?.toString()}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <UserOrderCard order={order} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Myorders;