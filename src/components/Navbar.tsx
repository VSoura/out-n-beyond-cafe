"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Our Story" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  const solidHeader = scrolled || !isHome || drawerOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        solidHeader
          ? "bg-plaster/95 backdrop-blur-md border-b border-hairline py-2.5"
          : "bg-gradient-to-b from-navy/65 via-navy/30 to-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Brand Identity */}
        <Link
          href="/"
          className="flex items-center gap-3 group shrink-0"
          aria-label="Out n Beyond Cafe & Bistro — Home"
        >
          <div className="relative h-10 w-10 sm:h-11 sm:w-11 rounded-full overflow-hidden bg-white border border-hairline/80 shadow-xs shrink-0 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/images/brand-logo.png"
              alt="Out n Beyond Cafe & Bistro emblem"
              fill
              className="object-contain p-0.5"
              sizes="44px"
              priority
            />
          </div>
          <div className="flex flex-col leading-none">
            <span
              className={`font-display text-lg sm:text-xl font-semibold tracking-tight transition-colors ${
                solidHeader ? "text-navy" : "text-white"
              }`}
            >
              Out n Beyond
            </span>
            <span
              className={`text-[10px] uppercase tracking-[0.22em] font-medium mt-0.5 transition-colors ${
                solidHeader ? "text-cobalt" : "text-marigold"
              }`}
            >
              Cafe &amp; Bistro · Kolkata
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative text-[13px] tracking-[0.08em] uppercase font-medium py-1 transition-colors ${
                  solidHeader
                    ? active
                      ? "text-cobalt"
                      : "text-navy/80 hover:text-cobalt"
                    : active
                    ? "text-marigold"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] ${
                      solidHeader ? "bg-cobalt" : "bg-marigold"
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/reservation"
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs uppercase tracking-[0.14em] font-semibold transition-all duration-200 ${
              solidHeader
                ? "bg-cobalt text-white hover:bg-cobalt-deep"
                : "bg-marigold text-navy hover:bg-white"
            }`}
          >
            Reserve a Table
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`lg:hidden inline-flex items-center justify-center h-10 w-10 border transition-colors ${
              solidHeader
                ? "border-hairline text-navy hover:border-cobalt hover:text-cobalt"
                : "border-white/40 text-white hover:bg-white/10"
            }`}
          >
            {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-hairline bg-plaster px-6 py-6 space-y-1 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`py-3.5 border-b border-hairline text-sm uppercase tracking-[0.14em] font-medium flex items-center justify-between ${
                    active ? "text-cobalt" : "text-navy"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-marigold" />}
                </Link>
              );
            })}
            <Link
              href="/reservation"
              className="mt-5 inline-flex items-center justify-center bg-cobalt text-white py-3.5 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-cobalt-deep"
            >
              Reserve a Table
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
