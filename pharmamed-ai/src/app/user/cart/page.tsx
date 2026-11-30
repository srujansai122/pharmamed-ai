// "use client";

// import Link from "next/link";
// import { motion } from "framer-motion";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   increaseQuantity,
//   decreaseQuantity,
// } from "@/redux/cartSlice";
// import { AppDispatch, RootState } from "@/redux/store";
// import { useRouter } from "next/navigation";
// import { useState } from "react";
// import axios from "axios";



// type Interaction = {
//   medicine1: string;
//   medicine2: string;
//   severity: "High" | "Moderate" | "Low" | "Unknown";
//   reason: string;
//   recommendation: string;
// };

// type InteractionResult = {
//   success: boolean;
//   hasInteractions: boolean;
//   status:
//     | "potential_interaction"
//     | "insufficient_information"
//     | "no_potential_interaction_identified";
//   summary: string;
//   interactions: Interaction[];
//   disclaimer: string;
// };



// function CartPage() {
//   const router= useRouter();
//   const { cartData,deliveryFee,subTotal,finalTotal } = useSelector(
//     (state: RootState) => state.cart
//   );

//   const dispatch = useDispatch<AppDispatch>();
//   const total=finalTotal;

//   const [checkInteractions, setCheckInteractions] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [interactionResult, setInteractionResult] = useState<any>(null);
//   const [showInteractions, setShowInteractions] = useState(false);
//   // function handlePlaceOrder()
//   // {
//   //   router.push("/user/checkout")
//   // }

//   async function handlePlaceOrder() {
//   // If checkbox is not selected, go directly to checkout
//   if (!checkInteractions) {
//     router.push("/user/checkout");
//     return;
//   }

//   try {
//     setLoading(true);

//     const res = await axios.post("/api/medicine/check-interactions", {
//       medicines: cartData.map((item) => ({
//         name: item.name,
//         quantity: item.quantity,
//         price: item.price,
//         category: item.category,
//       })),
//     });

//     setInteractionResult(res.data);

//     if (!res.data.hasInteractions) {
//       router.push("/user/checkout");
//       return;
//     }
//     setShowInteractions(true);
//   } catch (error) {
//     console.log("Medicine interaction check failed:", error);
//     alert("Unable to check medicine interactions. Please try again.");
//   } finally {
//     setLoading(false);
//   }
// }
//   return (
//     <div className="min-h-screen bg-linear-to-br from-yellow-50 via-amber-50 to-orange-50">

//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

//         <Link
//           href="/"
//           className="inline-flex items-center gap-2 text-sm font-medium text-amber-700 hover:text-amber-900 transition"
//         >
//           ← Continue Shopping
//         </Link>

//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.4 }}
//           className="mt-6"
//         >
//           <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
//             Your Cart
//           </h1>

//           <p className="mt-2 text-gray-500">
//             Review your medicines before placing your order.
//           </p>
//         </motion.div>

//         {cartData.length === 0 ? (
//           <div className="mt-10 bg-white rounded-3xl border border-yellow-100 shadow-sm p-10 sm:p-16 text-center">

//             <div className="text-6xl mb-5">
//               🛒
//             </div>

//             <h2 className="text-2xl font-bold text-gray-900">
//               Your cart is empty
//             </h2>

//             <p className="mt-2 text-gray-500">
//               Add some medicines to your cart to continue.
//             </p>

//             <Link
//               href="/"
//               className="inline-flex mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 text-gray-900 font-semibold hover:from-yellow-500 hover:to-amber-600 transition"
//             >
//               Browse Medicines
//             </Link>

//           </div>
//         ) : (
//           <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

//             <div className="lg:col-span-2 space-y-4">

//               {cartData.map((item) => {
//                 const itemTotal =
//                   Number(item.price) * Number(item.quantity);

//                 return (
//                   <motion.div
//                     key={item._id?.toString()}
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-4 sm:p-5"
//                   >
//                     <div className="flex flex-col sm:flex-row sm:items-center gap-5">

