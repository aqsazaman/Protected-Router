import React from "react";
import { Link } from "react-router-dom";
import "./NavBar.css";

 function NavBar() {
  return (
    <nav className="navbar">
      <h2 className="logo">My Website</h2>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}
export default NavBar;