import mongoose from "mongoose";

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
  assignedDeliveryBoy?: mongoose.Types.ObjectId | null;
  createdAt?: Date;
  updatedAt?: Date;
  isPaid:boolean;
  deliveryOtp:string |null;
  deliveryOtpVerification:Boolean;
  deliveredAt:Date;
}

const orderSchema = new mongoose.Schema<IOrder>(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    items: [
      {
        medicine: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Medicine",
          required: true,
        },
        quantity: {
          type: Number,
          min: 1,
        },
        name: {
          type: String,
        },
        image: {
          type: String,
        },
        price: {
          type: Number,
        },
      },
    ],

    totalAmount: {
      type: Number,
      required: true,
    },

    paymentMethod: {
      type: String,
      enum: ["COD", "STRIPE"],
      required: true,
    },

    address: {
      fullName: {
        type: String,
        required: true,
      },
      mobile: {
        type: String,
        required: true,
      },
      city: {
        type: String,
        required: true,
      },
      pincode: {
        type: String,
        required: true,
      },
      state: {
        type: String,
        required: true,
      },
      location: {
        type: String,
        required: true,
      },
      latitude: {
        type: Number,
        required: true,
      },
      longitude: {
        type: Number,
        required: true,
      },
    },
    assignment:{
      type: mongoose.Schema.Types.ObjectId,
      ref: "DeliveryAssignment",
      default:null
    },
    assignedDeliveryBoy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    status: {
      type: String,
      enum: ["Pending", "Out for delivery", "Delivered"],
      default: "Pending",
    },
    isPaid:{
        type:Boolean,
        default:false
    },

    deliveryOtp:{
      type:String,
      default:null
    },

    deliveryOtpVerification:{
      type:Boolean,
      default:false,
    },
    deliveredAt:{
      type:Date
    },
  },
  {
    timestamps: true,
  }
);

const Order = mongoose.models.Order || mongoose.model<IOrder>("Order", orderSchema);

export default Order;