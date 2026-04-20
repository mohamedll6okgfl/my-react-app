import type { Route } from "./+types/contact";
import { useScrollReveal } from "../hooks/useScrollReveal";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Contact — Dev Portfolio" },
    {
      name: "description",
      content:
        "Get in touch — let's build something amazing together. Reach out via email, GitHub, LinkedIn, or Twitter.",
    },
  ];
}

const contactLinks = [
  {
    href: "mailto:hello@example.com",
    emoji: "✉️",
    label: "hello@example.com",
    id: "contact-email",
    external: false,
  },
  {
    href: "https://github.com",
    emoji: "🐙",
    label: "GitHub",
    id: "contact-github",
    external: true,
  },
  {
    href: "https://linkedin.com",
    emoji: "💼",
    label: "LinkedIn",
    id: "contact-linkedin",
    external: true,
  },
  {
    href: "https://twitter.com",
    emoji: "🐦",
    label: "Twitter",
    id: "contact-twitter",
    external: true,
  },
];

export default function Contact() {
  const revealRef = useScrollReveal();

  return (
    <div ref={revealRef}>
      <section
        className="relative z-[1] min-h-screen flex items-center"
        style={{ padding: "10rem 2rem 4rem" }}
        id="contact"
      >
        <div
          className="text-center reveal"
          style={{ maxWidth: 800, margin: "0 auto" }}
        >
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.8125rem",
              color: "#6c63ff",
              textTransform: "uppercase",
              letterSpacing: 3,
              marginBottom: "0.75rem",
            }}
          >
            // Get In Touch
          </div>
          <h1
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 800,
              letterSpacing: "-1px",
              marginBottom: "1rem",
            }}
          >
            Let's build something{" "}
            <span className="gradient-text">amazing</span> together.
          </h1>
          <p
            style={{
              color: "#8a8a9b",
              fontSize: "1.125rem",
              maxWidth: 500,
              margin: "0 auto 2.5rem",
            }}
          >
            Have a project in mind? I'd love to hear about it. Drop me a
            message and let's turn your idea into reality.
          </p>
          <div
            className="flex justify-center flex-wrap"
            style={{ gap: "1rem", marginBottom: "3rem" }}
          >
            {contactLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="inline-flex items-center no-underline"
                id={link.id}
                style={{
                  gap: "0.5rem",
                  padding: "0.875rem 1.5rem",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 8,
                  color: "#f0f0f5",
                  fontSize: "0.9375rem",
                  fontWeight: 500,
                  transition: "all 0.2s",
                }}
              >
                <span>{link.emoji}</span> {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
