"use client";

import { useState } from "react";
import Link from "next/link";
import { T } from "gt-next";
import { LocaleSelector } from "gt-next/client";

const GitHubIcon = () => (
  <a
    href="https://github.com/gt-examples/ski-resort"
    target="_blank"
    rel="noopener noreferrer"
    className="text-neutral-400 hover:text-neutral-200 transition-colors"
    aria-label="View on GitHub"
  >
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  </a>
);

const navLinks = [
  { href: "/", labelKey: "Conditions" },
  { href: "/trails", labelKey: "Trail Map" },
  { href: "/lifts", labelKey: "Lift Status" },
  { href: "/rentals", labelKey: "Rentals" },
  { href: "/lessons", labelKey: "Lessons" },
];

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="border-b border-neutral-800 bg-neutral-950 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <a
            href="https://generaltranslation.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-neutral-400 hover:text-neutral-200 transition-colors hidden sm:inline"
          >
            General Translation
          </a>
          <span className="text-neutral-700 hidden sm:inline">/</span>
          <Link href="/" className="text-sm font-semibold text-neutral-100">
            <T>Alpine Peak Resort</T>
          </Link>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-5">
          <Link href="/" className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors">
            <T>Conditions</T>
          </Link>
          <Link href="/trails" className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors">
            <T>Trail Map</T>
          </Link>
          <Link href="/lifts" className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors">
            <T>Lift Status</T>
          </Link>
          <Link href="/rentals" className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors">
            <T>Rentals</T>
          </Link>
          <Link href="/lessons" className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors">
            <T>Lessons</T>
          </Link>
          <GitHubIcon />
          <LocaleSelector />
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-neutral-400 hover:text-neutral-200"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-neutral-800 px-4 py-3 flex flex-col gap-3">
          <Link href="/" className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors" onClick={() => setMobileOpen(false)}>
            <T>Conditions</T>
          </Link>
          <Link href="/trails" className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors" onClick={() => setMobileOpen(false)}>
            <T>Trail Map</T>
          </Link>
          <Link href="/lifts" className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors" onClick={() => setMobileOpen(false)}>
            <T>Lift Status</T>
          </Link>
          <Link href="/rentals" className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors" onClick={() => setMobileOpen(false)}>
            <T>Rentals</T>
          </Link>
          <Link href="/lessons" className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors" onClick={() => setMobileOpen(false)}>
            <T>Lessons</T>
          </Link>
          <div className="flex items-center gap-3 pt-2 border-t border-neutral-800">
            <GitHubIcon />
            <LocaleSelector />
          </div>
        </nav>
      )}
    </header>
  );
}
