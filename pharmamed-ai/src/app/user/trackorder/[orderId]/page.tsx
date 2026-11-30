// 'use client'
// import MapLive from '@/components/MapLive';
// import { getSocket } from '@/config/socket';
// import { IMessage } from '@/models/message.model';
// import { RootState } from '@/redux/store';
// import axios from 'axios'
// import { Send } from 'lucide-react';
// import mongoose from 'mongoose';
// import { useParams } from 'next/navigation'
// import React, { useEffect, useState } from 'react'
// import { useSelector } from 'react-redux';

// interface IUser{
//     _id?:mongoose.Types.ObjectId,
//     name:string,
//     email:string,
//     password?:string,
//     mobile?:string,
//     image?:string,
//     role:"user"|"deliveryBoy"| "admin",
//     location?: {
//         type: {
//         type: StringConstructor;
//         enum: string[];
//         default: string;
//         };
//         coordinates: {
//         type: NumberConstructor[];
//         default: number[];
//         };
//     },
//     socketId:string | null,
//     isOnline:boolean
// }


// export interface IOrder {
//   _id?: mongoose.Types.ObjectId;

//   user: mongoose.Types.ObjectId;

//   items: [
//     {
//       medicine: mongoose.Types.ObjectId;
//       quantity: number;
//       name: string;
//       image: string;
//       price:number;
//     }
//   ];

//   totalAmount: number;

//   paymentMethod: "COD" | "STRIPE";

//   address: {
//     fullName: string;
//     mobile:string;
//     city: string;
//     pincode: string;
//     state: string;
//     location: string;
//     latitude: number;
//     longitude: number;
//   };

//   status: "Pending" | "Out for delivery" | "Delivered";
//   assignment?: mongoose.Types.ObjectId | null;
//   assignedDeliveryBoy?: IUser | null;
//   createdAt?: Date;
//   updatedAt?: Date;
//   isPaid:boolean
// }

// interface ILocation{
//   latitude:number;
//   longitude:number;
// }
// const TrackOrder = ({params}:{params:{orderId:string}}) => {
//   const {orderId}=useParams()
//   const [order,setOrder]=useState<IOrder>();
//   const [userLocation,setUserLocation]=useState<ILocation>({latitude:0,longitude:0});
//   const [deliveryBoyLocation,setDeliveryBoyLocation]=useState<ILocation>({latitude:0,longitude:0});
//   const {userData}=useSelector((state:RootState)=>state.user);
//   const [newMessage,setMessage]=useState<string>("");
//   const [chatMessages,setChatMessages]=useState<IMessage[]>();  
//   useEffect(()=>{
//     const getOrder=async()=>{
//       try {
//         const res=await axios.get(`/api/user/get-order/${orderId}`);
//         console.log(res.data)
//         setOrder(res.data);
//         setUserLocation({latitude:res.data.address.latitude,longitude:res.data.address.longitude});
//         setDeliveryBoyLocation({latitude:res.data.assignedDeliveryBoy.location.coordinates[1],
//           longitude:res.data.assignedDeliveryBoy.location.coordinates[0]
//         })
//       } catch (error) {
//         console.log(error,"error in trackorder user");
//       }
//     }
//     getOrder()
// },[userData?._id]);

// useEffect(():any=>{
//   const socket=getSocket();
//   socket.on("update-deliveryboy-location",(data)=>{
//     console.log("location from trackorder",location)
//       setDeliveryBoyLocation({
//         latitude:data.location.coordinates?.[1] ?? data.location.latitude,
//         longitude:data.location.coordinates?.[0] ?? data.location.longitude
//       })
//   })

//   return ()=>socket.off("update-deliveryboy-location")
// },[order])


//   useEffect(()=>{
//           const socket=getSocket();
//           socket.emit('join-room',orderId);
//           socket.on('send-message',(message)=>{
//           if(message.roomId==orderId)
//           {
//               setChatMessages((prev)=>[...prev!,message]);
//           }
//         })

//         return ()=>{socket.off("send-message")};
//     },[])


//   useEffect(()=>{
//       const getAllChatMessages=async()=>{
//         try {
//             const res=await axios.post("/api/chat/messages",{roomId:orderId})
//             console.log(res.data)
//             setChatMessages(res.data)
//         } catch (error) {
//             console.log("error in delivery chat error getting messages")
//         }
//       }
//       getAllChatMessages()
//     },[])

