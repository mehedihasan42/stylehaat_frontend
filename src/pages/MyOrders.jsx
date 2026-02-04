import { useEffect, useState } from "react";
import api from "../api/axios";
import NavBar from "../common/NavBar";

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


  if (loading) {
    return (
      <div className="flex justify-center mt-10">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  return (
   <>
   <NavBar/>
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>

    {orders.map((order) => (
  <div key={order.id} className="card bg-base-100 shadow-md mt-4">
    <div className="card-body">
      {/* Order Header */}
      <div className="flex justify-between items-center">
        <h2 className="card-title">Order #{order.id}</h2>

        <span className={`badge ${
          order.status === "pending" ? "badge-warning"
          : order.status === "processing" ? "badge-info"
          : order.status === "delivered" ? "badge-success"
          : "badge-error"
        }`}>
          {order.status}
        </span>
      </div>

      <p><strong>Phone:</strong> {order.phone}</p>
      <p><strong>Address:</strong> {order.address}</p>

      <div className="divider"></div>

      {/* ✅ ORDER ITEMS */}
      <div className="space-y-4">
        {order.order_items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 border p-3 rounded-lg"
          >
            <img
              src={item.product_image}
              alt={item.product_name}
              className="w-16 h-16 object-cover rounded"
            />

            <div className="flex-1">
              <h3 className="font-semibold">{item.product_name}</h3>
              <p className="text-sm text-gray-500">
                Quantity: {item.quantity}
              </p>
            </div>

            <p className="font-bold">
              ৳{item.total_cost}
            </p>
          </div>
        ))}
      </div>

      <div className="divider"></div>

      {/* Order Footer */}
      <div className="flex justify-between">
        <p className="font-semibold">
          Payment: {order.paid ? "Paid ✅" : "Unpaid ❌"}
        </p>

        <p className="font-bold">
          Total: ৳{order.total_cost}
        </p>
      </div>

    </div>
  </div>
))}

    </div>
   </>
  );
};

export default MyOrders;
