import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { OwnerReservationsTable } from "@/components/OwnerReservationsTable";
import { GreekKeyDivider } from "@/components/GreekKeyDivider";
import { PageEntrance } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Owner Reservation Log",
  description:
    "View and manage incoming table reservation requests for Out n Beyond Cafe & Bistro.",
};

export default function ManageReservationsPage() {
  return (
    <PageEntrance>
      <div className="bg-plaster pt-28 sm:pt-36 pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="space-y-4 pb-10">
            <Link
              href="/reservation"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-cobalt hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Booking Form
            </Link>
            <h1 className="font-display text-4xl sm:text-5xl text-navy font-normal tracking-[-0.02em]">
              Reservation Requests Log
            </h1>
            <p className="text-sm text-slate-ink max-w-2xl leading-relaxed">
              This owner portal displays real requests saved through{" "}
              <code className="font-mono text-xs bg-mist px-1.5 py-0.5 text-navy">
                /api/reservations
              </code>
              . Update request statuses as your team confirms tables by phone or
              WhatsApp.
            </p>
          </div>

          <GreekKeyDivider className="mb-10" />

          <OwnerReservationsTable />
        </div>
      </div>
    </PageEntrance>
  );
}
