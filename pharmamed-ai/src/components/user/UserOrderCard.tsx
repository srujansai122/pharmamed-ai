"use client";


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


import { getSocket } from "@/config/socket";
import {
  Package,
  MapPin,
  CreditCard,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Truck,
  UserCheck,
  ArrowRight,
  Phone,
} from "lucide-react";
import mongoose from "mongoose";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const UserOrderCard = ({ order }: { order: IOrder }) => {
  const router= useRouter()
  const [status,setStatus]=useState(order.status);
  const getStatusColor = (status: IOrder["status"]) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";

      case "Out for delivery":
        return "bg-blue-100 text-blue-700 border-blue-200";

      case "Delivered":
        return "bg-green-100 text-green-700 border-green-200";

      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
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

  return (
    <div className="bg-white rounded-3xl border border-yellow-100 shadow-lg overflow-hidden">

      <div className="px-5 sm:px-7 py-5 bg-yellow-50/70 border-b border-yellow-100">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

          <div>
            <p className="text-xs text-gray-500">
              Order ID
            </p>

            <p className="font-bold text-gray-900 mt-1 break-all">
              #{order._id?.toString()}
            </p>

            <div className="flex items-center gap-1.5 mt-2 text-xs text-gray-500">
              <CalendarDays size={14} />

              {new Date(order.createdAt!).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </div>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-2">

            <span
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full border text-xs font-semibold ${getStatusColor(
                status
              )}`}
            >
              {getStatusIcon(status)}
              {status}
            </span>

            <span
              className={`text-xs font-medium ${
               (order.isPaid || status=="Delivered")
                  ? "text-green-600"
                  : "text-gray-500"
              }`}
            >
              {(order.isPaid || status=="Delivered")
                ? "Payment Successful"
                : "Payment Pending"}
            </span>

          </div>
        </div>
      </div>

      <div className="p-5 sm:p-7">

        <div>
          <p className="text-sm font-semibold text-gray-900 mb-4">
            Ordered Medicines
          </p>

          <div className="space-y-4">
            {order.items.map((item:any) => (
              <div
                key={item._id || item.medicine}
                className="flex items-center gap-4"
              >

                <div className="w-16 h-16 rounded-xl bg-yellow-50 border border-yellow-100 overflow-hidden flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-800 truncate">
                    {item.name}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    Quantity: {item.quantity}
                  </p>

                  <p className="text-sm text-gray-500">
                    ₹{item.price} each
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-xs text-gray-500">
                    Subtotal
                  </p>

                  <p className="font-semibold text-gray-900 mt-1">
                    ₹{Number(item.price) * Number(item.quantity)}
                  </p>
                </div>

              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-yellow-100 my-6" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center flex-shrink-0">
              <CreditCard
                size={19}
                className="text-amber-600"
              />
            </div>

            <div>
              <p className="text-xs text-gray-500">
                Payment Method
              </p>

              <p className="font-semibold text-gray-800 mt-1">
                {order.paymentMethod === "COD"
                  ? "Cash on Delivery"
                  : "Online - Stripe"}
              </p>

              <p
                className={`text-xs mt-1 font-medium ${
                  (order.isPaid || status=="Delivered") 
                    ? "text-green-600"
                    : "text-amber-600"
                }`}
              >
                {(order.isPaid || status=="Delivered") ? "Paid" : "Not Paid"}
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center flex-shrink-0">
              <MapPin
                size={19}
                className="text-amber-600"
              />
            </div>

            <div>
              <p className="text-xs text-gray-500">
                Delivery Address
              </p>

              <p className="font-semibold text-gray-800 mt-1">
                {order.address.fullName}
              </p>

              <p className="text-sm text-gray-500 mt-1">
                {order.address.city}, {order.address.state}
              </p>

              <p className="text-sm text-gray-500">
                {order.address.pincode}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs text-gray-500">
              Total Amount
            </p>

            <p className="text-2xl font-bold text-gray-900 mt-1">
              ₹{order.totalAmount}
            </p>

            <p className="text-xs text-gray-500 mt-1">
              {order.items.length}{" "}
              {order.items.length === 1
                ? "medicine"
                : "medicines"}
            </p>
          </div>

        </div>

        <div className="border-t border-yellow-100 my-6" />

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Package size={17} className="text-amber-500" />

          <span>
            Delivery:
          </span>

          <span className="font-semibold text-gray-800">
            {status}
          </span>
        </div>




{status!="Delivered" && order.assignment && order.assignedDeliveryBoy && (
  <div className="mt-4 p-4 sm:p-5 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl shadow-sm">

    {/* Header */}
    <div className="flex items-center gap-2 mb-4">
      <div className="p-2 bg-amber-100 rounded-lg">
        <UserCheck size={20} className="text-amber-600" />
      </div>
      <div>
        <h3 className="text-sm font-bold text-gray-800">
          Delivery Partner Assigned
        </h3>
        {status=="Out for delivery"
        && <p className="text-xs text-gray-500">
          Your order is on its way to being delivered
        </p>
        }
      </div>
    </div>

    {/* Delivery Partner Details */}
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

      <div>
        <p className="text-xs text-gray-500 mb-1">
          Delivery Partner
        </p>

        <p className="font-bold text-gray-900 text-base">
          {order.assignedDeliveryBoy.name}
        </p>

        <p className="text-sm text-gray-600 mt-1">
          +91 {order.assignedDeliveryBoy.mobile}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <a
          href={`tel:+91${order.assignedDeliveryBoy.mobile}`}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-amber-300 text-amber-700 rounded-xl font-semibold text-sm hover:bg-amber-100 transition-all duration-200"
        >
          <Phone size={17} />
          Call Partner
        </a>

        <button
          onClick={() => router.push(`/user/trackorder/${order._id?.toString()}`)}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-amber-500 text-white rounded-xl font-semibold text-sm shadow-md hover:bg-amber-600 hover:shadow-lg active:scale-95 transition-all duration-200"
        >
          <MapPin size={17} />
          Track Order
          <ArrowRight size={16} />
        </button>
  
      </div>
    </div>
  </div>
)}

      </div>
    </div>
  );
};

export default UserOrderCard;
