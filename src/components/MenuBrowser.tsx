"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Search, Sparkles, X } from "lucide-react";
import {
  MENU_ADDONS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
} from "@/lib/cafe-data";

type FilterMode = "all" | "veg" | "non-veg" | "signature";

const CATEGORY_VISUALS: Partial<Record<MenuCategoryId, { src: string; alt: string; caption: string }>> = {
  "shakes-mocktails": {
    src: "/images/beverage-onb-overloaded.jpg",
    alt: "ONB Overloaded chocolate freakshake in a mason jar",
    caption: "Verified Photo · ONB Overloaded Freakshake (₹378)",
  },
  "desserts-bakery": {
    src: "/images/dessert-red-mousse.jpg",
    alt: "Crimson glazed dome mousse dessert garnished with chocolate shards and rose petals",
    caption: "Verified Photo · Café Patisserie Showcase",
  },
  "hot-coffee": {
    src: "/images/interior-coffee-bar.jpg",
    alt: "Mosaic-tiled espresso bar counter at Out n Beyond",
    caption: "Verified Photo · The Mosaic Espresso Bar",
  },
  "cold-coffee": {
    src: "/images/beverage-sunrise-beyond.jpg",
    alt: "Layered orange-and-crimson cooler mocktail",
    caption: "Verified Photo · Bar Craft Showcase",
  },
};

