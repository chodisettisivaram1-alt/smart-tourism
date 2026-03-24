import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-green-700 text-white shadow-md px-6 py-4 flex justify-between items-center">

      {/* LEFT - LOGO */}
      <h1 className="text-2xl font-bold tracking-wide">
        Sivaram Tourism System
      </h1>

      {/* CENTER - MENU */}
      <ul className="hidden md:flex gap-8 text-lg font-medium">
        <li>
          <Link to="/" className="hover:text-green-200 transition">
            Home
          </Link>
        </li>

        <li>
          <Link to="/about" className="hover:text-green-200 transition">
            About
          </Link>
        </li>

        <li>
          <Link to="/booking" className="hover:text-green-200 transition">
            Bookings
          </Link>
        </li>

        <li>
          <Link to="/contact" className="hover:text-green-200 transition">
            Contact
          </Link>
        </li>
      </ul>

      {/* RIGHT - LOGIN / SIGNUP */}
      <div className="flex gap-4">
        <Link
          to="/login"
          className="bg-white text-green-700 px-4 py-2 rounded-lg font-semibold hover:bg-green-100 transition"
        >
          Login
        </Link>

        <Link
          to="/signup"
          className="bg-green-500 px-4 py-2 rounded-lg font-semibold hover:bg-green-600 transition"
        >
          Signup
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;