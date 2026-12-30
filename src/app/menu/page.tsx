import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MenuBrowser } from "@/components/MenuBrowser";
import { GreekKeyDivider } from "@/components/GreekKeyDivider";
import { PageEntrance } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Menu & Pricing",
  description:
    "Browse the verified Out n Beyond Cafe & Bistro menu with INR prices — hot & cold coffee, matcha & boba, ONB Overloaded freakshake, English Breakfast, Kolkata Bhetki, pizza, pasta, sizzlers, and desserts.",
};

export default function MenuPage() {
  return (
    <PageEntrance>
      <div className="bg-plaster pt-28 sm:pt-36 pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs uppercase tracking-[0.24em] font-semibold text-cobalt">
                Salt Lake Flagship Menu · Verified August 2025
              </p>
              <h1 className="font-display text-4xl sm:text-6xl text-navy font-normal tracking-[-0.02em] leading-[1.06]">
                Every pour, plate &amp;{" "}
                <em className="italic text-cobalt">sweet finish.</em>
              </h1>
              <p className="text-sm sm:text-base text-slate-ink leading-relaxed">
                All INR prices below are transcribed from Out n Beyond’s
                published Salt Lake menu (AJ-7, Sector II). Taxes and seasonal
                branch variations (including Dover Lane, Gariahat) may apply.
                Two popular review mentions without a published price are marked{" "}
                <span className="font-semibold text-navy">Ask Server</span>.
              </p>
            </div>

            <Link
              href="/reservation"
              className="inline-flex items-center gap-2 bg-cobalt text-white px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-cobalt-deep transition-colors shrink-0 self-start lg:self-end"
            >
              Reserve a Table
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <GreekKeyDivider className="mb-12" />

          <MenuBrowser />
        </div>
      </div>
    </PageEntrance>
  );
}
