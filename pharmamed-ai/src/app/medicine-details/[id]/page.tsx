import React from "react";
import connectDb from "@/config/db";
import Medicine from "@/models/medicine.model";
import MedicineDetail from "./MedicineDetail";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

const MedicineItemDetailPage = async ({ params }: PageProps) => {
  const { id } = await params;

  await connectDb();

  const medicine = await Medicine.findById(id);

  if (!medicine) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">💊</div>

          <h1 className="text-2xl font-bold text-gray-900">
            Medicine Not Found
          </h1>

          <p className="mt-2 text-gray-500">
            The medicine you are looking for is not available.
          </p>
        </div>
      </div>
    );
  }

  const medicineData = JSON.parse(JSON.stringify(medicine));

  return <MedicineDetail medicine={medicineData} />;
};

export default MedicineItemDetailPage;