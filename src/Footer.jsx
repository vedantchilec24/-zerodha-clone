import React from 'react';
import { Link } from 'react-router-dom';

import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaArrowUp,
  FaEnvelope,
  FaPhone
} from 'react-icons/fa';

function Footer() {

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer-section">

      <div className="container">

        <div className="row g-4">

          {/* Company Information */}
          <div className="col-lg-4 col-md-6">

            <h2 className="footer-logo">
              <span>Z</span>erodha
            </h2>

            <p className="footer-description">
              Simple, smart and secure investing platform.
              Start your investment journey with confidence.
            </p>

            <div className="footer-social">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <FaInstagram />
              </a>

              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
                <FaFacebookF />
              </a>

              <a href="https://twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter">
                <FaTwitter />
              </a>

              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>

              <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube">
                <FaYoutube />
              </a>
            </div>

          </div>

          {/* Company Links */}
          <div className="col-lg-2 col-md-6">

            <h5>Company</h5>

            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
              <li><Link to="/">Education</Link></li>
            </ul>

          </div>

          {/* Account Links */}
          <div className="col-lg-3 col-md-6">

            <h5>Account</h5>

            <ul>
              <li><Link to="/signup">Open Account</Link></li>
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/signup">Register</Link></li>
            </ul>

          </div>

          {/* Support Links */}
          <div className="col-lg-3 col-md-6">

            <h5>Support</h5>

            <ul>
              <li>
                <a href="mailto:support@example.com">
                  <FaEnvelope /> Email Support
                </a>
              </li>

              <li>
                <a href="tel:+910000000000">
                  <FaPhone /> Contact Us
                </a>
              </li>

              <li><Link to="/login">Help Center</Link></li>
              <li><Link to="/">Privacy Policy</Link></li>
            </ul>

          </div>

        </div>

        <hr className="footer-line" />

        {/* Footer Bottom */}
        <div className="footer-bottom">

          <p>
            © 2026 Zerodha Clone. Educational Project.
            All Rights Reserved.
          </p>

          <button
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <FaArrowUp />
          </button>

        </div>

      </div>

    </footer>
  );
}

export default Footer;