"use client"

import {
  FaCapsules,
  FaBandAid,
  FaLeaf,
  FaHeartbeat,
  FaSyringe,
  FaLungs,
  FaStethoscope,
  FaBrain,
  FaChild,
  FaPills,
} from "react-icons/fa"

const categories = [
  { id: 1, name: "Antibiotics", icon: FaCapsules, color: "text-blue-600" },
  { id: 2, name: "Pain Relief", icon: FaBandAid, color: "text-red-500" },
  { id: 3, name: "Vitamins & Supplements", icon: FaLeaf, color: "text-green-500" },
  { id: 4, name: "Cardiac Care", icon: FaHeartbeat, color: "text-pink-500" },
  { id: 5, name: "Diabetes Care", icon: FaSyringe, color: "text-purple-500" },
  { id: 6, name: "Respiratory Care", icon: FaLungs, color: "text-teal-500" },
  { id: 7, name: "Dermatology", icon: FaStethoscope, color: "text-orange-500" },
  { id: 8, name: "Neurology", icon: FaBrain, color: "text-indigo-500" },
  { id: 9, name: "Pediatrics", icon: FaChild, color: "text-yellow-500" },
  { id: 10, name: "General OTC", icon: FaPills, color: "text-gray-600" },
]

const CategoriesGrid = () => {
  return (
    <div className="w-full bg-gray-100 py-8">
      <h2 className="text-2xl font-bold text-center text-yellow-600 mb-6">
        Categories
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 px-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="bg-white shadow-md rounded-lg flex flex-col items-center justify-center p-4 hover:shadow-lg transition cursor-pointer"
          >
            <cat.icon className={`${cat.color} text-4xl mb-2`} />
            <span className="text-sm font-semibold text-gray-700 text-center">
              {cat.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CategoriesGrid
