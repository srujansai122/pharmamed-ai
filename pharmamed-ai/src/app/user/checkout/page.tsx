"use client";
import React, { ChangeEvent, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import axios from "axios";
import { LuLocateFixed } from "react-icons/lu";
import { RiLoader2Fill } from "react-icons/ri";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";


const CheckoutMap=dynamic(()=>import("@/components/CheckoutMap"),{ssr:false})


function CheckOutPage() {
  const { userData } = useSelector((state: RootState) => state.user);
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "STRIPE">("COD");

  const { cartData, deliveryFee, subTotal, finalTotal } = useSelector(
    (state: RootState) => state.cart
  );

  const router=useRouter()
  const [address, setAddress] = useState({
    fullName:"",
    mobile: "",
    city: "",
    state: "",
    pincode: "",
    location: "",
  });

  const [position,setPosition]=useState<[number,number] |null>(null);
  const [searchLoading,setSearchLoading]=useState(false)

  useEffect(()=>{
    if(navigator.geolocation)
    {
        navigator.geolocation.getCurrentPosition((pos)=>{
            const {latitude,longitude}=pos.coords;
            setPosition([latitude,longitude])
        },(err)=>{console.log("location-error",err)},{enableHighAccuracy:true,maximumAge:0,timeout:10000})
    }
  },[]);

  
useEffect(() => {
  if (userData) {
    setAddress((prev) => ({
      ...prev,
      fullName: userData.name || "",
      mobile: userData.mobile || "",
    }));
  }
}, [userData]);

   const [search,setSearch]=useState<string>("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;

    setAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSearchLocation() {
    setSearchLoading(true)
    const {OpenStreetMapProvider}=await import("leaflet-geosearch")
    const provider= new OpenStreetMapProvider()
    const results=await provider.search({query:search})
    console.log(results)
    setSearchLoading(false) 
    if(results)
    setPosition([results[0].y,results[0].x])
  }


  async function handleCOD(){
    if(!position) return;    
      
    try {
      const res=await axios.post("/api/user/order",{
        userId:userData?._id, 
        items:cartData.map(item=>({
          medicine:item._id,
          name:item.name,
          image:item.image,
          quantity:Number(item.quantity),
          price:Number(item.price)
        })),
        totalAmount:Number(finalTotal),
        address:{
          fullName:address.fullName,
          mobile:address.mobile,
          city:address.city,
          state:address.city,
          pincode:address.pincode,
          location:address.location,
          latitude:position[0],
          longitude:position[1]
        },
        paymentMethod
      });

      console.log(res.data);
      router.push("/user/order-success");
    } catch (error) {
      console.log('error in cod payment',error)
    }
  }

  async function handleStripe(){

    if(!position) return;

    try{

      const res=await axios.post("/api/user/payment",{
        userId:userData?._id, 
        items:cartData.map(item=>({
          medicine:item._id,
          name:item.name,
          image:item.image,
          quantity:Number(item.quantity),
          price:Number(item.price)
        })),
        totalAmount:Number(finalTotal),
        address:{
          fullName:address.fullName,
          mobile:address.mobile,
          city:address.city,
          state:address.city,
          pincode:address.pincode,
          location:address.location,
          latitude:position[0],
          longitude:position[1]
        },
        paymentMethod
      })
      window.location.href=res.data.url;
    }catch(err)
    {
      console.log("Error in stripe payment function",err)
    }

  }

  function handlePlaceOrder() {
    if(paymentMethod=='COD')
    {
      handleCOD();
    }
    else
      handleStripe();
  }

  // const DraggableMarker:React.FC=()=>{
  //   const map=useMap()
  //   useEffect(()=>{
  //     map.setView(position as LatLngExpression,15,{animate:true})
  //   },[position,map])
  //   return    <Marker icon={markerIcon} position={position as LatLngExpression} draggable={true} eventHandlers={{
  //             dragend:(e:L.LeafletEvent)=>{
  //               const marker=e.target as L.Marker
  //               const {lat,lng}=marker.getLatLng()
  //               setPosition([lat,lng])
  //             }
  //           }}/>
  // }

  const handleCurrentLocation=()=>{

     if(navigator.geolocation)
    {
        navigator.geolocation.getCurrentPosition((pos)=>{
            const {latitude,longitude}=pos.coords;
            setPosition([latitude,longitude])
        },(err)=>{console.log("location-error",err)},{enableHighAccuracy:true,maximumAge:0,timeout:10000})
    }

  }

  useEffect(()=>{
    const fetchAddress=async()=>{
      if(!position)
        return null;
      try {
        const res= await axios.get(`https://nominatim.openstreetmap.org/reverse?lat=${position[0]}&lon=${position[1]}&format=json`)
        console.log(res.data);
        setAddress((prev)=>({
          ...prev, city:res.data.address.city, state:res.data.address.state,pincode:res.data.address.postcode,location:res.data.display_name
        }));

      } catch (error) {
        console.log('error in fetchaddress use effect')
      }
    }
    fetchAddress()
  },[position])

  return (
    <div className="min-h-screen bg-linear-to-br from-yellow-50 via-amber-50 to-orange-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <Link
          href="/user/cart"
          className="inline-flex items-center gap-2 text-sm font-medium text-amber-700 hover:text-amber-900 transition"
        >
          ← Back to Cart
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-6"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Checkout
          </h1>

          <p className="mt-2 text-gray-500">
            Enter your delivery details to continue with your order.
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 space-y-6">

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-3xl border border-yellow-100 shadow-sm p-6 sm:p-8"
            >
              <h2 className="text-xl font-bold text-gray-900">
                Delivery Address
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Where should we deliver your medicines?
              </p>

            <div className="mt-6">
  <label className="block text-sm font-semibold text-gray-700 mb-2">
    Search Location
  </label>

  <div className="flex flex-col sm:flex-row gap-3">
    <input
      type="text"
      name="location"
      value={search}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
        setSearch(e.target.value)
      }
      placeholder="Search your location"
      className="w-full sm:flex-1 px-4 py-3 rounded-xl
                 border border-yellow-200
                 bg-yellow-50/50
                 text-gray-800
                 placeholder-gray-400
                 outline-none
                 focus:border-amber-400
                 focus:ring-2 focus:ring-amber-100
                 transition"
    />

    <button
      type="button"
      onClick={handleSearchLocation}
      className="w-full sm:w-auto px-6 py-3 rounded-xl
                 bg-gradient-to-r from-yellow-400 to-amber-500
                 text-gray-900 font-semibold
                 shadow-sm
                 hover:from-yellow-500 hover:to-amber-600
                 hover:shadow-md
                 active:scale-[0.98]
                 transition-all duration-200
                 flex items-center justify-center gap-2"
    >
      {searchLoading ? (
        <RiLoader2Fill className="animate-spin" size={20} />
      ) : (
        "Search"
      )}
    </button>
  </div>
</div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    value={address.fullName}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className="w-full px-4 py-3 rounded-xl border border-yellow-100 bg-yellow-50/30 text-gray-800 placeholder-gray-400 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Mobile Number
                  </label>

                  <input
                    type="text"
                    name="mobile"
                    value={address.mobile}
                    onChange={handleChange}
                    placeholder="Enter mobile number"
                    className="w-full px-4 py-3 rounded-xl border border-yellow-100 bg-yellow-50/30 text-gray-800 placeholder-gray-400 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    City
                  </label>

                  <input
                    type="text"
                    name="city"
                    value={address.city}
                    onChange={handleChange}
                    placeholder="Enter city"
                    className="w-full px-4 py-3 rounded-xl border border-yellow-100 bg-yellow-50/30 text-gray-800 placeholder-gray-400 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    State
                  </label>

                  <input
                    type="text"
                    name="state"
                    value={address.state}
                    onChange={handleChange}
                    placeholder="Enter state"
                    className="w-full px-4 py-3 rounded-xl border border-yellow-100 bg-yellow-50/30 text-gray-800 placeholder-gray-400 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Pincode
                  </label>

                  <input
                    type="text"
                    name="pincode"
                    value={address.pincode}
                    onChange={handleChange}
                    placeholder="Enter pincode"
                    className="w-full px-4 py-3 rounded-xl border border-yellow-100 bg-yellow-50/30 text-gray-800 placeholder-gray-400 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition"
                  />
                </div>

              </div>

              <div className="mt-5">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Complete Address
                </label>

                <input
                  type="text"
                  name="location"
                  value={address.location}
                  onChange={handleChange}
                  placeholder="House number, street, area"
                  className="w-full px-4 py-3 rounded-xl border border-yellow-100 bg-yellow-50/30 text-gray-800 placeholder-gray-400 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition"
                />
              </div>
            </motion.div >
           <motion.div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={handleCurrentLocation}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl
                      bg-white border border-yellow-200
                      text-amber-600 font-semibold
                      shadow-sm hover:bg-amber-50
                      hover:border-amber-300 hover:text-amber-700
                      transition-all duration-200
                      active:scale-95"
          >
            <LuLocateFixed size={20} />
            <span>Use Current Location</span>
          </button>
        </motion.div>


            {position && 
            <CheckoutMap position={position} setPosition={setPosition}/>
            }
            
          </div>

          <div className="lg:col-span-1">

            <div className="bg-white rounded-3xl border border-yellow-100 shadow-sm p-6 lg:sticky lg:top-6">

              <h2 className="text-xl font-bold text-gray-900">
                Order Summary
              </h2>

              <div className="mt-6 space-y-4">

                <div className="flex justify-between text-gray-600">
                  <span>Items</span>
                  <span>{cartData.length}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{subTotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>

                  {deliveryFee === 0 ? (
                    <span className="text-green-600 font-medium">
                      Free
                    </span>
                  ) : (
                    <span className="text-green-600 font-medium">
                      + ₹{deliveryFee}
                    </span>
                  )}
                </div>

                <div className="h-px bg-gray-200" />

                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-900">
                    Total
                  </span>

                  <span className="text-2xl font-bold text-amber-600">
                    ₹{finalTotal.toFixed(2)}
                  </span>
                </div>

              </div>
              <div className="mt-6">
  <h3 className="text-sm font-semibold text-gray-700 mb-3">
    Payment Method
  </h3>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <button
        type="button"
        onClick={() => setPaymentMethod("COD")}
        className={`p-4 rounded-xl border text-left transition ${
          paymentMethod === "COD"
            ? "border-amber-400 bg-amber-50 ring-2 ring-amber-100"
            : "border-gray-200 bg-white hover:border-amber-200"
        }`}
      >
        <p className="font-semibold text-gray-900">
          Cash on Delivery
        </p>
        <p className="text-sm text-gray-500 mt-1">
          Pay when your medicine is delivered
        </p>
      </button>

      <button
        type="button"
        onClick={() => setPaymentMethod("STRIPE")}
        className={`p-4 rounded-xl border text-left transition ${
          paymentMethod === "STRIPE"
            ? "border-amber-400 bg-amber-50 ring-2 ring-amber-100"
            : "border-gray-200 bg-white hover:border-amber-200"
        }`}
      >
        <p className="font-semibold text-gray-900">
          Online Payment
        </p>
        <p className="text-sm text-gray-500 mt-1">
          Pay securely using Stripe
        </p>
      </button>
    </div>
  </div>

              <button
                onClick={handlePlaceOrder}
                className="mt-7 w-full py-4 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 text-gray-900 font-bold text-lg shadow-md hover:from-yellow-500 hover:to-amber-600 hover:shadow-lg active:scale-[0.98] transition-all"
              >
                Place Order
              </button>


              <p className="mt-4 text-center text-xs text-gray-500">
                Secure checkout · Free delivery
              </p>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default CheckOutPage;

