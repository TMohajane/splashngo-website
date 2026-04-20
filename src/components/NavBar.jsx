import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const navLinks = [
  { href: "#how-it-works", label: "How It Works" },
  { href: "#download", label: "Download" },
  { href: "#register", label: "Become a Splasher" },
];

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="nav-shell">
      <div className="nav-inner">
        <a href="/" className="nav-brand">
          Splash <span>N Go</span>
        </a>

        <button
          className="nav-toggle"
          onClick={() => setIsOpen((open) => !open)}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className="nav-links desktop-nav">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link nav-link-premium">
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className={`mobile-menu ${isOpen ? "open" : ""}`}>
        <div className="mobile-menu-inner">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
