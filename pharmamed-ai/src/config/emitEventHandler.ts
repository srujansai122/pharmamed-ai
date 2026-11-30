import axios from 'axios'
import React from 'react'

const emitEventHandler = async(event:string,data:any,socketId?:string) => {
    try{
        await axios.post(`${process.env.NEXT_PUBLIC_SOCKET_SERVER}/notify`,{socketId,event,data});
    }
    catch(err)
    {
        console.log(err,"error in emitevent handler")
    }
}

export default emitEventHandler