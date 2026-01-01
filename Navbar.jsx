import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      {/* Inline Styles */}
      <style>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 999;
          background: linear-gradient(90deg, #0f2027, #203a43, #2c5364) !important;
        }

        /* Brand */
        .navbar-brand {
          font-size: 1.6rem;
          background: linear-gradient(90deg, #00dbde, #fc00ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          transition: transform 0.3s ease;
        }

        .navbar-brand:hover {
          transform: scale(1.1);
        }

        /* Links */
        .nav-link {
          color: #e5e7eb !important;
          margin-left: 15px;
          position: relative;
          transition: color 0.3s ease;
        }

        .nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -5px;
          width: 0%;
          height: 2px;
          background: linear-gradient(90deg, #00dbde, #fc00ff);
          transition: width 0.3s ease;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .nav-link.active {
          color: #ffffff !important;
          font-weight: 600;
          text-shadow: 0 0 8px rgba(0, 219, 222, 0.8);
        }

        /* Mobile */
        .navbar-toggler {
          border: none;
        }

        .navbar-toggler:focus {
          box-shadow: none;
        }
      `}</style>

      <nav className="navbar navbar-expand-md navbar-dark shadow-lg">
        <div className="container">
          {/* Logo */}
          <Link className="navbar-brand fw-bold" to="/">
            FakeStore
          </Link>

          {/* Toggle Button */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Links */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <div className="navbar-nav ms-auto">
              <NavLink
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
                to="/"
              >
                Home
              </NavLink>

              <NavLink
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
                to="/products"
              >
                Products
              </NavLink>

              <NavLink
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
                to="/contact"
              >
                Contact
              </NavLink>

              <NavLink
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
                to="/about"
              >
                About
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
