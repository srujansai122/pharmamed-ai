'use client'
import { AppDispatch } from '@/redux/store';
import { setUserData } from '@/redux/userSlice';
import axios from 'axios'
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux';

function useGetMe(){
    const dispatch =useDispatch<AppDispatch>();

    useEffect(()=>{
        const getMe=async ()=>{
            try {
                const res=await axios.get("/api/me");
                console.log("usegetMe->",res.data);
                dispatch(setUserData(res.data))
            } catch (error) {
                console.log("error in usegetme");
            }
        }
        getMe();
    },[])
}
export default useGetMe