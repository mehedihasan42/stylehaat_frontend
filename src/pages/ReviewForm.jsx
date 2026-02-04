import React, { useState } from "react";
import axios from "axios";
import api from "../api/axios";

const ReviewForm = ({ productId }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await api.post(
        "/product/reviews/",
        {
          product: productId,
          rating:rating,
          comment:comment,
        }
      );
      console.log("Review submitted:", response.data);

      setMessage("Review submitted successfully!");
      setRating(5);
      setComment("");
    } catch (error) {
      if (error.response) {
        setMessage(error.response.data.details || "Failed to submit review.");
      } else {
        setMessage("Network error, try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-6 p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-xl font-semibold mb-4">Write a Review</h2>
      {message && (
        <div className="alert alert-info mb-4">{message}</div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Rating</label>
          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="select select-bordered w-full"
          >
            {[1, 2, 3, 4, 5].map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium">Comment</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="textarea textarea-bordered w-full"
            rows={4}
            placeholder="Write your comment..."
          />
        </div>

        <button
          type="submit"
          className={`btn btn-primary w-full ${loading ? "loading" : ""}`}
          disabled={loading}
        >
          Submit Review
        </button>
      </form>
    </div>
  );
};

export default ReviewForm;
