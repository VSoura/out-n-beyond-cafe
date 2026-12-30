import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CAFE_BRAND, OUTLETS } from "@/lib/cafe-data";
import { ContactForm } from "@/components/ContactForm";
import { GreekKeyDivider } from "@/components/GreekKeyDivider";
import { PageEntrance } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact & Directions",
  description:
    "Find Out n Beyond Cafe & Bistro at AJ-7, Sector II, Salt Lake, Kolkata (and Dover Lane, Gariahat). View Google Maps directions, hours, phone numbers, email, and send us a message.",
};

export default function ContactPage() {
  const flagship = OUTLETS[0];
  const gariahat = OUTLETS[1];

  return (
    <PageEntrance>
      <div className="bg-plaster pt-28 sm:pt-36 pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl space-y-4 pb-10">
            <p className="text-xs uppercase tracking-[0.24em] font-semibold text-cobalt">
              Find Us in Kolkata
            </p>
            <h1 className="font-display text-4xl sm:text-6xl text-navy font-normal tracking-[-0.02em] leading-[1.06]">
              Visit, call or <em className="italic text-cobalt">write to us.</em>
            </h1>
            <p className="text-sm sm:text-base text-slate-ink leading-relaxed">
              Reach our Salt Lake flagship or Dover Lane branch directly using
              the verified phone numbers, email, and map coordinates below.
            </p>
          </div>

          <GreekKeyDivider className="mb-12" />

          {/* Outlet Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
            {[flagship, gariahat].map((outlet) => (
              <div
                key={outlet.id}
                className="bg-white border border-hairline p-7 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] uppercase tracking-[0.18em] font-semibold text-cobalt">
                      {outlet.isFlagship ? "Flagship Outlet" : "South Kolkata Branch"}
                    </span>
                    <span className="text-xs font-semibold text-marigold-ink">
                      ★ {outlet.rating} ({outlet.reviewCount})
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl text-navy font-normal">
                    {outlet.name}
                  </h2>

                  <ul className="space-y-3 text-sm text-slate-ink">
                    <li className="flex items-start gap-3">
                      <MapPin className="h-4 w-4 text-cobalt shrink-0 mt-1" />
                      <span>{outlet.address}</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-cobalt shrink-0" />
                      <a
                        href={`tel:${outlet.phoneRaw}`}
                        className="font-semibold text-navy hover:text-cobalt"
                      >
                        {outlet.phone}
                      </a>
                    </li>
                    <li className="flex items-start gap-3">
                      <Clock className="h-4 w-4 text-cobalt shrink-0 mt-1" />
                      <div className="space-y-1">
                        {outlet.hours.map((h) => (
                          <p key={h.day}>
                            <span className="text-navy font-medium">{h.day}:</span>{" "}
                            {h.time}
                          </p>
                        ))}
                      </div>
                    </li>
                  </ul>
                  <p className="text-xs text-slate-ink/90 leading-relaxed pt-1">
                    {outlet.hoursNote}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-hairline">
                  <a
                    href={outlet.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-cobalt text-white px-5 py-3 text-xs uppercase tracking-[0.14em] font-semibold hover:bg-cobalt-deep transition-colors"
                  >
                    Get Directions
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={`https://wa.me/${outlet.phoneRaw}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-botanical text-botanical px-5 py-3 text-xs uppercase tracking-[0.14em] font-semibold hover:bg-botanical hover:text-white transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Direct Contact + Map + Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-mist border border-hairline p-6 space-y-4">
                <h2 className="font-display text-2xl text-navy font-normal">
                  Direct Channels
                </h2>
                <div className="space-y-3 text-sm">
                  <p className="flex items-center gap-3 text-slate-ink">
                    <Mail className="h-4 w-4 text-cobalt shrink-0" />
                    <a
                      href={`mailto:${CAFE_BRAND.email}`}
                      className="font-semibold text-navy hover:text-cobalt break-all"
                    >
                      {CAFE_BRAND.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-3 text-slate-ink">
                    <Phone className="h-4 w-4 text-cobalt shrink-0" />
                    <span>
                      Secondary listing:{" "}
                      <a
                        href="tel:916289992171"
                        className="font-semibold text-navy hover:text-cobalt"
                      >
                        {CAFE_BRAND.altPhone}
                      </a>
                    </span>
                  </p>
                  <p className="text-xs text-slate-ink leading-relaxed pt-2 border-t border-hairline">
                    <strong className="text-navy">Social Handle:</strong> Known on
                    Instagram and YouTube tags as{" "}
                    <span className="font-mono text-cobalt">@outnbeyondbyinsideout</span>{" "}
                    (no standalone verified Instagram/Facebook profile URL was
                    returned by public listings, so no unverified link is placed
                    here).
                  </p>
                </div>
              </div>

              {/* Embedded Google Map for Salt Lake coordinates */}
              <div className="border border-hairline bg-white overflow-hidden">
                <iframe
                  title="Google Maps location of Out n Beyond Cafe & Bistro, AJ-7, Salt Lake, Kolkata"
                  src={flagship.embedUrl}
                  width="100%"
                  height="340"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full block border-0"
                />
                <div className="px-4 py-3 border-t border-hairline flex items-center justify-between text-xs">
                  <span className="text-slate-ink">
                    22.5905° N, 88.4288° E · Sector II, Bidhannagar
                  </span>
                  <a
                    href={CAFE_BRAND.primaryGoogleShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cobalt font-semibold hover:underline inline-flex items-center gap-1"
                  >
                    Open Google Maps
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </PageEntrance>
  );
}
