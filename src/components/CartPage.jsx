import { useEffect, useState } from "react";
import api from "../api/axios";
import NavBar from "../common/NavBar";
import { useNavigate } from "react-router";

const CartPage = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchCart = async () => {
    try {
      const res = await api.get("/cart/"); 
      setCart(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Update item quantity
  const updateQuantity = async (id, quantity) => {
    if (quantity < 1) return;
    try {
      await api.patch(`/cart/update/${id}/`, { quantity });
      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  // Remove single item
  const removeItem = async (id) => {
    try {
      await api.delete(`/cart/remove/${id}/`);
      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  // Clear entire cart
  const clearCart = async () => {
    try {
      await api.post("/cart/clear/");
      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

// const make_payment = async (cart) => {
//   try {
//     const res = await api.post(`/order/checkout/`, {
//       cart_id: cart.id,
//       total_cost: cart.total_cost
//     }, { withCredentials: true });

//     // Redirect the browser using JS
//     if (res.data.url) {
//       window.location.href = res.data.url;
//     } else {
//       console.error("No payment URL returned");
//     }
//   } catch (err) {
//     console.error(err);
//   }
// };


  if (loading) return <p className="text-center mt-6">Loading cart...</p>;

  if (!cart || cart.cart_items.length === 0)
    return <>
  <NavBar />
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
    <p className="text-lg text-gray-500">
      Your cart is empty.
    </p>
  </div>
</>

  return (
    <>
    <NavBar/>
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      <div className="overflow-x-auto">
        <table className="table-auto w-full border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 border">Image</th>
              <th className="p-3 border">Product</th>
              <th className="p-3 border">Price</th>
              <th className="p-3 border">Size</th>
              <th className="p-3 border">Quantity</th>
              <th className="p-3 border">Total</th>
              <th className="p-3 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {cart.cart_items.map((item) => (

              <tr key={item.product} className="text-center">
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img
                          src={item.product_image}
                          alt="Avatar Tailwind CSS Component" />
                      </div>
                    </div>
                  </div>
                </td>
                <td className="p-3 border">{item.product_title}</td>
                <td className="p-3 border">৳ {item.product_price}</td>
                <td className="p-3 border"> {item.size}</td>
                <td className="p-3 border flex justify-center items-center gap-2">
                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.quantity - 1)
                    }
                    className="px-2 py-1 bg-gray-200 rounded"
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.quantity + 1)
                    }
                    className="px-2 py-1 bg-gray-200 rounded"
                  >
                    +
                  </button>
                </td>
                <td className="p-3 border">৳ {item.total_price}</td>
                <td className="p-3 border">
                  <button
                    onClick={() => removeItem(item.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-6 flex justify-between items-center">
        <div>
          <p className="text-xl">
            Total Items: <span className="font-semibold">{cart.total_items}</span>
          </p>
          <p className="text-xl">
            Total Cost: <span className="font-semibold">৳ {cart.total_cost}</span>
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={clearCart}
            className="px-4 py-2 bg-red-500 text-white rounded"
          >
            Clear Cart
          </button>
          <button onClick={() => navigate("/checkout")} className="px-4 py-2 bg-green-500 text-white rounded">
            Checkout
          </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default CartPage;
