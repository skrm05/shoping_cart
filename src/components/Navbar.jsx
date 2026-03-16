import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { CartContext } from "../context_api/CartContext";

function Navbar() {
  const { cartData } = useContext(CartContext);
  const itemCount = cartData.length;

  return (
    <nav
      className="navbar navbar-expand-lg bg-primary sticky-top shadow py-2"
      data-bs-theme="dark"
    >
      <div className="container">
        {/* 1. Improved Brand Logo with Icon and dual-tone text */}
        <NavLink
          className="navbar-brand fw-bold fs-4 d-flex align-items-center"
          to="/"
        >
          <i className="fa-solid fa-bag-shopping me-2 fs-3 text-warning"></i>
          <span className="text-white">Shop</span>
          <span className="text-warning">Cart</span>
        </NavLink>

        {/* 2. ADDED CRITICAL FIX: Mobile Toggle Button (Hamburger Menu) */}
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarNav"
        >
          <ul className="navbar-nav align-items-center gap-3 mt-3 mt-lg-0">
            <li className="nav-item">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `nav-link fs-5 px-3 rounded ${isActive ? "text-warning fw-bold" : "text-white"}`
                }
                style={{ transition: "all 0.3s ease" }}
              >
                <i className="fa-solid fa-house me-2"></i>
                Home
              </NavLink>
            </li>

            {/* 3. Upgraded Cart Button: Removed conflicting 'nav-link' class */}
            <li className="nav-item">
              <NavLink
                to="/cart"
                className="position-relative btn btn-light text-primary px-4 py-2 rounded-pill d-flex align-items-center fw-bold shadow-sm"
                style={{ transition: "transform 0.2s ease" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.05)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                <i className="fa-solid fa-cart-shopping fs-5 me-2"></i>
                Cart
                {/* 4. Improved Badge */}
                {itemCount > 0 && (
                  <span
                    className="badge rounded-pill bg-danger position-absolute"
                    style={{
                      top: "-4px",
                      right: "-4px",
                      fontSize: "0.75rem",
                      border: "2px solid white",
                    }}
                  >
                    {itemCount}
                  </span>
                )}
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
