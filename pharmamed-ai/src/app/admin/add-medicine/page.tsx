"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import axios from "axios"

export default function AddMedicines() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    quantity: "",
    image: null as Blob | null,
    category: "",
    manufacturer: "",
    expiryDate: "",
  })
  const [preview, setPreview] = useState<string | null>(null)

  const categories = [
    "Antibiotics",
    "Pain Relief",
    "Vitamins & Supplements",
    "Cardiac Care",
    "Diabetes Care",
    "Respiratory Care",
    "Dermatology",
    "Neurology",
    "Pediatrics",
    "General OTC",
  ]

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setFormData({ ...formData, image: file })
      setPreview(URL.createObjectURL(file))
    }
  }

  const removePreview = () => {
    setFormData({ ...formData, image: null })
    setPreview(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const data = new FormData()
    data.append("name", formData.name)
    data.append("description", formData.description)
    data.append("price", formData.price)
    data.append("quantity", formData.quantity)
    if (formData.image) {
      data.append("image", formData.image)
    }
    data.append("category", formData.category)
    data.append("manufacturer", formData.manufacturer)
    data.append("expiryDate", formData.expiryDate)
    try
   {
    const res= await axios.post("/api/admin/add-medicine", data);
    console.log("Medicine added successfully:", res.data)
    router.push("/")
   }   
   catch(err){
    console.error("Error adding medicine:", err)
   }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <div className="max-w-3xl w-full bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-3xl font-bold text-yellow-600 mb-4">Add New Medicine</h1>
        <p className="text-gray-600 mb-6">
          Fill out the form below to add a new medicine to the PharmaMed system. 
          Ensure all details are accurate, including category, manufacturer, and expiry date.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Medicine Name
            </label>
            <input id="name" type="text" name="name" value={formData.name}
              onChange={handleChange} className="w-full border rounded-md px-3 py-2" required />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea id="description" name="description" value={formData.description}
              onChange={handleChange} className="w-full border rounded-md px-3 py-2" required />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                Price
              </label>
              <input id="price" type="text" name="price" value={formData.price}
                onChange={handleChange} className="w-full border rounded-md px-3 py-2" required />
            </div>
            <div>
              <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
                Quantity
              </label>
              <input id="quantity" type="text" name="quantity" value={formData.quantity}
                onChange={handleChange} className="w-full border rounded-md px-3 py-2" required />
            </div>
          </div>

          <div>
            <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-1">
              Upload Medicine Image
            </label>
            <input id="image" type="file" name="image" accept="image/*"
              onChange={handleFileChange} className="w-full border rounded-md px-3 py-2" />
          </div>

        
        {preview && (
        <div className="mt-2 relative inline-block">
            <p className="text-sm text-gray-600 mb-1">Image Preview:</p>
            <div className="relative w-40 h-40">
            <Image
                src={preview}
                alt="Preview"
                fill
                className="object-cover rounded-md border"
            />
            <button
                type="button"
                onClick={() => {
                setFormData({ ...formData, image: null })
                setPreview(null)
                }}
                className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-700"
            >
                X
            </button>
            </div>
        </div>
        )}


          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select id="category" name="category" value={formData.category}
              onChange={handleChange} className="w-full border rounded-md px-3 py-2" required>
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="manufacturer" className="block text-sm font-medium text-gray-700 mb-1">
              Manufacturer
            </label>
            <input id="manufacturer" type="text" name="manufacturer" value={formData.manufacturer}
              onChange={handleChange} className="w-full border rounded-md px-3 py-2" />
          </div>

          <div>
            <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-1">
              Expiry Date
            </label>
            <input id="expiryDate" type="date" name="expiryDate" value={formData.expiryDate}
              onChange={handleChange} className="w-full border rounded-md px-3 py-2" />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button type="submit"
              className="flex-1 bg-yellow-500 text-white font-semibold py-2 rounded-md hover:bg-yellow-600">
              Save Medicine
            </button>
            <button type="button" onClick={() => router.push("/")}
              className="flex-1 bg-gray-300 text-gray-800 font-semibold py-2 rounded-md hover:bg-gray-400">
              Back to Home
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
