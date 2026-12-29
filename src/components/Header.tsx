// ============================================
// Header Component - Spaciq Interiors
// Sticky header with desktop nav and mobile
// hamburger menu. Uses React Router NavLink
// for active link highlighting.
// ============================================

import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import "../styles/header.css";

// Navigation items used by both desktop and mobile menus
const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const handleResize = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    desktop.addEventListener("change", handleResize);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      desktop.removeEventListener("change", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="header">
      <div className="container header-inner">
        {/* Logo */}
        <Link to="/" className="header-logo" onClick={closeMenu}>
          <BrandLogo />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation">
          <ul className="nav-desktop">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Navigation Overlay */}
      <nav
        id="mobile-navigation"
        className={`nav-mobile ${menuOpen ? "open" : ""}`}
        aria-label="Mobile navigation"
      >
        <ul>
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) => (isActive ? "active" : "")}
                onClick={closeMenu}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
