"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Send } from "lucide-react";
import { buildWhatsAppRsvpUrl } from "@/data/weddingData";
import { RevealSection } from "@/components/animations/MotionPrimitives";
import {
  OrnamentalCorners,
  RoyalDivider,
} from "@/components/ui/RoyalOrnament";

export default function RSVPSection() {
  const prefersReduced = useReducedMotion();
  const [guestName, setGuestName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setError("Please enter your name before sending.");
      return;
    }

    setError("");
    const url = buildWhatsAppRsvpUrl({ guestName, message });
    window.location.href = url;
  };

  return (
    <section
      id="rsvp"
      className="royal-maroon-surface relative overflow-hidden px-4 py-16 text-ivory-white sm:px-6 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-2xl">
        <RevealSection className="text-center">
          <h2 className="gold-gradient-text font-display text-3xl font-bold tracking-wide sm:text-5xl">
            RSVP &amp; Wishes
          </h2>

          <RoyalDivider light className="my-7" />
        </RevealSection>

        <RevealSection delay={0.1}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="royal-card-surface relative rounded-3xl p-6 text-ink-maroon sm:p-9"
          >
            <OrnamentalCorners />

            <div className="space-y-5">
              <div>
                <label
                  htmlFor="rsvp-guest-name"
                  className="block font-sans text-sm font-semibold text-royal-maroon"
                >
                  Your Name <span className="text-deep-red">*</span>
                </label>
                <input
                  id="rsvp-guest-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Enter your name"
                  className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 font-sans text-base text-ink-maroon placeholder:text-stone-400 focus:border-royal-maroon focus:outline-none focus:ring-2 focus:ring-champagne-gold/40"
                />
                {error && (
                  <p role="alert" className="mt-1.5 text-xs font-semibold text-deep-red">
                    {error}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="rsvp-message"
                  className="block font-sans text-sm font-semibold text-royal-maroon"
                >
                  Message for the Couple{" "}
                  <span className="font-normal text-ink-maroon/60">(Optional)</span>
                </label>
                <textarea
                  id="rsvp-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your blessings or message for Rohit & Sadhana..."
                  className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 font-sans text-base text-ink-maroon placeholder:text-stone-400 focus:border-royal-maroon focus:outline-none focus:ring-2 focus:ring-champagne-gold/40"
                />
              </div>

              <motion.button
                type="submit"
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                className="gold-shimmer-btn flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3 font-sans text-sm font-bold uppercase tracking-[0.14em] text-royal-maroon-dark shadow-md transition hover:brightness-105"
              >
                <Send className="h-4 w-4" />
                <span>Send Wishes via WhatsApp</span>
              </motion.button>
            </div>
          </form>
        </RevealSection>
      </div>
    </section>
  );
}
