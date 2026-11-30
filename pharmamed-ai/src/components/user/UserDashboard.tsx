import React from 'react';
import UserHero from './UserHero';
import CategoriesSlider from './CategorySlider';
import connectDb from '@/config/db';
import Medicine from '@/models/medicine.model';
import MedicineItem from './MedicineItem';
import Footer from './Footer';

async function UserDashboard() {
  await connectDb();

  let medicines = await Medicine.find({}).limit(10).exec();
  medicines = JSON.parse(JSON.stringify(medicines));

  return (
    <div className="min-h-screen bg-gray-50">
      <UserHero />
      <div className="bg-white">
        <CategoriesSlider />
      </div>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">

          <div>


            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 " >
              Our Medicines
            </h2>

            <p className="mt-2 text-gray-500 max-w-xl">
              Find quality medicines and healthcare products for your everyday needs.
            </p>
          </div>


          <div className="flex items-center gap-2">
            <span className="px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-medium">
              {medicines.length} Products
            </span>
          </div>
        </div>
        <div className="h-px bg-gray-200 mb-8"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {medicines.map((med) => (
            <MedicineItem
              key={med._id?.toString()}
              medicine={med}
            />
          ))}
        </div>

       
        {medicines.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
              💊
            </div>

            <h3 className="text-lg font-semibold text-gray-800">
              No medicines available
            </h3>

            <p className="text-gray-500 mt-1">
              Please check back later for available products.
            </p>
          </div>
        )} 
      </section>
     <Footer/>
    </div>
  );
}

export default UserDashboard;