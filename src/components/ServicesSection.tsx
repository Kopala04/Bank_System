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

const services = [
  {
    icon: "💳",
    title: "Checking & Savings",
    description: "High-yield accounts with instant transfers, no minimums",
    gradient: "linear-gradient(135deg, var(--secondary-700), var(--secondary-600))",
  },
  {
    icon: "💰",
    title: "Credit Cards",
    description: "Rewards program, no foreign exchange fees, premium benefits",
    gradient: "linear-gradient(135deg, var(--accent-indigo-600), var(--accent-indigo-500))",
  },
  {
    icon: "📊",
    title: "Investments",
    description:
      "Robo-advisor, stocks, ETFs, crypto—all in one seamless platform",
    gradient: "linear-gradient(135deg, var(--success), #047857)",
  },
  {
    icon: "🏦",
    title: "Loans",
    description: "Personal & business loans with fast approval and flexible terms",
    gradient: "linear-gradient(135deg, var(--accent-cyan-600), var(--accent-cyan-500))",
  },
];

export default function ServicesSection() {
  return (
    <section 
      id="services" 
      className="py-20 md:py-32"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      <div className="container mx-auto px-6">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              Comprehensive Financial Services
            </h2>
            <p 
              className="text-xl max-w-2xl mx-auto"
              style={{ color: "var(--text-secondary)" }}
            >
              From daily banking to wealth building—everything you need in one
              intelligent platform
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <RevealOnScroll key={index}>
              <div 
                className="group glass rounded-2xl p-8 hover:shadow-xl transition-all duration-300 cursor-pointer"
                style={{
                  backgroundColor: "var(--glass-light)",
                  borderColor: "var(--glass-light-border)",
                }}
              >
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform"
                  style={{ background: service.gradient }}
                >
                  {service.icon}
                </div>
                <h3 
                  className="text-xl font-semibold mb-3"
                  style={{ color: "var(--text-primary)" }}
                >
                  {service.title}
                </h3>
                <p 
                  className="mb-6"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {service.description}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 font-medium hover:gap-3 transition-all"
                  style={{
                    color: "var(--secondary-700)",
                  }}
                >
                  Explore <span>→</span>
                </a>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
