import type { Route } from "./+types/services";
import { useScrollReveal } from "../hooks/useScrollReveal";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Services — Dev Portfolio" },
    {
      name: "description",
      content:
        "Web development, mobile apps, API design, UI/UX, cloud solutions, and tech consulting services from a freelance full-stack developer.",
    },
  ];
}

const services = [
  {
    number: "01",
    emoji: "🌐",
    bg: "rgba(108,99,255,0.12)",
    title: "Web Development",
    description:
      "Custom websites and web applications built with modern frameworks. From landing pages to complex SaaS platforms — fast, responsive, and SEO-friendly.",
    tags: ["React", "Next.js", "Vue", "WordPress"],
  },
  {
    number: "02",
    emoji: "📱",
    bg: "rgba(0,212,170,0.12)",
    title: "Mobile Apps",
    description:
      "Cross-platform mobile applications that feel native. Beautiful interfaces with smooth performance on both iOS and Android.",
    tags: ["React Native", "Flutter", "Expo"],
  },
  {
    number: "03",
    emoji: "⚙️",
    bg: "rgba(255,107,157,0.12)",
    title: "API & Backend",
    description:
      "Robust REST and GraphQL APIs, microservices, and database design. Scalable architectures that grow with your business needs.",
    tags: ["Node.js", "Python", "GraphQL", "PostgreSQL"],
  },
  {
    number: "04",
    emoji: "🎨",
    bg: "rgba(255,169,77,0.12)",
    title: "UI/UX Design",
    description:
      "User-centered design that converts. Wireframes, prototypes, and polished interfaces crafted to deliver exceptional user experiences.",
    tags: ["Figma", "Prototyping", "Design Systems"],
  },
  {
    number: "05",
    emoji: "☁️",
    bg: "rgba(108,99,255,0.12)",
    title: "Cloud & DevOps",
    description:
      "Cloud infrastructure setup, CI/CD pipelines, and deployment automation. Keeping your applications running smoothly at any scale.",
    tags: ["AWS", "Docker", "CI/CD", "Vercel"],
  },
  {
    number: "06",
    emoji: "💡",
    bg: "rgba(0,212,170,0.12)",
    title: "Tech Consulting",
    description:
      "Strategic technology advice and code audits. Helping you make informed decisions about your tech stack, architecture, and development roadmap.",
    tags: ["Code Review", "Architecture", "Strategy"],
  },
];

export default function Services() {
  const revealRef = useScrollReveal();

  return (
    <div ref={revealRef}>
      <section
        className="relative z-[1] min-h-screen"
        style={{ padding: "10rem 2rem 6rem" }}
        id="services"
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          {/* Header */}
          <div className="text-center reveal" style={{ marginBottom: "4rem" }}>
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
              // Services
            </div>
            <h1
              style={{
                fontSize: "clamp(2rem, 3.5vw, 2.75rem)",
                fontWeight: 800,
                letterSpacing: "-1px",
                marginBottom: "1rem",
              }}
            >
              What I Can Do For You
            </h1>
            <p
              style={{
                color: "#8a8a9b",
                maxWidth: 600,
                margin: "0 auto",
                fontSize: "1.0625rem",
              }}
            >
              End-to-end development services tailored to bring your vision to
              life.
            </p>
          </div>

          {/* Services Grid */}
          <div
            className="grid"
            style={{ gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}
          >
            {services.map((service) => (
              <div
                key={service.number}
                className="relative overflow-hidden cursor-default service-card-overlay group reveal"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 24,
                  padding: "2.5rem 2rem",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              >
                <span
                  className="absolute"
                  style={{
                    top: "1.5rem",
                    right: "1.5rem",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.75rem",
                    color: "#55556a",
                    opacity: 0.5,
                  }}
                >
                  {service.number}
                </span>
                <div
                  className="relative flex items-center justify-center"
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 16,
                    fontSize: "1.75rem",
                    marginBottom: "1.5rem",
                    background: service.bg,
                    transition: "transform 0.4s",
                  }}
                >
                  {service.emoji}
                </div>
                <h3
                  className="relative"
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    marginBottom: "0.75rem",
                  }}
                >
                  {service.title}
                </h3>
                <p
                  className="relative"
                  style={{
                    color: "#8a8a9b",
                    fontSize: "0.9375rem",
                    lineHeight: 1.7,
                    marginBottom: "1.5rem",
                  }}
                >
                  {service.description}
                </p>
                <div
                  className="relative flex flex-wrap"
                  style={{ gap: "0.375rem" }}
                >
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        padding: "0.25rem 0.625rem",
                        background: "rgba(255,255,255,0.04)",
                        borderRadius: 100,
                        fontSize: "0.75rem",
                        fontFamily: "'JetBrains Mono', monospace",
                        color: "#55556a",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
