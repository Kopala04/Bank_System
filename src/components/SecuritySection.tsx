"use client";

import React, { useRef, useEffect } from "react";

function RevealOnScroll({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && ref.current) {
          ref.current.classList.add("visible");
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="reveal opacity-0 translate-y-6 transition-all duration-700"
    >
      {children}
    </div>
  );
}

const securityFeatures = [
  {
    title: "End-to-End Encryption",
    description: "AES-256 military-grade encryption + TLS 1.3",
    icon: "🔐",
  },
  {
    title: "Biometric & Passkey Login",
    description: "Face ID, Touch ID, and hardware security keys",
    icon: "👆",
  },
  {
    title: "Real-Time Fraud Detection",
    description: "AI-powered monitoring with instant alerts",
    icon: "🚨",
  },
  {
    title: "Regulatory Compliance",
    description: "FDIC-insured, GDPR, PCI-DSS Level 1",
    icon: "✅",
  },
];

export default function SecuritySection() {
  return (
    <section
      id="security"
      className="py-20 md:py-32"
      style={{
        background: `linear-gradient(180deg, var(--bg-primary), var(--bg-secondary))`,
      }}
    >
      <div className="container mx-auto px-6">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              Your Money, Protected by World-Class Security
            </h2>
            <p 
              className="text-xl max-w-2xl mx-auto"
              style={{ color: "var(--text-secondary)" }}
            >
              Enterprise-grade protection with institutional compliance and
              zero-compromise architecture
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {securityFeatures.map((feature, index) => (
            <RevealOnScroll key={index}>
              <div 
                className="glass rounded-2xl p-8 flex gap-6"
                style={{
                  backgroundColor: "var(--glass-light)",
                  borderColor: "var(--glass-light-border)",
                }}
              >
                <div 
                  className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl flex-shrink-0"
                  style={{
                    background: "linear-gradient(135deg, var(--success), #047857)",
                  }}
                >
                  {feature.icon}
                </div>
                <div>
                  <h3 
                    className="text-xl font-semibold mb-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {feature.title}
                  </h3>
                  <p style={{ color: "var(--text-secondary)" }}>
                    {feature.description}
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Trust Badges */}
        <RevealOnScroll>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div 
              className="glass rounded-xl p-6 text-center"
              style={{
                backgroundColor: "var(--glass-light)",
                borderColor: "var(--glass-light-border)",
              }}
            >
              <div className="text-3xl mb-2">🏦</div>
              <p 
                className="font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                Bank-Level
              </p>
              <p 
                className="text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                Security
              </p>
            </div>
            <div 
              className="glass rounded-xl p-6 text-center"
              style={{
                backgroundColor: "var(--glass-light)",
                borderColor: "var(--glass-light-border)",
              }}
            >
              <div className="text-3xl mb-2">🔒</div>
              <p 
                className="font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                Never Sell
              </p>
              <p 
                className="text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                Your Data
              </p>
            </div>
            <div 
              className="glass rounded-xl p-6 text-center"
              style={{
                backgroundColor: "var(--glass-light)",
                borderColor: "var(--glass-light-border)",
              }}
            >
              <div className="text-3xl mb-2">📋</div>
              <p 
                className="font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                Fully Insured
              </p>
              <p 
                className="text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                Up to $250K
              </p>
            </div>
            <div 
              className="glass rounded-xl p-6 text-center"
              style={{
                backgroundColor: "var(--glass-light)",
                borderColor: "var(--glass-light-border)",
              }}
            >
              <div className="text-3xl mb-2">⚡</div>
              <p 
                className="font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                24/7 Monitored
              </p>
              <p 
                className="text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                Fraud Defense
              </p>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
