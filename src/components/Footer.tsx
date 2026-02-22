"use client";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className="text-white"
      style={{ backgroundColor: "var(--primary-900)" }}
    >
      <div className="container mx-auto px-6 py-16 md:py-20">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div 
                className="w-8 h-8 rounded-lg flex items-center justify-center font-bold"
                style={{
                  background: "linear-gradient(135deg, var(--secondary-700), var(--secondary-600))",
                }}
              >
                A
              </div>
              <span className="font-bold text-lg">Aurelia Bank</span>
            </Link>
            <p 
              className="text-sm leading-relaxed"
              style={{ color: "var(--text-light-tertiary)" }}
            >
              Modern banking designed for your financial freedom. Trust,
              security, and simplicity in perfect harmony.
            </p>
          </div>

          {/* Personal */}
          <div>
            <h4 className="font-semibold mb-6">Personal</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="#"
                  className="transition text-sm"
                  style={{
                    color: "var(--text-light-tertiary)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--text-light-primary)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--text-light-tertiary)";
                  }}
                >
                  Checking Accounts
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="transition text-sm"
                  style={{
                    color: "var(--text-light-tertiary)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--text-light-primary)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--text-light-tertiary)";
                  }}
                >
                  Savings Accounts
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="transition text-sm"
                  style={{
                    color: "var(--text-light-tertiary)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--text-light-primary)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--text-light-tertiary)";
                  }}
                >
                  Credit Cards
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="transition text-sm"
                  style={{
                    color: "var(--text-light-tertiary)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--text-light-primary)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--text-light-tertiary)";
                  }}
                >
                  Investments
                </Link>
              </li>
            </ul>
          </div>

          {/* Business */}
          <div>
            <h4 className="font-semibold mb-6">Business</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="#"
                  className="transition text-sm"
                  style={{
                    color: "var(--text-light-tertiary)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--text-light-primary)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--text-light-tertiary)";
                  }}
                >
                  Business Banking
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="transition text-sm"
                  style={{
                    color: "var(--text-light-tertiary)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--text-light-primary)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--text-light-tertiary)";
                  }}
                >
                  Business Loans
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="transition text-sm"
                  style={{
                    color: "var(--text-light-tertiary)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--text-light-primary)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--text-light-tertiary)";
                  }}
                >
                  Payroll Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="transition text-sm"
                  style={{
                    color: "var(--text-light-tertiary)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--text-light-primary)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--text-light-tertiary)";
                  }}
                >
                  API Integration
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-6">Support</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="#"
                  className="transition text-sm"
                  style={{
                    color: "var(--text-light-tertiary)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--text-light-primary)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--text-light-tertiary)";
                  }}
                >
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="transition text-sm"
                  style={{
                    color: "var(--text-light-tertiary)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--text-light-primary)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--text-light-tertiary)";
                  }}
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="transition text-sm"
                  style={{
                    color: "var(--text-light-tertiary)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--text-light-primary)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--text-light-tertiary)";
                  }}
                >
                  Status Page
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="transition text-sm"
                  style={{
                    color: "var(--text-light-tertiary)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--text-light-primary)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--text-light-tertiary)";
                  }}
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div 
          className="my-8 md:my-12"
          style={{ borderTop: `1px solid var(--border-strong)` }}
        />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Legal Links */}
          <div className="flex flex-wrap gap-6 text-sm">
            <Link 
              href="#" 
              className="transition"
              style={{
                color: "var(--text-light-tertiary)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--text-light-primary)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--text-light-tertiary)";
              }}
            >
              Privacy Policy
            </Link>
            <Link 
              href="#" 
              className="transition"
              style={{
                color: "var(--text-light-tertiary)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--text-light-primary)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--text-light-tertiary)";
              }}
            >
              Terms of Service
            </Link>
            <Link 
              href="#" 
              className="transition"
              style={{
                color: "var(--text-light-tertiary)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--text-light-primary)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--text-light-tertiary)";
              }}
            >
              Cookie Settings
            </Link>
            <Link 
              href="#" 
              className="transition"
              style={{
                color: "var(--text-light-tertiary)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--text-light-primary)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--text-light-tertiary)";
              }}
            >
              Compliance
            </Link>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4">
            <Link
              href="#"
              className="w-10 h-10 rounded-full flex items-center justify-center transition text-sm"
              style={{
                backgroundColor: "var(--surface-hover)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "var(--surface-active)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "var(--surface-hover)";
              }}
            >
              𝕏
            </Link>
            <Link
              href="#"
              className="w-10 h-10 rounded-full flex items-center justify-center transition text-sm"
              style={{
                backgroundColor: "var(--surface-hover)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "var(--surface-active)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "var(--surface-hover)";
              }}
              aria-label="LinkedIn"
            >
              in
            </Link>
            <Link
              href="#"
              className="w-10 h-10 rounded-full flex items-center justify-center transition text-sm"
              style={{
                backgroundColor: "var(--surface-hover)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "var(--surface-active)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "var(--surface-hover)";
              }}
              aria-label="Instagram"
            >
              📷
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div 
          className="mt-8 pt-8 text-center text-sm"
          style={{
            borderTop: `1px solid var(--border-strong)`,
            color: "var(--text-light-tertiary)",
          }}
        >
          <p>
            © {currentYear} Aurelia Bank. All rights reserved. | Deposits FDIC
            insured up to $250,000
          </p>
          <p className="mt-2">
            Designed for security, simplicity, and your financial future.
          </p>
        </div>
      </div>
    </footer>
  );
}