//                       <div className="w-full sm:w-28 h-28 rounded-xl bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 overflow-hidden flex-shrink-0">

//                         {item.image ? (
//                           <img
//                             src={item.image}
//                             alt={item.name}
//                             className="w-full h-full object-cover"
//                           />
//                         ) : (
//                           <div className="w-full h-full flex items-center justify-center text-amber-400">
//                             💊
//                           </div>
//                         )}

//                       </div>

//                       <div className="flex-1">

//                         <p className="text-xs font-semibold uppercase tracking-wide text-amber-600">
//                           {item.category}
//                         </p>

//                         <h2 className="mt-1 text-lg font-semibold text-gray-900">
//                           {item.name}
//                         </h2>

//                         <p className="mt-1 text-gray-500">
//                           ₹{item.price} each
//                         </p>

//                         <div className="mt-4 flex items-center gap-4">

//                           <button
//                             onClick={() =>
//                               dispatch(
//                                 decreaseQuantity(item._id)
//                               )
//                             }
//                             className="w-9 h-9 rounded-lg bg-amber-50 text-amber-700 font-bold text-lg hover:bg-amber-100 transition"
//                           >
//                             −
//                           </button>

//                           <span className="min-w-6 text-center font-semibold text-gray-800">
//                             {item.quantity}
//                           </span>

//                           <button
//                             onClick={() =>
//                               dispatch(
//                                 increaseQuantity(item._id)
//                               )
//                             }
//                             className="w-9 h-9 rounded-lg bg-amber-400 text-gray-900 font-bold text-lg hover:bg-amber-500 transition"
//                           >
//                             +
//                           </button>

//                         </div>

//                       </div>

//                       <div className="sm:text-right">

//                         <p className="text-xs text-gray-500">
//                           Subtotal
//                         </p>

//                         <p className="mt-1 text-xl font-bold text-amber-600">
//                           ₹{itemTotal.toFixed(2)}
//                         </p>

//                       </div>

//                     </div>
//                   </motion.div>
//                 );
//               })}

//             </div>

//             <div className="lg:col-span-1">

//               <div className="bg-white rounded-3xl border border-yellow-100 shadow-sm p-6 lg:sticky lg:top-6">

//                 <h2 className="text-xl font-bold text-gray-900">
//                   Order Summary
//                 </h2>

//                 <div className="mt-6 space-y-4">

//                   <div className="flex justify-between text-gray-600">
//                     <span>Items</span>
//                     <span>{cartData.length}</span>
//                   </div>

//                   <div className="flex justify-between text-gray-600">
//                     <span>Subtotal</span>
//                     <span>₹{subTotal.toFixed(2)}</span>
//                   </div>

//                   <div className="flex justify-between text-gray-600">
//                     <span>Delivery</span>
//                     {deliveryFee==0 &&
//                     <span className="text-green-600 font-medium">
//                       Free
//                     </span>
//                     }
//                     {deliveryFee>0 &&
//                     <span className="text-green-600 font-medium">
//                       + ₹{deliveryFee}
//                     </span>
//                     }

//                   </div>

//                   <div className="h-px bg-gray-200" />

//                   <div className="flex justify-between items-center">
//                     <span className="text-lg font-semibold text-gray-900">
//                       Total
//                     </span>

//                     <span className="text-2xl font-bold text-amber-600">
//                       ₹{total.toFixed(2)}
//                     </span>
//                   </div>

//                 </div>

//                 <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">

//                 <label className="flex items-start gap-3 cursor-pointer">

//                   <input
//                     type="checkbox"
//                     checked={checkInteractions}
//                     onChange={(e) => setCheckInteractions(e.target.checked)}
//                     className="mt-1 h-5 w-5 accent-amber-500 cursor-pointer"
//                   />

//                   <div>
//                     <p className="font-semibold text-gray-900">
//                       Check medicine interactions
//                     </p>

