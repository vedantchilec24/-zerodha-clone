import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaSignOutAlt } from 'react-icons/fa';

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem('user')
  );

  const navigate = useNavigate();
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  // Update Navbar after navigation
  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem('user'));
  }, [location.pathname]);

  // Logout Function
  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');

    setIsLoggedIn(false);
    closeMenu();

    alert('Logged out successfully!');
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg custom-navbar sticky-top">

      <div className="container">

        <Link to="/" className="navbar-brand logo" onClick={closeMenu}>
          <span>Z</span>erodha
        </Link>

        <button
          className="navbar-toggler"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className={`navbar-collapse ${menuOpen ? 'show' : ''}`}>

          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <Link to="/" className="nav-link" onClick={closeMenu}>
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/about" className="nav-link" onClick={closeMenu}>
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/products" className="nav-link" onClick={closeMenu}>
                Products
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/pricing" className="nav-link" onClick={closeMenu}>
                Pricing
              </Link>
            </li>

            {isLoggedIn ? (

              <>
                <li className="nav-item">
                  <Link
                    to="/dashboard"
                    className="nav-link"
                    onClick={closeMenu}
                  >
                    Dashboard
                  </Link>
                </li>

                <li className="nav-item">
                  <button
                    type="button"
                    className="nav-link"
                    onClick={handleLogout}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      cursor: 'pointer'
                    }}
                  >
                    <FaSignOutAlt /> Logout
                  </button>
                </li>
              </>

            ) : (

              <>
                <li className="nav-item">
                  <Link
                    to="/login"
                    className="nav-link"
                    onClick={closeMenu}
                  >
                    Login
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    to="/signup"
                    className="nav-link signup-link"
                    onClick={closeMenu}
                  >
                    Sign Up
                  </Link>
                </li>
              </>

            )}

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;