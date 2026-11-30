// import { getSocket } from '@/config/socket'
// import { IMessage } from '@/models/message.model'
// import axios from 'axios'
// import { Send } from 'lucide-react'
// import mongoose from 'mongoose'
// import { matchesGlob } from 'path'
// import React, { useEffect, useState } from 'react'
// type props={
//     orderId:mongoose.Types.ObjectId,
//     deliveryBoyId:mongoose.Types.ObjectId,
// }

// const DeliveryChat = ({orderId, deliveryBoyId}:props) => {
//     const [newMessage,setMessage]=useState<string>("");
//     const [chatMessages,setChatMessages]=useState<IMessage[]>();
//     useEffect(()=>{
//         const socket=getSocket();
//         socket.emit('join-room',orderId);
//         socket.on('send-message',(message)=>{
//         if(message.roomId==orderId)
//         {
//             setChatMessages((prev)=>[...prev!,message]);
//         }
//        })
//        return ()=>{socket.off("send-message")};
//     },[])


//     useEffect(()=>{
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
//         senderId:deliveryBoyId,
//         text:newMessage,
//         time:new Date().toLocaleTimeString([],{
//          hour:"2-digit",
//          minute:"2-digit"
//         })
//        }
//        socket.emit("send-message",message)
//        setMessage("");
//     }
// return (
//   <div className="w-full h-[450px] flex flex-col bg-yellow-50 rounded-xl border border-yellow-200 shadow-lg overflow-hidden">
//     <div className="w-full bg-yellow-500 text-white px-4 py-3 shadow-md">
//       <h2 className="font-semibold text-lg">Delivery Chat</h2>
//       <p className="text-xs text-yellow-100">Chat with customer</p>
//     </div>

//     <div className="flex-1 overflow-y-auto p-4 space-y-3">

//       {chatMessages?.map((msg, index) => (
//         <div
//           key={index}
//           className={`flex w-full ${
//             msg.senderId?.toString() === deliveryBoyId.toString()
//               ? "justify-end"
//               : "justify-start"
//           }`}
//         >
//           <div
//             className={`max-w-[80%] px-4 py-2 rounded-2xl shadow-sm break-words ${
//               msg.senderId?.toString() === deliveryBoyId.toString()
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
// )
// }

// export default DeliveryChat





'use client'

import { getSocket } from '@/config/socket'
import { IMessage } from '@/models/message.model'
import { RootState } from '@/redux/store'
import axios from 'axios'
import { Send, MessageCircle, Sparkles } from 'lucide-react'
import mongoose from 'mongoose'
import React, { useEffect, useRef, useState } from 'react'

type props = {
  orderId: mongoose.Types.ObjectId
  deliveryBoyId: mongoose.Types.ObjectId
}

const DeliveryChat = ({ orderId, deliveryBoyId }: props) => {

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

  useEffect(() => {
    const socket = getSocket()
    const roomId = orderId.toString()

    socket.emit('join-room', roomId)

    const getAllChatMessages = async () => {
      try {
        setLoadingMessages(true)

        const res = await axios.post('/api/chat/messages', {
          roomId,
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
      if (message.roomId?.toString() === roomId) {
        setChatMessages(prev => [...prev, message])
      }
    }

    getAllChatMessages()

    socket.on('send-message', handleReceiveMessage)

    return () => {
      socket.off('send-message', handleReceiveMessage)
    }
  }, [orderId])

  useEffect(() => {
    const container = chatContainerRef.current

    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth',
      })
    }
  }, [chatMessages])

  const sendMessage = () => {
    const text = newMessage.trim()

    if (!text) return

    const socket = getSocket()

    const message = {
      roomId: orderId.toString(),
      senderId: deliveryBoyId,
      text,
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    }

    socket.emit('send-message', message)
    setMessage('')
  }


  const getSuggestions=async()=>{
    try {
      const lastmessage=chatMessages?.filter((message)=>message.senderId!==deliveryBoyId)?.at(-1)?.text
      const res=await axios.post("/api/chat/ai-suggestions",{message:lastmessage,role:"deliveryBoy"}) 
      if(res.data.suggestions)
      {
        setSuggestions(res.data.suggestions)
      }
      setShowSuggestions(true)
    } catch (error) {
      console.log("error fetching suggestions ai in  deliverychat")
    }
  }

  return (
    <div className="flex h-[500px] w-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm sm:h-[550px]">

     
<div className="space-y-4 border-b border-slate-100 bg-white px-4 py-5 sm:px-6">

  {/* Header */}
  <div className="flex items-center justify-between gap-3">
    <div className="flex items-center gap-3">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-400 text-slate-900">
        <MessageCircle size={24} />
      </div>

      <div>
        <h2 className="text-lg font-extrabold text-slate-900">
          Delivery Chat
        </h2>
        <p className="text-xs text-slate-500">
          Chat with your customer
        </p>
      </div>
    </div>

    <div className="flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-2">
      <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
      <span className="text-xs font-bold text-green-700">Live</span>
    </div>
  </div>

  {/* AI Suggestions */}
  <div className="rounded-2xl border border-yellow-100 bg-yellow-50/50 p-3">

    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <Sparkles size={18} className="text-yellow-600" />
        <span className="text-sm font-bold text-slate-700">
          Quick Replies
        </span>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={getSuggestions}
          className="rounded-full bg-yellow-400 px-3 py-2 text-xs font-bold text-slate-900 hover:bg-yellow-500 transition"
        >
          ✨ AI Suggest
        </button>

        <button
          type="button"
          onClick={() => setShowSuggestions(!showSuggestions)}
          className="rounded-full border border-yellow-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-yellow-100 transition"
        >
          {showSuggestions ? "Hide" : "Show"}
        </button>
      </div>
    </div>

    {showSuggestions && (
      <div className="mt-3 flex flex-wrap gap-2">
        {suggestions.slice(0, 3).map((suggestion, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setMessage(suggestion)}
            className="rounded-full border border-yellow-200 bg-white px-3 py-2 text-sm text-slate-700 hover:border-yellow-400 hover:bg-yellow-100 transition"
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
        className="min-h-0 flex-1 overflow-y-auto bg-[#fafafa] px-4 py-6 sm:px-7"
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
              Start a conversation with your customer!
            </p>

          </div>

        ) : (

          <div className="space-y-5">

            {chatMessages.map((msg, index) => {

              const isMyMessage =
                msg.senderId?.toString() === deliveryBoyId.toString()

              return (
                <div
                  key={msg._id?.toString() || index}
                  className={`flex w-full ${
                    isMyMessage ? 'justify-end' : 'justify-start'
                  }`}
                >

                  <div
                    className={`flex max-w-[85%] flex-col sm:max-w-[70%] ${
                      isMyMessage ? 'items-end' : 'items-start'
                    }`}
                  >

                    {/* Message Bubble */}
                    <div
                      className={`rounded-2xl px-4 py-3 shadow-sm ${
                        isMyMessage
                          ? 'rounded-br-sm bg-yellow-400 text-slate-900'
                          : 'rounded-bl-sm border border-slate-200 bg-white text-slate-800'
                      }`}
                    >

                      <p className="break-words whitespace-pre-wrap text-sm leading-relaxed">
                        {msg.text}
                      </p>

                    </div>

                    <span className="mt-1 px-1 text-[10px] font-medium text-slate-400">
                      {isMyMessage ? 'You' : 'Customer'}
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

    </div>
  )
}

export default DeliveryChat
