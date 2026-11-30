"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, Package, ArrowRight, ShoppingBag } from "lucide-react";

const OrderSuccessPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 flex items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-xl"
      >
        <div className="bg-white rounded-3xl shadow-xl border border-yellow-100 overflow-hidden">
          
          <div className="px-6 sm:px-10 pt-10 pb-8 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="mx-auto w-20 h-20 rounded-full bg-green-100 flex items-center justify-center"
            >
              <CheckCircle2
                size={48}
                className="text-green-500"
                strokeWidth={2}
              />
            </motion.div>

            <h1 className="mt-6 text-3xl sm:text-4xl font-bold text-gray-900">
              Order Placed Successfully!
            </h1>

            <p className="mt-3 text-gray-500 text-sm sm:text-base">
              Thank you for your order. Your medicines are being prepared
              for delivery.
            </p>
          </div>

          <div className="mx-6 sm:mx-10 mb-6 p-5 rounded-2xl bg-yellow-50/70 border border-yellow-100">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center">
                <Package className="text-amber-600" size={24} />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500">
                  Payment Method
                </p>
                <p className="mt-1 font-semibold text-gray-800">
                  Paid Online
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Order Status
                </p>
                <p className="mt-1 font-semibold text-green-600">
                  Pending
                </p>
              </div>
            </div>
          </div>

          <div className="px-6 sm:px-10 pb-6">
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-3 h-3 rounded-full bg-amber-500" />

                <div className="w-px h-10 bg-yellow-200" />

                <div className="w-3 h-3 rounded-full bg-yellow-200" />
              </div>

              <div className="flex-1">
                <div>
                  <p className="font-semibold text-gray-900">
                    Order confirmed
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Your order has been received successfully.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="px-6 sm:px-10 pb-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link
                href="/user/my-orders"
                className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 text-gray-900 font-semibold hover:from-yellow-500 hover:to-amber-600 transition-all shadow-sm"
              >
                <Package size={19} />
                My Orders
              </Link>

              <Link
                href="/"
                className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-yellow-200 text-amber-700 font-semibold hover:bg-yellow-50 transition-all"
              >
                <ShoppingBag size={19} />
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-sm text-gray-500 mt-5"
        >
          Need help with your order?{" "}
          <span className="font-medium text-amber-600">
            Contact support
          </span>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default OrderSuccessPage;