export function MenuBrowser() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId | "all">("all");
  const [dietFilter, setDietFilter] = useState<FilterMode>("all");
  const [query, setQuery] = useState("");

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) return false;
      if (dietFilter === "veg" && item.dietary !== "veg") return false;
      if (dietFilter === "non-veg" && item.dietary !== "non-veg") return false;
      if (dietFilter === "signature" && !item.signature && !item.crowdFavourite) return false;
      if (q) {
        return (
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeCategory, dietFilter, query]);

  const groupedSections = useMemo(() => {
    return MENU_CATEGORIES.map((cat) => ({
      ...cat,
      items: filteredItems.filter((item) => item.category === cat.id),
    })).filter((section) => section.items.length > 0);
  }, [filteredItems]);

  return (
    <div className="space-y-12">
      {/* Search + Dietary Filters */}
      <div className="bg-white border border-hairline p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
          <search className="relative flex-1 max-w-lg">
            <label htmlFor="menu-search" className="sr-only">
              Search menu items
            </label>
            <Search
              className="h-4 w-4 text-slate-ink absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="menu-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes, drinks…"
              className="w-full min-h-[48px] pl-10 pr-10 py-2.5 text-sm bg-plaster border border-hairline text-navy placeholder:text-slate-ink/70"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear menu search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-ink hover:text-navy p-1"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </search>

          <fieldset className="flex flex-wrap gap-2">
            <legend className="sr-only">Filter dishes by dietary type</legend>
            {[
              { id: "all", label: "All Items" },
              { id: "veg", label: "Veg" },
              { id: "non-veg", label: "Non-Veg" },
              { id: "signature", label: "Signatures & Picks" },
            ].map((option) => {
              const selected = dietFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setDietFilter(option.id as FilterMode)}
                  aria-pressed={selected}
                  className={`px-4 py-2 text-xs uppercase tracking-[0.12em] font-semibold border transition-colors min-h-[40px] ${
                    selected
                      ? "bg-cobalt text-white border-cobalt"
                      : "bg-plaster text-navy border-hairline hover:border-cobalt"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </fieldset>
        </div>

        {/* Category Scroll Strip on Mobile, Clean Wrap on Desktop */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex flex-wrap gap-x-2 gap-y-1.5 pt-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={`shrink-0 px-4 py-2 text-xs uppercase tracking-[0.12em] font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeCategory === "all"
                ? "border-cobalt text-cobalt font-semibold"
                : "border-transparent text-slate-ink hover:text-navy"
            }`}
          >
            All ({MENU_ITEMS.length})
          </button>
          {MENU_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 px-3.5 py-2 text-xs uppercase tracking-[0.12em] font-medium border-b-2 transition-colors whitespace-nowrap ${
                  active
                    ? "border-cobalt text-cobalt font-semibold"
                    : "border-transparent text-slate-ink hover:text-navy"
                }`}
              >
                <span className="text-marigold-ink mr-1.5 font-mono text-[10px]">
                  {cat.number}
                </span>
                {cat.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-slate-ink">
        <span>
          Showing <strong className="text-navy">{filteredItems.length}</strong> menu
          entries
        </span>
        {(query || dietFilter !== "all" || activeCategory !== "all") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setDietFilter("all");
              setActiveCategory("all");
            }}
            className="text-cobalt font-semibold hover:underline"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Menu Sections */}
      {groupedSections.length === 0 ? (
        <div className="bg-white border border-hairline py-16 px-6 text-center space-y-3">
          <p className="font-display text-2xl text-navy">No matching dishes found</p>
          <p className="text-sm text-slate-ink">
            Try clearing your search or switching dietary filters to see the full verified menu.
          </p>
        </div>
      ) : (
        <div className="space-y-16">
          {groupedSections.map((section) => {
            const visual = CATEGORY_VISUALS[section.id];
            return (
              <section key={section.id} id={section.id} className="scroll-mt-28">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Category Header Column */}
                  <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
                    <span className="font-display text-4xl italic text-marigold-ink">
                      {section.number}
                    </span>
                    <h2 className="font-display text-3xl text-navy font-normal leading-tight">
                      {section.label}
                    </h2>
                    <p className="text-sm text-slate-ink leading-relaxed">
                      {section.tagline}
                    </p>
                    {visual && (
                      <figure className="pt-2 hidden lg:block">
                        <div className="relative aspect-[4/3] w-full overflow-hidden border border-hairline bg-mist">
                          <Image
                            src={visual.src}
                            alt={visual.alt}
                            fill
                            className="object-cover"
                            sizes="32vw"
                          />
                        </div>
                        <figcaption className="text-[11px] uppercase tracking-[0.12em] text-slate-ink mt-2">
                          {visual.caption}
                        </figcaption>
                      </figure>
                    )}
                  </div>

                  {/* Items List */}
                  <div className="lg:col-span-8 divide-y divide-hairline border-y border-hairline bg-white">
                    {section.items.map((item) => (
                      <div
                        key={item.id}
                        className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-3 hover:bg-mist/50 transition-colors"
                      >
                        <div className="space-y-1.5 max-w-xl">
                          <div className="flex items-center flex-wrap gap-2">
                            {/* Veg / Non-veg dot indicator */}
                            <span
                              className={`inline-flex h-4 w-4 items-center justify-center border shrink-0 ${
                                item.dietary === "veg"
                                  ? "border-botanical"
                                  : "border-bougainvillea"
                              }`}
                              title={item.dietary === "veg" ? "Vegetarian" : "Non-Vegetarian"}
                              aria-label={item.dietary === "veg" ? "Vegetarian" : "Non-Vegetarian"}
                            >
                              <span
                                className={`h-2 w-2 rounded-full ${
                                  item.dietary === "veg"
                                    ? "bg-botanical"
                                    : "bg-bougainvillea"
                                }`}
                              />
                            </span>
                            <h3 className="font-display text-lg sm:text-xl text-navy font-medium leading-snug">
                              {item.name}
                            </h3>
                            {item.signature && (
                              <span className="text-[10px] uppercase tracking-[0.12em] font-semibold text-cobalt bg-cobalt-soft px-2 py-0.5">
                                Signature
                              </span>
                            )}
                            {item.crowdFavourite && (
                              <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.12em] font-semibold text-marigold-ink bg-marigold/20 px-2 py-0.5">
                                <Sparkles className="h-2.5 w-2.5" />
                                Crowd Pick
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-slate-ink leading-relaxed pl-6">
                            {item.description}
                          </p>
                        </div>

                        <div className="sm:text-right pl-6 sm:pl-0 shrink-0">
                          {item.priceLabel ? (
                            <span className="font-semibold text-cobalt text-sm sm:text-base tabular-nums">
                              {item.priceLabel}
                            </span>
                          ) : item.price !== undefined ? (
                            <span className="font-semibold text-cobalt text-sm sm:text-base tabular-nums">
                              ₹{item.price}
                            </span>
                          ) : (
                            <span className="text-[11px] uppercase tracking-[0.1em] text-slate-ink border border-hairline px-2 py-1">
                              Ask Server
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Add-ons Strip */}
      <div className="bg-navy text-white p-8 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] text-marigold font-semibold">
            Bar Add-Ons
          </p>
          <ul className="divide-y divide-white/15">
            {MENU_ADDONS.beverages.map((a) => (
              <li key={a.name} className="py-2.5 flex justify-between text-sm">
                <span className="text-white/85">{a.name}</span>
                <span className="font-semibold text-marigold tabular-nums">{a.price}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] text-marigold font-semibold">
            Kitchen Add-Ons
          </p>
          <ul className="divide-y divide-white/15">
            {MENU_ADDONS.kitchen.map((a) => (
              <li key={a.name} className="py-2.5 flex justify-between text-sm">
                <span className="text-white/85">{a.name}</span>
                <span className="font-semibold text-marigold tabular-nums">{a.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