//     const sendMessage=()=>{
//         if(!newMessage || newMessage=="") return;
//        const socket=getSocket();
//        const message={
//         roomId:orderId,
//         senderId:userData?._id,
//         text:newMessage,
//         time:new Date().toLocaleTimeString([],{
//          hour:"2-digit",
//          minute:"2-digit"
//         })
//        }
//        socket.emit("send-message",message)
//        setMessage("");
//     }




//   return (
//     <div>

//        <MapLive
//               userLocation={userLocation}
//               deliveryBoyLocation={deliveryBoyLocation}
//             />

//         <div className="w-full h-[450px] flex flex-col bg-yellow-50 rounded-xl border border-yellow-200 shadow-lg overflow-hidden">
//     <div className="w-full bg-yellow-500 text-white px-4 py-3 shadow-md">
//       <h2 className="font-semibold text-lg">Delivery Chat</h2>
//       <p className="text-xs text-yellow-100">Chat with delivery partner</p>
//     </div>

//     <div className="flex-1 overflow-y-auto p-4 space-y-3">

//       {chatMessages?.map((msg, index) => (
//         <div
//           key={index}
//           className={`flex w-full ${
//             msg.senderId?.toString() === userData?._id!.toString()
//               ? "justify-end"
//               : "justify-start"
//           }`}
//         >
//           <div
//             className={`max-w-[80%] px-4 py-2 rounded-2xl shadow-sm break-words ${
//               msg.senderId?.toString() === userData?._id!.toString()
//                 ? "bg-yellow-500 text-white rounded-br-none"
//                 : "bg-white text-gray-800 border border-yellow-200 rounded-bl-none"
//             }`}
//           >
//             <p className="text-sm">{msg.text}</p>
//             <span className="block text-[10px] text-right mt-1 opacity-70">
//               {msg.time}
//             </span>
//           </div>
//         </div>
//       ))}

//     </div>

//     <div className="flex items-center gap-2 p-3 bg-white border-t border-yellow-200">
//       <input
//         value={newMessage}
//         onChange={(e) => setMessage(e.target.value)}
//         onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//         placeholder="Type your message..."
//         className="flex-1 px-4 py-3 rounded-full bg-yellow-50 border border-yellow-300 text-gray-800 text-sm outline-none focus:ring-2 focus:ring-yellow-400"
//       />

//       <button
//         onClick={sendMessage}
//         className="w-11 h-11 flex items-center justify-center rounded-full bg-yellow-500 hover:bg-yellow-600 text-white shadow-md transition-all"
//       >
//         <Send size={20} />
//       </button>
//     </div>
//   </div>
//     </div>
//   )
// }

// export default TrackOrder






'use client'

import MapLive from '@/components/MapLive'
import { getSocket } from '@/config/socket'
import { IMessage } from '@/models/message.model'
import { RootState } from '@/redux/store'
import axios from 'axios'
import {
  Send,
  MessageCircle,
  MapPin,
  Package,
  Truck,
  Clock,
  Navigation,
  ArrowLeft,
  Bike,
  HomeIcon,
  Sparkles
} from 'lucide-react'
import mongoose from 'mongoose'
import { useParams, useRouter } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'
import { useSelector } from 'react-redux'

interface IUser {
  _id?: mongoose.Types.ObjectId
  name: string
  email: string
  password?: string
  mobile?: string
  image?: string
  role: 'user' | 'deliveryBoy' | 'admin'
  location?: {
    type: {
      type: StringConstructor
      enum: string[]
      default: string
    }
    coordinates: {
      type: NumberConstructor[]
      default: number[]
    }
  }
  socketId: string | null
  isOnline: boolean
}

export interface IOrder {
  _id?: mongoose.Types.ObjectId
  user: mongoose.Types.ObjectId
  items: [{
    medicine: mongoose.Types.ObjectId
    quantity: number
    name: string
    image: string
    price: number
  }]
  totalAmount: number
  paymentMethod: 'COD' | 'STRIPE'
  address: {
    fullName: string
    mobile: string
    city: string
    pincode: string
    state: string
    location: string
    latitude: number
    longitude: number
  }
  status: 'Pending' | 'Out for delivery' | 'Delivered'
  assignment?: mongoose.Types.ObjectId | null
  assignedDeliveryBoy?: IUser | null
  createdAt?: Date
  updatedAt?: Date
  isPaid: boolean
}

interface ILocation {
  latitude: number
  longitude: number
}

