"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Calendar,
  Clock,
  Users,
  Phone,
} from "lucide-react";
import { CAFE_BRAND, OUTLETS } from "@/lib/cafe-data";
import type { ReservationRecord } from "@/lib/storage";

const TIME_SLOTS = [
  "08:30 AM",
  "09:30 AM",
  "10:30 AM",
  "11:30 AM",
  "12:30 PM",
  "01:30 PM",
  "02:30 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
  "08:00 PM",
  "09:00 PM",
  "10:00 PM",
];

function getTodayKolkataISO(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

type FieldErrors = Record<string, string[] | undefined>;

export function ReservationForm() {
  const minDate = useMemo(() => getTodayKolkataISO(), []);
  const formRef = useRef<HTMLFormElement>(null);

  const [outlet, setOutlet] = useState<"salt-lake" | "gariahat">("salt-lake");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState(minDate);
  const [time, setTime] = useState("07:00 PM");
  const [guests, setGuests] = useState("2");
  const [specialRequests, setSpecialRequests] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ReservationRecord | null>(null);

  const selectedOutlet = OUTLETS.find((o) => o.id === outlet) ?? OUTLETS[0];

  const clearFieldError = (field: string) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (formError) setFormError(null);
  };

  const whatsappUrl = useMemo(() => {
    const label = selectedOutlet.neighborhood;
    const text = `Hello Out n Beyond (${label}), I would like to request a table reservation.\n\nName: ${name || "(Your Name)"}\nGuests: ${guests}\nDate: ${date}\nTime: ${time}\nPhone: ${phone || "(Your Phone)"}${
      specialRequests ? `\nNotes: ${specialRequests}` : ""
    }${confirmed ? `\nReference: ${confirmed.confirmationCode}` : ""}`;
    return `https://wa.me/${selectedOutlet.phoneRaw}?text=${encodeURIComponent(text)}`;
  }, [selectedOutlet, name, guests, date, time, phone, specialRequests, confirmed]);

  const validateClient = (): FieldErrors => {
    const errors: FieldErrors = {};
    if (name.trim().length < 2) {
      errors.name = ["Please enter your full name (at least 2 characters)."];
    }
    if (!/^[+\d][\d\s\-()]{7,18}$/.test(phone.trim())) {
      errors.phone = ["Please enter a valid contact number (e.g. +91 98765 43210)."];
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = ["Please enter an email address in the format you@example.com."];
    }
    if (!date || date < minDate) {
      errors.date = ["Please choose today or a future date."];
    }
    if (!time) {
      errors.time = ["Please select a preferred dining time."];
    }
    const g = Number(guests);
    if (!Number.isInteger(g) || g < 1 || g > 20) {
      errors.guests = ["Party size must be between 1 and 20 guests."];
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      const firstKey = Object.keys(clientErrors)[0];
      const target = formRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`);
      target?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          outlet,
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          date,
          time,
          guests: Number(guests),
          specialRequests: specialRequests.trim() || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
          const firstKey = Object.keys(data.fieldErrors)[0];
          const target = formRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`);
          target?.focus();
        } else {
          setFormError(data.error || "Unable to save your request. Please try again.");
        }
        return;
      }

      setConfirmed(data.reservation);
      setFieldErrors({});
    } catch {
      setFormError(
        "A network error prevented saving your request. Please try again or reach us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmed) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white border-2 border-cobalt p-8 sm:p-10 space-y-6"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2 className="h-8 w-8 text-botanical shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-marigold-ink">
              Request Saved · Pending Café Confirmation
            </p>
            <h2 className="font-display text-3xl text-navy font-normal">
              Thank you, {confirmed.name}.
            </h2>
            <p className="text-sm text-slate-ink leading-relaxed">
              Your table request has been saved securely in our reservation log
              with reference{" "}
              <strong className="font-mono text-cobalt bg-cobalt-soft px-2 py-0.5">
                {confirmed.confirmationCode}
              </strong>
              . Because live real-time seating availability is not connected to
              an external booking engine, our team will confirm your table
              directly by phone or WhatsApp.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-mist border border-hairline p-5 text-sm">
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-slate-ink">
              Outlet
            </dt>
            <dd className="font-semibold text-navy mt-0.5">
              {OUTLETS.find((o) => o.id === confirmed.outlet)?.name}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-slate-ink">
              Date &amp; Time
            </dt>
            <dd className="font-semibold text-navy mt-0.5">
              {confirmed.date} · {confirmed.time}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-slate-ink">
              Guests
            </dt>
            <dd className="font-semibold text-navy mt-0.5">
              {confirmed.guests} {confirmed.guests === 1 ? "Guest" : "Guests"}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-slate-ink">
              Contact
            </dt>
            <dd className="font-semibold text-navy mt-0.5">
              {confirmed.phone} · {confirmed.email}
            </dd>
          </div>
          {confirmed.specialRequests && (
            <div className="sm:col-span-2">
              <dt className="text-[11px] uppercase tracking-[0.14em] text-slate-ink">
                Special Requests
              </dt>
              <dd className="text-navy mt-0.5">{confirmed.specialRequests}</dd>
            </div>
          )}
        </dl>

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-botanical text-white px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold hover:opacity-95 transition-opacity"
          >
            <MessageCircle className="h-4 w-4" />
            Fast-Track via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setConfirmed(null);
              setSpecialRequests("");
            }}
            className="inline-flex items-center justify-center border border-navy text-navy px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold hover:bg-navy hover:text-white transition-colors"
          >
            Submit Another Request
          </button>
          <Link
            href="/reservation/manage"
            className="inline-flex items-center justify-center text-xs uppercase tracking-[0.14em] font-semibold text-cobalt px-4 py-3.5 hover:underline"
          >
            View Saved Request Log →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-hairline p-6 sm:p-10 space-y-6"
      aria-labelledby="reservation-form-heading"
    >
      <div className="border-b border-hairline pb-5 space-y-1">
        <h2
          id="reservation-form-heading"
          className="font-display text-2xl sm:text-3xl text-navy font-normal"
        >
          Request a Table
        </h2>
        <p className="text-xs text-slate-ink leading-relaxed">
          All requests are saved server-side to our café booking log and marked{" "}
          <strong className="text-navy">Pending Confirmation</strong> until our
          host confirms seating.
        </p>
      </div>

      {formError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 bg-[#fdf4f6] border border-bougainvillea text-bougainvillea p-4 text-sm"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{formError}</span>
        </div>
      )}

      {/* Outlet Selector (radio group for 2 options per Modern Web Guidance) */}
      <fieldset className="space-y-2.5">
        <legend className="text-xs uppercase tracking-[0.14em] font-semibold text-navy">
          Select Location <span className="text-bougainvillea">*</span>
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {OUTLETS.map((o) => {
            const active = outlet === o.id;
            return (
              <label
                key={o.id}
                className={`flex items-start gap-3 p-4 border cursor-pointer transition-colors ${
                  active
                    ? "border-cobalt bg-cobalt-soft/50"
                    : "border-hairline bg-plaster hover:border-cobalt/50"
                }`}
              >
                <input
                  type="radio"
                  name="outlet"
                  value={o.id}
                  checked={active}
                  onChange={() => setOutlet(o.id as "salt-lake" | "gariahat")}
                  className="mt-1 accent-cobalt h-4 w-4 shrink-0"
                />
                <span className="text-sm leading-snug">
                  <strong className="block text-navy font-semibold">
                    {o.id === "salt-lake" ? "Salt Lake (Flagship)" : "Gariahat Branch"}
                  </strong>
                  <span className="text-xs text-slate-ink">{o.neighborhood}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Name + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label
            htmlFor="res-name"
            className="block text-xs uppercase tracking-[0.14em] font-semibold text-navy"
          >
            Full Name <span className="text-bougainvillea">*</span>
          </label>
          <input
            id="res-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearFieldError("name");
            }}
            aria-invalid={!!fieldErrors.name}
            aria-describedby={fieldErrors.name ? "res-name-err" : undefined}
            placeholder="Your full name"
            className="w-full min-h-[48px] px-3.5 py-2.5 text-base bg-plaster border border-hairline text-navy"
          />
          {fieldErrors.name && (
            <p id="res-name-err" className="text-xs text-bougainvillea flex items-center gap-1">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {fieldErrors.name[0]}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="res-phone"
            className="block text-xs uppercase tracking-[0.14em] font-semibold text-navy"
          >
            Phone Number <span className="text-bougainvillea">*</span>
          </label>
          <input
            id="res-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearFieldError("phone");
            }}
            aria-invalid={!!fieldErrors.phone}
            aria-describedby={fieldErrors.phone ? "res-phone-err" : undefined}
            placeholder="+91 98765 43210"
            className="w-full min-h-[48px] px-3.5 py-2.5 text-base bg-plaster border border-hairline text-navy"
          />
          {fieldErrors.phone && (
            <p id="res-phone-err" className="text-xs text-bougainvillea flex items-center gap-1">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {fieldErrors.phone[0]}
            </p>
          )}
        </div>
      </div>

      {/* Email */}
      <div className="space-y-1.5">
        <label
          htmlFor="res-email"
          className="block text-xs uppercase tracking-[0.14em] font-semibold text-navy"
        >
          Email Address <span className="text-bougainvillea">*</span>
        </label>
        <input
          id="res-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            clearFieldError("email");
          }}
          aria-invalid={!!fieldErrors.email}
          aria-describedby={fieldErrors.email ? "res-email-err" : "res-email-hint"}
          placeholder="you@example.com"
          className="w-full min-h-[48px] px-3.5 py-2.5 text-base bg-plaster border border-hairline text-navy"
        />
        <span id="res-email-hint" className="block text-[11px] text-slate-ink">
          We’ll only use this to follow up on your table request.
        </span>
        {fieldErrors.email && (
          <p id="res-email-err" className="text-xs text-bougainvillea flex items-center gap-1">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            {fieldErrors.email[0]}
          </p>
        )}
      </div>

      {/* Date, Time, Guests */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="space-y-1.5">
          <label
            htmlFor="res-date"
            className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-navy"
          >
            <Calendar className="h-3.5 w-3.5 text-cobalt" />
            Date <span className="text-bougainvillea">*</span>
          </label>
          <input
            id="res-date"
            name="date"
            type="date"
            required
            min={minDate}
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              clearFieldError("date");
            }}
            aria-invalid={!!fieldErrors.date}
            aria-describedby={fieldErrors.date ? "res-date-err" : undefined}
            className="w-full min-h-[48px] px-3.5 py-2.5 text-base bg-plaster border border-hairline text-navy"
          />
          {fieldErrors.date && (
            <p id="res-date-err" className="text-xs text-bougainvillea flex items-center gap-1">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {fieldErrors.date[0]}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="res-time"
            className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-navy"
          >
            <Clock className="h-3.5 w-3.5 text-cobalt" />
            Time <span className="text-bougainvillea">*</span>
          </label>
          <select
            id="res-time"
            name="time"
            required
            value={time}
            onChange={(e) => {
              setTime(e.target.value);
              clearFieldError("time");
            }}
            className="w-full min-h-[48px] px-3.5 py-2.5 text-base bg-plaster border border-hairline text-navy"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="res-guests"
            className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-navy"
          >
            <Users className="h-3.5 w-3.5 text-cobalt" />
            Guests <span className="text-bougainvillea">*</span>
          </label>
          <select
            id="res-guests"
            name="guests"
            required
            value={guests}
            onChange={(e) => {
              setGuests(e.target.value);
              clearFieldError("guests");
            }}
            className="w-full min-h-[48px] px-3.5 py-2.5 text-base bg-plaster border border-hairline text-navy"
          >
            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={String(n)}>
                {n} {n === 1 ? "Guest" : "Guests"}
              </option>
            ))}
          </select>
          {fieldErrors.guests && (
            <p className="text-xs text-bougainvillea">{fieldErrors.guests[0]}</p>
          )}
        </div>
      </div>

      {/* Special Requests */}
      <div className="space-y-1.5">
        <label
          htmlFor="res-notes"
          className="block text-xs uppercase tracking-[0.14em] font-semibold text-navy"
        >
          Special Requests (Optional)
        </label>
        <textarea
          id="res-notes"
          name="specialRequests"
          rows={3}
          maxLength={500}
          value={specialRequests}
          onChange={(e) => setSpecialRequests(e.target.value)}
          placeholder="Birthday table under the Santorini arches, baby stroller space, dietary notes…"
          className="w-full px-3.5 py-3 text-base bg-plaster border border-hairline text-navy resize-y"
        />
      </div>

      {/* Actions */}
      <div className="pt-2 flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 min-h-[52px] bg-cobalt text-white px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-cobalt-deep transition-colors disabled:opacity-60"
        >
          {submitting ? "Saving Request…" : "Confirm Reservation Request"}
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[52px] border border-botanical text-botanical px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold hover:bg-botanical hover:text-white transition-colors"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp Alternative
        </a>
      </div>

      <p className="text-xs text-slate-ink flex items-center gap-2 pt-1">
        <Phone className="h-3.5 w-3.5 text-cobalt shrink-0" />
        For same-hour seating or parties over 12, call{" "}
        <a
          href={`tel:${CAFE_BRAND.whatsappNumber}`}
          className="font-semibold text-navy hover:text-cobalt"
        >
          +91 92305 54936
        </a>.
      </p>
    </form>
  );
}
