"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Copy, HeartHandshake, Send } from "lucide-react";
import {
  buildWhatsAppRsvpUrl,
  weddingData,
} from "@/data/weddingData";
import { RevealSection } from "@/components/animations/MotionPrimitives";
import {
  OrnamentalCorners,
  RoyalBadge,
  RoyalDivider,
} from "@/components/ui/RoyalOrnament";

export default function RSVPSection() {
  const prefersReduced = useReducedMotion();
  const [guestName, setGuestName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setError("Please enter your name before sending.");
      return;
    }

    setError("");
    const url = buildWhatsAppRsvpUrl({ guestName, message });
    setSubmittedUrl(url);

    try {
      window.open(url, "_blank", "noopener,noreferrer");
    } catch {
      // Fallback link rendered below if browser blocks popup
    }
  };

  const handleCopySummary = async () => {
    const text = [
      "Wedding RSVP – Rohit & Sadhana",
      `Name: ${guestName.trim()}`,
      message.trim() ? `Message: ${message.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="royal-maroon-surface relative overflow-hidden px-4 py-16 text-ivory-white sm:px-6 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-2xl">
        <RevealSection className="text-center">
          <RoyalBadge light>
            <HeartHandshake className="h-3.5 w-3.5 text-champagne-gold" />
            <span>Kindly Respond</span>
          </RoyalBadge>

          <h2 className="gold-gradient-text mt-5 font-display text-3xl font-bold tracking-wide sm:text-5xl">
            RSVP on WhatsApp
          </h2>

          <p className="mx-auto mt-3 max-w-xl font-serif text-lg italic text-ivory-white/85 sm:text-2xl">
            Send your wishes and RSVP directly on WhatsApp to{" "}
            {weddingData.whatsapp.phoneDisplay}.
          </p>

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
              {/* Guest Name */}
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

              {/* Optional Message */}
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

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                className="gold-shimmer-btn flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3 font-sans text-sm font-bold uppercase tracking-[0.14em] text-royal-maroon-dark shadow-md transition hover:brightness-105"
              >
                <Send className="h-4 w-4" />
                <span>Send RSVP via WhatsApp</span>
              </motion.button>

              {/* Direct Fallback Link & Copy Confirmation */}
              {submittedUrl && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border border-emerald-600/30 bg-emerald-50 p-4 text-center text-xs text-emerald-950"
                >
                  <p className="font-medium">
                    Ready to send! If WhatsApp didn&apos;t open automatically,
                    use the button below:
                  </p>
                  <div className="mt-3 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white transition hover:bg-emerald-800"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Open WhatsApp Chat</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-emerald-700/35 bg-white px-4 py-2 font-semibold text-emerald-900 transition hover:bg-emerald-100/60"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </form>
        </RevealSection>
      </div>
    </section>
  );
}
