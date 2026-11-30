"use client";

import Image from "next/image";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
} from "@/redux/cartSlice";
import { AppDispatch, RootState } from "@/redux/store";
import mongoose from "mongoose";
import { useEffect, useState } from "react";
import axios from "axios";

interface IReview {
  _id: string;
  userId: {
    _id: string;
    name: string;
    image?: string;
  } | null;
  text: string;
  rating: number;
  createdAt: string;
}


interface IMedicine {
  _id?: mongoose.Types.ObjectId;
  name: string;
  description: string;
  price: string;
  quantity: string;
  image?: string;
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
    | "General OTC";
  manufacturer?: string;
  expiryDate?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

const MedicineDetail = ({ medicine }: { medicine: IMedicine }) => {
  const dispatch = useDispatch<AppDispatch>();

    const [reviews, setReviews] = useState<IReview[]>([]);
    const [reviewText, setReviewText] = useState("");
    const [rating, setRating] = useState(5);
    const [loadingReviews, setLoadingReviews] = useState(false);
    const [postingReview, setPostingReview] = useState(false);
    const [reviewError, setReviewError] = useState("");
    const [reviewSuccess, setReviewSuccess] = useState("");


    const fetchReviews = async () => {
        try {
          setLoadingReviews(true);

          const res = await axios.get(
            `/api/user/get-reviews/${medicine._id}`
          );

          setReviews(res.data.reviews || []);
        } catch (error) {
          console.log("Error fetching reviews:", error);
        } finally {
          setLoadingReviews(false);
        }
      };

    useEffect(() => {
      fetchReviews();
    }, [medicine._id]);



    const handlePostReview = async () => {
  try {
    setReviewError("");
    setReviewSuccess("");

    if (!reviewText.trim()) {
      setReviewError("Please write a review");
      return;
    }

    if (rating < 1 || rating > 5) {
      setReviewError("Please select a rating");
      return;
    }

    setPostingReview(true);

    await axios.post("/api/user/add-review", {
      medicineId: medicine._id,
      text: reviewText.trim(),
      rating,
    });
    setReviewText("");
    setRating(5);
    setReviewSuccess("Review posted successfully!");
    await fetchReviews();
  } catch (error) {
    if (axios.isAxiosError(error)) {
      setReviewError(
        error.response?.data?.message || "Failed to post review"
      );
    } else {
      setReviewError("Something went wrong");
    }
  } finally {
    setPostingReview(false);
  }
};


const averageRating =
  reviews.length > 0
    ? (
        reviews.reduce((total, review) => total + review.rating, 0) /
        reviews.length
      ).toFixed(1)
    : "0";

  const { cartData } = useSelector(
    (state: RootState) => state.cart
  );

  const cartItem = cartData.find(
    (item) => item._id?.toString() === medicine._id?.toString()
  );

  const handleAddToCart = () => {
    if (!medicine._id) return;

    dispatch(
      addToCart({
        ...medicine,
        _id: medicine._id,
        quantity: "1",
      })
    );
  };



  const handleIncrease = () => {
    dispatch(increaseQuantity(medicine._id));
  };

  const handleDecrease = () => {
    dispatch(decreaseQuantity(medicine._id));
  };



return (
  <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-10">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

      <Link
        href="/"
        className="inline-flex items-center gap-2 mb-6 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-all"
      >
        ← Back to Medicines
      </Link>

      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">

        <div className="grid grid-cols-1 lg:grid-cols-2">

          <div className="relative min-h-[320px] sm:min-h-[500px] bg-slate-100">
            {medicine.image ? (
              <Image
                src={medicine.image}
                alt={medicine.name}
                fill
                priority
                className="object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-slate-400">
                No Image Available
              </div>
            )}

            <span className="absolute top-5 left-5 px-4 py-2 rounded-full bg-white/95 text-sm font-semibold text-indigo-700 shadow-md">
              {medicine.category}
            </span>
          </div>

          <div className="p-6 sm:p-10 lg:p-12">

            <p className="text-sm font-bold uppercase tracking-widest text-indigo-500">
              Healthcare Product
            </p>

            <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900">
              {medicine.name}
            </h1>

            <p className="mt-5 text-3xl font-extrabold text-indigo-600">
              ₹{medicine.price}
            </p>

            <div className="mt-7 h-px bg-slate-200" />

            <div className="mt-7">
              <h2 className="text-lg font-bold text-slate-900">
                Description
              </h2>

              <p className="mt-3 text-slate-600 leading-8">
                {medicine.description}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">

              <div className="rounded-2xl bg-indigo-50 p-5 border border-indigo-100">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Category
                </p>
                <p className="mt-2 font-bold text-slate-800">
                  {medicine.category}
                </p>
              </div>

              {medicine.manufacturer && (
                <div className="rounded-2xl bg-indigo-50 p-5 border border-indigo-100">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Manufacturer
                  </p>
                  <p className="mt-2 font-bold text-slate-800">
                    {medicine.manufacturer}
                  </p>
                </div>
              )}

              {medicine.expiryDate && (
                <div className="rounded-2xl bg-indigo-50 p-5 border border-indigo-100">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Expiry Date
                  </p>
                  <p className="mt-2 font-bold text-slate-800">
                    {new Date(medicine.expiryDate).toLocaleDateString("en-IN")}
                  </p>
                </div>
              )}

            </div>

            <div className="mt-9">

              {!cartItem ? (
                <button
                  onClick={handleAddToCart}
                  className="w-full py-4 rounded-2xl bg-indigo-600 text-white font-bold text-lg shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-xl active:scale-[0.98] transition-all"
                >
                  + Add to Cart
                </button>
              ) : (
                <div className="flex items-center justify-between w-full p-3 rounded-2xl bg-indigo-50 border border-indigo-200">

                  <button
                    onClick={handleDecrease}
                    className="w-12 h-12 rounded-xl bg-white text-indigo-700 font-bold text-2xl shadow-sm hover:bg-indigo-100 transition"
                  >
                    −
                  </button>

                  <div className="text-center">
                    <p className="text-xs font-semibold text-slate-500">
                      Quantity
                    </p>
                    <p className="text-xl font-bold text-slate-900">
                      {cartItem.quantity}
                    </p>
                  </div>

                  <button
                    onClick={handleIncrease}
                    className="w-12 h-12 rounded-xl bg-indigo-600 text-white font-bold text-2xl hover:bg-indigo-700 transition"
                  >
                    +
                  </button>

                </div>
              )}

            </div>

          </div>
        </div>
      </div>
    </div>

    {/* Review Section */}
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">

      <div className="rounded-3xl border border-slate-100 bg-white p-6 sm:p-9 shadow-xl">

        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Customer Reviews
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Share your experience and help others make better choices.
        </p>

        {/* Add Review */}
        <div className="mt-8 rounded-2xl bg-slate-50 border border-slate-200 p-5 sm:p-7">

          <h3 className="mb-4 text-lg font-bold text-slate-900">
            Write a Review
          </h3>

          {/* Rating */}
          <div className="mb-5 flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className="text-3xl hover:scale-110 transition-transform"
              >
                <span className={star <= rating ? "text-amber-400" : "text-slate-300"}>
                  ★
                </span>
              </button>
            ))}
          </div>

          {/* Review Text */}
          <textarea
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder="Share your experience..."
            rows={4}
            className="w-full rounded-xl border border-slate-200 bg-white p-4 text-slate-700 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition resize-none"
          />

          {reviewError && (
            <p className="mt-3 text-sm font-medium text-red-500">
              {reviewError}
            </p>
          )}

          {reviewSuccess && (
            <p className="mt-3 text-sm font-medium text-green-600">
              {reviewSuccess}
            </p>
          )}

          <button
            type="button"
            onClick={handlePostReview}
            disabled={postingReview}
            className="mt-5 rounded-xl bg-indigo-600 px-8 py-3 text-white font-semibold shadow-md shadow-indigo-200 hover:bg-indigo-700 hover:shadow-lg disabled:opacity-50 transition-all"
          >
            {postingReview ? "Posting..." : "Post Review"}
          </button>

        </div>

        <div className="mt-10">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

            <h3 className="text-xl font-bold text-slate-900">
              All Reviews ({reviews.length})
            </h3>

            {reviews.length > 0 && (
              <p className="rounded-full bg-amber-50 px-4 py-2 font-bold text-amber-500">
                ★ {averageRating} / 5
              </p>
            )}

          </div>

          {loadingReviews ? (
            <p className="text-slate-500 py-6">Loading reviews...</p>
          ) : reviews.length === 0 ? (
            <div className="rounded-2xl bg-slate-50 border border-dashed border-slate-300 py-12 text-center">
              <p className="text-slate-500">
                No reviews yet. Be the first to review!
              </p>
            </div>
          ) : (
            <div className="space-y-4">

            {reviews.map((review) => (
              <div
                key={review._id}
                className="rounded-2xl border border-slate-100 bg-white p-5 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between gap-3">

                  <div className="flex items-center gap-3">
                    <Image
                      src={review.userId?.image || "/default-avatar.png"}
                      alt={review.userId?.name || "User"}
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-full object-cover border border-slate-200"
                    />

                    <div>
                      <p className="font-bold text-slate-900">
                        {review.userId?.name || "Anonymous"}
                      </p>
                      <p className="text-xs text-slate-400">
                        Customer
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-400">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </p>

                </div>

                <div className="my-3 flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={
                        star <= review.rating
                          ? "text-amber-400 text-xl"
                          : "text-slate-300 text-xl"
                      }
                    >
                      ★
                    </span>
                  ))}
                </div>

                <p className="text-slate-600 leading-7">
                  {review.text}
                </p>
              </div>
            ))}

            </div>
          )}

        </div>
      </div>
    </div>
  </div>
);

};

export default MedicineDetail;