'use client'

import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { IDeliveryAssignment } from '@/models/deliveryAssignment.model'
import { MapPin, Package, Check, X, Truck, LocateIcon, CheckCircle2, LocateFixed, Phone, User, IndianRupee, PackageCheck } from 'lucide-react'
import {getSocket} from '@/config/socket'
import { RootState } from '@/redux/store'
import { useSelector } from 'react-redux'
import MapLive from '../MapLive'
import DeliveryChat from './DeliveryChat'

interface ILocation{
  latitude:number;
  longitude:number;
}
function DeliveryPartnerDashBoard({earning}:{earning:number}) {
  const [assignments, setAssignments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [userLocation,setUserLocation]=useState<ILocation>({latitude:0,longitude:0});
  const [activeOrder,setActiveOrder]=useState<any>(null);
  const [deliveryBoyLocation,setDeliveryBoyLocation]=useState<ILocation>({latitude:0,longitude:0});
  const {userData}=useSelector((state:RootState)=>state.user);
  const [showOtpBox,setShowOtpBox]=useState(false)
  const [otp,setOtp]=useState("");
  const [otpError,setOtpError]=useState("");
  const [sendOtpLoading, setSendOtpLoading]=useState(false)
  const [verifyOtpLoading,setVerifyOtpLoading]=useState(false);


  const fetchAssignments = async () => {
      try {
        const res = await axios.get('/api/delivery/get-assignments')
        setAssignments(res.data.assignments || res.data || [])
      } catch (error) {
        console.log(error, 'in delivery partner dashboard')
      } finally {
        setLoading(false)
      }
    }

  const fetchCurrentOrderAssignment= async()=>{
    try{
      const res=await axios.get('/api/delivery/current-order');
      if(res.data.active)
      {
        setActiveOrder(res.data.assignment);
        console.log(res.data.assignment)
        setUserLocation({
          latitude:res.data.assignment.order.address.latitude,
          longitude:res.data.assignment.order.address.longitude
        });
      }
      else
        setActiveOrder(null);
  }
    catch(error){
      console.log(error,"error fetching current order assignment")
    }
  }


useEffect(():any => {
    const socket = getSocket();
    socket.on("new-order-assignment",(deliveryAssignment)=>{
      setAssignments((prev)=>[...prev,deliveryAssignment])
    })
    return () => {
      socket.off("new-order-assignment");
    }
},[]);

  useEffect(()=>{
    fetchCurrentOrderAssignment();
    fetchAssignments();
  },[userData]);



  useEffect(()=>{
    if(!userData?._id) return;
    const socket=getSocket();

     if(!navigator.geolocation) return;
     const watchId=navigator.geolocation.watchPosition(pos=>{
       const lat=pos.coords.latitude;
       const long=pos.coords.longitude;
       socket.emit("update-location",{userId:userData?._id,latitude:lat,longitude:long});
       setDeliveryBoyLocation({
        latitude:lat,
        longitude:long
       });
    },err=>{
      console.log('error in watcher geo location',err);
    },{enableHighAccuracy:true});

    return ()=>{
      navigator.geolocation.clearWatch(watchId);
    }
  },[userData?._id])


  useEffect(()=>{
    const socket=getSocket();

    socket.on("update-deliveryboy-location",({userId,location})=>{
      setDeliveryBoyLocation({
        latitude:location.coordinates[1],
        longitude:location.coordinates[0]
      })
    })

    return ()=>{socket.off("update-deliveryboy-location")}
  },[])
  const handleAccept = async (assignmentId: string) => {
    try {
      await axios.post(
        `/api/delivery/assignment/${assignmentId}/accept`
      )
      fetchCurrentOrderAssignment()
    } catch (error) {
      console.log(error, 'error accepting assignment')
    }
  }

 const handleReject = async (assignmentId: string) => {
  try {
    await axios.post(
      `/api/delivery/assignment/${assignmentId}/reject`
    );
    fetchCurrentOrderAssignment();
    window.location.reload()
  } catch (error) {
    console.log(error, "error rejecting assignment");
  }
};

  const sendOtp=async()=>{
    setSendOtpLoading(true)
    try {
      const res=await axios.post("/api/delivery/otp/send",{orderId:activeOrder.order._id});
      console.log(res.data)
      setShowOtpBox(true)
      setSendOtpLoading(false);
    } catch (error) {

      console.log("error in sending otp")
      setSendOtpLoading(false);
    }

  }


   const verifyOtp=async()=>{
    setVerifyOtpLoading(true)
    try {
      const res=await axios.post("/api/delivery/otp/verify",{orderId:activeOrder.order._id,otp:otp});
      console.log(res.data)
      setShowOtpBox(false)
      setActiveOrder(null);
      setVerifyOtpLoading(false);
      await fetchCurrentOrderAssignment()
      window.location.reload()
    } catch (error) {
      setOtpError("otp verification error");
      setVerifyOtpLoading(false);
      console.log("error in verifying otp")
    }
  }



  if (loading) {
    return (
      <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="h-8 w-56 bg-gray-200 rounded animate-pulse mb-6" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-56 bg-white rounded-2xl animate-pulse"
              />
            ))}
          </div>
        </div>
      </div>
    )
  }


