"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { FaMobileAlt, FaUserShield, FaUser } from "react-icons/fa";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export default function AddMobile() {
  const [role, setRole] = useState<
    "admin" | "deliveryBoy" | "user" | null
  >(null);

  const [mobile, setMobile] = useState("");
  const [adminExists, setAdminExists] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const { update } = useSession();

  useEffect(() => {
    const checkForAdmin = async () => {
      try {
        const res = await axios.get("/api/check-for-admin-exists");
        setAdminExists(res.data.adminExist);
      } catch (error) {
        console.error("Error checking admin:", error);
      }
    };

    checkForAdmin();
  }, []);

  const handleMobileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value.replace(/\D/g, "");

    if (value.length <= 10) {
      setMobile(value);
    }
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!role || mobile.length !== 10) {
      return;
    }

    try {
      setLoading(true);

      await axios.post("/api/user/edit-mobile-role", {
        role,
        mobile,
      });

      await update({
        role: role,
      });

      router.push("/");
    } catch (error) {
      console.error("Error updating mobile and role:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-yellow-100 to-orange-100 px-4 py-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-yellow-200 overflow-hidden"
      >
        <div className="bg-gradient-to-r from-yellow-500 to-amber-500 px-6 py-7">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Complete Your Profile
          </h2>

          <p className="text-sm text-yellow-50 mt-2">
            Add your mobile number and select your role
          </p>
        </div>

        <div className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-7">
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-3">
                Select Your Role
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {adminExists === false && (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setRole("admin")}
                    className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 font-medium transition-all duration-200 ${
                      role === "admin"
                        ? "bg-yellow-500 text-white border-yellow-500 shadow-md"
                        : "bg-white text-gray-700 border-gray-200 hover:border-yellow-400 hover:bg-yellow-50"
                    }`}
                  >
                    <FaUserShield size={17} />
                    Admin
                  </motion.button>
                )}

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setRole("deliveryBoy")}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 font-medium transition-all duration-200 ${
                    role === "deliveryBoy"
                      ? "bg-yellow-500 text-white border-yellow-500 shadow-md"
                      : "bg-white text-gray-700 border-gray-200 hover:border-yellow-400 hover:bg-yellow-50"
                  }`}
                >
                  <FaUserShield size={17} />
                  Delivery Boy
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setRole("user")}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 font-medium transition-all duration-200 ${
                    role === "user"
                      ? "bg-yellow-500 text-white border-yellow-500 shadow-md"
                      : "bg-white text-gray-700 border-gray-200 hover:border-yellow-400 hover:bg-yellow-50"
                  }`}
                >
                  <FaUser size={17} />
                  User
                </motion.button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-3">
                Mobile Number
              </label>

              <div
                className={`flex items-center gap-3 border-2 rounded-xl px-4 py-3 transition-all duration-200 ${
                  mobile.length === 10
                    ? "border-green-400 bg-green-50"
                    : "border-gray-200 bg-gray-50 focus-within:border-yellow-400 focus-within:bg-white"
                }`}
              >
                <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-yellow-100">
                  <FaMobileAlt className="text-yellow-600" />
                </div>

                <input
                  type="tel"
                  value={mobile}
                  onChange={handleMobileChange}
                  required
                  inputMode="numeric"
                  maxLength={10}
                  className="w-full bg-transparent outline-none text-gray-800 text-base placeholder:text-gray-400"
                  placeholder="Enter 10-digit mobile number"
                />
              </div>

              <div className="flex justify-between mt-2">
                <p className="text-xs text-gray-400">
                  Enter a valid 10-digit number
                </p>

                <p
                  className={`text-xs font-medium ${
                    mobile.length === 10
                      ? "text-green-600"
                      : "text-gray-400"
                  }`}
                >
                  {mobile.length}/10
                </p>
              </div>
            </div>

            <motion.button
              type="submit"
              disabled={
                !role ||
                mobile.length !== 10 ||
                loading
              }
              whileHover={
                role && mobile.length === 10 && !loading
                  ? { scale: 1.02 }
                  : {}
              }
              whileTap={
                role && mobile.length === 10 && !loading
                  ? { scale: 0.98 }
                  : {}
              }
              className={`w-full py-3.5 rounded-xl font-semibold text-base transition-all duration-200 ${
                role && mobile.length === 10 && !loading
                  ? "bg-gradient-to-r from-yellow-500 to-amber-500 text-white shadow-lg hover:from-yellow-600 hover:to-amber-600"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              {loading ? "Saving..." : "Save & Continue"}
            </motion.button>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
}