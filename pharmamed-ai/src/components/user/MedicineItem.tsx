"use client";

import Image from "next/image";
import mongoose from "mongoose";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, decreaseQuantity, increaseQuantity} from "@/redux/cartSlice";
import { AppDispatch, RootState } from "@/redux/store";
import Link from "next/link";

interface IMedicine {
  _id?: mongoose.Types.ObjectId;
  name: string;
  description: string;
  price: string;
  quantity: string;
  image?: string;
  category:
    | "Antibiotics"
    | "Pain Relief"
    | "Vitamins & Supplements"
    | "Cardiac Care"
    | "Diabetes Care"
    | "Respiratory Care"
    | "Dermatology"
    | "Neurology"
    | "Pediatrics"
    | "General OTC";
  manufacturer?: string;
  expiryDate?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

const MedicineItem = ({ medicine }: { medicine: IMedicine }) => {
  const dispatch = useDispatch<AppDispatch>();

  const { cartData } = useSelector(
    (state: RootState) => state.cart
  );

  const cartItem = cartData.find(
    (med) => med._id === medicine._id
  );

  const handleAddToCart = () => {
    if (!medicine._id) return;
    dispatch(addToCart({...medicine, _id: medicine._id, quantity: "1"}));
  };

  const handleIncrease = () => {
    dispatch(increaseQuantity(medicine._id))
  };

  const handleDecrease = () => {
    dispatch(decreaseQuantity(medicine._id))
  };

  return (
    <div className="bg-white rounded-2xl border border-yellow-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
      <div className="relative w-full h-52 bg-linear-to-br from-yellow-50 via-amber-50 to-orange-50">
        {medicine.image ? (
          <Image
            src={medicine.image}
            alt={medicine.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-amber-400">
            No Image
          </div>
        )}

        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-amber-100/95 text-xs font-semibold text-amber-800 shadow-sm">
          {medicine.category}
        </span>
      </div>

      <div className="p-5">
        <h2 className="text-lg font-semibold text-gray-900 truncate">
          {medicine.name}
        </h2>

        <Link
        href={`/medicine-details/${medicine._id}`}
        className="text-sm font-medium text-amber-600 hover:text-amber-700"
      >
        View Details →
      </Link>

        <div className="flex items-center justify-between mt-4 gap-3">
          <p className="text-xl font-bold text-amber-600">
            ₹{medicine.price}
          </p>

          {!cartItem ? (
            <button
              onClick={handleAddToCart}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-linear-to-r from-yellow-400 to-amber-500 text-gray-900 text-sm font-semibold shadow-sm hover:from-yellow-500 hover:to-amber-600 hover:shadow-md active:scale-95 transition-all"
            >
              <span className="text-lg leading-none">+</span>
              Add to Cart
            </button>
          ) : (
            <div className="flex items-center gap-3 px-2 py-1.5 rounded-xl bg-amber-50 border border-amber-200">
              <button
                onClick={handleDecrease}
                className="w-8 h-8 rounded-lg bg-white text-amber-700 font-bold text-lg hover:bg-amber-100 transition"
              >
                −
              </button>

              <span className="min-w-5 text-center font-semibold text-gray-800">
                {cartItem.quantity}
              </span>

              <button
                onClick={handleIncrease}
                className="w-8 h-8 rounded-lg bg-amber-400 text-gray-900 font-bold text-lg hover:bg-amber-500 transition"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MedicineItem;