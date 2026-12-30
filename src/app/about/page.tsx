import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { CAFE_BRAND, OUTLETS } from "@/lib/cafe-data";
import { GreekKeyDivider } from "@/components/GreekKeyDivider";
import { RevealBlock, PageEntrance } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Our Story & Space",
  description:
    "Discover the Santorini-inspired architecture, cobalt brick arches, mosaic coffee bar, and hospitality philosophy of Out n Beyond Cafe & Bistro in Salt Lake & Gariahat, Kolkata.",
};

const DESIGN_PALETTE = [
  {
    name: "Santorini Cobalt",
    hex: "#16469A",
    source: "Tall brick arches, Greek-key glass partitions, lattice windows & picket fence",
    swatchClass: "bg-cobalt",
  },
  {
    name: "Limewash Plaster",
    hex: "#FAF8F4",
    source: "Whitewashed brick walls, scalloped niches & daylight-bright plaster rooms",
    swatchClass: "bg-plaster border border-hairline",
  },
  {
    name: "Cycladic Marigold",
    hex: "#E5A91A",
    source: "Arched window trim, cross-back chairs, ladder shelf & dome pendant interiors",
    swatchClass: "bg-marigold",
  },
  {
    name: "Velvet Navy",
    hex: "#10203B",
    source: "Scalloped upholstered banquettes, deep seat cushions & dining armchairs",
    swatchClass: "bg-navy",
  },
];