const TrackOrder = () => {
  const { orderId } = useParams<{ orderId: string }>()

  const [order, setOrder] = useState<IOrder>()

  const [userLocation, setUserLocation] =
    useState<ILocation | null>(null)

  const [deliveryBoyLocation, setDeliveryBoyLocation] =
    useState<ILocation | null>(null)

  const { userData } = useSelector((state: RootState) => state.user)

  const [newMessage, setMessage] = useState('')
  const [chatMessages, setChatMessages] = useState<IMessage[]>([])
  const [loadingMessages, setLoadingMessages] = useState(true)

   const [suggestions, setSuggestions] = useState([
    "Hello",
    "Reached location",
    "How can I help you?"
  ]);
  
  const [showSuggestions, setShowSuggestions] = useState(false);

  const chatContainerRef = useRef<HTMLDivElement>(null)

  // Get order details
  useEffect(() => {
    if (!orderId) return

    const getOrder = async () => {
      try {
        const res = await axios.get(`/api/user/get-order/${orderId}`)

        setOrder(res.data)

        const latitude = Number(res.data.address.latitude)
        const longitude = Number(res.data.address.longitude)

        if (
          Number.isFinite(latitude) &&
          Number.isFinite(longitude) &&
          (latitude !== 0 || longitude !== 0)
        ) {
          setUserLocation({ latitude, longitude })
        }

        const coordinates =
          res.data.assignedDeliveryBoy?.location?.coordinates

        if (coordinates?.length >= 2) {
          const lat = Number(coordinates[1])
          const lng = Number(coordinates[0])

          if (
            Number.isFinite(lat) &&
            Number.isFinite(lng) &&
            (lat !== 0 || lng !== 0)
          ) {
            setDeliveryBoyLocation({
              latitude: lat,
              longitude: lng,
            })
          }
        }
      } catch (error) {
        console.log('Error getting order:', error)
      }
    }

    getOrder()
  }, [orderId])

  // Live delivery location
  useEffect(() => {
    const socket = getSocket()

    const handleLocationUpdate = (data: any) => {
      if (!data.location) return

      const latitude =
        data.location.coordinates?.[1] ??
        data.location.latitude

      const longitude =
        data.location.coordinates?.[0] ??
        data.location.longitude

      if (
        Number.isFinite(Number(latitude)) &&
        Number.isFinite(Number(longitude)) &&
        (Number(latitude) !== 0 || Number(longitude) !== 0)
      ) {
        setDeliveryBoyLocation({
          latitude: Number(latitude),
          longitude: Number(longitude),
        })
      }
    }

    socket.on('update-deliveryboy-location', handleLocationUpdate)

    return () => {
      socket.off('update-deliveryboy-location', handleLocationUpdate)
    }
  }, [])

  // Chat messages
  useEffect(() => {
    if (!orderId) return

    const socket = getSocket()

    socket.emit('join-room', orderId)

    const getAllChatMessages = async () => {
      try {
        setLoadingMessages(true)

        const res = await axios.post('/api/chat/messages', {
          roomId: orderId,
        })

        setChatMessages(res.data.messages || res.data || [])
      } catch (error) {
        console.log('Error getting chat messages:', error)
      } finally {
        setLoadingMessages(false)
      }
    }

    const handleReceiveMessage = (
      message: IMessage & { roomId?: string }
    ) => {
      if (message.roomId === orderId) {
        setChatMessages(prev => [...prev, message])
      }
    }

    getAllChatMessages()

    socket.on('send-message', handleReceiveMessage)

    return () => {
      socket.off('send-message', handleReceiveMessage)
    }
  }, [orderId])

  // Auto scroll chat
  useEffect(() => {
    const container = chatContainerRef.current

    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth',
      })
    }
  }, [chatMessages])

  // Send message
  const sendMessage = () => {
    const text = newMessage.trim()

    if (!text || !userData?._id || !orderId) return

    const socket = getSocket()

    socket.emit('send-message', {
      roomId: orderId,
      senderId: userData._id,
      text,
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    })

    setMessage('')
  }


    const getSuggestions=async()=>{
    try {
      const lastmessage=chatMessages?.filter((message)=>message.senderId!==userData?._id)?.at(-1)?.text
      const res=await axios.post("/api/chat/ai-suggestions",{message:lastmessage,role:"user"}) 
      console.log(res.data.suggestions)
      if(res.data.suggestions)
      {
        setSuggestions(res.data.suggestions)
      }
      setShowSuggestions(true)
    } catch (error) {
      console.log("error fetching suggestions ai in  deliverychat")
    }
  }
  const router = useRouter()

  return (
    <div className="min-h-screen bg-[#fffdf7] px-3 py-6 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-7xl space-y-7">

      <button
      onClick={() => router.push('/user/my-orders')}
      className="group mb-5 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:border-yellow-400 hover:bg-yellow-50 hover:text-yellow-700"
    >
      <ArrowLeft
        size={18}
        className="transition-transform group-hover:-translate-x-1"
      />
      Back to My Orders
    </button>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-yellow-600">
              <Package size={17} />
              ORDER TRACKING
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Track Your Order
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Follow your delivery partner and stay updated on your order.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-full border border-yellow-200 bg-yellow-50 px-4 py-2 sm:self-center">
            <span className={`h-2.5 w-2.5 rounded-full ${
              order?.status === 'Delivered'
                ? 'bg-green-500'
                : 'animate-pulse bg-yellow-500'
            }`} />

            <span className="text-sm font-bold text-slate-800">
              {order?.status || 'Loading status...'}
            </span>
          </div>

        </div>

        {/* Order Information */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-yellow-100 text-yellow-600">
              <Package size={23} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-400">
                Order ID
              </p>
              <p className="truncate text-sm font-bold text-slate-800">
                {order?._id?.toString() || orderId}
              </p>
            </div>

          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-yellow-100 text-yellow-600">
              <Truck size={23} />
            </div>

            <div>
              <p className="text-xs font-medium text-slate-400">
                Delivery Partner
              </p>
              <p className="text-sm font-bold text-slate-800">
                {order?.assignedDeliveryBoy?.name || 'Waiting for assignment'}
              </p>
            </div>

          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-yellow-100 text-yellow-600">
              <Clock size={23} />
            </div>

            <div>
              <p className="text-xs font-medium text-slate-400">
                Payment Method
              </p>
              <p className="text-sm font-bold text-slate-800">
                {order?.paymentMethod || 'Loading...'}
              </p>
            </div>

          </div>

        </div>

        {/* Delivery Location */}
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:px-7">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-100 text-yellow-600">
                <MapPin size={22} />
              </div>

              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Live Delivery Location
                </h2>
                <p className="text-xs text-slate-500">
                  Track your delivery partner in real time
                </p>
              </div>

            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-green-600">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
              Live Location
            </div>

          </div>

          {/* Map */}
          <div className="relative h-[350px] w-full overflow-hidden bg-slate-100 sm:h-[430px] lg:h-[500px]">

            {userLocation ? (
              <MapLive
                userLocation={userLocation}
                deliveryBoyLocation={deliveryBoyLocation}
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3 text-slate-400">
                <MapPin size={35} className="text-yellow-500" />
                <p className="text-sm font-semibold">
                  Loading delivery map...
                </p>
              </div>
            )}

          </div>
          <div className="flex flex-wrap items-center gap-6 border-t border-slate-100 px-5 py-4 sm:px-7">

            <div className="flex items-center gap-2">
              <HomeIcon/>
              <span className="text-xs font-medium text-slate-600">
                Your Location
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Bike/>
              <span className="text-xs font-medium text-slate-600">
                Delivery Partner
              </span>
            </div>

            {!deliveryBoyLocation && (
              <span className="text-xs text-slate-400">
                Waiting for delivery partner location...
              </span>
            )}

          </div>

        </section>

        {/* Delivery Address */}
        {order?.address && (
          <div className="flex items-start gap-4 rounded-2xl border border-yellow-200 bg-yellow-50/70 p-5">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-yellow-400 text-slate-900">
              <Navigation size={21} />
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                Delivery Address
              </h3>

              <p className="mt-1 text-sm text-slate-600">
                {order.address.fullName}
              </p>

              <p className="text-sm text-slate-600">
                {order.address.location}, {order.address.city},
                {' '}{order.address.state} - {order.address.pincode}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                {order.address.mobile}
              </p>
            </div>

          </div>
        )}

        {/* Chat Section */}
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

          {/* Chat Header */}
      
<div className="border-b border-slate-100 bg-white px-4 py-4 sm:px-6 sm:py-5">

  {/* Header */}
  <div className="flex items-center justify-between gap-3">

          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-yellow-400 text-slate-900 sm:h-12 sm:w-12">
              <MessageCircle size={23} />
            </div>

            <div className="min-w-0">
              <h2 className="truncate text-base font-extrabold text-slate-900 sm:text-lg">
                Delivery Chat
              </h2>
              <p className="truncate text-xs text-slate-500 sm:text-sm">
                Chat with your delivery partner
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-green-50 px-3 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            <span className="text-xs font-bold text-green-700">
              Live
            </span>
          </div>

        </div>

  
        <div className="mt-4 rounded-2xl border border-yellow-100 bg-yellow-50/60 p-3 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">

            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-yellow-100 text-yellow-700">
                <Sparkles size={17} />
              </div>

              <div>
                <p className="text-sm font-bold text-slate-800">
                  Groq AI Quick Replies
                </p>
                <p className="text-[11px] text-slate-500">
                  Smart suggestions for your chat
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => getSuggestions()}
              className="inline-flex items-center gap-1.5 rounded-full bg-yellow-400 px-4 py-2 text-xs font-bold text-slate-900 shadow-sm transition hover:bg-yellow-500 active:scale-95"
            >
              <Sparkles size={14} />
             Groq AI Suggest
            </button>

          </div>

          {showSuggestions && (
            <div className="mt-3 flex flex-wrap gap-2">
              {suggestions.slice(0, 3).map((suggestion, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setMessage(suggestion)}
                  className="max-w-full rounded-xl border border-yellow-200 bg-white px-3 py-2 text-left text-xs font-medium text-slate-700 shadow-sm transition hover:border-yellow-400 hover:bg-yellow-100 active:scale-95 sm:text-sm"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

        </div>

      </div>


          {/* Messages */}
          <div
            ref={chatContainerRef}
            className="h-[380px] overflow-y-auto bg-[#fafafa] px-4 py-6 sm:h-[450px] sm:px-7"
          >

            {loadingMessages ? (

              <div className="flex h-full items-center justify-center">
                <p className="animate-pulse text-sm font-medium text-slate-400">
                  Loading messages...
                </p>
              </div>

            ) : chatMessages.length === 0 ? (

              <div className="flex h-full flex-col items-center justify-center text-center">

                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-100 text-yellow-600">
                  <MessageCircle size={30} />
                </div>

                <h3 className="font-bold text-slate-800">
                  No messages yet
                </h3>

                <p className="mt-2 max-w-xs text-sm text-slate-400">
                  Start a conversation with your delivery partner.
                </p>

              </div>

            ) : (

              <div className="space-y-5">

                {chatMessages.map((msg, index) => {

                  const isMyMessage =
                    msg.senderId?.toString() ===
                    userData?._id?.toString()

                  return (
                    <div
                      key={msg._id?.toString() || index}
                      className={`flex ${
                        isMyMessage ? 'justify-end' : 'justify-start'
                      }`}
                    >

                      <div className={`max-w-[85%] sm:max-w-[70%] ${
                        isMyMessage ? 'items-end' : 'items-start'
                      } flex flex-col`}>

                        <div className={`rounded-2xl px-4 py-3 shadow-sm ${
                          isMyMessage
                            ? 'rounded-br-sm bg-yellow-400 text-slate-900'
                            : 'rounded-bl-sm border border-slate-200 bg-white text-slate-800'
                        }`}>

                          <p className="break-words whitespace-pre-wrap text-sm leading-relaxed">
                            {msg.text}
                          </p>

                        </div>

                        <span className="mt-1 px-1 text-[10px] font-medium text-slate-400">
                          {isMyMessage ? 'You' : 'Delivery Partner'}
                          {' · '}
                          {msg.time}
                        </span>

                      </div>

                    </div>
                  )
                })}

              </div>

            )}

          </div>

          {/* Message Input */}
          <div className="border-t border-slate-100 bg-white p-4 sm:px-7 sm:py-5">

            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-2 transition-all focus-within:border-yellow-400 focus-within:ring-4 focus-within:ring-yellow-100">

              <input
                value={newMessage}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    sendMessage()
                  }
                }}
                placeholder="Write your message..."
                className="h-11 min-w-0 flex-1 bg-transparent px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />

              <button
                type="button"
                onClick={sendMessage}
                disabled={!newMessage.trim()}
                className="flex h-11 w-12 shrink-0 items-center justify-center rounded-xl bg-yellow-400 text-slate-900 shadow-sm transition-all hover:bg-yellow-500 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send size={19} />
              </button>

            </div>

            <p className="mt-3 text-center text-[11px] text-slate-400">
              Press Enter to send your message
            </p>

          </div>

        </section>

      </div>

    </div>
  )
}

export default TrackOrder

