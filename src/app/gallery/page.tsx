import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { GreekKeyDivider } from "@/components/GreekKeyDivider";
import { PageEntrance } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "Explore 15 verified photographs of Out n Beyond Cafe & Bistro in Salt Lake, Kolkata — cobalt Santorini arches, mosaic espresso bar, dusk exterior, freakshakes, mocktails, and desserts.",
};

export default function GalleryPage() {
  return (
    <PageEntrance>
      <div className="bg-plaster pt-28 sm:pt-36 pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl space-y-4 pb-10">
            <p className="text-xs uppercase tracking-[0.24em] font-semibold text-cobalt">
              Visual Archive · 100% Verified Café Photography
            </p>
            <h1 className="font-display text-4xl sm:text-6xl text-navy font-normal tracking-[-0.02em] leading-[1.06]">
              Inside <em className="italic text-cobalt">Out n Beyond.</em>
            </h1>
            <p className="text-sm sm:text-base text-slate-ink leading-relaxed">
              Every photograph in this gallery is a verified image of Out n
              Beyond Cafe &amp; Bistro (Salt Lake, Kolkata) sourced from its
              Swiggy Dineout, District.in, and EazyDiner listings — zero
              unrelated stock photography. Select any photo to open it full
              screen.
            </p>
          </div>

          <GreekKeyDivider className="mb-12" />

          <GalleryGrid />
        </div>
      </div>
    </PageEntrance>
  );
}
