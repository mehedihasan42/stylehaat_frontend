import React from 'react';
import { Link } from 'react-router';

const NavBar = () => {
    const user = localStorage.getItem("user");
    const handlelogout = () => {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("user");
        window.location.href = "/login";
    }

    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="flex-1">
                <Link 
                    to="/"
                    className="btn btn-ghost text-xl font-bold text-blue-600 hover:text-white hover:bg-blue-600 transition-colors duration-300 rounded-lg shadow-md"
                >
                    StyleHaat
                </Link>
            </div>
            <div className="flex-none">
                <ul className="menu menu-horizontal px-1">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/cart">Cart</Link></li>
                    <li><Link to="/order-list">Orders</Link></li>
                    {
                        user ? <li><button onClick={() => handlelogout()}>Log out</button></li> :
                            <li><Link to="/login">Login</Link></li>
                    }
                </ul>
            </div>
        </div>
    );
};

export default NavBar;