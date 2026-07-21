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
      setLoading(true);
      const res = await api.get("/cart/");
      setCart(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (id, quantity) => {
    if (quantity < 1) return;
    try {
      await api.patch(`/cart/update/${id}/`, { quantity });
      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  const removeItem = async (id) => {
    try {
      await api.delete(`/cart/remove/${id}/`);
      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  const clearCart = async () => {
    const confirm = window.confirm("Are you sure you want to clear the cart?");
    if (!confirm) return;

    try {
      await api.post("/cart/clear/");
      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  const SkeletonRow = () => (
    <tr>
      {Array(7)
        .fill(0)
        .map((_, i) => (
          <td key={i} className="p-3 border">
            <div className="skeleton h-6 w-full"></div>
          </td>
        ))}
    </tr>
  );

  const EmptyState = () => (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="text-6xl mb-4">🛒</div>
      <h2 className="text-2xl font-semibold">Your cart is empty</h2>
      <p className="text-gray-500 mt-2">Add some products to continue shopping</p>
      <button
        onClick={() => navigate("/")}
        className="btn btn-primary mt-4"
      >
        Continue Shopping
      </button>
    </div>
  );

  if (loading)
    return (
      <>
        <NavBar />
        <div className="p-6 container mx-auto">
          <div className="skeleton h-8 w-40 mb-4"></div>
          <div className="overflow-x-auto">
            <table className="table w-full">
              <tbody>
                {[1, 2, 3].map((i) => (
                  <SkeletonRow key={i} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </>
    );

  if (!cart || cart.cart_items.length === 0) {
    return (
      <>
        <NavBar />
        <EmptyState />
      </>
    );
  }

  return (
    <>
      <NavBar />

      <div className="container mx-auto p-4 md:p-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-6">Your Cart</h1>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Image</th>
                <th>Product</th>
                <th>Price</th>
                <th>Size</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {cart.cart_items.map((item) => (
                <tr key={item.id} className="hover">
                  <td>
                    <img
                      src={item.product_image}
                      className="w-14 h-14 rounded"
                    />
                  </td>
                  <td>{item.product_title}</td>
                  <td>৳ {item.product_price}</td>
                  <td>{item.size}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button
                        disabled={item.quantity <= 1}
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="btn btn-xs"
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="btn btn-xs"
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td>৳ {item.total_price}</td>
                  <td>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="btn btn-error btn-sm"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-4">
          {cart.cart_items.map((item) => (
            <div key={item.id} className="card bg-base-100 shadow">
              <div className="card-body">
                <div className="flex gap-4">
                  <img
                    src={item.product_image}
                    className="w-20 h-20 rounded"
                  />
                  <div>
                    <h2 className="font-semibold">{item.product_title}</h2>
                    <p className="text-sm text-gray-500">Size: {item.size}</p>
                    <p className="font-bold">৳ {item.product_price}</p>
                  </div>
                </div>

                <div className="flex justify-between items-center mt-3">
                  <div className="flex items-center gap-2">
                    <button
                      disabled={item.quantity <= 1}
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      className="btn btn-xs"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                      className="btn btn-xs"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="btn btn-error btn-sm"
                  >
                    Remove
                  </button>
                </div>

                <p className="text-right font-semibold mt-2">
                  Total: ৳ {item.total_price}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="text-lg">
            <p>
              Total Items: <b>{cart.total_items}</b>
            </p>
            <p>
              Total Cost: <b>৳ {cart.total_cost}</b>
            </p>
          </div>

          <div className="flex gap-3">
            <button onClick={clearCart} className="btn btn-error">
              Clear Cart
            </button>
            <button
              onClick={() => navigate("/checkout")}
              className="btn btn-success"
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartPage;
