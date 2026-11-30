import React from 'react'
import DeliveryPartnerDashBoard from './DeliveryPartnerDashBoard'
import { auth } from '@/auth'
import Order from '@/models/order.model';

const DeliveryPartner = async() => {
  const session=await auth();
  const deliveryBoyId=session?.user?.id;
  const orders=await Order.find({assignedDeliveryBoy:deliveryBoyId, deliveryOtpVerification:true});

  const today=new Date().toDateString();
  const todayOrders=orders.filter((o)=>new Date(o.deliveredAt).toDateString()===today).length
  const todayEarnings=todayOrders*60;
  return (
     <DeliveryPartnerDashBoard earning={todayEarnings}/>
  )
}

export default DeliveryPartner