import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, MapPin, Phone, Star, Sparkles } from "lucide-react";
import {
  CAFE_BRAND,
  OUTLETS,
  VERIFIED_REVIEWS,
} from "@/lib/cafe-data";
import { GreekKeyDivider } from "@/components/GreekKeyDivider";
import { RevealBlock } from "@/components/MotionPrimitives";

const FEATURED_VISUAL_PLATES = [
  {
    name: "ONB Overloaded Freakshake",
    category: "Signature Shake",
    price: "₹378",
    description:
      "Mason jar crowned with whipped cream, chocolate drizzle, Oreo crunch, and wafer rolls.",
    image: "/images/beverage-onb-overloaded.jpg",
    alt: "ONB Overloaded chocolate freakshake in a mason jar with whipped cream, KitKat, Oreo, and wafer rolls",
  },
  {
    name: "Sunrise By The Beyond",
    category: "House Mocktail",
    price: "₹260",
    description:
      "Layered citrus-and-crimson cooler echoing warm Aegean dusk light.",
    image: "/images/beverage-sunrise-beyond.jpg",
    alt: "Sunrise By The Beyond layered orange and crimson mocktail garnished with a carved citrus wheel",
  },
  {
    name: "Chilli Lime Mango Martini",
    category: "Zero-Proof Martini",
    price: "₹240",
    description:
      "Golden mango mocktail sharpened with a spiced rim, lime wheel, and green chilli.",
    image: "/images/beverage-chilli-mango-martini.jpg",
    alt: "Chilli Lime Mango Martini mocktail with chilli-salt rim and fresh green chilli",
  },
  {
    name: "Virgin Mojito",
    category: "Classic Cooler",
    price: "₹220",
    description:
      "Fresh muddled lime and garden mint topped sparkling over crushed ice.",
    image: "/images/beverage-virgin-mojito-real.jpg",
    alt: "Tall virgin lime and mint mojito with striped yellow straw",
  },
];

const SAVOURY_HIGHLIGHTS = [
  { name: "Grilled Lamb Chops", tag: "Mains · Crowd Pick", price: "₹649" },
  { name: "Bhetki Fish Mornay / Meuniere", tag: "Kolkata Classic", price: "₹599" },
  { name: "Fettuccine Gumbatini", tag: "Prawn Pasta · Signature", price: "₹550" },
  { name: "Garlic Butter Prawn & Herb Rice", tag: "Mains · Guest Favourite", price: "₹549" },
  { name: "Kolkata Bhetki Fish Fry", tag: "Starter · Signature", price: "₹499" },
  { name: "English Breakfast", tag: "All-Day Breakfast", price: "₹499" },
  { name: "Vegetable Nisiotikio", tag: "Greek-Style Sizzler · Veg", price: "₹449" },
  { name: "Melting Tiramisu", tag: "Dessert · Star Finish", price: "₹279" },
];

