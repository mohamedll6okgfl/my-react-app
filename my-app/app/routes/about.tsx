import type { Route } from "./+types/about";
import { useScrollReveal } from "../hooks/useScrollReveal";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "About Me — Dev Portfolio" },
    {
      name: "description",
      content:
        "Learn more about a freelance full-stack developer with 5+ years of experience building modern web and mobile applications.",
    },
  ];
}

const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "PostgreSQL",
  "AWS",
  "Docker",
  "Figma",
];

const infoCards = [
  {
    emoji: "🎯",
    bg: "rgba(108,99,255,0.12)",
    label: "Focus",
    value: "Full-Stack Development",
  },
  {
    emoji: "📍",
    bg: "rgba(0,212,170,0.12)",
    label: "Location",
    value: "Available Worldwide (Remote)",
  },
  {
    emoji: "🚀",
    bg: "rgba(255,107,157,0.12)",
    label: "Motto",
    value: "Ship fast. Ship quality.",
  },
  {
    emoji: "⏱️",
    bg: "rgba(255,169,77,0.12)",
    label: "Availability",
    value: "Open to New Projects",
  },
];

export default function About() {
  const revealRef = useScrollReveal();

  return (
    <div ref={revealRef}>
      <section
        className="relative z-[1] min-h-screen"
        style={{ padding: "10rem 2rem 6rem" }}
        id="about"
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
              // About Me
            </div>
            <h1
              style={{
                fontSize: "clamp(2rem, 3.5vw, 2.75rem)",
                fontWeight: 800,
                letterSpacing: "-1px",
                marginBottom: "1rem",
              }}
            >
              The Developer Behind the Code
            </h1>
            <p
              style={{
                color: "#8a8a9b",
                maxWidth: 600,
                margin: "0 auto",
                fontSize: "1.0625rem",
              }}
            >
              Turning complex problems into simple, beautiful, and intuitive
              solutions.
            </p>
          </div>

          {/* Content Grid */}
          <div
            className="grid items-center"
            style={{ gridTemplateColumns: "1fr 1fr", gap: "4rem" }}
          >
            {/* Left — Bio */}
            <div className="reveal">
              <h3
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  marginBottom: "1rem",
                }}
              >
                Hey there! 👋
              </h3>
              <p
                style={{
                  color: "#8a8a9b",
                  marginBottom: "1rem",
                  fontSize: "1.0625rem",
                }}
              >
                I'm a freelance full-stack developer with over 5 years of
                experience building modern web and mobile applications. I
                specialize in crafting pixel-perfect UIs backed by robust,
                scalable architectures.
              </p>
              <p
                style={{
                  color: "#8a8a9b",
                  marginBottom: "1rem",
                  fontSize: "1.0625rem",
                }}
              >
                My approach combines clean code principles with creative
                problem-solving. Whether it's a startup MVP or an enterprise
                solution, I bring the same level of dedication and attention to
                detail to every project.
              </p>
              <p
                style={{
                  color: "#8a8a9b",
                  marginBottom: "1rem",
                  fontSize: "1.0625rem",
                }}
              >
                When I'm not coding, you'll find me exploring new technologies,
                contributing to open source, or sharing knowledge with the
                developer community.
              </p>

              {/* Skill Tags */}
              <div
                className="flex flex-wrap"
                style={{ gap: "0.5rem", marginTop: "1.5rem" }}
              >
                {skills.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      padding: "0.375rem 0.875rem",
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      borderRadius: 100,
                      fontSize: "0.8125rem",
                      fontFamily: "'JetBrains Mono', monospace",
                      color: "#8a8a9b",
                      transition: "all 0.2s",
                      cursor: "default",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Right — Info Card */}
            <div
              className="relative overflow-hidden about-card-topbar reveal"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 24,
                padding: "2.5rem",
                backdropFilter: "blur(10px)",
              }}
            >
              {infoCards.map((card, i) => (
                <div
                  key={card.label}
                  className="flex items-start"
                  style={{
                    gap: "1rem",
                    padding:
                      i === 0
                        ? "0 0 1.25rem 0"
                        : i === infoCards.length - 1
                          ? "1.25rem 0 0 0"
                          : "1.25rem 0",
                    borderBottom:
                      i < infoCards.length - 1
                        ? "1px solid rgba(255,255,255,0.06)"
                        : "none",
                  }}
                >
                  <div
                    className="flex items-center justify-center shrink-0"
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 8,
                      fontSize: "1.25rem",
                      background: card.bg,
                    }}
                  >
                    {card.emoji}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "0.75rem",
                        color: "#55556a",
                        textTransform: "uppercase",
                        letterSpacing: 1,
                      }}
                    >
                      {card.label}
                    </div>
                    <div style={{ fontWeight: 600, fontSize: "1rem" }}>
                      {card.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