//                     <p className="mt-1 text-sm text-gray-600">
//                       Check whether the medicines in your cart may interact with each other before proceeding to checkout.
//                     </p>

//                     <p className="mt-2 text-xs text-amber-700 font-medium">
//                       Optional safety check
//                     </p>
//                   </div>

//                 </label>

//               </div>

//                 <button
//                   onClick={() => handlePlaceOrder()}
//                   className="mt-7 w-full py-4 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 text-gray-900 font-bold text-lg shadow-md hover:from-yellow-500 hover:to-amber-600 hover:shadow-lg active:scale-[0.98] transition-all"
//                 >
//                   Proceed to checkout
//                 </button>

//                 <p className="mt-4 text-center text-xs text-gray-500">
//                   Secure checkout · Free delivery
//                 </p>

//               </div>

//             </div>

//           </div>
//         )}

//       </div>
//     </div>
//   );
// }
// export default CartPage;
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
} from "@/redux/cartSlice";
import { AppDispatch, RootState } from "@/redux/store";
import { useRouter } from "next/navigation";
import { useState } from "react";
import axios from "axios";
import {
  AlertTriangle,
  CheckCircle2,
  X,
  ShieldCheck,
  Loader2,
  ArrowRight,
  Info,
} from "lucide-react";

type Interaction = {
  medicine1: string;
  medicine2: string;
  severity: "High" | "Moderate" | "Low" | "Unknown";
  reason: string;
  recommendation: string;
};

type InteractionResult = {
  success: boolean;
  hasInteractions: boolean;
  status:
    | "potential_interaction"
    | "insufficient_information"
    | "no_potential_interaction_identified";
  summary: string;
  interactions: Interaction[];
  disclaimer: string;
};

