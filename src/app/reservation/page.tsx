import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, ShieldCheck } from "lucide-react";
import { ReservationForm } from "@/components/ReservationForm";
import { GreekKeyDivider } from "@/components/GreekKeyDivider";
import { OUTLETS } from "@/lib/cafe-data";
import { PageEntrance } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Reserve a Table",
  description:
    "Request a table reservation at Out n Beyond Cafe & Bistro in Salt Lake (AJ Block, Sector II) or Dover Lane, Gariahat, Kolkata.",
};

export default function ReservationPage() {
  const flagship = OUTLETS[0];

  return (
    <PageEntrance>
      <div className="bg-plaster pt-28 sm:pt-36 pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl space-y-4 pb-10">
            <p className="text-xs uppercase tracking-[0.24em] font-semibold text-cobalt">
              Table Booking · Salt Lake &amp; Gariahat
            </p>
            <h1 className="font-display text-4xl sm:text-6xl text-navy font-normal tracking-[-0.02em] leading-[1.06]">
              Save your corner under the{" "}
              <em className="italic text-cobalt">cobalt arches.</em>
            </h1>
            <p className="text-sm sm:text-base text-slate-ink leading-relaxed">
              Submit your preferred date, time, and seating notes below — or
              message our verified Salt Lake phone number directly on WhatsApp.
            </p>
          </div>

          <GreekKeyDivider className="mb-12" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <ReservationForm />
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-hairline bg-mist">
                <Image
                  src="/images/interior-arched-mirrors.jpg"
                  alt="Curved navy velvet banquette seating under twin cobalt arched mirrors at Out n Beyond"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>

              <div className="bg-white border border-hairline p-6 space-y-4">
                <h2 className="font-display text-2xl text-navy font-normal">
                  Before You Arrive
                </h2>
                <ul className="space-y-3 text-sm text-slate-ink">
                  <li className="flex items-start gap-2.5">
                    <Clock className="h-4 w-4 text-cobalt shrink-0 mt-1" />
                    <span>
                      <strong className="text-navy">Salt Lake Hours:</strong>{" "}
                      Mon–Thu &amp; Sun 8:00 AM – 9:45 PM · Fri–Sat 8:00 AM – Midnight
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-cobalt shrink-0 mt-1" />
                    <span>{flagship.address}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="h-4 w-4 text-botanical shrink-0 mt-1" />
                    <span>
                      <strong className="text-navy">Honest Status Note:</strong>{" "}
                      Live table inventory is not connected to an external POS.
                      Submitting here saves your request for our team to confirm.
                    </span>
                  </li>
                </ul>
                <div className="pt-3 border-t border-hairline flex items-center justify-between text-xs uppercase tracking-[0.14em] font-semibold">
                  <Link href="/reservation/manage" className="text-cobalt hover:underline">
                    Owner Request Log →
                  </Link>
                  <Link href="/menu" className="text-slate-ink hover:text-navy">
                    Preview Menu
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </PageEntrance>
  );
}