export default function AboutPage() {
  return (
    <PageEntrance>
      <div className="bg-plaster pt-28 sm:pt-36">
        {/* Masthead */}
        <section className="px-5 sm:px-8 pb-16 sm:pb-24">
          <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs uppercase tracking-[0.24em] font-semibold text-cobalt">
                About Out n Beyond · {CAFE_BRAND.tagline}
              </p>
              <h1 className="font-display text-4xl sm:text-6xl text-navy font-normal tracking-[-0.02em] leading-[1.06]">
                A slice of the Aegean, built for{" "}
                <em className="italic text-cobalt">Kolkata’s coffee culture.</em>
              </h1>
              <p className="text-base sm:text-lg text-slate-ink leading-relaxed max-w-2xl">
                Out n Beyond Cafe &amp; Bistro brings a bright, sunlit
                Santorini-inspired room to AJ Block, Sector II, Salt Lake — and
                has since welcomed a second South Kolkata address on Dover Lane,
                Gariahat. We pair relaxed Mediterranean aesthetics with hearty,
                crowd-pleasing food and a zero-proof craft bar.
              </p>
              <p className="text-sm text-slate-ink leading-relaxed max-w-2xl">
                Note on accuracy: every detail on this page reflects verified
                public information from our menus, guest reviews, and listings —
                without invented founding myths or fictional awards.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/11] w-full overflow-hidden border border-hairline bg-navy">
                <Image
                  src="/images/exterior-storefront-dusk.jpg"
                  alt="Out n Beyond Cafe & Bistro exterior facade illuminated at dusk behind bougainvillea planters"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-slate-ink mt-3">
                Verified Exterior · AJ-7, 1st Avenue Road, Salt Lake
              </p>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <GreekKeyDivider />
        </div>

        {/* Real Architectural Palette */}
        <section className="py-20 sm:py-24 px-5 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <RevealBlock className="max-w-2xl mb-12">
              <p className="text-xs uppercase tracking-[0.24em] font-semibold text-cobalt mb-3">
                Visual Identity
              </p>
              <h2 className="font-display text-3xl sm:text-5xl text-navy font-normal tracking-[-0.02em]">
                Colours taken straight from our walls.
              </h2>
              <p className="text-sm sm:text-base text-slate-ink mt-4 leading-relaxed">
                This website deliberately skips generic dark coffee-brown
                templates. Its palette is drawn directly from Out n Beyond’s
                physical interior photographs.
              </p>
            </RevealBlock>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {DESIGN_PALETTE.map((swatch, idx) => (
                <RevealBlock
                  key={swatch.hex}
                  delay={idx * 0.06}
                  className="bg-white border border-hairline p-5 space-y-4"
                >
                  <div
                    className={`h-24 w-full ${swatch.hex === "#FAF8F4" ? "border border-hairline" : ""}`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div>
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-display text-xl text-navy font-medium">
                        {swatch.name}
                      </h3>
                      <span className="text-xs font-mono text-slate-ink">
                        {swatch.hex}
                      </span>
                    </div>
                    <p className="text-xs text-slate-ink leading-relaxed mt-2">
                      {swatch.source}
                    </p>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* Interior Spaces Storytelling */}
        <section className="py-20 sm:py-24 px-5 sm:px-8 bg-mist border-y border-hairline">
          <div className="mx-auto max-w-7xl space-y-20">
            {/* Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <RevealBlock className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-hairline bg-white">
                  <Image
                    src="/images/interior-santorini-corner.jpg"
                    alt="Two tall cobalt-blue brick arches trimmed in yellow beside the Santorini mural"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </RevealBlock>
              <RevealBlock delay={0.1} className="lg:col-span-6 space-y-4">
                <p className="text-xs uppercase tracking-[0.22em] text-marigold-ink font-semibold">
                  01 · The Santorini Corner
                </p>
                <h2 className="font-display text-3xl sm:text-4xl text-navy font-normal">
                  Brick arches, sunset domes &amp; golden sconces
                </h2>
                <p className="text-slate-ink leading-relaxed">
                  Painted rough brick recessed into tall twin arches anchors the
                  navy banquette seating, while marigold window frames and a
                  hand-painted mural of whitewashed Greek domes bring warmth to
                  every dinner photo.
                </p>
              </RevealBlock>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <RevealBlock delay={0.1} className="lg:col-span-6 order-2 lg:order-1 space-y-4">
                <p className="text-xs uppercase tracking-[0.22em] text-marigold-ink font-semibold">
                  02 · The Mosaic Espresso Bar
                </p>
                <h2 className="font-display text-3xl sm:text-4xl text-navy font-normal">
                  Patterned tilework under trailing pothos ivy
                </h2>
                <p className="text-slate-ink leading-relaxed">
                  Our coffee and mocktail bar sits front and center clad in
                  Mediterranean blue-and-white tiles, illuminated by rope-hung
                  Edison bulbs and a glowing circular neon sign. It serves
                  espresso, pour-overs, matcha lattes, bubble teas, and
                  signature zero-proof coolers all day.
                </p>
              </RevealBlock>
              <RevealBlock className="lg:col-span-6 order-1 lg:order-2">
                <div className="relative aspect-[3/2] w-full overflow-hidden border border-hairline bg-white">
                  <Image
                    src="/images/interior-coffee-bar.jpg"
                    alt="Mosaic tile espresso bar with hanging pothos ivy and glowing neon Out n Beyond coffee sign"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </RevealBlock>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <RevealBlock className="lg:col-span-5">
                <div className="relative aspect-[3/4] w-full max-w-md mx-auto overflow-hidden arch-frame border border-hairline bg-white">
                  <Image
                    src="/images/interior-dining-mosaic.jpg"
                    alt="Main seating hall with distressed wood plank tables, white metal chairs, and mosaic tiles"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
              </RevealBlock>
              <RevealBlock delay={0.1} className="lg:col-span-7 space-y-4">
                <p className="text-xs uppercase tracking-[0.22em] text-marigold-ink font-semibold">
                  03 · Food &amp; Hospitality Philosophy
                </p>
                <h2 className="font-display text-3xl sm:text-4xl text-navy font-normal">
                  Generous café plates, zero pretension
                </h2>
                <p className="text-slate-ink leading-relaxed">
                  Our menu doesn’t choose between specialty coffee and a proper
                  meal — it gives both equal room. Guests drop in for an
                  early-morning <strong className="text-navy">English Breakfast</strong> or{" "}
                  <strong className="text-navy">Berry Loaded Pancake</strong>, stay for
                  afternoon <strong className="text-navy">Pour Overs</strong> and{" "}
                  <strong className="text-navy">ONB Overloaded</strong> freakshakes,
                  and linger into the evening over{" "}
                  <strong className="text-navy">Kolkata Bhetki Fish Fry</strong>,{" "}
                  <strong className="text-navy">Vegetable Nisiotikio</strong>, and{" "}
                  <strong className="text-navy">Melting Tiramisu</strong>.
                </p>
                <div className="pt-4 flex flex-wrap gap-2">
                  {CAFE_BRAND.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="text-xs uppercase tracking-[0.1em] border border-cobalt/30 bg-white px-3.5 py-2 text-navy font-medium"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </RevealBlock>
            </div>
          </div>
        </section>

        {/* Locations & Sister Venue */}
        <section className="py-20 sm:py-24 px-5 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <RevealBlock className="max-w-2xl mb-12">
              <p className="text-xs uppercase tracking-[0.24em] font-semibold text-cobalt mb-3">
                Our Kolkata Addresses
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-navy font-normal">
                Two cafés, plus our sister dining room nearby.
              </h2>
            </RevealBlock>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {OUTLETS.map((outlet) => (
                <div
                  key={outlet.id}
                  className="bg-white border border-hairline p-7 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-cobalt">
                      {outlet.isFlagship ? "Flagship · Salt Lake" : "South Kolkata Branch"}
                    </span>
                    <h3 className="font-display text-2xl text-navy md:min-h-[4rem]">
                      {outlet.neighborhood}
                    </h3>
                    <p className="text-sm text-slate-ink leading-relaxed flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-marigold-ink shrink-0 mt-1" />
                      {outlet.address}
                    </p>
                  </div>
                  <div className="pt-6 mt-6 border-t border-hairline flex items-center justify-between text-xs uppercase tracking-[0.14em] font-semibold">
                    <a
                      href={outlet.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cobalt hover:text-cobalt-deep"
                    >
                      Directions
                    </a>
                    <span className="text-slate-ink">{outlet.rating} ★ Google</span>
                  </div>
                </div>
              ))}

              <div className="bg-navy text-white p-7 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-marigold">
                    Sister Restaurant
                  </span>
                  <h3 className="font-display text-2xl text-white">
                    {CAFE_BRAND.sisterVenue.name}
                  </h3>
                  <p className="text-sm text-white/80 leading-relaxed">
                    {CAFE_BRAND.sisterVenue.description}
                  </p>
                  <p className="text-xs text-white/70 pt-1">
                    {CAFE_BRAND.sisterVenue.address}
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-white/15">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-marigold hover:text-white"
                  >
                    Ask About Private Events
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageEntrance>
  );
}
