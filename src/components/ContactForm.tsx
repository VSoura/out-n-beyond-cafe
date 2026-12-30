"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (name.trim().length < 2 || !email.includes("@") || message.trim().length < 10) {
      setError("Please fill in your name, a valid email, and a message of at least 10 characters.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          subject: subject.trim() || "General Inquiry",
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to send your inquiry right now.");
        return;
      }
      setSuccess(data.message);
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
    } catch {
      setError("Network error — please try emailing outnbeyondcafe@gmail.com directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-hairline p-6 sm:p-8 space-y-5"
      aria-labelledby="contact-form-title"
    >
      <div className="space-y-1 border-b border-hairline pb-4">
        <h2
          id="contact-form-title"
          className="font-display text-2xl sm:text-3xl text-navy font-normal"
        >
          Send a Message
        </h2>
        <p className="text-xs text-slate-ink">
          Private events, group celebrations, feedback, or general questions.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 bg-[#fdf4f6] border border-bougainvillea text-bougainvillea p-3.5 text-sm"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-2 bg-botanical/10 border border-botanical text-botanical p-3.5 text-sm"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{success}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="block text-xs uppercase tracking-[0.14em] font-semibold text-navy"
          >
            Name <span className="text-bougainvillea">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full min-h-[48px] px-3.5 py-2.5 text-base bg-plaster border border-hairline text-navy"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block text-xs uppercase tracking-[0.14em] font-semibold text-navy"
          >
            Email <span className="text-bougainvillea">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full min-h-[48px] px-3.5 py-2.5 text-base bg-plaster border border-hairline text-navy"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-phone"
            className="block text-xs uppercase tracking-[0.14em] font-semibold text-navy"
          >
            Phone (Optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full min-h-[48px] px-3.5 py-2.5 text-base bg-plaster border border-hairline text-navy"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-subject"
            className="block text-xs uppercase tracking-[0.14em] font-semibold text-navy"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            placeholder="Private event, feedback…"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full min-h-[48px] px-3.5 py-2.5 text-base bg-plaster border border-hairline text-navy"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block text-xs uppercase tracking-[0.14em] font-semibold text-navy"
        >
          Message <span className="text-bougainvillea">*</span>
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-3.5 py-3 text-base bg-plaster border border-hairline text-navy resize-y"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto min-h-[50px] bg-cobalt text-white px-8 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-cobalt-deep transition-colors disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
