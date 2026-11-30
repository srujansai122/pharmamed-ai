'use client'
import React, { useState } from 'react'
import {
  ShoppingBag,
  Users,
  Pill,
  Truck,
  Bike,
  IndianRupee,
  TrendingUp,
  CalendarDays,
  ArrowUpRight,
  Clock,
  Package,
  ChartNoAxesCombined
} from 'lucide-react'

type Props = {
  stats: {
    totalOrders: number
    totalCustomers: number
    totalMedicines: number
    totalDeliveryBoys: number
    pendingDeliveries: number

    earnings: {
      today: number
      sevenDays: number
      total: number
    }

    recentOrders: {
      _id: string
      totalAmount: number
      status: string
      createdAt: string
    }[]
  }
}

const AdminDashBoardMain = ({ stats }: Props) => {

  const [filter, setFilter] = useState<
    'today' | 'sevenDays' | 'total'
  >('today')

  const formatPrice = (amount: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)

  // Selected earnings
  const currentEarning =
    filter === 'today'
      ? stats.earnings.today
      : filter === 'sevenDays'
      ? stats.earnings.sevenDays
      : stats.earnings.total

  const earningTitle =
    filter === 'today'
      ? "Today's Earnings"
      : filter === 'sevenDays'
      ? 'Last 7 Days Earnings'
      : 'Total Earnings'

  // Dashboard statistics
  const dashboardCards = [
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      icon: ShoppingBag,
      color: 'blue',
      description: 'All orders received'
    },
    {
      title: 'Total Customers',
      value: stats.totalCustomers,
      icon: Users,
      color: 'purple',
      description: 'Registered customers'
    },
    {
      title: 'Total Medicines',
      value: stats.totalMedicines,
      icon: Pill,
      color: 'emerald',
      description: 'Medicines in database'
    },
    {
      title: 'Total Delivery Boys',
      value: stats.totalDeliveryBoys,
      icon: Bike,
      color: 'orange',
      description: 'Registered delivery partners'
    },
    {
      title: 'Pending Deliveries',
      value: stats.pendingDeliveries,
      icon: Truck,
      color: 'pink',
      description: 'Orders awaiting processing'
    }
  ]

  // Card colors
  const colorStyles: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600',
    purple: 'bg-purple-50 text-purple-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    orange: 'bg-orange-50 text-orange-600',
    pink: 'bg-pink-50 text-pink-600'
  }

  // Order status styles
  const getStatusStyle = (status: string) => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return 'bg-emerald-50 text-emerald-700'

      case 'pending':
        return 'bg-amber-50 text-amber-700'

      case 'cancelled':
        return 'bg-red-50 text-red-700'

      case 'shipped':
      case 'out for delivery':
        return 'bg-blue-50 text-blue-700'

      default:
        return 'bg-slate-100 text-slate-600'
    }
  }

  return (
    <div className="min-h-screen mt-10 w-full bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Admin Dashboard
          </h1>

          <p className="text-sm text-slate-500 mt-2">
            Welcome back! Here's what's happening with your store.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-600">
          <CalendarDays size={18} />

          {new Date().toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          })}
        </div>

      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-7">

        {dashboardCards.map((card) => {
          const Icon = card.icon

          return (
            <div
              key={card.title}
              className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition-shadow"
            >

              <div className="flex justify-between items-center">

                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorStyles[card.color]}`}>
                  <Icon size={23} />
                </div>

                <ArrowUpRight
                  size={19}
                  className="text-slate-300"
                />

              </div>

              <p className="text-sm text-slate-500 mt-5">
                {card.title}
              </p>

              <h2 className="text-3xl font-bold text-slate-900 mt-1">
                {card.value.toLocaleString('en-IN')}
              </h2>

              <p className="text-xs text-slate-400 mt-2">
                {card.description}
              </p>

            </div>
          )
        })}

      </div>

      {/* Earnings Analytics */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-7 mb-7">

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">

          <div>

            <div className="flex items-center gap-2 text-slate-500 mb-2">
              <ChartNoAxesCombined size={19} />

              <span className="text-sm font-medium">
                Revenue Overview
              </span>
            </div>

            <h2 className="text-xl font-bold text-slate-900">
              Earnings Analytics
            </h2>

          </div>

          <select
            value={filter}
            onChange={(e) =>
              setFilter(e.target.value as typeof filter)
            }
            className="w-full sm:w-52 px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="today">Today</option>
            <option value="sevenDays">Last 7 Days</option>
            <option value="total">Total Earnings</option>
          </select>

        </div>

        {/* Selected Earnings */}
        <div className="mt-7 bg-slate-50 rounded-2xl p-6 sm:p-8">

          <div className="flex items-center justify-between">

            <p className="text-sm font-medium text-slate-500">
              {earningTitle}
            </p>

            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <IndianRupee size={22} />
            </div>

          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3">
            {formatPrice(currentEarning)}
          </h2>

          <div className="flex items-center gap-2 mt-3 text-sm text-emerald-600">
            <TrendingUp size={17} />

            <span className="font-medium">
              Platform earnings
            </span>
          </div>

        </div>

        {/* Earnings Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">

          {[
            {
              title: "Today's Revenue",
              amount: stats.earnings.today
            },
            {
              title: 'Last 7 Days',
              amount: stats.earnings.sevenDays
            },
            {
              title: 'Total Revenue',
              amount: stats.earnings.total
            }
          ].map((item) => (

            <div
              key={item.title}
              className="border border-slate-100 rounded-xl p-4"
            >

              <p className="text-xs text-slate-500">
                {item.title}
              </p>

              <p className="text-lg font-bold text-slate-900 mt-2">
                {formatPrice(item.amount)}
              </p>

            </div>

          ))}

        </div>

      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

        <div className="flex items-center justify-between p-5 sm:p-7 border-b border-slate-100">

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Recent Orders
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Latest orders received on your platform
            </p>
          </div>

          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Package size={21} />
          </div>

        </div>

        {stats.recentOrders.length === 0 ? (

          <div className="py-14 text-center">

            <ShoppingBag
              size={35}
              className="mx-auto text-slate-300"
            />

            <p className="font-semibold text-slate-700 mt-3">
              No orders yet
            </p>

            <p className="text-sm text-slate-400 mt-1">
              Your recent orders will appear here.
            </p>

          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-slate-50">

                <tr className="text-xs uppercase tracking-wider text-slate-500">

                  <th className="px-5 py-4 font-semibold">
                    Order ID
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Amount
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Status
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Date
                  </th>

                </tr>

              </thead>

              <tbody className="divide-y divide-slate-100">

                {stats.recentOrders.map((order) => (

                  <tr
                    key={order._id}
                    className="hover:bg-slate-50 transition-colors"
                  >

                    <td className="px-5 py-4">

                      <span className="font-semibold text-sm text-slate-800">
                        #{order._id.slice(-8).toUpperCase()}
                      </span>

                    </td>

                    <td className="px-5 py-4">

                      <span className="font-semibold text-sm text-slate-900">
                        {formatPrice(order.totalAmount)}
                      </span>

                    </td>

                    <td className="px-5 py-4">

                      <span className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusStyle(order.status)}`}>
                        {order.status}
                      </span>

                    </td>

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-2 text-sm text-slate-500 whitespace-nowrap">

                        <Clock size={15} />

                        {new Date(order.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  )
}

export default AdminDashBoardMain
