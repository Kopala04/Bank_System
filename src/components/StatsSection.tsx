"use client";

import React, { useEffect, useRef } from "react";

interface CounterProps {
  value: number;
  duration?: number;
  suffix?: string;
}

function Counter({ value, duration = 2000, suffix = "" }: CounterProps) {
  const [count, setCount] = React.useState(0);
  const [hasStarted, setHasStarted] = React.useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number;
    let animationId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / duration;

      if (progress < 1) {
        setCount(Math.floor(value * progress));
        animationId = requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [hasStarted, value, duration]);

  return (
    <div 
      ref={ref} 
      className="text-4xl md:text-5xl font-bold"
      style={{ color: "var(--secondary-700)" }}
    >
      {count.toLocaleString()}
      {suffix}
    </div>
  );
}

export default function StatsSection() {
  return (
    <section 
      className="py-20 md:py-32"
      style={{
        background: `linear-gradient(180deg, var(--bg-secondary), var(--bg-primary))`,
      }}
    >
      <div className="container mx-auto px-6">
        <h2 
          className="text-4xl md:text-5xl font-bold text-center mb-16"
          style={{ color: "var(--text-primary)" }}
        >
          Trusted by Millions Worldwide
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <Counter value={12} suffix="B+" />
            <p 
              className="text-lg mt-4"
              style={{ color: "var(--text-secondary)" }}
            >
              Assets Managed
            </p>
          </div>
          <div className="text-center">
            <Counter value={18} suffix="+" />
            <p 
              className="text-lg mt-4"
              style={{ color: "var(--text-secondary)" }}
            >
              Years of Expertise
            </p>
          </div>
          <div className="text-center">
            <Counter value={4200000} suffix="+" />
            <p 
              className="text-lg mt-4"
              style={{ color: "var(--text-secondary)" }}
            >
              Global Users
            </p>
          </div>
          <div className="text-center">
            <Counter value={99} suffix=".99%" />
            <p 
              className="text-lg mt-4"
              style={{ color: "var(--text-secondary)" }}
            >
              System Uptime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
