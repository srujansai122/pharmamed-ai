"use client";

import React, { useEffect, useState } from "react";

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


import {
Package,
MapPin,
CreditCard,
CalendarDays,
User,
ChevronDown,
Truck,
CheckCircle2,
Clock3,
UserCheck,
} from "lucide-react";
import axios from "axios";
import mongoose from "mongoose";
import { getSocket } from "@/config/socket";

const AdminOrderCard = ({ order }: { order: IOrder }) => {
const statusOptions: IOrder["status"][] = [
"Pending",
"Out for delivery",
"Delivered",
];

const [status, setStatus] = useState<IOrder["status"]>(order.status);
const [updating, setUpdating] = useState(false);

const getStatusStyle = (status: IOrder["status"]) => {
switch (status) {
case "Pending":
return "bg-amber-50 text-amber-700 border-amber-200";
case "Out for delivery":
    return "bg-sky-50 text-sky-700 border-sky-200";
  case "Delivered":
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  default:
    return "bg-gray-50 text-gray-600 border-gray-200";
}

};

const getStatusIcon = (status: IOrder["status"]) => {
switch (status) {
case "Pending":
return <Clock3 size={15} />;
  case "Out for delivery":
    return <Truck size={15} />;

  case "Delivered":
    return <CheckCircle2 size={15} />;

  default:
    return <Package size={15} />;
}
};

const handleStatusChange = async (
newStatus: IOrder["status"]
) => {
if (!order._id || newStatus === status) {
return;
}

const previousStatus = status;

try {
  setUpdating(true);

  setStatus(newStatus);

  const res = await axios.post(
    `/api/admin/update-order-status/${order._id.toString()}`,
    {
      status: newStatus,
    }
  );

  console.log(res.data);
} catch (error) {
  console.log("Error updating order status:", error);

  setStatus(previousStatus);
} finally {
  setUpdating(false);
}
};


  useEffect(():any=>{
    const socket=getSocket();
    socket.on("order-status-update",(data)=>{
      if(data.orderId.toString()==order?._id!.toString())
      {
        setStatus(data.status);
      }
    })

    return ()=>socket.off("order-status-update")
  },[])




return ( <div className="bg-white rounded-3xl border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
  <div className="bg-gray-900 px-5 sm:px-7 py-5 text-white">
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

      <div>
        <div className="flex items-center gap-2">
          <Package size={19} className="text-yellow-400" />

          <p className="text-xs uppercase tracking-wider text-gray-400">
            Order
          </p>
        </div>

        <p className="font-bold text-base sm:text-lg mt-1 break-all">
          #{order._id?.toString()}
        </p>

        <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
          <CalendarDays size={14} />

          {order.createdAt &&
            new Date(order.createdAt).toLocaleDateString(
              "en-IN",
              {
                day: "2-digit",
                month: "short",
                year: "numeric",
              }
            )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">

        <div
          className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-semibold ${getStatusStyle(
            status
          )}`}
        >
          {getStatusIcon(status)}
          {status}
        </div>

        <div className="relative">
          <select
            value={status}
            disabled={updating}
            onChange={(e) =>
              handleStatusChange(
                e.target.value as IOrder["status"]
              )
            }
            className="appearance-none w-full sm:w-48 bg-white text-gray-800 border border-gray-200 rounded-xl px-4 py-2.5 pr-10 text-sm font-medium outline-none cursor-pointer focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {statusOptions.map((option) => (
              <option key={option} value={option}>
                Change to: {option}
              </option>
            ))}
          </select>

          <ChevronDown
            size={17}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
          />
        </div>

      </div>
    </div>
  </div>

  <div className="p-5 sm:p-7">

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

      <div className="lg:col-span-2">

        <div className="flex items-center gap-2 mb-4">
          <div className="w-9 h-9 rounded-xl bg-yellow-100 flex items-center justify-center">
            <Package size={18} className="text-yellow-700" />
          </div>

          <div>
            <h3 className="font-bold text-gray-900">
              Ordered Medicines
            </h3>

            <p className="text-xs text-gray-500">
              {order.items.length}{" "}
              {order.items.length === 1
                ? "item"
                : "items"}{" "}
              in this order
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {order.items.map((item: any) => (
            <div
              key={item._id || item.medicine}
              className="flex items-center gap-4 p-3 rounded-2xl bg-gray-50 border border-gray-100"
            >

              <div className="w-14 h-14 rounded-xl bg-white border border-gray-200 overflow-hidden flex-shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 truncate">
                  {item.name}
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  ₹{item.price} × {item.quantity}
                </p>
              </div>

              <div className="text-right">
                <p className="text-xs text-gray-400">
                  Subtotal
                </p>

                <p className="font-bold text-gray-900 mt-1">
                  ₹
                  {Number(item.price) *
                    Number(item.quantity)}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>

      <div className="bg-gray-50 rounded-2xl border border-gray-100 p-5">

        <div className="flex items-center gap-2 mb-4">
          <User size={18} className="text-gray-700" />

          <h3 className="font-bold text-gray-900">
            Customer
          </h3>
        </div>

        <p className="font-semibold text-gray-800">
          {order.address.fullName}
        </p>

        <p className="text-sm text-gray-500 mt-2">
          {order.address.city}, {order.address.state}
        </p>

        <p className="text-sm text-gray-500">
          PIN: {order.address.pincode}
        </p>

        <div className="border-t border-gray-200 my-5" />

        <div className="flex items-start gap-3">
          <MapPin
            size={18}
            className="text-yellow-600 mt-0.5 flex-shrink-0"
          />

          <div>
            <p className="text-xs text-gray-400">
              Delivery Location
            </p>

            <p className="text-sm text-gray-700 mt-1">
              {order.address.location ||
                `${order.address.city}, ${order.address.state}`}
            </p>
          </div>
        </div>

      </div>

    </div>

    <div className="border-t border-gray-100 my-7" />

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

      <div className="rounded-2xl bg-gray-50 border border-gray-100 p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center">
            <CreditCard size={18} className="text-gray-700" />
          </div>

          <div>
            <p className="text-xs text-gray-400">
              Payment
            </p>

            <p className="font-semibold text-gray-800 mt-1">
              {order.paymentMethod === "COD"
                ? "Cash on Delivery"
                : "Stripe"}
            </p>

            <p
              className={`text-xs mt-1 font-medium ${
               (order.isPaid || status=="Delivered")
                  ? "text-emerald-600"
                  : "text-amber-600"
              }`}
            >
              {(order.isPaid || status=="Delivered")
                ? "Payment Successful"
                : "Payment Pending"}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-gray-50 border border-gray-100 p-4">
        <p className="text-xs text-gray-400">
          Order Items
        </p>

        <p className="text-xl font-bold text-gray-900 mt-1">
          {order.items.length}
        </p>

        <p className="text-xs text-gray-500 mt-1">
          {order.items.length === 1
            ? "Medicine"
            : "Medicines"}
        </p>
      </div>

      <div className="rounded-2xl bg-yellow-50 border border-yellow-200 p-4">
        <p className="text-xs text-yellow-700">
          Total Order Value
        </p>

        <p className="text-2xl font-bold text-gray-900 mt-1">
          ₹{order.totalAmount}
        </p>

        <p className="text-xs text-gray-500 mt-1">
          Final amount
        </p>
      </div>
    </div>


  

    <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

      <div className="flex items-center gap-2 text-sm text-gray-500">
        <Package size={17} className="text-yellow-600" />

        <span>
          Current delivery status:
        </span>
        <span className="font-semibold text-gray-800">
          {status}
        </span>
      </div>
      <div
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-semibold ${getStatusStyle(
          status
        )}`}
      >
        {getStatusIcon(status)}
        {status}
      </div>

        {order.assignment  && order.assignedDeliveryBoy && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
          <UserCheck size={17} className="text-amber-500" />
          <span>
            Order Assigned To:
          </span>
          <span className="font-semibold text-gray-800">
             {order.assignedDeliveryBoy.name} ( +91 {order.assignedDeliveryBoy.mobile})
          </span>

          <a href={`tel:+91${order.assignedDeliveryBoy.mobile}`} className="text-yellow-600 font-semibold hover:underline">
          Call 
          </a>  
        </div>
        )}

    </div>

  </div>
</div>
);
};

export default AdminOrderCard;
