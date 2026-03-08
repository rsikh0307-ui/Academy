import React from "react";
import { Link } from "react-router-dom";
import "./PublicPages.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Al Mustafa Online Academy</h3>
          <p>
            Providing authentic Islamic education worldwide through structured
            and secure online learning.
          </p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/courses">Courses</Link></li>
            <li><Link to="/fees">Fee Structure</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: info@almustafaacademy.com</p>
          <p>WhatsApp: +92 300 0000000</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Al Mustafa Online Academy. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;