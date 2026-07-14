"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { MAIN_NAV_LINKS, UTILITY_NAV_LINKS } from "@/lib/categories";

export default function Navbar() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    setSearchOpen(false);
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 shadow-md">
      <div className="bg-neutral-950 text-white text-xs">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-9">
          <nav className="hidden sm:flex items-center gap-5 font-medium uppercase tracking-wide">
            {UTILITY_NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="text-neutral-300 hover:text-white transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>
          <Link href="/admin/login" className="text-neutral-500 hover:text-neutral-300 ml-auto sm:ml-0">
            Admin
          </Link>
        </div>
      </div>

      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16 gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="bg-papare-red text-white font-extrabold text-lg px-3 py-1.5 rounded-md">
              Papare
            </span>
            <span className="font-extrabold text-lg text-neutral-900">UK</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold uppercase tracking-wide text-neutral-800">
            <Link href="/" className="hover:text-papare-red transition-colors">
              Home
            </Link>
            {MAIN_NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-papare-red transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 ml-auto">
            <button
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search"
              className="p-2 text-neutral-700 hover:text-papare-red transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
              </svg>
            </button>
            <button
              className="lg:hidden p-2 -mr-2 text-neutral-800"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-neutral-200 bg-neutral-50">
            <form onSubmit={handleSearchSubmit} className="max-w-6xl mx-auto px-4 py-3">
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search stories..."
                className="w-full rounded-md border border-neutral-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-papare-red"
              />
            </form>
          </div>
        )}
      </div>

      {menuOpen && (
        <nav className="lg:hidden bg-white border-b border-neutral-200">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="text-neutral-800 hover:text-papare-red text-sm font-semibold uppercase py-2"
            >
              Home
            </Link>
            {[...MAIN_NAV_LINKS, ...UTILITY_NAV_LINKS].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-neutral-800 hover:text-papare-red text-sm font-semibold uppercase py-2"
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
