import { NavLink, Link } from "react-router";
import { useState, useEffect, useCallback } from "react";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all ${scrolled ? "scrolled" : ""}`}
      style={{ padding: "1rem 2rem" }}
      id="navbar"
    >
      <div
        className="flex items-center justify-between"
        style={{ maxWidth: 1200, margin: "0 auto" }}
      >
        {/* Logo */}
        <Link
          to="/"
          className="no-underline gradient-text-primary"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "1.25rem",
            fontWeight: 600,
            letterSpacing: "-0.5px",
          }}
        >
          &lt;dev /&gt;
        </Link>

        {/* Desktop Nav Links */}
        <ul
          className={`flex list-none nav-menu ${mobileOpen ? "active" : ""}`}
          style={{ gap: "2rem" }}
          id="nav-links"
        >
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `no-underline relative nav-link ${isActive ? "nav-link-active" : ""}`
                }
                style={({ isActive }) => ({
                  color: isActive ? "#f0f0f5" : "#8a8a9b",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  letterSpacing: "0.5px",
                  textTransform: "uppercase" as const,
                  transition: "color 0.2s",
                })}
                onClick={() => setMobileOpen(false)}
                end={item.to === "/"}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <Link
          to="/contact"
          className="no-underline text-white nav-cta-btn"
          style={{
            padding: "0.5rem 1.25rem",
            background: "linear-gradient(135deg, #6c63ff, #00d4aa)",
            fontSize: "0.8125rem",
            fontWeight: 600,
            borderRadius: 8,
            letterSpacing: "0.5px",
            textTransform: "uppercase",
            transition: "all 0.2s",
            boxShadow: "0 4px 15px rgba(108,99,255,0.3)",
          }}
        >
          Hire Me
        </Link>

        {/* Mobile Toggle */}
        <button
          className="hidden bg-transparent border-none cursor-pointer nav-toggle-btn"
          style={{ padding: 4, flexDirection: "column", gap: 5 }}
          id="nav-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span
            style={{
              width: 24,
              height: 2,
              background: "#f0f0f5",
              borderRadius: 2,
              display: "block",
            }}
          />
          <span
            style={{
              width: 24,
              height: 2,
              background: "#f0f0f5",
              borderRadius: 2,
              display: "block",
            }}
          />
          <span
            style={{
              width: 24,
              height: 2,
              background: "#f0f0f5",
              borderRadius: 2,
              display: "block",
            }}
          />
        </button>
      </div>
    </nav>
  );
}
