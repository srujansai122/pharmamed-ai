
"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  ArrowLeft,
  Search,
  Pencil,
  Trash2,
  X,
  Upload,
  Package,
  Pill,
  IndianRupee,
  Loader2,
} from "lucide-react";
import Link from "next/link";

interface Medicine {
  _id: string;
  name: string;
  description: string;
  price: string;
  quantity: string;
  category: string;
  manufacturer?: string;
  expiryDate?: string;
  image?: string;
  imagePublicId?: string;
}

const categories = [
  "Antibiotics",
  "Pain Relief",
  "Vitamins & Supplements",
  "Cardiac Care",
  "Diabetes Care",
  "Respiratory Care",
  "Dermatology",
  "Neurology",
  "Pediatrics",
  "General OTC",
];

const initialForm = {
  name: "",
  description: "",
  price: "",
  quantity: "",
  category: "",
  manufacturer: "",
  expiryDate: "",
};

export default function AdminMedicinesPage() {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [loading, setLoading] = useState(true);

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [backendImage, setBackendImage] = useState<File | null>(null);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [selectedMedicine, setSelectedMedicine] =
    useState<Medicine | null>(null);

  const [formData, setFormData] = useState(initialForm);
  const [saving, setSaving] = useState(false);

  const [deleteMedicine, setDeleteMedicine] =
    useState<Medicine | null>(null);

  const [deleting, setDeleting] = useState(false);


  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size should not exceed 5 MB");
      e.target.value = "";
      return;
    }

    setBackendImage(file);

    setImagePreview(URL.createObjectURL(file));

    e.target.value = "";
  };

  // CLEANUP IMAGE PREVIEW
  useEffect(() => {
    return () => {
      if (imagePreview?.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  // FETCH MEDICINES
  const fetchMedicines = async () => {
    try {
      setLoading(true);

      const res = await axios.get("/api/admin/get-medicines");

      const medicineList = Array.isArray(res.data)
        ? res.data
        : [];

      setMedicines(medicineList);
    } catch (error) {
      console.error("Failed to fetch medicines:", error);
      alert("Failed to fetch medicines");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  const openEditModal = (medicine: Medicine) => {
    setSelectedMedicine(medicine);

    setFormData({
      name: medicine.name || "",
      description: medicine.description || "",
      price: String(medicine.price ?? ""),
      quantity: String(medicine.quantity ?? ""),
      category: medicine.category || "",
      manufacturer: medicine.manufacturer || "",
      expiryDate: medicine.expiryDate
        ? new Date(medicine.expiryDate).toISOString().slice(0, 10)
        : "",
    });

    setBackendImage(null);
    setImagePreview(medicine.image || null);
  };

  const closeEditModal = () => {
    setSelectedMedicine(null);
    setFormData(initialForm);
    setBackendImage(null);
    setImagePreview(null);
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!selectedMedicine) return;

    try {
      setSaving(true);

      const data = new FormData();

      data.append("medicineId", selectedMedicine._id);
      data.append("name", formData.name.trim());
      data.append("description", formData.description.trim());
      data.append("price", formData.price);
      data.append("quantity", formData.quantity);
      data.append("category", formData.category);
      data.append("manufacturer", formData.manufacturer.trim());
      data.append("expiryDate", formData.expiryDate);

   
      if (backendImage) {
        data.append("image", backendImage);
      }

      const res = await axios.post(
        "/api/admin/edit-medicines",
        data
      );

    
      const updatedMedicine: Medicine = res.data;

      if (!updatedMedicine?._id) {
        throw new Error("Invalid medicine response from server");
      }

      setMedicines((prev) =>
        prev.map((medicine) =>
          medicine._id === selectedMedicine._id
            ? updatedMedicine
            : medicine
        )
      );

      closeEditModal();
    
      window.location.reload()
    } catch (error: any) {
      console.error("Update error:", error);

      alert(
        error.response?.data?.message ||
          error.message ||
          "Failed to update medicine"
      );
    } finally {
      setSaving(false);
    }
  };

const handleDelete = async () => {
  if (!deleteMedicine) return;

  try {
    setDeleting(true);

    await axios.post("/api/admin/delete-medicine", {
      medicineId: deleteMedicine._id,
    });

    setMedicines((prev) =>
      prev.filter(
        (medicine) => medicine._id !== deleteMedicine._id
      )
    );

    setDeleteMedicine(null);
    alert("Medicine deleted successfully");
  } catch (error: any) {
    console.error("Delete error:", error);

    alert(
      error.response?.data?.message ||
        "Failed to delete medicine"
    );
  } finally {
    setDeleting(false);
  }
};

  const filteredMedicines = medicines.filter((medicine) => {
    const matchesSearch =
      medicine.name.toLowerCase().includes(search.toLowerCase()) ||
      medicine.category.toLowerCase().includes(search.toLowerCase()) ||
      (medicine.manufacturer || "")
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      medicine.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // TOTAL STOCK
  const totalStock = medicines.reduce(
    (total, medicine) =>
      total + (Number(medicine.quantity) || 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#fffbeb] px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-7xl">

        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-white px-4 py-2.5 font-semibold text-amber-800 transition hover:bg-amber-100"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        {/* HEADER */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">
              Medicine Management
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage, edit and delete your medicines
            </p>
          </div>
        </div>

        {/* STATISTICS */}
        <div className="mb-7 grid gap-4 sm:grid-cols-3">

          <div className="rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="font-medium text-slate-500">
                Total Medicines
              </p>
              <Pill className="text-amber-500" />
            </div>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              {medicines.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="font-medium text-slate-500">
                Total Stock
              </p>
              <Package className="text-amber-500" />
            </div>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              {totalStock}
            </h2>
          </div>

          <div className="rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="font-medium text-slate-500">
                Categories
              </p>
              <IndianRupee className="text-amber-500" />
            </div>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              {new Set(medicines.map((m) => m.category)).size}
            </h2>
          </div>
        </div>

        {/* SEARCH AND FILTER */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row">

          <div className="relative flex-1">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={19}
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search medicines..."
              className="w-full rounded-xl border border-amber-200 bg-white py-3 pl-11 pr-4 outline-none focus:border-amber-500"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-xl border border-amber-200 bg-white px-4 py-3 outline-none focus:border-amber-500"
          >
            <option value="All">All Categories</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* MEDICINE TABLE */}
        {loading ? (
          <div className="flex min-h-60 items-center justify-center">
            <Loader2
              className="animate-spin text-amber-500"
              size={35}
            />
          </div>
        ) : filteredMedicines.length === 0 ? (
          <div className="rounded-2xl border border-amber-100 bg-white py-16 text-center">
            <Package
              className="mx-auto mb-3 text-amber-400"
              size={40}
            />

            <h3 className="text-lg font-bold text-slate-800">
              No medicines found
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Try changing your search or category
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-amber-100 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">

                <thead className="bg-amber-50 text-sm text-amber-900">
                  <tr>
                    <th className="px-5 py-4">Medicine</th>
                    <th className="px-5 py-4">Category</th>
                    <th className="px-5 py-4">Price</th>
                    <th className="px-5 py-4">Quantity</th>
                    <th className="px-5 py-4">Manufacturer</th>
                    <th className="px-5 py-4 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-amber-50">
                  {filteredMedicines.map((medicine) => (
                    <tr
                      key={medicine._id}
                      className="transition hover:bg-amber-50/50"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">

                          {medicine.image ? (
                            <img
                              src={medicine.image}
                              alt={medicine.name}
                              className="h-12 w-12 rounded-xl border border-amber-100 object-cover"
                            />
                          ) : (
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                              <Pill size={22} />
                            </div>
                          )}

                          <div>
                            <p className="font-bold text-slate-800">
                              {medicine.name}
                            </p>

                            <p className="max-w-[220px] truncate text-xs text-slate-500">
                              {medicine.description}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                          {medicine.category}
                        </span>
                      </td>

                      <td className="px-5 py-4 font-semibold text-slate-800">
                        ₹{medicine.price}
                      </td>

                      <td className="px-5 py-4 text-slate-700">
                        {medicine.quantity}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {medicine.manufacturer || "—"}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-center gap-2">

                          <button
                            type="button"
                            onClick={() => openEditModal(medicine)}
                            className="rounded-lg bg-amber-100 p-2.5 text-amber-700 transition hover:bg-amber-200"
                            title="Edit medicine"
                          >
                            <Pencil size={17} />
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeleteMedicine(medicine)}
                            className="rounded-lg bg-red-50 p-2.5 text-red-600 transition hover:bg-red-100"
                            title="Delete medicine"
                          >
                            <Trash2 size={17} />
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          </div>
        )}
      </div>

      {/* EDIT MODAL */}
      {selectedMedicine && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-6 w-full max-w-2xl rounded-2xl bg-white shadow-2xl">

            <div className="flex items-center justify-between border-b border-amber-100 px-6 py-5">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Edit Medicine
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Update medicine details and image
                </p>
              </div>

              <button
                type="button"
                onClick={closeEditModal}
                className="rounded-lg p-2 text-slate-500 hover:bg-amber-50"
              >
                <X size={22} />
              </button>
            </div>

            <form
              onSubmit={handleSave}
              className="space-y-5 p-6"
            >

              <div className="grid gap-4 sm:grid-cols-2">

                {/* NAME */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Medicine Name
                  </label>

                  <input
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-amber-200 px-4 py-3 outline-none focus:border-amber-500"
                  />
                </div>

                {/* CATEGORY */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Category
                  </label>

                  <select
                    required
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-amber-200 px-4 py-3 outline-none focus:border-amber-500"
                  >
                    <option value="">Select category</option>

                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                {/* PRICE */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Price
                  </label>

                  <input
                    required
                    type="number"
                    min="0"
                    step="any"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-amber-200 px-4 py-3 outline-none focus:border-amber-500"
                  />
                </div>

                {/* QUANTITY */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Quantity
                  </label>

                  <input
                    required
                    type="number"
                    min="0"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-amber-200 px-4 py-3 outline-none focus:border-amber-500"
                  />
                </div>

                {/* MANUFACTURER */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Manufacturer
                  </label>

                  <input
                    name="manufacturer"
                    value={formData.manufacturer}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-amber-200 px-4 py-3 outline-none focus:border-amber-500"
                  />
                </div>

                {/* EXPIRY DATE */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Expiry Date
                  </label>

                  <input
                    type="date"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-amber-200 px-4 py-3 outline-none focus:border-amber-500"
                  />
                </div>

              </div>

              {/* DESCRIPTION */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Description
                </label>

                <textarea
                  required
                  rows={3}
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full resize-none rounded-xl border border-amber-200 px-4 py-3 outline-none focus:border-amber-500"
                />
              </div>

              {/* IMAGE */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Medicine Image
                </label>

                {imagePreview && (
                  <div className="mb-3">
                    <img
                      src={imagePreview}
                      alt="Medicine preview"
                      className="h-32 w-32 rounded-xl border border-amber-200 object-cover"
                    />
                  </div>
                )}

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-amber-300 bg-amber-50 px-4 py-8 text-center transition hover:bg-amber-100">

                  <Upload
                    className="mb-2 text-amber-600"
                    size={28}
                  />

                  <span className="font-semibold text-amber-800">
                    {imagePreview
                      ? "Change medicine image"
                      : "Upload medicine image"}
                  </span>

                  <span className="mt-1 text-xs text-slate-500">
                    PNG, JPG or WEBP (maximum 5 MB)
                  </span>

                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {/* BUTTONS */}
              <div className="flex flex-col-reverse gap-3 border-t border-amber-100 pt-5 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={closeEditModal}
                  disabled={saving}
                  className="rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3 font-bold text-white transition hover:bg-amber-600 disabled:opacity-60"
                >
                  {saving && (
                    <Loader2
                      size={18}
                      className="animate-spin"
                    />
                  )}

                  {saving ? "Saving..." : "Save Changes"}
                </button>

              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteMedicine && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Trash2 size={23} />
            </div>

            <h2 className="text-xl font-bold text-slate-900">
              Delete Medicine?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Are you sure you want to delete{" "}
              <span className="font-bold text-slate-800">
                {deleteMedicine.name}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">

              <button
                type="button"
                onClick={() => setDeleteMedicine(null)}
                disabled={deleting}
                className="rounded-xl border border-slate-200 px-5 py-2.5 font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="flex items-center gap-2 rounded-xl bg-red-500 px-5 py-2.5 font-bold text-white hover:bg-red-600 disabled:opacity-60"
              >
                {deleting && (
                  <Loader2
                    size={17}
                    className="animate-spin"
                  />
                )}

                {deleting ? "Deleting..." : "Delete"}
              </button>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
