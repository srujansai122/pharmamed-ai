'use client'
import { getSocket } from '@/config/socket';
import React, { useEffect } from 'react'

const GeoLoacationUpdater = ({userId}:{userId:string}) => {
  let socket=getSocket();
  socket.emit("identity",userId);
  useEffect(()=>{
    if(!userId) return;
     if(!navigator.geolocation) return;
     const watchId=navigator.geolocation.watchPosition(pos=>{
       const lat=pos.coords.latitude;
       const long=pos.coords.longitude;
       socket.emit("update-location",{userId,latitude:lat,longitude:long});
    },err=>{
      console.log('error in watcher geo location',err);
    },{enableHighAccuracy:true});

    return ()=>{
      navigator.geolocation.clearWatch(watchId);
    }
  },[userId])
  
  return null;
}

export default GeoLoacationUpdater