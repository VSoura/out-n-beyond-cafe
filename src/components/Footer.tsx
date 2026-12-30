import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import { CAFE_BRAND, OUTLETS } from "@/lib/cafe-data";
import { GreekKeyDivider } from "./GreekKeyDivider";

export function Footer() {
  const flagship = OUTLETS[0];

  return (
    <footer className="bg-navy text-white relative overflow-hidden">
      {/* Subtle cobalt mosaic top accent bar matching the real café bar */}
      <div className="mosaic-band h-3 w-full" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="relative h-12 w-12 rounded-full overflow-hidden bg-white p-0.5 shrink-0">
                <Image
                  src="/images/brand-logo.png"
                  alt="Out n Beyond Cafe & Bistro emblem"
                  fill
                  className="object-contain"
                  sizes="48px"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-medium tracking-tight text-white leading-none">
                  {CAFE_BRAND.name}
                </p>
                <p className="text-[11px] uppercase tracking-[0.22em] text-marigold mt-1">
                  Cafe &amp; Bistro · {CAFE_BRAND.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              A Santorini-inspired sanctuary of cobalt brick arches, Greek-key
              fretwork, mosaic espresso counters, and generous Continental plates
              in the heart of Salt Lake, Kolkata.
            </p>
            <div className="pt-1 flex flex-wrap gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-1.5 text-white/90">
                <span className="text-marigold">★</span> {CAFE_BRAND.googleRating}{" "}
                ({CAFE_BRAND.googleReviewCount} Google)
              </span>
              <span className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-1.5 text-white/90">
                No Alcohol · Family Friendly
              </span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs uppercase tracking-[0.2em] font-semibold text-marigold">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm text-white/80">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "Our Story & Space" },
                { href: "/menu", label: "Full Menu" },
                { href: "/gallery", label: "Photo Gallery" },
                { href: "/reservation", label: "Reserve a Table" },
                { href: "/contact", label: "Contact & Directions" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-marigold transition-colors inline-flex items-center gap-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Flagship Details */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs uppercase tracking-[0.2em] font-semibold text-marigold">
              Salt Lake Flagship
            </h2>
            <ul className="space-y-3 text-sm text-white/80 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-marigold shrink-0 mt-1" />
                <span>{flagship.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-marigold shrink-0" />
                <a
                  href={`tel:${flagship.phoneRaw}`}
                  className="hover:text-white transition-colors"
                >
                  {flagship.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-marigold shrink-0" />
                <a
                  href={`mailto:${CAFE_BRAND.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {CAFE_BRAND.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs uppercase tracking-[0.2em] font-semibold text-marigold">
              Opening Hours
            </h2>
            <ul className="space-y-2.5 text-sm text-white/80">
              {flagship.hours.map((h) => (
                <li
                  key={h.day}
                  className="flex items-start justify-between gap-3 border-b border-white/10 pb-2"
                >
                  <span className="flex items-center gap-2 text-white/75 whitespace-nowrap">
                    <Clock className="h-3.5 w-3.5 text-marigold shrink-0" />
                    {h.day.replace("Monday – Thursday", "Mon – Thu").replace("Friday – Saturday", "Fri – Sat")}
                  </span>
                  <span className="text-white font-medium whitespace-nowrap">
                    {h.time}
                  </span>
                </li>
              ))}
            </ul>
            <a
              href={flagship.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-marigold hover:text-white transition-colors pt-1"
            >
              Get Google Directions
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <GreekKeyDivider color="#E5A91A" className="my-10 opacity-45" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} {CAFE_BRAND.fullName} · Salt Lake &amp;
            Gariahat, Kolkata. All details compiled from verified public listings.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/reservation/manage"
              className="hover:text-marigold transition-colors"
            >
              Owner Requests Log
            </Link>
            <a
              href={CAFE_BRAND.primaryGoogleShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-marigold transition-colors"
            >
              Google Maps Listing
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
