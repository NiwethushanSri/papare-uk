"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV_LINKS } from "@/lib/categories";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-papare-red text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-baseline gap-1.5">
            <span className="text-xl font-extrabold tracking-tight">Papare UK</span>
            <span className="text-[11px] uppercase tracking-widest text-white/70 hidden sm:inline">
              Sports Hub
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="text-white/90 hover:text-white transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            className="lg:hidden p-2 -mr-2"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden bg-papare-red-dark border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-white/90 hover:text-white text-sm font-medium py-2"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
