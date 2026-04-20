import React, { useEffect, useRef, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/contact.html", label: "Contact" },
  { href: "/terms.html", label: "Terms" },
  { href: "/privacy.html", label: "Privacy" },
  { href: "/refunds.html", label: "Refund Policy" },
];

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastYRef = useRef(0);
  const latestYRef = useRef(0);
  const frameRef = useRef(0);

  useEffect(() => {
    lastYRef.current = window.scrollY;
    latestYRef.current = window.scrollY;
    const handleScroll = () => {
      latestYRef.current = window.scrollY;
      if (frameRef.current) return;
      frameRef.current = window.requestAnimationFrame(() => {
        const y = latestYRef.current;
        setIsHidden(y > lastYRef.current && y > 80);
        lastYRef.current = y;
        frameRef.current = 0;
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <nav className={`nav-shell ${isHidden ? "is-hidden" : ""}`}>
      <div className="nav-inner">
        <button
          className="nav-toggle"
          onClick={() => setIsOpen((open) => !open)}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className="nav-links desktop-nav">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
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
