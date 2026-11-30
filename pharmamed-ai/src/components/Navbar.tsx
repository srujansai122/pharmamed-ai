"use client"

import React, { useState } from "react"
import { motion } from "motion/react"
import { FaBars, FaTimes, FaHome, FaUser, FaBoxOpen, FaSignOutAlt, FaSearch, FaShoppingCart } from "react-icons/fa"
import { useRouter } from "next/navigation"
import mongoose from "mongoose"
import Image from "next/image"
import { FaPlusCircle, FaTasks } from "react-icons/fa"
import { signOut } from "next-auth/react"
import Link from "next/link"
import { FaUsersViewfinder } from "react-icons/fa6"
import { useSelector } from "react-redux"
import { RootState } from "@/redux/store"

interface IUser {
  _id?: mongoose.Types.ObjectId
  name: string
  email: string
  password?: string
  mobile?: string
  image?: string
  role: "user" | "deliveryBoy" | "admin"
}

export default function Navbar({ user }: { user: IUser }) {
  
  const {cartData}= useSelector((state:RootState)=>state.cart)
  const [open, setOpen] = useState(false)
  // const [search, setSearch] = useState("")
  const router = useRouter()
  const cartCount = cartData.length;

  // const handleSearch = (e: React.FormEvent) => {
  //   e.preventDefault()
  //   if (!search.trim()) return
  //   router.push(`/search?query=${encodeURIComponent(search)}`)
  //   setSearch("")
  // }

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-yellow-500 text-white shadow-md fixed top-0 left-0 z-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <div
          className="flex items-center font-bold text-lg cursor-pointer"
          onClick={() => router.push("/")}
        >
          PharmaMed
        </div>

        <div className="hidden md:flex items-center gap-6">
          <button className="flex items-center gap-2 hover:text-yellow-200" onClick={() => router.push("/")}>
            <FaHome /> Home
          </button>

          {user.role === "user" && (
            <>
              {/* <form onSubmit={handleSearch} className="flex items-center bg-white rounded-md px-2 py-1 text-black">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search..."
                  className="focus:outline-none text-sm"
                />
                <button type="submit" className="ml-2 text-yellow-600 hover:text-yellow-700">
                  <FaSearch />
                </button>
              </form> */}

              <div className="relative cursor-pointer hover:text-yellow-200" onClick={() => router.push("/user/cart")}>
                <FaShoppingCart size={20} />
                {cartCount >= 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-1">
                    {cartCount}
                  </span>
                )}
              </div>
            </>
          )}

           {
            user.role=='user' &&
          <button onClick={() => router.push("/user/my-orders")} className="flex items-center gap-2 hover:text-yellow-200">
            <FaBoxOpen /> My Orders
          </button>
          }

        {user.role === "admin" && (
          <>
            <Link href="/admin/add-medicine" className="flex items-center gap-2 hover:text-yellow-200">
              <FaPlusCircle /> Add Medicine
            </Link>

            <Link href="/admin/manage-orders" className="flex items-center gap-2 hover:text-yellow-200">
              <FaTasks /> Manage
            </Link>

             <Link href="/admin/view-medicines" className="flex items-center gap-2 hover:text-yellow-200">
              <FaUsersViewfinder /> View
            </Link>
          </>
        )}

          <button onClick={() => signOut({ callbackUrl: "/login" })} className="flex items-center gap-2 hover:text-yellow-200">
            <FaSignOutAlt /> Logout
          </button>

          <div className="cursor-pointer flex items-center">
            {user?.image ? (
              <Image
                src={user.image}
                alt="Profile"
                width={32}
                height={32}
                className="rounded-full border-2 border-white object-cover"
                />
              ) : (
                <FaUser size={22} />
              )}
              {user.name && <span className="ml-2">{user.name}</span>}
              {user.role && <span className="ml-2 text-sm text-yellow-200">({user.role})</span>}
          </div>
        </div>


        <div className="md:hidden">
          <button onClick={() => setOpen(!open)}>
            {open ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-yellow-600 flex flex-col items-center gap-4 py-4"
        >
          <button onClick={() => { router.push("/"); setOpen(false) }} className="flex items-center gap-2 hover:text-yellow-200">
            <FaHome /> Home
          </button>

          {user.role === "user" && (
            <>
              {/* <form onSubmit={handleSearch} className="flex items-center bg-white rounded-md px-2 py-1 text-black w-3/4">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search..."
                  className="focus:outline-none text-sm flex-grow"
                />
                <button type="submit" className="ml-2 text-yellow-600 hover:text-yellow-700">
                  <FaSearch />
                </button>
              </form> */}

              <button onClick={() => { router.push("/user/cart"); setOpen(false) }} className="flex items-center gap-2 hover:text-yellow-200">
                <FaShoppingCart /> Cart ({cartCount})
              </button>
            </>
          )}

          {
            user.role=='user' &&<button onClick={() => { router.push("/user/my-orders"); setOpen(false) }} className="flex items-center gap-2 hover:text-yellow-200">
            <FaBoxOpen /> My Orders
          </button>
          }

          {user.role === "admin" && (
          <>
            <Link href="/admin/add-medicine" className="flex items-center gap-2 hover:text-yellow-200">
              <FaPlusCircle /> Add Medicine
            </Link>

            <Link href="/admin/manage-orders" className="flex items-center gap-2 hover:text-yellow-200">
              <FaTasks /> Manage Orders
            </Link>

             <Link href="/admin/view-medicines" className="flex items-center gap-2 hover:text-yellow-200">
              <FaUsersViewfinder /> View
            </Link>
          </>
        )}

          

          <button onClick={() => { signOut({ callbackUrl: "/login" }); setOpen(false) }} className="flex items-center gap-2 hover:text-yellow-200">
            <FaSignOutAlt /> Logout
          </button>

          <div className="flex items-center">
            {user?.image ? (
              <Image
                src={user.image}
                alt="Profile"
                width={32}
                height={32}
                className="rounded-full border-2 border-white object-cover"
              />
            ) : (
              <FaUser size={22} />
            )}
            {user.name && <span className="ml-2">{user.name}</span>}
            {user.role && <span className="ml-2 text-sm text-yellow-200">({user.role})</span>}
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}
