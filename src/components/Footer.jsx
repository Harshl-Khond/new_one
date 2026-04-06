import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-glow"></div>
      <div className="footer-container">

        <div className="footer-brand">
          <Link to="/" className="footer-logo-wrapper hover-scale">
            <img src="/ai.png" alt="Softech Logo" className="footer-brand-img" />
            <h2>SOFTECH</h2>
          </Link>
          <p className="footer-description">Building scalable, intelligent, and premium software solutions for the digital age.</p>
        </div>

        <div className="footer-links">
          <h4>Company</h4>
          <Link to="/about" className="hover-text">About</Link>
          <Link to="/services" className="hover-text">Services</Link>
          <Link to="/portfolio" className="hover-text">Projects</Link>
        </div>

        <div className="footer-links">
          <h4>Support</h4>
          <Link to="/contact" className="hover-text">Contact</Link>
          <Link to="" className="hover-text">Privacy Policy</Link>
          <Link to="" className="hover-text">Terms</Link>
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>
          <a href="mailto:info@softech.com" className="hover-text">Email: <span className="highlight">softechsolutions2h@gmail.com</span></a>
          <a href="tel:+919876543210" className="hover-text">Phone: <span className="highlight">+91 9921946674</span></a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Softech. All rights reserved. Designed with precision.</p>
      </div>

    </footer>
  );
};

export default Footer;