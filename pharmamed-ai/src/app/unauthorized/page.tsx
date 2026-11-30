"use client"

import React from "react"
import { FaLock } from "react-icons/fa"

export default function Unauthorized() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-red-100 to-red-200 text-center px-4">
      <FaLock size={60} className="text-red-600 mb-6" />
      <h1 className="text-4xl font-bold text-gray-800 mb-4">Unauthorized Access</h1>
      <p className="text-lg text-gray-600 max-w-md">
        You do not have permission to view this page. Please log in with the
        correct account or contact support if you believe this is a mistake.
      </p>
    </section>
  )
}
