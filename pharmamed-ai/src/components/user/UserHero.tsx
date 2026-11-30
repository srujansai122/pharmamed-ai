"use client"

import { RootState } from "@/redux/store"
import { FaPills, FaRobot, FaStethoscope, FaWhatsapp } from "react-icons/fa"
import { useSelector } from "react-redux"

export default function UserHero() {
  const {userData}=useSelector((state:RootState)=>state.user)

  return (
    <section className="bg-linear-to-r from-amber-100 to-yellow-200 py-26 text-center">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">
        Your AI Health Companion
      </h1>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
        A medicine delivery platform with an AI-powered interaction checker
        and chat recommendation system. People can know what medicines to buy
        — like having a virtual medicine assistant for health.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
        <div className="flex flex-col items-center">
          <FaPills size={40} className="text-yellow-600 mb-3" />
          <span className="font-semibold text-gray-700">Medicine Delivery</span>
        </div>
        <div className="flex flex-col items-center">
          <FaRobot size={40} className="text-yellow-600 mb-3" />
          <span className="font-semibold text-gray-700">AI Assistant</span>
        </div>
        <div className="flex flex-col items-center">
          <FaWhatsapp size={40} className="text-yellow-600 mb-3" />
          <span className="font-semibold text-gray-700">Chat Recommendations</span>
        </div>
      </div>
    </section>
  )
}
