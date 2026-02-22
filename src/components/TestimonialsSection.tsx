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

const testimonials = [
  {
    name: "Sarah Chen",
    profession: "Investment Manager",
    rating: 5,
    quote:
      "Aurelia transformed how I manage my finances. The interface is so intuitive, and the security gives me complete peace of mind.",
    avatar: "SC",
  },
  {
    name: "Marcus Johnson",
    profession: "Entrepreneur",
    rating: 5,
    quote:
      "Best banking experience I've had. Instant transfers, zero fees, and their support team is incredibly responsive.",
    avatar: "MJ",
  },
  {
    name: "Elena Rodriguez",
    profession: "Designer",
    rating: 5,
    quote:
      "Finally, a bank that feels modern and trustworthy. The design is beautiful, and the functionality is unmatched.",
    avatar: "ER",
  },
  {
    name: "David Park",
    profession: "Tech Startup Founder",
    rating: 5,
    quote:
      "Switched all my business banking here. The API integration is seamless, and the dashboard insights are invaluable.",
    avatar: "DP",
  },
];

export default function TestimonialsSection() {
  return (
    <section 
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
              Trusted by Clients Worldwide
            </h2>
            <p 
              className="text-xl max-w-2xl mx-auto"
              style={{ color: "var(--text-secondary)" }}
            >
              Real stories from people who've transformed their financial lives
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <RevealOnScroll key={index}>
              <div 
                className="glass rounded-2xl p-8"
                style={{
                  backgroundColor: "var(--glass-light)",
                  borderColor: "var(--glass-light-border)",
                }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} style={{ color: "var(--warning)" }}>
                      ★
                    </span>
                  ))}
                </div>

                {/* Quote */}
                <p 
                  className="text-lg mb-6 leading-relaxed"
                  style={{ color: "var(--text-primary)" }}
                >
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                    style={{
                      background: "linear-gradient(135deg, var(--secondary-700), var(--secondary-600))",
                    }}
                  >
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p 
                      className="font-semibold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {testimonial.name}
                    </p>
                    <p 
                      className="text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {testimonial.profession}
                    </p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
