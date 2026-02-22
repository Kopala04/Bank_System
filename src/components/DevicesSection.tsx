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

export default function DevicesSection() {
  return (
    <section 
      className="py-20 md:py-32"
      style={{
        background: `linear-gradient(180deg, var(--bg-secondary), var(--bg-primary))`,
      }}
    >
      <div className="container mx-auto px-6">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              Seamless Banking Across All Apple Devices
            </h2>
            <p 
              className="text-xl max-w-2xl mx-auto"
              style={{ color: "var(--text-secondary)" }}
            >
              iPhone, iPad, and Mac—your finances synced perfectly across every
              screen
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* iPhone */}
          <RevealOnScroll>
            <div className="flex flex-col items-center">
              <div 
                className="glass rounded-3xl p-8 w-full flex items-center justify-center min-h-96 mb-6"
                style={{
                  backgroundColor: "var(--glass-light)",
                  borderColor: "var(--glass-light-border)",
                }}
              >
                <div className="text-center">
                  <div className="text-6xl mb-4">📱</div>
                  <p 
                    className="font-semibold text-lg"
                    style={{ color: "var(--text-primary)" }}
                  >
                    iPhone
                  </p>
                  <p 
                    className="text-sm mt-2"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Banking in your pocket
                  </p>
                </div>
              </div>
              <button 
                className="px-6 py-2 rounded-full text-sm font-medium transition-all duration-200"
                style={{
                  backgroundColor: "var(--text-primary)",
                  color: "var(--surface-primary)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = "0.9";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = "1";
                }}
              >
                Download on App Store
              </button>
            </div>
          </RevealOnScroll>

          {/* iPad */}
          <RevealOnScroll>
            <div className="flex flex-col items-center">
              <div 
                className="glass rounded-3xl p-8 w-full flex items-center justify-center min-h-96 mb-6"
                style={{
                  backgroundColor: "var(--glass-light)",
                  borderColor: "var(--glass-light-border)",
                }}
              >
                <div className="text-center">
                  <div className="text-6xl mb-4">📲</div>
                  <p 
                    className="font-semibold text-lg"
                    style={{ color: "var(--text-primary)" }}
                  >
                    iPad
                  </p>
                  <p 
                    className="text-sm mt-2"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Perfect for tablet experience
                  </p>
                </div>
              </div>
              <button 
                className="px-6 py-2 rounded-full text-sm font-medium transition-all duration-200"
                style={{
                  backgroundColor: "var(--text-primary)",
                  color: "var(--surface-primary)",
                }}
              >
                Available on App Store
              </button>
            </div>
          </RevealOnScroll>

          {/* Mac */}
          <RevealOnScroll>
            <div className="flex flex-col items-center">
              <div 
                className="glass rounded-3xl p-8 w-full flex items-center justify-center min-h-96 mb-6"
                style={{
                  backgroundColor: "var(--glass-light)",
                  borderColor: "var(--glass-light-border)",
                }}
              >
                <div className="text-center">
                  <div className="text-6xl mb-4">💻</div>
                  <p 
                    className="font-semibold text-lg"
                    style={{ color: "var(--text-primary)" }}
                  >
                    Mac
                  </p>
                  <p 
                    className="text-sm mt-2"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Full power on desktop
                  </p>
                </div>
              </div>
              <button 
                className="px-6 py-2 rounded-full text-sm font-medium transition-all duration-200"
                style={{
                  backgroundColor: "var(--text-primary)",
                  color: "var(--surface-primary)",
                }}
              >
                Download on Mac
              </button>
            </div>
          </RevealOnScroll>
        </div>

        {/* Feature Highlight */}
        <RevealOnScroll>
          <div 
            className="glass rounded-2xl p-8 text-center max-w-2xl mx-auto"
            style={{
              backgroundColor: "var(--glass-light)",
              borderColor: "var(--glass-light-border)",
            }}
          >
            <h3 
              className="text-2xl font-semibold mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              One Account. Three Screens. Perfect Sync.
            </h3>
            <p 
              className="mb-6"
              style={{ color: "var(--text-secondary)" }}
            >
              Your balance, transactions, and investments sync instantly across
              all your Apple devices. Start a transfer on iPhone, review on iPad,
              approve on Mac.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <span 
                className="text-sm px-4 py-2 rounded-full"
                style={{
                  backgroundColor: "var(--success-light)",
                  color: "var(--success)",
                }}
              >
                ✓ Real-time sync
              </span>
              <span 
                className="text-sm px-4 py-2 rounded-full"
                style={{
                  backgroundColor: "rgba(0, 86, 214, 0.1)",
                  color: "var(--secondary-700)",
                }}
              >
                ✓ Offline access
              </span>
              <span 
                className="text-sm px-4 py-2 rounded-full"
                style={{
                  backgroundColor: "rgba(79, 70, 229, 0.1)",
                  color: "var(--accent-indigo-600)",
                }}
              >
                ✓ Handoff support
              </span>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
