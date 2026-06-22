import React from "react";
import { NavLink } from "react-router-dom";
import "../App.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <h2>Rewind Vintage</h2>
          <p>
            Curated vintage finds with modern style. Consciously selected pieces
            from across the decades, reimagined for the contemporary wardrobe.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li>
              <NavLink to="/" end>Home</NavLink>
            </li>
            <li>
              <NavLink to="/shop">Shop</NavLink>
            </li>
            <li>
              <NavLink to="/categories">Categories</NavLink>
            </li>
            <li>
              <NavLink to="/about">About</NavLink>
            </li>
            <li>
              <NavLink to="/contact">Contact</NavLink>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Us</h3>
          <ul className="footer-details">
            <li>123 Vintage Lane, Style City, SC 29401</li>
            <li>
              <a href="mailto:hello@rewindvintage.com">hello@rewindvintage.com</a>
            </li>
            <li>
              <a href="tel:+18005551234">+1 (800) 555-1234</a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Store Hours</h3>
          <ul className="footer-details">
            <li>Mon – Fri: 10:00 AM – 7:00 PM</li>
            <li>Saturday: 10:00 AM – 8:00 PM</li>
            <li>Sunday: 11:00 AM – 6:00 PM</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Rewind Vintage. All rights reserved.</p>
        <div className="footer-social">
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://pinterest.com" target="_blank" rel="noreferrer">Pinterest</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
