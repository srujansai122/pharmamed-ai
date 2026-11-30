import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import mongoose from 'mongoose'

interface IMedicine {
  _id: mongoose.Types.ObjectId
  name: string
  description: string
  price: string
  quantity: string
  image?: string
  category: 
    | "Antibiotics"
    | "Pain Relief"
    | "Vitamins & Supplements"
    | "Cardiac Care"
    | "Diabetes Care"
    | "Respiratory Care"
    | "Dermatology"
    | "Neurology"
    | "Pediatrics"
    | "General OTC"
  manufacturer?: string
  expiryDate?: Date
  createdAt?: Date
  updatedAt?: Date
}

interface ICartSlice{
    cartData:IMedicine[],
    subTotal:number,
    deliveryFee:number,
    finalTotal:number
}


const initialState:ICartSlice={
    cartData:[],
    subTotal:0,
    deliveryFee:40,
    finalTotal:40
}


const cartSlice=createSlice({
    name:"cart",
    initialState,
    reducers:{
        addToCart:(state,action:PayloadAction<IMedicine>)=>{
            state.cartData.push(action.payload)
            cartSlice.caseReducers.calculateTotal(state);
        },
        increaseQuantity:(state,action:PayloadAction<mongoose.Types.ObjectId | undefined>)=>{
            const item=state.cartData.find((item)=>item._id==action.payload)
            if(item)
            {
                item.quantity=String(Number(item?.quantity)+Number(1));
            }
             cartSlice.caseReducers.calculateTotal(state);
        },

        decreaseQuantity:(state,action)=>{
            const item=state.cartData.find((item)=>item._id==action.payload)
            if(item)
            {
                item.quantity=String(Number(item?.quantity)+Number(-1)); 
            }
            if(item?.quantity=='0')
                state.cartData=state.cartData.filter(item=>item._id!=action.payload)
             cartSlice.caseReducers.calculateTotal(state);
        },

        calculateTotal:(state)=>{
            let total=0;
            total=state.cartData.reduce((sum,item)=>{
                return sum+Number(item.price)*Number(item.quantity);
            },0);
            state.subTotal=total;
            state.deliveryFee=state.subTotal>200?0:40;
            state.finalTotal=state.subTotal+state.deliveryFee
        }

    }
})

export const {addToCart,increaseQuantity,decreaseQuantity}=cartSlice.actions;
export default cartSlice.reducer