import express from 'express'
import  http   from  "http"
import axios from 'axios';
import dotenv from 'dotenv'
import { Server } from 'socket.io';
dotenv.config()
const app=express();

app.use(express.json())
const server=http.createServer(app)
const PORT =process.env.PORT || 7000

const io=new Server(server,{
    cors:{
        origin:process.env.NEXT_BASE_URL
    }
})

io.on("connection",(socket)=>{
    console.log("user connected socketid ",socket.id)

   

    socket.on("identity",async (userId)=>{
        console.log("user identity userid",userId)
        await axios.post(`${process.env.NEXT_BASE_URL}/api/socket/connect`,{userId,socketId:socket.id});
    })

    socket.on("update-location",async ({userId,latitude,longitude})=>{
         const location={type:"Point",
          coordinates:[longitude,latitude]
        }
        console.log("update location data",userId,latitude,longitude)
        await axios.post(`${process.env.NEXT_BASE_URL}/api/socket/update-location`,{userId,location:{type:"Point",coordinates:[longitude,latitude]}});
        io.emit('update-deliveryboy-location',{userId,location})
    })



    socket.on("join-room",(roomId)=>{
        console.log("join room with orderId",roomId)
        socket.join(roomId)
    })

    socket.on("send-message",async (message)=>{
        console.log(message);
        await axios.post(`${process.env.NEXT_BASE_URL}/api/chat/save`,message)
        io.to(message.roomId).emit("send-message",message)
    })
    
    socket.on("disconnect",()=>{
    console.log("user disconnected ",socket.id)
    })


})

app.post("/notify",async (req,res)=>{
const {event,data,socketId}=req.body;
        if(socketId)
        {
            io.to(socketId).emit(event,data)
        }
        else
            io.emit(event,data)
        return res.status(200).json({message:"Notification sent"})
});

server.listen(PORT,()=>{
    console.log("Server runing on port",PORT)
})