export default function HomePage() {
  const flagship = OUTLETS[0];

  return (
    <div className="bg-plaster">
      {/* 1. CINEMATIC HERO */}
      <section className="relative min-h-[92vh] w-full flex items-end overflow-hidden bg-navy">
        <Image
          src="/images/interior-district-hero.jpg"
          alt="Out n Beyond Cafe & Bistro dining room featuring cobalt-blue Greek-key windows, whitewashed brick walls, blue ceramic plates, honey-oak chairs with navy cushions, and mosaic tiles"
          fill
          priority
          className="object-cover object-center scale-[1.01]"
          sizes="100vw"
        />
        {/* Layered editorial scrim for clear contrast on text */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/70 to-navy/35 sm:via-navy/48 sm:to-navy/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy/75 via-navy/25 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8 pt-36 pb-16 sm:pb-24">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-[13px] uppercase tracking-[0.26em] font-semibold text-marigold mb-5 flex items-center gap-3">
              <span className="h-[1.5px] w-10 bg-marigold inline-block" aria-hidden="true" />
              AJ Block, Sector II · Salt Lake, Kolkata
            </p>
            <h1 className="font-display text-white text-4xl sm:text-6xl lg:text-7xl font-normal tracking-[-0.02em] leading-[1.05]">
              Cobalt arches, warm plates &amp;{" "}
              <em className="italic font-light text-marigold">slow Kolkata hours.</em>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-white/85 max-w-xl leading-relaxed">
              Step off 1st Avenue into Out n Beyond Cafe &amp; Bistro — a
              Santorini-inspired sanctuary of whitewashed brick, mosaic espresso
              counters, Continental comfort plates, freakshakes, and desserts.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2.5 bg-marigold text-navy px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-white transition-colors"
              >
                Explore Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/reservation"
                className="inline-flex items-center gap-2.5 border border-white/70 text-white px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-white hover:text-navy transition-colors"
              >
                Reserve a Table
              </Link>
            </div>
          </div>

          {/* Quiet factual strip anchored bottom-right on desktop */}
          <div className="mt-12 lg:mt-0 lg:absolute lg:right-8 lg:bottom-20 flex flex-wrap lg:flex-col items-start lg:items-end gap-5 text-white/85 text-xs tracking-[0.1em] uppercase">
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 fill-marigold text-marigold" />
              <span>
                <strong className="text-white font-semibold">{CAFE_BRAND.googleRating}</strong>{" "}
                · {CAFE_BRAND.googleReviewCount} Google Reviews
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-marigold" />
              <span>Open Daily · 8:00 AM Onwards</span>
            </div>
          </div>
        </div>
      </section>

      {/* Thin mosaic tile transition strip */}
      <div className="mosaic-band h-2.5 w-full" aria-hidden="true" />

      {/* 2. EDITORIAL INTRODUCTION — ARCHED PHOTO & IDENTITY */}
      <section className="py-20 sm:py-28 px-5 sm:px-8 plaster-grain">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <RevealBlock className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative mx-auto max-w-md">
              {/* Architectural marigold arch outline echo */}
              <div
                className="absolute -inset-3 border-2 border-marigold/65 arch-frame pointer-events-none translate-x-2 translate-y-2"
                aria-hidden="true"
              />
              <div className="relative aspect-[3/4] w-full overflow-hidden arch-frame bg-mist border border-hairline">
                <Image
                  src="/images/interior-floral-arch.jpg"
                  alt="Signature pastel floral arch with glowing #InsideOut neon sign beside the yellow four-tier ladder shelf at Out n Beyond"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
              <p className="mt-4 text-[11px] uppercase tracking-[0.14em] text-slate-ink text-center">
                Verified Café Photo · The Floral Arch &amp; Marigold Shelf
              </p>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.12} className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <p className="text-xs uppercase tracking-[0.24em] font-semibold text-cobalt">
              A Greek-Inspired Bistro in Bidhannagar
            </p>
            <h2 className="font-display text-3xl sm:text-5xl text-navy font-normal tracking-[-0.02em] leading-[1.12]">
              Designed for unhurried mornings,{" "}
              <span className="italic text-cobalt">golden afternoons</span> &amp;
              loud friend tables.
            </h2>
            <p className="text-base sm:text-lg text-slate-ink leading-relaxed max-w-2xl">
              Created by <strong className="font-semibold text-navy">insideOut</strong>,
              Out n Beyond pairs the crisp palette of Santorini — whitewashed
              brick, deep cobalt window panes, sunny marigold trim, and
              patterned mosaic tiles — with a wide, comfort-first menu spanning
              specialty espresso, zero-proof coolers, English breakfasts,
              Kolkata Bhetki classics, and decadent patisserie.
            </p>
            <p className="text-sm sm:text-base text-slate-ink leading-relaxed max-w-2xl">
              Whether you settle under the twin cobalt arches for a remote-work
              cappuccino or gather a table for sizzlers and cheesecakes, every
              corner is built to feel bright, welcoming, and unmistakably ours.
            </p>

            <div className="pt-4 grid grid-cols-3 gap-6 max-w-lg border-t border-hairline">
              <div>
                <p className="font-display text-3xl text-cobalt font-medium">
                  {CAFE_BRAND.googleRating}
                </p>
                <p className="text-xs uppercase tracking-[0.12em] text-slate-ink mt-1">
                  Google Rating
                </p>
              </div>
              <div>
                <p className="font-display text-3xl text-cobalt font-medium">
                  2
                </p>
                <p className="text-xs uppercase tracking-[0.12em] text-slate-ink mt-1">
                  Kolkata Outlets
                </p>
              </div>
              <div>
                <p className="font-display text-3xl text-cobalt font-medium">
                  ₹1K
                </p>
                <p className="text-xs uppercase tracking-[0.12em] text-slate-ink mt-1">
                  Avg. For Two
                </p>
              </div>
            </div>

            <div className="pt-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-cobalt border-b-2 border-cobalt pb-1 hover:text-cobalt-deep hover:border-marigold transition-colors"
              >
                Read Our Story &amp; Design Language
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <GreekKeyDivider />
      </div>

      {/* 3. FEATURED BEVERAGES (VERIFIED PHOTOGRAPHS) */}
      <section className="py-20 sm:py-28 px-5 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.24em] font-semibold text-cobalt mb-3">
                From the Mosaic Bar
              </p>
              <h2 className="font-display text-3xl sm:text-5xl text-navy font-normal tracking-[-0.02em]">
                Poured bright,{" "}
                <em className="italic text-cobalt">zero-proof &amp; signature.</em>
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-navy hover:text-cobalt transition-colors shrink-0 border-b border-navy pb-1"
            >
              View Complete Menu (100+ items)
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </RevealBlock>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURED_VISUAL_PLATES.map((item, idx) => (
              <RevealBlock key={item.name} delay={idx * 0.08} className="group">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-mist border border-hairline">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="pt-4 space-y-1.5 flex flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-marigold-ink font-semibold">
                      {item.category}
                    </p>
                    <span className="text-sm font-semibold text-cobalt shrink-0 tabular-nums">
                      {item.price}
                    </span>
                  </div>
                  <h3 className="font-display text-xl text-navy font-medium leading-snug lg:min-h-[3.4rem]">
                    {item.name}
                  </h3>
                  <p className="text-sm text-slate-ink leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 4. KITCHEN & PATISSERIE EDITORIAL SPLIT */}
      <section className="py-20 sm:py-24 px-5 sm:px-8 bg-mist border-y border-hairline">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <RevealBlock className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.24em] font-semibold text-cobalt">
              Kitchen Highlights · August 2025 Menu
            </p>
            <h2 className="font-display text-3xl sm:text-5xl text-navy font-normal tracking-[-0.02em] leading-[1.12]">
              Continental comfort meets{" "}
              <span className="italic text-cobalt">Calcutta favourites.</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-ink leading-relaxed">
              Every dish and INR price below is taken directly from Out n
              Beyond’s verified Salt Lake menu. From morning English platters to
              evening Bhetki Mornay and Melting Tiramisu.
            </p>

            <ul className="divide-y divide-hairline border-y border-hairline pt-2">
              {SAVOURY_HIGHLIGHTS.map((dish) => (
                <li
                  key={dish.name}
                  className="py-3.5 flex items-baseline justify-between gap-4"
                >
                  <div>
                    <p className="font-display text-lg text-navy font-medium">
                      {dish.name}
                    </p>
                    <p className="text-xs uppercase tracking-[0.12em] text-slate-ink mt-0.5">
                      {dish.tag}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-cobalt tabular-nums">
                    {dish.price}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 bg-cobalt text-white px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-cobalt-deep transition-colors"
              >
                Browse Full Interactive Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealBlock>

          {/* Verified Patisserie Pair */}
          <RevealBlock delay={0.12} className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <figure className="space-y-3 sm:mt-10">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-hairline bg-white">
                <Image
                  src="/images/dessert-red-mousse.jpg"
                  alt="Glossy crimson glazed dome mousse dessert garnished with dark chocolate sticks and dried rose petals"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 25vw"
                />
              </div>
              <figcaption className="text-xs text-slate-ink leading-relaxed">
                <strong className="text-navy font-semibold block">
                  Crimson Glazed Entremet
                </strong>
                Verified café patisserie photograph · Swiggy Dineout
              </figcaption>
            </figure>

            <figure className="space-y-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-hairline bg-white">
                <Image
                  src="/images/dessert-chocolate-truffle.jpg"
                  alt="Dark chocolate truffle cake slice on a cocoa-dusted square plate with three berry coulis dots"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 25vw"
                />
              </div>
              <figcaption className="text-xs text-slate-ink leading-relaxed">
                <strong className="text-navy font-semibold block">
                  Dark Chocolate Truffle Slice
                </strong>
                Verified café patisserie photograph · District.in
              </figcaption>
            </figure>

            <figure className="sm:col-span-2 space-y-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-hairline bg-white">
                <Image
                  src="/images/interior-coffee-bar.jpg"
                  alt="Out n Beyond mosaic-tiled espresso bar counter with glowing circular neon sign and trailing pothos ivy"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <figcaption className="text-xs text-slate-ink flex items-center justify-between">
                <span>
                  <strong className="text-navy font-semibold">The Mosaic Espresso Bar</strong> —
                  where every brew, frappe &amp; matcha is prepared fresh.
                </span>
              </figcaption>
            </figure>
          </RevealBlock>
        </div>
      </section>

      {/* 5. INTERIOR & AMBIENCE SHOWCASE */}
      <section className="py-20 sm:py-28 px-5 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] font-semibold text-cobalt mb-3">
                Inside AJ Block
              </p>
              <h2 className="font-display text-3xl sm:text-5xl text-navy font-normal tracking-[-0.02em]">
                Every corner tells a{" "}
                <em className="italic text-cobalt">Mediterranean story.</em>
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-navy hover:text-cobalt transition-colors border-b border-navy pb-1 shrink-0"
            >
              Open Full Gallery (15 Verified Photos)
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </RevealBlock>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <RevealBlock className="lg:col-span-7 group">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-hairline bg-mist">
                <Image
                  src="/images/interior-santorini-corner.jpg"
                  alt="Santorini arches corner with cobalt brick niches, yellow trim, navy banquette, yellow chairs, and hand-painted blue-domed mural"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>
              <div className="pt-4 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl text-navy">
                  The Santorini Arches &amp; Mural
                </h3>
                <span className="text-[11px] uppercase tracking-[0.14em] text-slate-ink">
                  Cobalt Brick · Marigold Trim
                </span>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.1} className="lg:col-span-5 group">
              <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[calc(100%-3.25rem)] min-h-[280px] w-full overflow-hidden border border-hairline bg-mist">
                <Image
                  src="/images/interior-arched-mirrors.jpg"
                  alt="Arched mirror lounge with twin cobalt arched mirror grids, scalloped navy banquette, and mosaic-inlaid tables"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
              <div className="pt-4 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl text-navy">
                  Arched Mirror Lounge
                </h3>
                <span className="text-[11px] uppercase tracking-[0.14em] text-slate-ink">
                  Navy Banquette · Mosaic Tables
                </span>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 6. WHY CUSTOMERS LOVE US */}
      <section className="bg-cobalt text-white py-20 px-5 sm:px-8 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none mosaic-band"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-2xl mb-14">
            <p className="text-xs uppercase tracking-[0.24em] font-semibold text-marigold mb-3">
              Why Salt Lake Keeps Coming Back
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-normal tracking-[-0.02em]">
              More than a pretty room.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/20 border border-white/20">
            {[
              {
                num: "01",
                title: "Distinctive Cycladic Identity",
                body: "Cobalt Greek-key glass partitions, hand-painted Santorini domes, terracotta warmth, and mosaic tiles make AJ-7 instantly recognizable.",
              },
              {
                num: "02",
                title: "All-Day Breadth",
                body: "From 8 AM English Breakfast and pour-over coffee to Bhetki Mornay, Greek sizzlers, pizza, and late-night cheesecakes.",
              },
              {
                num: "03",
                title: "Welcoming & Work-Friendly",
                body: "Listed as work-friendly, kid-friendly, and stroller-accessible — equally comfortable for solo laptop mornings or birthday dinners.",
              },
              {
                num: "04",
                title: "10,000+ Guest Voices",
                body: `Rated ${CAFE_BRAND.googleRating} on Google (${CAFE_BRAND.googleReviewCount} ratings) and ${CAFE_BRAND.districtRating} on District.in across ambience, food, and service.`,
              },
            ].map((item) => (
              <div
                key={item.num}
                className="bg-cobalt p-8 flex flex-col justify-between min-h-[240px]"
              >
                <span className="font-display text-3xl italic text-marigold">
                  {item.num}
                </span>
                <div className="mt-8 space-y-2.5">
                  <h3 className="font-display text-xl text-white font-medium">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/80 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. VERIFIED CUSTOMER TESTIMONIALS */}
      <section className="py-20 sm:py-28 px-5 sm:px-8 plaster-grain">
        <div className="mx-auto max-w-7xl">
          <RevealBlock className="max-w-2xl mb-14">
            <p className="text-xs uppercase tracking-[0.24em] font-semibold text-cobalt mb-3">
              Verified Guest Reviews
            </p>
            <h2 className="font-display text-3xl sm:text-5xl text-navy font-normal tracking-[-0.02em]">
              In the words of our{" "}
              <em className="italic text-cobalt">diners.</em>
            </h2>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {VERIFIED_REVIEWS.slice(0, 3).map((rev, idx) => (
              <RevealBlock
                key={rev.id}
                delay={idx * 0.08}
                className="bg-white border border-hairline p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-marigold mb-5" aria-label={`${rev.rating} out of 5 stars`}>
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-marigold text-marigold" />
                    ))}
                  </div>
                  <blockquote className="font-display text-lg text-navy leading-relaxed font-normal">
                    “{rev.quote}”
                  </blockquote>
                </div>

                <div className="mt-8 pt-5 border-t border-hairline flex items-end justify-between gap-4">
                  <div>
                    <p className="font-semibold text-sm text-navy">
                      {rev.author}
                    </p>
                    {rev.highlightDish && (
                      <p className="text-xs text-slate-ink mt-0.5 flex items-center gap-1">
                        <Sparkles className="h-3 w-3 text-marigold-ink shrink-0" />
                        {rev.highlightDish}
                      </p>
                    )}
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-cobalt font-semibold shrink-0">
                    {rev.source}
                  </span>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 8. LOCATION & HOURS PREVIEW */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 border-t border-hairline bg-white">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <RevealBlock className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-hairline bg-navy">
              <Image
                src="/images/exterior-storefront-dusk.jpg"
                alt="Out n Beyond Cafe & Bistro exterior storefront illuminated at dusk behind bougainvillea and frangipani plants"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-slate-ink">
              Verified Photo · Out n Beyond Salt Lake Storefront at Dusk
            </p>
          </RevealBlock>

          <RevealBlock delay={0.1} className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.24em] font-semibold text-cobalt">
              Visit Us in Salt Lake
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-navy font-normal tracking-[-0.02em]">
              AJ Block, Sector II — ready from first espresso to late dinner.
            </h2>

            <div className="space-y-4 text-sm text-slate-ink">
              <p className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-cobalt shrink-0 mt-0.5" />
                <span>
                  <strong className="text-navy block font-semibold">
                    {flagship.name}
                  </strong>
                  {flagship.address}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-cobalt shrink-0" />
                <a
                  href={`tel:${flagship.phoneRaw}`}
                  className="font-semibold text-navy hover:text-cobalt transition-colors"
                >
                  {flagship.phone}
                </a>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-hairline">
              {flagship.hours.map((h) => (
                <div key={h.day}>
                  <p className="text-xs uppercase tracking-[0.12em] text-slate-ink">
                    {h.day}
                  </p>
                  <p className="font-semibold text-navy text-sm mt-0.5">
                    {h.time}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                href="/reservation"
                className="inline-flex items-center gap-2 bg-cobalt text-white px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-cobalt-deep transition-colors"
              >
                Reserve a Table
              </Link>
              <a
                href={flagship.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-navy text-navy px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-navy hover:text-white transition-colors"
              >
                Directions
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
