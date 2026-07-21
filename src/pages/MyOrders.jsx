import { useEffect, useState } from "react";
import api from "../api/axios";
import NavBar from "../common/NavBar";
import { FaBoxOpen } from "react-icons/fa";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get("/order/list/");
      setOrders(res.data);
    } catch (err) {
      setError("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  // 🔄 Loading State
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  // ❌ Error State
  if (error) {
    return (
      <p className="text-center text-red-500 mt-10 text-lg">{error}</p>
    );
  }

  return (
    <>
      <NavBar />

      <div className="max-w-6xl mx-auto px-4 py-6 mt-10">
        <h1 className="text-3xl font-bold mb-6 text-center">
          My Orders 📦
        </h1>

        {/* 🚫 Empty State */}
        {orders.length === 0 && (
          <div className="flex flex-col items-center justify-center mt-20 text-gray-500">
            <FaBoxOpen size={50} />
            <p className="mt-4 text-lg">No orders found</p>
          </div>
        )}

        {/* 🧾 Orders */}
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="card bg-base-100 shadow-lg hover:shadow-2xl transition duration-300 border"
            >
              <div className="card-body">

                {/* 🔹 Header */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2">
                  <h2 className="card-title text-lg md:text-xl">
                    Order #{order.id}
                  </h2>

                  <span
                    className={`badge text-white ${
                      order.status === "pending"
                        ? "badge-warning"
                        : order.status === "processing"
                        ? "badge-info"
                        : order.status === "delivered"
                        ? "badge-success"
                        : "badge-error"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                {/* 📍 Info */}
                <div className="text-sm md:text-base mt-2 space-y-1">
                  <p><strong>📞 Phone:</strong> {order.phone}</p>
                  <p><strong>📍 Address:</strong> {order.address}</p>
                </div>

                {/* 🔽 Collapsible Items */}
                <div className="collapse collapse-arrow bg-base-200 mt-4">
                  <input type="checkbox" />
                  <div className="collapse-title font-medium">
                    View Items ({order.order_items.length})
                  </div>

                  <div className="collapse-content space-y-3">
                    {order.order_items.map((item) => (
                      <div
                        key={item.id}
                        className="flex flex-col sm:flex-row sm:items-center gap-4 bg-white p-3 rounded-lg shadow"
                      >
                        <img
                          src={item.product_image}
                          alt={item.product_name}
                          className="w-full sm:w-20 h-20 object-cover rounded"
                        />

                        <div className="flex-1">
                          <h3 className="font-semibold">
                            {item.product_name}
                          </h3>
                          <p className="text-sm text-gray-500">
                            Quantity: {item.quantity}
                          </p>
                        </div>

                        <p className="font-bold text-primary">
                          ৳{item.total_cost}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 🔹 Footer */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mt-4">
                  <p className="font-medium">
                    💳 Payment:{" "}
                    {order.paid ? (
                      <span className="text-green-600 font-semibold">
                        Paid ✅
                      </span>
                    ) : (
                      <span className="text-red-500 font-semibold">
                        Unpaid ❌
                      </span>
                    )}
                  </p>

                  <p className="text-lg font-bold text-primary">
                    Total: ৳{order.total_cost}
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default MyOrders;