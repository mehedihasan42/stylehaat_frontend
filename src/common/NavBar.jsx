import React from "react";
import { NavLink, Link } from "react-router";
import { FaShoppingCart, FaBars } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { useCart } from "../components/CartContext";

const NavBar = () => {
  const user = localStorage.getItem("user");
  const { cartCount } = useCart();

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-semibold"
      : "hover:text-blue-500 transition";

  return (
    <div className="navbar bg-white/70 backdrop-blur-md shadow-md fixed top-0 left-0 right-0 z-50 px-4">
      
      {/* Left */}
      <div className="flex-1">
        <Link
          to="/"
          className="text-2xl font-bold text-blue-600 hover:scale-105 transition-transform duration-300"
        >
          StyleHaat
        </Link>
      </div>

      {/* Mobile Menu */}
      <div className="dropdown lg:hidden">
        <label tabIndex={0} className="btn btn-ghost">
          <FaBars size={20} />
        </label>
        <ul
          tabIndex={0}
          className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 right-0"
        >
          <li>
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/cart" className={navLinkClass}>
              Cart
            </NavLink>
          </li>
          <li>
            <NavLink to="/order-list" className={navLinkClass}>
              Orders
            </NavLink>
          </li>
          {user ? (
            <li>
              <button onClick={handleLogout}>Logout</button>
            </li>
          ) : (
            <li>
              <NavLink to="/login" className={navLinkClass}>
                Login
              </NavLink>
            </li>
          )}
        </ul>
      </div>

      {/* Desktop Menu */}
      <div className="hidden lg:flex items-center gap-4">

        <NavLink to="/" className={navLinkClass}>
          Home
        </NavLink>

        <NavLink to="/cart" className="relative">
          <FaShoppingCart size={20} />
          {/* Optional badge */}
          <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs px-1 rounded-full">
            {cartCount}
          </span>
        </NavLink>

        <NavLink to="/order-list" className={navLinkClass}>
          Orders
        </NavLink>

        {/* User Dropdown */}
        {user ? (
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full text-3xl fond-bold flex items-center justify-center">
               <CgProfile />
              </div>
            </label>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-40"
            >
              <li>
                <Link to="/profile">Profile</Link>
              </li>
              <li>
                <button onClick={handleLogout} className="text-red-500">
                  Logout
                </button>
              </li>
            </ul>
          </div>
        ) : (
          <NavLink to="/login" className="btn btn-primary text-white">
            Login
          </NavLink>
        )}
      </div>
    </div>
  );
};

export default NavBar;