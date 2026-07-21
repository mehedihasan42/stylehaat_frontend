import { useEffect, useState } from "react";
import { useParams } from "react-router";
import api from "../api/axios";
import NavBar from "../common/NavBar";
import ReviewForm from "./ReviewForm";
import { IoIosStar } from "react-icons/io";
import { motion } from "framer-motion";

const ProductDetails = () => {
  const { slug } = useParams();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");

  const [loading, setLoading] = useState(false);

  // ✅ NEW: message + type
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // success | error

  const token = localStorage.getItem("access");

  // 🔹 Fetch product
  useEffect(() => {
    api
      .get(`/product/products/?slug=${slug}`)
      .then((res) => setProduct(res.data[0]))
      .catch((err) => console.error(err));
  }, [slug]);

  // 🔹 Fetch reviews
  useEffect(() => {
    if (!product?.id) return;

    api
      .get(`/product/reviews/?product=${product.id}`)
      .then((res) => setReviews(res.data))
      .catch((err) => console.error(err));
  }, [product?.id]);

  // 🔹 Auto hide toast
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage("");
        setMessageType("");
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [message]);

  // 🔹 Add to cart
  const addToCart = async () => {
    if (!product) return;

    setLoading(true);
    setMessage("");

    if (!selectedSize) {
      setMessage("Please select a size.");
      setMessageType("error");
      setLoading(false);
      return;
    }

    try {
      await api.post(
        "/cart/add/",
        {
          product_id: product.id,
          quantity,
          size: selectedSize,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage("Product added to cart!");
      setMessageType("success");
    } catch (err) {
      console.error(err);

      const errorMsg =
        err.response?.data?.message || "Failed to add product.";

      setMessage(errorMsg);
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Loading screen
  if (!product)
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );

  return (
    <>
      <NavBar />

      <motion.div
        className="container mx-auto p-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="grid md:grid-cols-2 gap-8 lg:mt-12">
          {/* 🔹 Image */}
          <div className="overflow-hidden rounded-xl">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-[400px] lg:h-[700px] object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>

          {/* 🔹 Product Info */}
          <div className="card bg-base-100 shadow-xl p-6">
            <h1 className="text-3xl font-bold">{product.title}</h1>

            {/* ⭐ Rating */}
            <div className="flex items-center gap-2 mt-2">
              <div>
                {[...Array(5)].map((_, index) => (
                  <IoIosStar
                    key={index}
                    className={`inline text-xl ${index < Math.round(product.average_rating)
                      ? "text-yellow-500"
                      : "text-gray-300"
                      }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500">
                ({product.average_rating?.toFixed(1)})
              </span>
            </div>

            <p className="my-3 whitespace-pre-line text-gray-600">
              {product.description}
            </p>

            <p className="text-2xl font-bold text-primary">
              ৳ {product.price}
            </p>

            <p className="text-lg mt-1">
              Stock:{" "}
              <span className="font-semibold">{product.stock}</span>
            </p>

            {product.stock < 5 && (
              <p className="text-red-500">⚠ Hurry! Only few left</p>
            )}

            {/* 🔹 Size */}
            <div className="mt-4">
              <p className="font-semibold mb-2">Select Size:</p>
              <div className="flex gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className={`btn btn-sm ${selectedSize === size
                      ? "btn-success"
                      : "btn-outline"
                      }`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* 🔹 Quantity */}
            <div className="flex items-center gap-3 mt-4">
              <button
                className="btn btn-sm"
                onClick={() =>
                  setQuantity((q) => Math.max(1, q - 1))
                }
              >
                -
              </button>

              <span className="text-lg font-semibold">
                {quantity}
              </span>

              <button
                className="btn btn-sm"
                onClick={() => setQuantity((q) => q + 1)}
              >
                +
              </button>
            </div>

            {/* 🔹 Add to Cart */}
            <button
              onClick={addToCart}
              disabled={loading || product.stock === 0}
              className="mt-5 btn btn-primary w-full"
            >
              {loading ? (
                <span className="loading loading-spinner"></span>
              ) : (
                "Add to Cart"
              )}
            </button>

            {/* 🔹 Toast */}
            {message && (
              <p
                className={`mt-3 text-sm font-medium ${messageType === "success"
                  ? "text-green-600"
                  : "text-red-500"
                  }`}
              >
                {message}
              </p>
            )}
          </div>
        </div>
        {/* 🔹 Review Form */}
        <button className="btn" onClick={() => document.getElementById('my_modal_2').showModal()}>Add Your Review</button>
        <dialog id="my_modal_2" className="modal">
          <div className="modal-box">
            <div className="mt-10">
              <ReviewForm productId={product.id} />
            </div>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button>close</button>
          </form>
        </dialog>

        {/* 🔹 Reviews */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-4">
            Customer Reviews
          </h2>

          {reviews.length === 0 ? (
            <p className="text-gray-500">No reviews yet.</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="card bg-base-100 shadow-md p-4"
                >
                  <p className="font-semibold">
                    {review.username}
                  </p>

                  <div className="text-yellow-500">
                    {"⭐".repeat(review.rating)}
                  </div>

                  <p className="text-gray-600">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </>
  );
};

export default ProductDetails;