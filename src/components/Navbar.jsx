import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    }, [isOpen]);

    return (
        <nav className="navbar">
            <Link to="/" className="logo-wrapper hover-scale">
                <img src="/ai.png" alt="Softech Logo" className="navbar-logo-img" />
                <span className="logo-text">SOFTECH</span>
            </Link>

            <div className={`nav-links-container ${isOpen ? "open" : ""}`}>
                <ul className="nav-links">
                    <li>
                        <Link to="/" onClick={() => setIsOpen(false)} className="hover-link">HOME</Link>
                    </li>
                    <li>
                        <Link to="/about" onClick={() => setIsOpen(false)} className="hover-link">ABOUT US</Link>
                    </li>
                    <li>
                        <Link to="/services" onClick={() => setIsOpen(false)} className="hover-link">SERVICES</Link>
                    </li>
                    <li>
                        <Link to="/portfolio" onClick={() => setIsOpen(false)} className="hover-link">PORTFOLIO</Link>
                    </li>
                    <li>
                        <Link to="/contact" onClick={() => setIsOpen(false)} className="hover-link">CONTACT US</Link>
                    </li>
                </ul>
                <button className="btn btn-primary mobile-login hover-scale" onClick={() => setIsOpen(false)}>Login</button>
            </div>

            <div className="nav-actions">
                <button className="btn btn-primary desktop-login hover-scale">Login</button>
                <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
                    <div className={`hamburger ${isOpen ? "active" : ""}`}></div>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;