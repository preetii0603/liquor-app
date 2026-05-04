import React, { useState } from "react";
import { Link } from "react-router-dom";   // 👈 ADD THIS
import "./Navbar.css";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
    const [open, setOpen] = useState(false);

    return (
        <motion.nav className="navbar-custom py-3 text-white-500 italic"
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}>
            <div className="nav-container">

                <div className="logo hover:text-red-500 transition">🍷 LiquorX</div>

                <div
                    className={`hamburger ${open ? "active" : ""}`}
                    onClick={() => setOpen(!open)}
                >
                    ☰
                </div>

                <ul className={`nav-links ${open ? "show" : ""}`}>
                    <li><Link to="/" className="hover:text-red-500 transition">Home</Link></li>
                    <li><Link to="/about" className="hover:text-red-500 transition">About</Link></li>

                    <li className="dropdown hover:text-red-500 transition ">
                        <span>Products▾</span>
                        <ul className="dropdown-menu">
                            <li><Link to="/checkout" className="hover:text-red-500 transition" >Checkout</Link></li>
                            <li><Link to="/product" className="hover:text-red-500 transition">Product</Link></li>
                        </ul>
                    </li>

                    <li><Link to="/contact" className="hover:text-red-500 transition">Contact</Link></li>
                </ul>

                <button className="cart-btn hover:text-red-500 transition">
                    <Link to="/cart" style={{ color: "white", textDecoration: "none" }}>

                        🛒 Cart
                    </Link>
                </button>

            </div>
        </motion.nav>
    );
};

export default Navbar;