function CartPage() {
  const router = useRouter();

  const {
    cartData,
    deliveryFee,
    subTotal,
    finalTotal,
  } = useSelector((state: RootState) => state.cart);

  const dispatch = useDispatch<AppDispatch>();

  const total = finalTotal;

  const [checkInteractions, setCheckInteractions] = useState(false);
  const [loading, setLoading] = useState(false);
  const [interactionResult, setInteractionResult] =
    useState<InteractionResult | null>(null);
  const [showInteractions, setShowInteractions] = useState(false);

  async function handlePlaceOrder() {
    if (!checkInteractions) {
      router.push("/user/checkout");
      return;
    }

    if (!cartData.length) {
      alert("Your cart is empty.");
      return;
    }

    try {
      setLoading(true);
      setInteractionResult(null);

      const res = await axios.post(
        "/api/medicine/check-interactions",
        {
          medicines: cartData.map((item) => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price,
            category: item.category,
          })),
        }
      );

      if (!res.data.success) {
        throw new Error("Interaction check failed");
      }

      setInteractionResult(res.data);

      if (
        res.data.status === "no_potential_interaction_identified"
      ) {
        router.push("/user/checkout");
        return;
      }

      setShowInteractions(true);
    } catch (error) {
      console.error("Medicine interaction check failed:", error);
      alert("Unable to check medicine interactions. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function getSeverityStyle(severity: string) {
    switch (severity?.toLowerCase()) {
      case "high":
        return "bg-red-100 text-red-700 border-red-200";
      case "moderate":
        return "bg-orange-100 text-orange-700 border-orange-200";
      case "low":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  }

  function handleQuantityChange(action: "increase" | "decrease", id: any) {
    setInteractionResult(null);
    setShowInteractions(false);

    if (action === "increase") {
      dispatch(increaseQuantity(id));
    } else {
      dispatch(decreaseQuantity(id));
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-amber-700 hover:text-amber-900 transition"
        >
          ← Continue Shopping
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-6"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Your Cart
          </h1>

          <p className="mt-2 text-gray-500">
            Review your medicines before placing your order.
          </p>
        </motion.div>

        {cartData.length === 0 ? (
          <div className="mt-10 bg-white rounded-3xl border border-yellow-100 shadow-sm p-10 sm:p-16 text-center">
            <div className="text-6xl mb-5">🛒</div>

            <h2 className="text-2xl font-bold text-gray-900">
              Your cart is empty
            </h2>

            <p className="mt-2 text-gray-500">
              Add some medicines to your cart to continue.
            </p>

            <Link
              href="/"
              className="inline-flex mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 text-gray-900 font-semibold hover:from-yellow-500 hover:to-amber-600 transition"
            >
              Browse Medicines
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

            <div className="lg:col-span-2 space-y-4">

              {cartData.map((item) => {
                const itemTotal =
                  Number(item.price) * Number(item.quantity);

                return (
                  <motion.div
                    key={item._id?.toString()}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-4 sm:p-5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-5">

                      <div className="w-full sm:w-28 h-28 rounded-xl bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 overflow-hidden flex-shrink-0">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-amber-400 text-3xl">
                            💊
                          </div>
                        )}
                      </div>

                      <div className="flex-1">
                        <p className="text-xs font-semibold uppercase tracking-wide text-amber-600">
                          {item.category}
                        </p>

                        <h2 className="mt-1 text-lg font-semibold text-gray-900">
                          {item.name}
                        </h2>

                        <p className="mt-1 text-gray-500">
                          ₹{item.price} each
                        </p>

                        <div className="mt-4 flex items-center gap-4">
                          <button
                            onClick={() =>
                              handleQuantityChange("decrease", item._id)
                            }
                            className="w-9 h-9 rounded-lg bg-amber-50 text-amber-700 font-bold text-lg hover:bg-amber-100 transition"
                          >
                            −
                          </button>

                          <span className="min-w-6 text-center font-semibold text-gray-800">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              handleQuantityChange("increase", item._id)
                            }
                            className="w-9 h-9 rounded-lg bg-amber-400 text-gray-900 font-bold text-lg hover:bg-amber-500 transition"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="sm:text-right">
                        <p className="text-xs text-gray-500">
                          Subtotal
                        </p>

                        <p className="mt-1 text-xl font-bold text-amber-600">
                          ₹{itemTotal.toFixed(2)}
                        </p>
                      </div>

                    </div>
                  </motion.div>
                );
              })}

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
                      ₹{total.toFixed(2)}
                    </span>
                  </div>

                </div>

                <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4">

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5 text-amber-600" />
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-900">
                        Medicine Safety Check
                      </h3>

                      <p className="text-xs text-gray-500">
                        Preliminary interaction screening
                      </p>
                    </div>
                  </div>

                  <label className="mt-4 flex items-start gap-3 cursor-pointer rounded-xl border border-amber-200 bg-white p-3">

                    <input
                      type="checkbox"
                      checked={checkInteractions}
                      onChange={(e) => {
                        setCheckInteractions(e.target.checked);
                        setInteractionResult(null);
                        setShowInteractions(false);
                      }}
                      className="mt-1 h-5 w-5 accent-amber-500 cursor-pointer"
                    />

                    <div>
                      <p className="font-semibold text-gray-900 text-sm">
                        Check medicine interactions
                      </p>

                      <p className="mt-1 text-xs text-gray-600">
                        Check whether the medicines in your cart may interact with each other before proceeding to checkout.
                      </p>

                      <p className="mt-2 text-xs text-amber-700 font-semibold">
                        Optional AI-powered preliminary screening
                      </p>
                    </div>

                  </label>

                  <p className="mt-3 text-xs leading-relaxed text-amber-800">
                    This screening is not a substitute for advice from a doctor or pharmacist. A result showing no identified interactions does not guarantee that medicines are safe for you.
                  </p>

                </div>

                <button
                  onClick={handlePlaceOrder}
                  disabled={loading}
                  className="mt-7 w-full py-4 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 text-gray-900 font-bold text-lg shadow-md hover:from-yellow-500 hover:to-amber-600 hover:shadow-lg active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Checking medicines...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      Proceed to checkout
                      <ArrowRight className="w-5 h-5" />
                    </span>
                  )}
                </button>

                <p className="mt-4 text-center text-xs text-gray-500">
                  Secure checkout · Free delivery
                </p>

              </div>
            </div>

          </div>
        )}
      </div>

      {showInteractions && interactionResult && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-3xl bg-white shadow-2xl p-6 sm:p-7"
          >

            <button
              onClick={() => setShowInteractions(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-gray-500 hover:bg-gray-100 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 pr-8">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-amber-600" />
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Medicine Safety Results
                </h2>

                <p className="text-sm text-gray-500">
                  Preliminary interaction screening
                </p>
              </div>
            </div>

            <div className="mt-6">

              {interactionResult.status === "potential_interaction" && (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-4">
                  <div className="flex items-center gap-2 text-red-700">
                    <AlertTriangle className="w-5 h-5 shrink-0" />

                    <h3 className="font-bold">
                      Potential interactions detected
                    </h3>
                  </div>

                  <p className="mt-2 text-sm text-red-700">
                    Some medicines in your cart may interact with each other. Please consult a doctor or pharmacist before taking them together.
                  </p>
                </div>
              )}

              {interactionResult.status === "insufficient_information" && (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                  <div className="flex items-center gap-2 text-amber-700">
                    <Info className="w-5 h-5 shrink-0" />

                    <h3 className="font-bold">
                      Insufficient information
                    </h3>
                  </div>

                  <p className="mt-2 text-sm text-amber-800">
                    Some medicines could not be reliably identified or checked. Do not assume they are safe to use together.
                  </p>
                </div>
              )}

              {interactionResult.status === "no_potential_interaction_identified" && (
                <div className="rounded-2xl border border-green-200 bg-green-50 p-4">
                  <div className="flex items-center gap-2 text-green-700">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />

                    <h3 className="font-bold">
                      No potential interactions identified
                    </h3>
                  </div>
                </div>
              )}

              <div className="mt-4 rounded-xl bg-gray-50 p-4">
                <p className="text-sm font-semibold text-gray-900">
                  Screening Summary
                </p>

                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {interactionResult.summary}
                </p>
              </div>

              {interactionResult.interactions?.length > 0 && (
                <div className="mt-5 space-y-3">
                  <h3 className="font-bold text-gray-900">
                    Detected Interactions ({interactionResult.interactions.length})
                  </h3>

                  {interactionResult.interactions.map((item, index) => (
                    <div
                      key={index}
                      className="rounded-2xl border border-gray-200 p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h4 className="font-bold text-gray-900">
                          {item.medicine1} + {item.medicine2}
                        </h4>

                        <span
                          className={`rounded-full border px-3 py-1 text-xs font-bold ${getSeverityStyle(item.severity)}`}
                        >
                          {item.severity}
                        </span>
                      </div>

                      <div className="mt-3">
                        <p className="text-xs font-bold uppercase tracking-wide text-gray-500">
                          Reason
                        </p>

                        <p className="mt-1 text-sm leading-relaxed text-gray-600">
                          {item.reason}
                        </p>
                      </div>

                      <div className="mt-3 rounded-xl bg-amber-50 p-3">
                        <p className="text-xs font-bold uppercase tracking-wide text-amber-700">
                          Recommendation
                        </p>

                        <p className="mt-1 text-sm leading-relaxed text-amber-900">
                          {item.recommendation}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
                <p className="text-xs leading-relaxed text-amber-800">
                  {interactionResult.disclaimer}
                </p>
              </div>

            </div>

            <button
              onClick={() => {
                setShowInteractions(false);
                router.push("/user/checkout");
              }}
              className="mt-6 w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 py-4 font-bold text-gray-900 transition hover:from-yellow-500 hover:to-amber-600"
            >
              Continue to checkout
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => setShowInteractions(false)}
              className="mt-3 w-full rounded-xl border border-gray-200 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              Review my cart
            </button>

          </motion.div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
