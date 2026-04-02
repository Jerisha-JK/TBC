import React, { useEffect, useState } from "react";
import "./Navbar.css";
import { NavLink } from "react-router-dom";
import logo from "../../assets/tb_logo.png";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  // Close menu on link click
  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        
        {/* Logo */}
        <div className="logo">
          <img src={logo} alt="logo" />
          <h1 className="logo-text">TamilNadu Business Chambers</h1>
        </div>

        {/* Menu Icon */}
        <div
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

        {/* Links */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li>
  <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""} onClick={handleLinkClick}>
    Home
  </NavLink>
</li>

<li>
  <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""} onClick={handleLinkClick}>
    About
  </NavLink>
</li>

<li>
  <NavLink to="/franchise" className={({ isActive }) => isActive ? "active" : ""} onClick={handleLinkClick}>
    Franchise
  </NavLink>
</li>

<li>
  <NavLink to="/regions" className={({ isActive }) => isActive ? "active" : ""} onClick={handleLinkClick}>
    Regions
  </NavLink>
</li>

<li>
  <NavLink to="/faq" className={({ isActive }) => isActive ? "active" : ""} onClick={handleLinkClick}>
    FAQs
  </NavLink>
</li>

<li>
  <NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""} onClick={handleLinkClick}>
    Contact Us
  </NavLink>
</li>
        </ul>
      </nav>

      {/* Overlay (click to close) */}
      {menuOpen && (
        <div className="menu-overlay" onClick={() => setMenuOpen(false)}></div>
      )}
    </>
  );
};

export default Navbar;