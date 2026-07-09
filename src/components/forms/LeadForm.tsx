"use client";

import { useState } from "react";
import { Send } from "lucide-react";

interface LeadFormProps {
  variant?: "contact" | "valuation" | "consultation";
  className?: string;
}

export function LeadForm({ variant = "contact", className = "" }: LeadFormProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={`rounded-2xl border border-gold/30 bg-gold/5 p-8 text-center ${className}`}>
        <p className="font-display text-xl font-bold text-navy">Thank you!</p>
        <p className="mt-2 text-muted">
          A Talvi advisor will follow up to begin the conversation.
        </p>
      </div>
    );
  }

  const isValuation = variant === "valuation";

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-2xl border border-border bg-white p-6 shadow-card md:p-8 ${className}`}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-xs font-medium text-muted">
            Full name <span className="text-gold">*</span>
          </label>
          <input
            id="name"
            name="name"
            required
            className="mt-1.5 h-11 w-full rounded-lg border border-border px-3 text-sm outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-xs font-medium text-muted">
            Email <span className="text-gold">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-1.5 h-11 w-full rounded-lg border border-border px-3 text-sm outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>
        <div>
          <label htmlFor="phone" className="text-xs font-medium text-muted">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="mt-1.5 h-11 w-full rounded-lg border border-border px-3 text-sm outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>
        {isValuation ? (
          <div>
            <label htmlFor="type" className="text-xs font-medium text-muted">
              Property type
            </label>
            <select
              id="type"
              name="propertyType"
              className="mt-1.5 h-11 w-full rounded-lg border border-border px-3 text-sm"
            >
              <option>Single-family home</option>
              <option>Condominium / Townhome</option>
              <option>Multifamily</option>
              <option>Commercial</option>
              <option>Land</option>
            </select>
          </div>
        ) : (
          <div>
            <label htmlFor="interest" className="text-xs font-medium text-muted">
              I&apos;m interested in
            </label>
            <select
              id="interest"
              name="interest"
              className="mt-1.5 h-11 w-full rounded-lg border border-border px-3 text-sm"
            >
              <option>Residential</option>
              <option>Commercial</option>
              <option>Investment properties</option>
              <option>General consultation</option>
            </select>
          </div>
        )}
      </div>

      {isValuation && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="address" className="text-xs font-medium text-muted">
              Property address <span className="text-gold">*</span>
            </label>
            <input
              id="address"
              name="address"
              required
              className="mt-1.5 h-11 w-full rounded-lg border border-border px-3 text-sm outline-none focus:ring-2 focus:ring-gold/40"
            />
          </div>
          <div>
            <label htmlFor="timeline" className="text-xs font-medium text-muted">
              Timeline
            </label>
            <input
              id="timeline"
              name="timeline"
              placeholder="0–3 months"
              className="mt-1.5 h-11 w-full rounded-lg border border-border px-3 text-sm outline-none focus:ring-2 focus:ring-gold/40"
            />
          </div>
        </div>
      )}

      <div className="mt-4">
        <label htmlFor="message" className="text-xs font-medium text-muted">
          {isValuation ? "Anything we should know?" : "How can we help?"}
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          className="mt-1.5 w-full rounded-lg border border-border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/40"
        />
      </div>

      <label className="mt-4 flex cursor-pointer items-start gap-3">
        <input type="checkbox" required className="mt-1 accent-gold" />
        <span className="text-xs leading-relaxed text-muted">
          I agree to receive calls, emails, and SMS from Talvi Realty regarding my
          inquiry. Message frequency varies. Reply STOP to opt out.
        </span>
      </label>

      <button
        type="submit"
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-navy text-sm font-semibold text-white transition-colors hover:bg-navy-light"
      >
        <Send className="h-4 w-4" />
        {isValuation ? "Request an Opinion of Value" : "Schedule a Consultation"}
      </button>
    </form>
  );
}
