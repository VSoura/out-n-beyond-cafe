"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import {
  VERIFIED_GALLERY,
  type GalleryCategory,
} from "@/lib/gallery-data";

const FILTERS: { id: "all" | GalleryCategory; label: string }[] = [
  { id: "all", label: "All Photos (15)" },
  { id: "interior", label: "Interiors" },
  { id: "exterior", label: "Exterior" },
  { id: "beverages", label: "Beverages" },
  { id: "desserts", label: "Desserts" },
];

export function GalleryGrid() {
  const [filter, setFilter] = useState<"all" | GalleryCategory>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visiblePhotos =
    filter === "all"
      ? VERIFIED_GALLERY
      : VERIFIED_GALLERY.filter((p) => p.category === filter);

  const activePhoto = activeIndex !== null ? visiblePhotos[activeIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  // Fallback light-dismiss for browsers without native closedby support (per Modern Web Guidance)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => setActiveIndex(null);
    dialog.addEventListener("close", onClose);

    const hasClosedBy =
      typeof HTMLDialogElement !== "undefined" &&
      "closedBy" in HTMLDialogElement.prototype;

    if (!hasClosedBy) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      return () => {
        dialog.removeEventListener("close", onClose);
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => dialog.removeEventListener("close", onClose);
  }, []);

  // Keyboard Left/Right navigation inside lightbox
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, visiblePhotos.length]);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % visiblePhotos.length
    );
  };

  return (
    <div className="space-y-10">
      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter photographs"
        className="flex flex-wrap gap-2"
      >
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setFilter(f.id);
                setActiveIndex(null);
              }}
              className={`px-5 py-2.5 text-xs uppercase tracking-[0.14em] font-semibold border transition-colors min-h-[42px] ${
                active
                  ? "bg-cobalt text-white border-cobalt"
                  : "bg-white text-navy border-hairline hover:border-cobalt"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Editorial Masonry Columns */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {visiblePhotos.map((photo, index) => (
          <figure
            key={photo.id}
            className="break-inside-avoid bg-white border border-hairline overflow-hidden group"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              className="block w-full text-left relative overflow-hidden focus-visible:outline-offset-[-3px]"
              aria-label={`View larger photograph: ${photo.title}`}
            >
              <div
                className={`relative w-full overflow-hidden bg-mist ${
                  photo.orientation === "portrait"
                    ? "aspect-[3/4]"
                    : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/25 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-navy p-2.5 border border-hairline">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </button>
            <figcaption className="p-4 sm:p-5 space-y-1.5">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-display text-lg text-navy font-medium">
                  {photo.title}
                </h2>
                <span className="text-[10px] uppercase tracking-[0.12em] text-cobalt font-semibold shrink-0">
                  {photo.category}
                </span>
              </div>
              <p className="text-xs text-slate-ink leading-relaxed">
                {photo.caption}
              </p>
              <p className="text-[10px] uppercase tracking-[0.12em] text-marigold-ink font-medium pt-1">
                {photo.sourceLabel}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Native Accessible Lightbox <dialog> */}
      <dialog
        ref={dialogRef}
        aria-label={activePhoto ? activePhoto.title : "Photograph lightbox"}
        {...({ closedby: "any" } as Record<string, string>)}
        className="w-full"
      >
        {activePhoto && (
          <div className="relative bg-navy text-white border border-white/15 overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div>
                <h1 className="font-display text-lg sm:text-xl text-white font-normal">
                  {activePhoto.title}
                </h1>
                <p className="text-[11px] uppercase tracking-[0.14em] text-marigold">
                  {activePhoto.sourceLabel} ·{" "}
                  {(activeIndex ?? 0) + 1} / {visiblePhotos.length}
                </p>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => setActiveIndex(null)}
                aria-label="Close photograph viewer"
                className="inline-flex items-center justify-center h-10 w-10 border border-white/25 text-white hover:bg-white hover:text-navy transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative bg-navy/95 flex items-center justify-center min-h-[50vh] max-h-[70vh] px-16 sm:px-20 py-5">
              <div className="relative w-full h-[58vh] sm:h-[64vh] mx-auto">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  className="object-contain object-center"
                  sizes="84vw"
                />
              </div>

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous photograph"
                    className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 h-11 w-11 bg-navy/85 border border-white/30 text-white hover:bg-marigold hover:text-navy transition-colors flex items-center justify-center"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next photograph"
                    className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 h-11 w-11 bg-navy/85 border border-white/30 text-white hover:bg-marigold hover:text-navy transition-colors flex items-center justify-center"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 border-t border-white/10 text-sm text-white/85">
              {activePhoto.caption}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
