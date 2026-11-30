
import React from 'react'
import AdminDashBoardMain from './AdminDashBoardMain'
import connectDb from '@/config/db'
import Order from '@/models/order.model'
import Medicine from '@/models/medicine.model'
import User from '@/models/user.model'

const AdminDashBoard = async () => {
  await connectDb()

  const [
    orders,
    totalCustomers,
    totalMedicines,
    totalDeliveryBoys
  ] = await Promise.all([
    Order.find({}).sort({ createdAt: -1 }).lean(),
    User.countDocuments({ role: 'user' }),
    Medicine.countDocuments({}),
    User.countDocuments({ role: 'deliveryBoy' })
  ])

  // Total orders
  const totalOrders = orders.length

  // Pending deliveries
  const pendingDeliveries = orders.filter(
    (o) => o.status === 'Pending'
  ).length

  // Total revenue
  const totalRevenue = orders.reduce(
    (sum, o) => sum + (Number(o.totalAmount) || 0),
    0
  )

  const now = new Date()

  // Today's earnings
  const startOfDay = new Date(now)
  startOfDay.setHours(0, 0, 0, 0)

  const todaysOrders = orders.filter((o) => {
    const createdAt = new Date(o.createdAt)
    return createdAt >= startOfDay && createdAt <= now
  })

  const todayRevenue = todaysOrders.reduce(
    (sum, o) => sum + (Number(o.totalAmount) || 0),
    0
  )

  // Last 7 days earnings
  const sevenDaysAgo = new Date(now)
  sevenDaysAgo.setDate(now.getDate() - 6)
  sevenDaysAgo.setHours(0, 0, 0, 0)

  const sevenDaysOrders = orders.filter((o) => {
    const createdAt = new Date(o.createdAt)
    return createdAt >= sevenDaysAgo && createdAt <= now
  })

  const sevenDaysRevenue = sevenDaysOrders.reduce(
    (sum, o) => sum + (Number(o.totalAmount) || 0),
    0
  )

  // Recent orders
  const recentOrders = orders.slice(0, 5).map((o) => ({
    _id: String(o._id),
    totalAmount: Number(o.totalAmount) || 0,
    status: String(o.status),
    createdAt: new Date(o.createdAt).toISOString()
  }))

  return (
    <AdminDashBoardMain
      stats={{
        totalOrders,
        totalCustomers,
        totalMedicines,
        totalDeliveryBoys,
        pendingDeliveries,
        earnings: {
          today: todayRevenue,
          sevenDays: sevenDaysRevenue,
          total: totalRevenue
        },
        recentOrders
      }}
    />
  )
}

export default AdminDashBoard
