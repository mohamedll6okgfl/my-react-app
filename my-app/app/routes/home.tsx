import { Link } from "react-router";
import type { Route } from "./+types/home";
import { useAnimatedCounter } from "../hooks/useAnimatedCounter";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dev Portfolio — Freelance Developer" },
    {
      name: "description",
      content:
        "Freelance developer portfolio — crafting modern web applications, mobile apps, and digital solutions. Let's build something amazing together.",
    },
  ];
}

export default function Home() {
  const counterRef = useAnimatedCounter();

  return (
    <div ref={counterRef}>
      {/* Hero Section */}
      <section
        className="min-h-screen flex items-center relative z-[1]"
        style={{ padding: "8rem 2rem 4rem" }}
        id="hero"
      >
        <div
          className="w-full grid items-center"
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
          }}
        >
          <div>
            <div
              className="inline-flex items-center"
              style={{
                gap: "0.5rem",
                padding: "0.4rem 1rem",
                background: "rgba(108,99,255,0.1)",
                border: "1px solid rgba(108,99,255,0.2)",
                borderRadius: 100,
                fontSize: "0.8125rem",
                fontWeight: 500,
                color: "#6c63ff",
                marginBottom: "1.5rem",
                animation: "fadeInUp 0.8s ease-out",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  background: "#00d4aa",
                  borderRadius: "50%",
                  animation: "pulse 2s ease-in-out infinite",
                }}
              />
              Available for freelance work
            </div>
            <h1
              style={{
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-1.5px",
                marginBottom: "1.5rem",
                animation: "fadeInUp 0.8s ease-out 0.1s both",
              }}
            >
              I build <span className="gradient-text">digital experiences</span>{" "}
              that matter.
            </h1>
            <p
              style={{
                fontSize: "1.125rem",
                color: "#8a8a9b",
                lineHeight: 1.8,
                maxWidth: 520,
                marginBottom: "2rem",
                animation: "fadeInUp 0.8s ease-out 0.2s both",
              }}
            >
              Freelance full-stack developer passionate about transforming ideas
              into elegant, high-performance web and mobile applications. Let's
              create something exceptional together.
            </p>
            <div
              className="flex flex-wrap"
              style={{
                gap: "1rem",
                animation: "fadeInUp 0.8s ease-out 0.3s both",
              }}
            >
              <Link
                to="/contact"
                className="inline-flex items-center no-underline text-white"
                style={{
                  gap: "0.5rem",
                  padding: "0.875rem 2rem",
                  borderRadius: 8,
                  fontSize: "0.9375rem",
                  fontWeight: 600,
                  background: "linear-gradient(135deg, #6c63ff, #00d4aa)",
                  boxShadow: "0 4px 20px rgba(108,99,255,0.35)",
                  transition: "all 0.2s",
                }}
              >
                <span>💬</span> Let's Talk
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center no-underline"
                style={{
                  gap: "0.5rem",
                  padding: "0.875rem 2rem",
                  borderRadius: 8,
                  fontSize: "0.9375rem",
                  fontWeight: 600,
                  color: "#f0f0f5",
                  background: "transparent",
                  border: "1px solid rgba(255,255,255,0.06)",
                  transition: "all 0.2s",
                }}
              >
                <span>⚡</span> View Services
              </Link>
            </div>
            <div
              className="flex"
              style={{
                gap: "2.5rem",
                marginTop: "3rem",
                animation: "fadeInUp 0.8s ease-out 0.5s both",
              }}
            >
              <div>
                <div
                  className="gradient-text-primary"
                  style={{ fontSize: "1.75rem", fontWeight: 800 }}
                  data-count="50"
                >
                  0+
                </div>
                <div
                  style={{
                    fontSize: "0.8125rem",
                    color: "#55556a",
                    textTransform: "uppercase",
                    letterSpacing: 1,
                  }}
                >
                  Projects
                </div>
              </div>
              <div>
                <div
                  className="gradient-text-primary"
                  style={{ fontSize: "1.75rem", fontWeight: 800 }}
                  data-count="5"
                >
                  0+
                </div>
                <div
                  style={{
                    fontSize: "0.8125rem",
                    color: "#55556a",
                    textTransform: "uppercase",
                    letterSpacing: 1,
                  }}
                >
                  Years Exp
                </div>
              </div>
              <div>
                <div
                  className="gradient-text-primary"
                  style={{ fontSize: "1.75rem", fontWeight: 800 }}
                  data-count="30"
                >
                  0+
                </div>
                <div
                  style={{
                    fontSize: "0.8125rem",
                    color: "#55556a",
                    textTransform: "uppercase",
                    letterSpacing: 1,
                  }}
                >
                  Happy Clients
                </div>
              </div>
            </div>
          </div>

          {/* Avatar Area */}
          <div
            className="flex justify-center items-center"
            style={{ animation: "fadeInUp 0.8s ease-out 0.4s both" }}
          >
            <div className="relative" style={{ width: 380, height: 380 }}>
              <div
                className="absolute inset-0 rounded-full avatar-ring"
                style={{ animation: "spinSlow 12s linear infinite" }}
              />
              <div
                className="absolute rounded-full avatar-ring"
                style={{
                  inset: -15,
                  opacity: 0.4,
                  animation: "spinSlow 18s linear infinite reverse",
                }}
              />
              <div
                className="w-full h-full rounded-full flex items-center justify-center relative overflow-hidden"
                style={{
                  background:
                    "linear-gradient(135deg,rgba(108,99,255,0.08),rgba(0,212,170,0.04))",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "1rem",
                    color: "#00d4aa",
                    opacity: 0.15,
                    position: "absolute",
                    inset: 20,
                    overflow: "hidden",
                    lineHeight: 1.6,
                    wordBreak: "break-all",
                  }}
                >
                  const developer = &#123; passion: "building", focus:
                  "quality", goal: "impact" &#125;; function
                  createSolution(problem) &#123; return
                  analyze(problem).then(design).then(build).then(deploy);
                  &#125; // Clean code is not written by following rules. // You
                  know you are working on clean code when each routine you read
                  turns out to be pretty much what you expected. async function
                  buildDream(idea) &#123; const plan = await strategize(idea);
                  return implement(plan); &#125;
                </div>
                <span
                  className="relative z-[1]"
                  style={{
                    fontSize: "6rem",
                    filter: "drop-shadow(0 0 30px rgba(108,99,255,0.5))",
                  }}
                >
                  👨‍💻
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div
        className="relative z-[1] overflow-hidden"
        style={{
          padding: "3rem 0",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          className="flex"
          id="marquee"
          style={{ gap: "3rem", animation: "marquee 30s linear infinite" }}
        >
          {[
            "WEB DEVELOPMENT",
            "MOBILE APPS",
            "API DESIGN",
            "UI/UX DESIGN",
            "CLOUD SOLUTIONS",
            "CONSULTING",
            "WEB DEVELOPMENT",
            "MOBILE APPS",
            "API DESIGN",
            "UI/UX DESIGN",
            "CLOUD SOLUTIONS",
            "CONSULTING",
          ].map((text, i) => (
            <div
              key={i}
              className="flex items-center whitespace-nowrap"
              style={{
                fontSize: "1.5rem",
                fontWeight: 800,
                color: "#55556a",
                gap: "3rem",
              }}
            >
              {text}{" "}
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#6c63ff",
                  flexShrink: 0,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
