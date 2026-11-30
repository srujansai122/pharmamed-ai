import { auth } from "@/auth";
import AddMobile from "@/components/AddMobile";
import Navbar from "@/components/Navbar";
import AdminDashBoard from "@/components/admin/AdminDashBoard";
import UserDashboard from "@/components/user/UserDashboard";
import DeliveryPartner from "@/components/deliveryPartner/DeliveryPartner";
import connectDb from "@/config/db";
import User from "@/models/user.model";
import { redirect } from "next/navigation";
import GeoLocationUpdater from "@/components/user/GeoLocationUpdater";

export default async function Home() {
  await connectDb()
  const session = await auth()
  let userDoc = await User.findOne({ email: session?.user?.email })

  if (!userDoc) {
    redirect("/login")
  }

  const inComplete = !userDoc.mobile || !userDoc.role || (!userDoc.mobile && userDoc.role)
  if (inComplete) {
    return <AddMobile />
  }
  
  let user= JSON.parse(JSON.stringify(userDoc))
  return (
    <div>
      <Navbar user={user} />
      <GeoLocationUpdater userId={user._id} />
      {
        user.role === "user" ?   <UserDashboard /> : user.role === "admin" ? <AdminDashBoard /> : user.role === "deliveryBoy" ? <DeliveryPartner /> : null
      } 
    </div>
  )
}
