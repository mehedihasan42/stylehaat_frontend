import { useEffect, useState } from "react";
import { useParams } from "react-router";
import api from "../api/axios";
import NavBar from "../common/NavBar";
import ReviewForm from "./ReviewForm";
import { IoIosStar } from "react-icons/io";

const ProductDetails = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const token = localStorage.getItem("access");

  // ✅ Fetch product
  useEffect(() => {
    api.get(`/product/products/?slug=${slug}`)
      .then(res => setProduct(res.data[0]))
      .catch(err => console.error(err));
  }, [slug]);

  // ✅ Fetch reviews (product-wise)
  useEffect(() => {
    if (!product?.id) return;

    api.get(`/product/reviews/?product=${product.id}`)
      .then(res => setReviews(res.data))
      .catch(err => console.error(err));
  }, [product?.id]);

  const addToCart = async () => {
    if (!product) return;

    setLoading(true);
    setSuccess("");

    if (!selectedSize) {
      setSuccess("Please select a size.");
      setLoading(false);
      return;
    }

    try {
      await api.post(
        "/cart/add/",
        { product_id: product.id, quantity, size: selectedSize },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccess("Product added to cart!");
    } catch (err) {
      console.error(err);
      setSuccess("Failed to add product.");
    } finally {
      setLoading(false);
    }
  };

  if (!product) return <p>Loading...</p>;

  return (
    <>
      <NavBar />

      <div className="container mx-auto p-6">
        <div className="grid md:grid-cols-2 gap-6">
          <img src={product.image} className="rounded-lg" alt={product.title} />

          <div className="gap-2">
            <h1 className="text-3xl font-bold">{product.title}</h1>
            <p className="my-3">{product.description}</p>
            <p className="text-xl font-semibold">৳ {product.price}</p>
            <p className="text-lg">Stock:{product.stock}</p>
            <p>
              {[...Array(5)].map((_, index) => {
                return index < Math.round(product.average_rating) ? <IoIosStar className="text-yellow-500 inline" /> : "";
              })}
            </p>

            <div className="mt-3 flex gap-2">
              {product.sizes.map(size => (
                <button
                  key={size}
                  className={`badge ${selectedSize === size ? 'badge-success' : 'badge-primary'}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)}>+</button>
            </div>

            <button
              onClick={addToCart}
              disabled={loading}
              className="mt-4 px-6 py-2 rounded text-white bg-blue-600"
            >
              {loading ? "Adding..." : "Add to Cart"}
            </button>

            {success && <p className="mt-2 text-green-600">{success}</p>}
          </div>
        </div>

        {/* ✅ Review Form */}
        <ReviewForm productId={product.id} />

        {/* ✅ Reviews List */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Customer Reviews</h2>

          {reviews.length === 0 ? (
            <p className="text-gray-500">No reviews yet.</p>
          ) : (
            reviews.map(review => (
              <div key={review.id} className="border p-4 mb-3 rounded">
                <p className="font-semibold">{review.username}</p>
                <p>{review.rating}</p>
                <p>{review.comment}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default ProductDetails;