if (!activeOrder && assignments.length === 0) {
  const todayEarning = [
    {
      name: "Today",
      earning: earning,
      deliveries: earning / 60,
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-2xl space-y-6">

        {/* Empty State */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center shadow-sm">
          <div className="w-20 h-20 mx-auto rounded-full bg-blue-50 flex items-center justify-center">
            <PackageCheck className="w-10 h-10 text-blue-600" />
          </div>

          <h2 className="text-xl font-bold text-gray-800 mt-5">
            No Active Deliveries
          </h2>

          <p className="text-gray-500 mt-2 text-sm">
            You don't have any assigned deliveries right now.
            New delivery assignments will appear here.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            You're available for deliveries
          </div>
        </div>

        {/* Today's Earnings */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            Today's Earnings
          </h3>

          <div className="grid grid-cols-2 gap-4">
            {todayEarning.map((item, index) => (
              <React.Fragment key={index}>
                <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                  <p className="text-sm text-gray-500">
                    Total Earnings
                  </p>
                  <h2 className="text-2xl font-bold text-green-600 mt-2">
                    ₹{item.earning}
                  </h2>
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                  <p className="text-sm text-gray-500">
                    Completed Deliveries
                  </p>
                  <h2 className="text-2xl font-bold text-blue-600 mt-2">
                    {Math.floor(item.deliveries)}
                  </h2>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
if (activeOrder && userLocation) {
  const order = activeOrder.order

  return (
    <div className="min-h-screen bg-[#fffdf7] px-3 py-8 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-7xl space-y-7">

        {/* PAGE HEADER */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-yellow-600">
              <Truck size={18} />
              Delivery Dashboard
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Active Delivery
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage your delivery, view customer details and track locations.
            </p>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>

            <span className="text-sm font-bold capitalize text-green-700">
              {activeOrder.status}
            </span>
          </div>

        </div>

        {/* ORDER SUMMARY */}
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

          <div className="mb-5 flex items-center justify-between gap-3">

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-100 text-yellow-600">
                <Package size={23} />
              </div>

              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Order Summary
                </h2>
                <p className="text-xs text-slate-500">
                  Order details and payment information
                </p>
              </div>
            </div>

            <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${
              order.status === 'Delivered'
                ? 'bg-green-50 text-green-700'
                : order.status === 'Out for delivery'
                ? 'bg-yellow-100 text-yellow-700'
                : 'bg-slate-100 text-slate-600'
            }`}>
              {order.status}
            </span>

          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {/* Order ID */}
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-400">
                Order ID
              </p>
              <p className="mt-2 break-all text-sm font-bold text-slate-800">
                {order._id}
              </p>
            </div>
            <div className="rounded-2xl bg-yellow-50 p-4">
              <p className="text-xs font-medium text-slate-500">
                Total Amount
              </p>
              <div className="mt-2 flex items-center gap-1 text-lg font-extrabold text-slate-900">
                <IndianRupee size={18} />
                {order.totalAmount?.toLocaleString('en-IN')}
              </div>
            </div>

            {/* Payment */}
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-400">
                Payment Method
              </p>
              <p className="mt-2 text-sm font-bold text-slate-800">
                {order.paymentMethod}
              </p>
              <p className={`mt-1 text-xs font-semibold ${
                order.isPaid ? 'text-green-600' : 'text-orange-600'
              }`}>
                {order.isPaid ? 'Payment Completed' : 'Payment Pending'}
              </p>
            </div>

            {/* Accepted */}
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-400">
                Accepted At
              </p>
              <p className="mt-2 text-sm font-bold text-slate-800">
                {activeOrder.acceptedAt
                  ? new Date(activeOrder.acceptedAt).toLocaleDateString()
                  : 'N/A'}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {activeOrder.acceptedAt
                  ? new Date(activeOrder.acceptedAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })
                  : ''}
              </p>
            </div>

          </div>

        </section>

        {/* CUSTOMER DETAILS */}
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-100 text-yellow-600">
              <User size={23} />
            </div>

            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Customer Details
              </h2>
              <p className="text-xs text-slate-500">
                Customer contact and delivery address
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">

            {/* Customer */}
            <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-5">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-yellow-100 text-yellow-700">
                <User size={23} />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-slate-400">
                  Customer Name
                </p>
                <h3 className="mt-1 text-base font-bold text-slate-900">
                  {order.address.fullName}
                </h3>
              </div>

            </div>

            {/* Phone */}
            <a
              href={`tel:${order.address.mobile}`}
              className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-5 transition hover:border-yellow-300 hover:bg-yellow-50"
            >

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                <Phone size={22} />
              </div>

              <div>
                <p className="text-xs text-slate-400">
                  Customer Mobile
                </p>
                <h3 className="mt-1 text-base font-bold text-slate-900">
                  {order.address.mobile}
                </h3>
                <p className="mt-1 text-xs font-semibold text-green-600">
                  Tap to call customer
                </p>
              </div>

            </a>

          </div>

          {/* Address */}
          <div className="mt-4 rounded-2xl border border-yellow-200 bg-yellow-50/70 p-5">

            <div className="flex items-start gap-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-yellow-400 text-slate-900">
                <MapPin size={22} />
              </div>

              <div className="min-w-0">
                <h3 className="font-bold text-slate-900">
                  Delivery Address
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {order.address.location}, {order.address.city},
                  {' '}{order.address.state} - {order.address.pincode}
                </p>

                <p className="mt-2 text-xs text-slate-500">
                  Deliver to: {order.address.fullName}
                </p>

              </div>

            </div>

          </div>

        </section>

        {/* ORDERED MEDICINES */}
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

          <div className="mb-5 flex items-center justify-between gap-3">

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-100 text-yellow-600">
                <Package size={23} />
              </div>

              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Ordered Medicines
                </h2>
                <p className="text-xs text-slate-500">
                  Items to be delivered to customer
                </p>
              </div>
            </div>

            <span className="rounded-full bg-yellow-100 px-3 py-1.5 text-xs font-bold text-yellow-700">
              {order.items?.length || 0} Items
            </span>

          </div>

          <div className="space-y-3">

            {order.items?.map((item: any, index: number) => (

              <div
                key={item.medicine?.toString() || index}
                className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4"
              >

                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-yellow-600">
                      <Package size={25} />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-bold text-slate-900">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Quantity: {item.quantity}
                  </p>

                  <p className="mt-1 text-xs font-semibold text-slate-600">
                    ₹{item.price?.toLocaleString('en-IN')} per item
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <p className="text-xs text-slate-400">
                    Subtotal
                  </p>
                  <p className="mt-1 font-extrabold text-slate-900">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </p>
                </div>

              </div>

            ))}

          </div>

          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5">
            <span className="font-bold text-slate-600">
              Total Order Amount
            </span>

            <span className="text-xl font-extrabold text-slate-900">
              ₹{order.totalAmount?.toLocaleString('en-IN')}
            </span>
          </div>

        </section>

        {/* LIVE MAP */}
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:px-7">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-100 text-yellow-600">
                <LocateFixed size={23} />
              </div>

              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Live Delivery Location
                </h2>
                <p className="text-xs text-slate-500">
                  Navigate towards your customer's location
                </p>
              </div>

            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-green-600">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
              Tracking Active
            </div>

          </div>

          <div className="relative h-[350px] w-full overflow-hidden bg-slate-100 sm:h-[430px] lg:h-[500px]">

            <MapLive
              userLocation={userLocation}
              deliveryBoyLocation={deliveryBoyLocation}
            />

          </div>

          <div className="flex flex-wrap items-center gap-6 border-t border-slate-100 px-5 py-4 sm:px-7">

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-blue-500" />
              <span className="text-xs font-medium text-slate-600">
                Customer Location
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-yellow-500" />
              <span className="text-xs font-medium text-slate-600">
                Your Location
              </span>
            </div>

          </div>

        </section>

        {/* DELIVERY CHAT */}
        <section className="space-y-4">

          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Customer Communication
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Contact your customer regarding their delivery.
            </p>
          </div>

          <DeliveryChat
            orderId={order._id}
            deliveryBoyId={userData?._id!}
          />
        </section>
      
<div className="flex flex-col gap-4 rounded-2xl border border-yellow-200 bg-yellow-50/70 px-4 py-4">

    <div className="flex items-center justify-center gap-2 text-center">
        <CheckCircle2 size={17} className="shrink-0 text-green-600" />

        <p className="text-xs font-medium text-slate-600 sm:text-sm">
            Please verify the order items and customer address before delivery.
        </p>
    </div>

    {!activeOrder.order.deliveryOtpVerification && !showOtpBox && (
        <div className="flex justify-center">
            <button
                onClick={sendOtp}
                disabled={sendOtpLoading}
                className="rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {sendOtpLoading ? "Sending OTP..." : "Mark as Delivered"}
            </button>
        </div>
    )}

    {showOtpBox && (
        <div className="mx-auto flex w-full max-w-sm flex-col gap-3">

            <p className="text-center text-sm font-semibold text-slate-800">
                Enter Delivery OTP
            </p>

            <input
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={otp}
                onChange={(e) => {
                    setOtp(e.target.value.replace(/\D/g, ""));
                    setOtpError("");
                }}
                placeholder="Enter 4-digit OTP"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-center text-lg font-bold tracking-[0.5em] text-slate-800 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />

            {otpError && (
                <p className="text-center text-xs font-medium text-red-600">
                    {otpError}
                </p>
            )}

            <button
                onClick={verifyOtp}
                disabled={verifyOtpLoading || otp.length !== 4}
                className="rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {verifyOtpLoading ? "Verifying..." : "Verify OTP"}
            </button>

        </div>
    )}
</div>
      </div>
    </div>
  )
}
else
  return (
    <div className="min-h-screen pt-24 pb-10 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-7">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Delivery Assignments
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Manage your assigned orders
          </p>
        </div>

        {assignments.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center shadow-sm">
            <Package
              size={40}
              className="mx-auto text-yellow-500 mb-4"
            />

            <h2 className="text-lg font-semibold text-gray-800">
              No assignments
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              There are no delivery assignments available.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {assignments.map((assignment) => {
              const assignmentId =
                assignment._id?.toString() || ''

              const orderId =
                assignment.order?._id?.toString() || 'N/A'

              const location =
                assignment.order?.address?.location ||
                'Location not available'

              return (
                <div
                  key={assignmentId}
                  className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                >
                  <div className="px-5 py-4 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center">
                        <Package
                          size={20}
                          className="text-yellow-600"
                        />
                      </div>

                      <div>
                        <p className="text-xs text-gray-400">
                          Order ID
                        </p>

                        <p className="text-sm font-bold text-gray-800 break-all">
                          {orderId}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
                        <MapPin
                          size={20}
                          className="text-red-500"
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs text-gray-400 mb-1">
                          Delivery Address
                        </p>

                        <p className="text-sm font-medium text-gray-700 leading-6 break-words">
                          {location}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          handleAccept(assignmentId)
                        }
                        className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-2.5 px-4 rounded-xl font-semibold text-sm transition-colors"
                      >
                        <Check size={17} />
                        Accept
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleReject(assignmentId)
                        }
                        className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-red-50 text-red-500 border border-red-200 py-2.5 px-4 rounded-xl font-semibold text-sm transition-colors"
                      >
                        <X size={17} />
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default DeliveryPartnerDashBoard;