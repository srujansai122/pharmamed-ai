"use client"

import React, { useState } from "react"
import { motion } from "motion/react"
import { FaPills, FaLock, FaEnvelope, FaUser, FaEye, FaEyeSlash } from "react-icons/fa"
import { FcGoogle } from "react-icons/fc"
import axios from "axios"
import { useRouter } from "next/navigation"
import { signIn } from "next-auth/react"

export default function Register() {
  const [name, setName] = useState<string>("")
  const [email, setEmail] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>("")
  const [success, setSuccess] = useState<string>("")
  const router= useRouter();



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email || !password) return

    setLoading(true)
    setError("")
    setSuccess("")

    try {
      const res = await axios.post("/api/auth/register", { name, email, password })
      setSuccess("Registration successful! 🎉")
      console.log(res.data)
      router.push("/login")
    } catch (err: any) {
      setError(err.response?.data?.message || "Registration failed. Please try again.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center min-h-screen bg-linear-to-br from-yellow-100 via-yellow-200 to-yellow-300"
    >
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg border border-yellow-300">
        <div className="flex items-center justify-center mb-6 text-yellow-600">
          <FaPills className="text-4xl mr-2" />
          <h2 className="text-2xl font-bold">PharmaMed Register</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 focus-within:ring-2 focus-within:ring-yellow-500">
              <FaUser className="text-gray-400 mr-2" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full focus:outline-none"
                placeholder="John Doe"
              />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 focus-within:ring-2 focus-within:ring-yellow-500">
              <FaEnvelope className="text-gray-400 mr-2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full focus:outline-none"
                placeholder="email@example.com"
              />
            </div>
          </motion.div>


          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 focus-within:ring-2 focus-within:ring-yellow-500">
              <FaLock className="text-gray-400 mr-2" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full focus:outline-none"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="ml-2 text-gray-500 hover:text-yellow-600 focus:outline-none"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </motion.div>


          {error && <p className="text-red-500 text-sm">{error}</p>}
          {success && <p className="text-green-600 text-sm">{success}</p>}


          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: loading ? 1 : 1.05 }}
            whileTap={{ scale: loading ? 1 : 0.95 }}
            className={`w-full py-2 rounded-md transition-colors font-semibold flex items-center justify-center ${
              loading
                ? "bg-yellow-400 text-white cursor-not-allowed"
                : "bg-yellow-500 text-white hover:bg-yellow-600"
            }`}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8z"
                  ></path>
                </svg>
                Processing...
              </span>
            ) : (
              <>
                <FaPills className="mr-2" /> Register
              </>
            )}
          </motion.button>
        </form>


        <div className="flex items-center gap-2 text-gray-500 text-sm mt-6 justify-center">
          <span className="font-medium text-gray-600">OR</span>
        </div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={()=> signIn("google", {callbackUrl:"/"})}
          className="mt-4 w-full flex items-center justify-center gap-2 border border-gray-300 rounded-md py-2 bg-white hover:bg-gray-50 transition-colors"
        >
          <FcGoogle className="text-xl" /> Sign in with Google
        </motion.div>

        <p className="text-xs text-gray-500 text-center mt-4">
          Already have an account?{" "}
          <span className="text-yellow-600 font-medium hover:underline cursor-pointer" onClick={() => router.push("/login")}>
            Login
          </span>
        </p>
      </div>
    </motion.div>
  )
}
