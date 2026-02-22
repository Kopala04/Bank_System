"use client";

import React, { useEffect, useRef } from "react";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
}

function Reveal({ children, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            if (ref.current) ref.current.classList.add("visible");
          }, delay);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [delay]);

  return (
    <div
      ref={ref}
      className="reveal opacity-0 translate-y-6 transition-all duration-700"
    >
      {children}
    </div>
  );
}

export default function HeroSection() {
  return (
    <section 
      className="relative w-full min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10">
        <div 
          className="absolute inset-0 hero-grid"
          style={{
            background: `
              radial-gradient(circle at top right, rgba(0, 86, 214, 0.1), transparent 60%),
              linear-gradient(180deg, var(--bg-primary), var(--bg-secondary))
            `,
          }}
        />
        <div 
          className="absolute top-0 right-0 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-blob"
          style={{
            background: "var(--secondary-600)",
          }}
        />
        <div 
          className="absolute -bottom-8 left-20 w-72 h-72 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-blob animation-delay-2000"
          style={{
            background: "var(--accent-indigo-600)",
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Headline */}
          <Reveal>
            <h1 
              className="text-5xl md:text-7xl font-bold mb-8 leading-tight"
              style={{ color: "var(--text-primary)" }}
            >
              Banking Reimagined:
              <span 
                className="block gradient-text"
                style={{
                  background: "linear-gradient(135deg, var(--secondary-700), var(--secondary-600), var(--accent-indigo-500))",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                }}
              >
                {" "}
                Secure Today, Thriving Tomorrow
              </span>
            </h1>
          </Reveal>

          {/* Subheading */}
          <Reveal delay={100}>
            <p 
              className="text-xl md:text-2xl mb-12 leading-relaxed max-w-2xl mx-auto"
              style={{ color: "var(--text-secondary)" }}
            >
              Elevate your financial future with intelligent, human-centered
              banking. Zero hidden fees, institutional-grade encryption, 24/7
              fraud protection, and seamless cross-device experience.
            </p>
          </Reveal>

          {/* CTA Buttons */}
          <Reveal delay={200}>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <button 
                className="px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 w-full md:w-auto"
                style={{
                  color: "var(--text-light-primary)",
                  backgroundColor: "var(--secondary-700)",
                  boxShadow: "var(--shadow-lg)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--secondary-800)";
                  e.currentTarget.style.boxShadow = "var(--shadow-xl)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--secondary-700)";
                  e.currentTarget.style.boxShadow = "var(--shadow-lg)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                Open Account Free
              </button>
              <button 
                className="px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 w-full md:w-auto"
                style={{
                  color: "var(--secondary-700)",
                  backgroundColor: "transparent",
                  border: "2px solid var(--secondary-700)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(0, 86, 214, 0.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                Learn How It Works →
              </button>
            </div>
          </Reveal>
        </div>

        {/* Floating Card (Dashboard Preview) */}
        <Reveal delay={300}>
          <div className="mt-20 relative">
            <div 
              className="glass rounded-3xl p-8 md:p-12 border"
              style={{
                backgroundColor: "var(--glass-light)",
                borderColor: "var(--glass-light-border)",
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex flex-col items-center">
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mb-4"
                    style={{
                      background: "linear-gradient(135deg, var(--success), #047857)",
                      color: "var(--text-light-primary)",
                    }}
                  >
                    ✓
                  </div>
                  <h3 
                    className="text-lg font-semibold mb-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    Bank-Level Security
                  </h3>
                  <p 
                    className="text-sm text-center"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    AES-256 encryption & TLS 1.3
                  </p>
                </div>
                <div className="flex flex-col items-center">
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mb-4"
                    style={{
                      background: "linear-gradient(135deg, var(--secondary-700), var(--secondary-600))",
                      color: "var(--text-light-primary)",
                    }}
                  >
                    ⚡
                  </div>
                  <h3 
                    className="text-lg font-semibold mb-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    Instant Transfers
                  </h3>
                  <p 
                    className="text-sm text-center"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Send money in seconds
                  </p>
                </div>
                <div className="flex flex-col items-center">
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mb-4"
                    style={{
                      background: "linear-gradient(135deg, var(--accent-indigo-600), var(--accent-indigo-500))",
                      color: "var(--text-light-primary)",
                    }}
                  >
                    🛡️
                  </div>
                  <h3 
                    className="text-lg font-semibold mb-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    24/7 Protection
                  </h3>
                  <p 
                    className="text-sm text-center"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Real-time fraud monitoring
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
