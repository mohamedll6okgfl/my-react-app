import { Link } from "react-router";

const footerLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer
      className="relative z-[1]"
      style={{ padding: "2rem", borderTop: "1px solid rgba(255,255,255,0.06)" }}
    >
      <div
        className="flex justify-between items-center"
        style={{ maxWidth: 1200, margin: "0 auto" }}
      >
        <p style={{ fontSize: "0.875rem", color: "#55556a" }}>
          © {new Date().getFullYear()}{" "}
          <Link to="/" className="no-underline" style={{ color: "#6c63ff" }}>
            &lt;dev /&gt;
          </Link>{" "}
          — Crafted with ☕ and code.
        </p>
        <div className="flex" style={{ gap: "1.5rem" }}>
          {footerLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="no-underline"
              style={{
                color: "#55556a",
                fontSize: "0.875rem",
                transition: "color 0.2s",
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
