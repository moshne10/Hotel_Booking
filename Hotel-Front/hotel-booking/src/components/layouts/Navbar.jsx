import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FaUserCircle } from 'react-icons/fa'

const Navbar = () => {
  return (
    <nav
      className="navbar navbar-expand-lg shadow-sm sticky-top"
      style={{ backgroundColor: "#0b1f3a" }}
    >
      <div className="container">

        {/* Brand */}
        <Link className="navbar-brand text-white fw-bold" to="/">
          LakeSide Hotel
        </Link>

        {/* Mobile Toggle Button (white + no outline) */}
        <button
          className="navbar-toggler custom-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMain"
          aria-controls="navbarMain"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible Content */}
        <div className="collapse navbar-collapse" id="navbarMain">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/browse-all-rooms">
                Browse All Rooms
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/admin">
                Admin
              </NavLink>
            </li>

          </ul>

          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">

            <li className="nav-item me-lg-3">
              <NavLink className="nav-link text-white" to="/find-booking">
                Find My Booking
              </NavLink>
            </li>

            {/* Account Dropdown */}
            <li className="nav-item dropdown">
              <button
                className="btn d-flex align-items-center px-3 py-1 mt-2 dropdown-toggle"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                style={{
                  border: "1px solid rgba(255,255,255,0.6)",
                  color: "white",
                  backgroundColor: "transparent",
                }}
              >
                <FaUserCircle className="me-2 fs-5" />
                <span className="d-none d-sm-inline">Account</span>
              </button>

              <ul
                className="dropdown-menu dropdown-menu-end shadow"
                style={{ backgroundColor: "#0b1f3a", color: "white" }}
              >
                <li className="dropdown-header small text-secondary">
                  Signed in as <br />
                  <strong className="text-white">Guest</strong>
                </li>

                <li><hr className="dropdown-divider border-secondary" /></li>

                <li>
                  <Link className="dropdown-item text-white" to="/login">
                    Login
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item text-white" to="/profile">
                    Profile
                  </Link>
                </li>

                <li><hr className="dropdown-divider border-secondary" /></li>

                <li>
                  <Link className="dropdown-item text-danger" to="/logout">
                    Logout
                  </Link>
                </li>

              </ul>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
