"use client";

import axios from "axios";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Home, Package } from "lucide-react";
import AdminOrderCard from "@/components/admin/AdminOrderCard";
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



const ManageOrders = () => {
  const router = useRouter();

  const [orders, setOrders] = React.useState<IOrder[]>([]);
  const [loading, setLoading] = React.useState<boolean>(false);

  useEffect(() => {
    const getAllOrders = async () => {
      try {
        setLoading(true);

        const res = await axios.get("/api/admin/get-orders");

        setOrders(res.data);

        console.log(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getAllOrders();
  }, []);


  useEffect(()=>{
    const socket=getSocket();
    socket.on("new-order",(newOrder)=>{
      setOrders((prev)=>[newOrder,...prev!])
    })

    socket.on("order-assigned",({assignedDeliveryBoy,orderId})=>{
       setOrders((prev)=>prev?.map((o)=>(
            o._id?.toString()===orderId.toString()?{...o,assignedDeliveryBoy}:o    
          )))
    })
    return ()=>{socket.off("new-order")
        socket.off("order-assigned")
    }
  },[])


  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">

        <button
          onClick={() => router.push("/")}
          className="mb-6 w-11 h-11 rounded-xl bg-white border border-yellow-200 shadow-sm flex items-center justify-center text-gray-700 hover:bg-yellow-50 hover:text-amber-600 hover:shadow-md transition-all"
          aria-label="Go to home"
        >
          <Home size={20} />
        </button>

        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center shadow-sm">
            <Package size={25} className="text-white" />
          </div>

          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Manage Orders
            </h1>

            <p className="text-gray-500 mt-1">
              View and manage all customer orders
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-11 h-11 border-4 border-yellow-200 border-t-amber-500 rounded-full animate-spin" />

            <p className="mt-4 text-sm text-gray-500">
              Loading orders...
            </p>
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-3xl border border-yellow-100 shadow-xl p-10 sm:p-16 text-center">
            <div className="w-20 h-20 rounded-full bg-yellow-100 flex items-center justify-center mx-auto">
              <Package
                size={38}
                className="text-amber-500"
              />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-gray-900">
              No Orders Found
            </h2>

            <p className="mt-2 text-gray-500">
              There are currently no customer orders.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order,index) => (
              <AdminOrderCard
                key={order._id?.toString()}
                order={order}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default ManageOrders;


