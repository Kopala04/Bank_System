"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 dark:bg-slate-950/95 backdrop-blur-lg shadow-sm"
          : "bg-transparent"
      }`}
      style={{
        backgroundColor: isScrolled 
          ? "var(--surface-primary)" 
          : "transparent",
      }}
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div 
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, var(--secondary-700), var(--primary-800))",
            }}
          >
            <span 
              className="font-bold text-lg"
              style={{ color: "var(--text-light-primary)" }}
            >
              A
            </span>
          </div>
          <div className="flex flex-col">
            <span 
              className="font-bold text-lg"
              style={{ color: "var(--text-primary)" }}
            >
              Aurelia
            </span>
            <span 
              className="text-xs"
              style={{ color: "var(--text-secondary)" }}
            >
              Banking
            </span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="#services"
            className="text-sm font-medium transition-colors duration-200"
            style={{
              color: "var(--text-secondary)",
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = "var(--text-primary)"}
            onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-secondary)"}
          >
            Personal
          </Link>
          <Link
            href="#services"
            className="text-sm font-medium transition-colors duration-200"
            style={{
              color: "var(--text-secondary)",
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = "var(--text-primary)"}
            onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-secondary)"}
          >
            Business
          </Link>
          <Link
            href="#security"
            className="text-sm font-medium transition-colors duration-200"
            style={{
              color: "var(--text-secondary)",
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = "var(--text-primary)"}
            onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-secondary)"}
          >
            Security
          </Link>
          <Link
            href="#"
            className="text-sm font-medium transition-colors duration-200"
            style={{
              color: "var(--text-secondary)",
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = "var(--text-primary)"}
            onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-secondary)"}
          >
            Support
          </Link>
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button 
            className="px-6 py-2 text-sm font-medium rounded-full transition-colors duration-200"
            style={{
              color: "var(--text-primary)",
              backgroundColor: "transparent",
              border: "1px solid var(--border-default)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--surface-hover)";
              e.currentTarget.style.borderColor = "var(--border-strong)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.borderColor = "var(--border-default)";
            }}
          >
            Login
          </button>
          <button 
            className="px-6 py-2 text-sm font-medium rounded-full transition-all duration-200"
            style={{
              color: "var(--text-light-primary)",
              backgroundColor: "var(--secondary-700)",
              boxShadow: "var(--shadow-md)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--secondary-800)";
              e.currentTarget.style.boxShadow = "var(--shadow-lg)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "var(--secondary-700)";
              e.currentTarget.style.boxShadow = "var(--shadow-md)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Open Account
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
          style={{ color: "var(--text-primary)" }}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div 
          className="md:hidden border-t"
          style={{
            backgroundColor: "var(--bg-primary)",
            borderColor: "var(--border-light)",
          }}
        >
          <div className="px-6 py-4 space-y-4">
            <Link
              href="#services"
              className="block text-sm font-medium transition-colors duration-200"
              style={{ color: "var(--text-secondary)" }}
              onMouseEnter={(e) => e.currentTarget.style.color = "var(--secondary-700)"}
              onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-secondary)"}
            >
              Personal
            </Link>
            <Link
              href="#services"
              className="block text-sm font-medium transition-colors duration-200"
              style={{ color: "var(--text-secondary)" }}
              onMouseEnter={(e) => e.currentTarget.style.color = "var(--secondary-700)"}
              onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-secondary)"}
            >
              Business
            </Link>
            <Link
              href="#security"
              className="block text-sm font-medium transition-colors duration-200"
              style={{ color: "var(--text-secondary)" }}
              onMouseEnter={(e) => e.currentTarget.style.color = "var(--secondary-700)"}
              onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-secondary)"}
            >
              Security
            </Link>
            <button 
              className="w-full px-4 py-2 text-sm font-medium rounded-full transition-all duration-200"
              style={{
                color: "var(--text-light-primary)",
                backgroundColor: "var(--secondary-700)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "var(--secondary-800)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "var(--secondary-700)";
              }}
            >
              Open Account
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
