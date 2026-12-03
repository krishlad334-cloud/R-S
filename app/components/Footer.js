"use client";

import { useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, Heart, MessageCircle, Share2 } from "lucide-react";
import {
  buildWhatsAppContactUrl,
  buildWhatsAppShareUrl,
  weddingData,
} from "@/data/weddingData";
import {
  RevealSection,
  RotatingMandala,
} from "@/components/animations/MotionPrimitives";
import {
  GoldCoupleHeading,
  RoyalDivider,
} from "@/components/ui/RoyalOrnament";

const emptySubscribe = () => () => {};

export default function Footer() {
  const prefersReduced = useReducedMotion();
  const {
    hero: { heading },
    dates: { shortRange },
    whatsapp: { phoneDisplay, fallbackWebsiteUrl },
  } = weddingData;

  const siteUrl = useSyncExternalStore(
    emptySubscribe,
    () => window.location.href.split("#")[0],
    () => fallbackWebsiteUrl
  );

  const contactUrl = buildWhatsAppContactUrl();
  const shareUrl = buildWhatsAppShareUrl(siteUrl);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <footer className="royal-maroon-surface relative overflow-hidden border-t border-champagne-gold/30 px-4 pt-14 pb-24 text-center text-ivory-white sm:px-6 sm:py-20">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15">
        <RotatingMandala size={340} duration={90} opacity={0.35} />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl">
        <RevealSection>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-champagne-gold">
            With Love &amp; Blessings
          </p>

          <h2 className="gold-gradient-text mt-3 font-display text-3xl font-bold tracking-wide sm:text-5xl">
            <GoldCoupleHeading text={heading} />
          </h2>

          <p className="mt-2 font-serif text-lg italic text-ivory-white/85 sm:text-xl">
            {shortRange}
          </p>

          <RoyalDivider light className="my-6" />

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full max-w-xs items-center justify-center gap-2 rounded-full border border-champagne-gold/45 bg-black/25 px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-champagne-light transition hover:border-champagne-light hover:bg-black/45 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              <span>WhatsApp: {phoneDisplay}</span>
            </a>

            <a
              href={shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full max-w-xs items-center justify-center gap-2 rounded-full border border-champagne-gold/45 bg-black/25 px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-champagne-light transition hover:border-champagne-light hover:bg-black/45 sm:w-auto"
            >
              <Share2 className="h-4 w-4 text-champagne-gold" />
              <span>Share Invitation</span>
            </a>

            <motion.button
              type="button"
              onClick={scrollToTop}
              whileTap={prefersReduced ? undefined : { scale: 0.95 }}
              className="inline-flex min-h-[44px] w-full max-w-xs cursor-pointer items-center justify-center gap-2 rounded-full border border-champagne-gold/45 bg-champagne-gold/15 px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-champagne-light transition hover:bg-champagne-gold/30 sm:w-auto"
            >
              <ArrowUp className="h-4 w-4" />
              <span>Back to Top</span>
            </motion.button>
          </div>

          <p className="mt-8 flex items-center justify-center gap-1.5 font-sans text-xs text-ivory-white/65">
            <span>Crafted with</span>
            <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
            <span>for Rohit &amp; Sadhana&apos;s Wedding Celebration</span>
          </p>
        </RevealSection>
      </div>
    </footer>
  );
}
