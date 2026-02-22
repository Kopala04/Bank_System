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

export default function CTASection() {
  return (
    <section 
      className="py-20 md:py-32"
      style={{
        background: `linear-gradient(135deg, var(--secondary-700), var(--secondary-600), var(--secondary-700))`,
      }}
    >
      <div className="container mx-auto px-6">
        <RevealOnScroll>
          <div className="text-center max-w-3xl mx-auto">
            <h2 
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{ color: "var(--text-light-primary)" }}
            >
              Ready to Experience Banking Without Limits?
            </h2>
            <p 
              className="text-xl mb-10"
              style={{ color: "rgba(255, 255, 255, 0.9)" }}
            >
              Join millions of users who've already transformed their financial
              lives. Start your journey today with zero fees and zero compromise.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <button 
                className="px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 w-full md:w-auto"
                style={{
                  color: "var(--secondary-700)",
                  backgroundColor: "var(--text-light-primary)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = "var(--shadow-2xl)";
                  e.currentTarget.style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                Open Account Now
              </button>
              <button 
                className="px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 w-full md:w-auto"
                style={{
                  color: "var(--text-light-primary)",
                  backgroundColor: "transparent",
                  border: "2px solid var(--text-light-primary)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                Schedule a Demo
              </button>
            </div>

            <p 
              className="mt-8 text-sm"
              style={{ color: "rgba(255, 255, 255, 0.7)" }}
            >
              Takes less than 3 minutes. No credit card required.
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
