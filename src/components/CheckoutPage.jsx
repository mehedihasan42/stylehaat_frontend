import { useState } from "react";
import api from "../api/axios";
import NavBar from "../common/NavBar";
import { FaUser, FaPhone, FaCity, FaHome } from "react-icons/fa";

const CheckoutPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    address: "",
    city: "",
    post: "",
    house_number: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/order/checkout/", formData, {
        withCredentials: true,
      });

      if (res.data.payment_url) {
        window.location.href = res.data.payment_url;
      } else {
        alert("Payment URL not received");
      }
    } catch (err) {
      console.error(err);
      alert("Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <NavBar />

      <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
        <div className="card w-full max-w-lg shadow-xl bg-base-100">
          <div className="card-body">
            <h2 className="card-title text-2xl justify-center">
              Checkout Details
            </h2>

            <form onSubmit={handleCheckout} className="space-y-4">

              {/* Email */}
              <label className="input input-bordered flex items-center gap-2">
                <FaUser />
                <input
                  type="email"
                  name="email"
                  className="grow"
                  placeholder="Email"
                  required
                  onChange={handleChange}
                />
              </label>

              {/* Phone */}
              <label className="input input-bordered flex items-center gap-2">
                <FaPhone />
                <input
                  type="text"
                  name="phone"
                  className="grow"
                  placeholder="Phone Number"
                  required
                  onChange={handleChange}
                />
              </label>

              {/* Address */}
              <label className="input input-bordered flex items-center gap-2">
                <FaHome />
                <input
                  type="text"
                  name="address"
                  className="grow"
                  placeholder="Full Address"
                  required
                  onChange={handleChange}
                />
              </label>

              {/* City */}
              <label className="input input-bordered flex items-center gap-2">
                <FaCity />
                <input
                  type="text"
                  name="city"
                  className="grow"
                  placeholder="City"
                  required
                  onChange={handleChange}
                />
              </label>

              {/* Post Code */}
              <input
                type="text"
                name="post"
                placeholder="Post Code"
                className="input input-bordered w-full"
                required
                onChange={handleChange}
              />

              {/* House Number */}
              <input
                type="text"
                name="house_number"
                placeholder="House / Flat Number"
                className="input input-bordered w-full"
                required
                onChange={handleChange}
              />

              <div className="card-actions justify-end mt-4">
                <button
                  type="submit"
                  className={`btn btn-success w-full ${loading && "loading"}`}
                >
                  Proceed to Payment
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default CheckoutPage;
