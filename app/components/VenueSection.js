"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Crown,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
} from "lucide-react";
import {
  buildWhatsAppContactUrl,
  weddingData,
} from "@/data/weddingData";
import { RevealSection } from "@/components/animations/MotionPrimitives";
import {
  OrnamentalCorners,
  RoyalDivider,
} from "@/components/ui/RoyalOrnament";

export default function VenueSection() {
  const prefersReduced = useReducedMotion();
  const contactUrl = buildWhatsAppContactUrl();

  const {
    weddingVenue: {
      name,
      occasion,
      addressLine1,
      addressLine2,
      mapsUrl,
      embedUrl,
      directionsLabel,
    },
    whatsapp: { phoneDisplay },
  } = weddingData;

  return (
    <section
      id="venue"
      className="silk-shimmer-bg relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <RevealSection className="text-center">
          <h2 className="gold-gradient-dark-text font-display text-3xl font-bold tracking-wide sm:text-5xl">
            Wedding Venue &amp; Google Maps
          </h2>

          <p className="mt-3 font-serif text-lg italic text-ink-maroon/80 sm:text-xl">
            {occasion}
          </p>

          <RoyalDivider className="my-7" />
        </RevealSection>

        <RevealSection delay={0.08}>
          <div className="royal-card-surface relative overflow-hidden rounded-[2rem] p-6 sm:p-10">
            <OrnamentalCorners />

            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-champagne-gold/60 bg-royal-maroon text-champagne-light shadow-md">
                <Crown className="h-6 w-6" />
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-royal-maroon sm:text-4xl">
                {name}
              </h3>

              <p className="mt-2 break-words font-serif text-base text-ink-maroon/85 sm:text-xl">
                {addressLine1}
                <br />
                {addressLine2}
              </p>
            </div>

            {/* Embedded Interactive Google Maps Preview */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-champagne-gold/55 bg-warm-beige/40 shadow-inner sm:mt-7">
              <iframe
                src={embedUrl}
                title={`Google Maps location for ${name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-56 w-full border-0 sm:h-72 md:h-80 lg:h-96"
                allowFullScreen
              />
            </div>

            {/* Direct Clickable Google Maps & Family Contact Buttons */}
            <div className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <motion.a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                className="gold-shimmer-btn inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-7 py-3 font-sans text-xs font-bold uppercase tracking-[0.16em] text-royal-maroon-dark shadow-lg transition hover:brightness-105 sm:w-auto"
              >
                <Navigation className="h-4 w-4" />
                <span>{directionsLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </motion.a>

              <motion.a
                href={contactUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border border-royal-maroon/30 bg-white px-7 py-3 font-sans text-xs font-bold uppercase tracking-[0.16em] text-royal-maroon transition hover:border-royal-maroon/60 hover:bg-warm-beige/60 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-emerald-700" />
                <span>Contact Family ({phoneDisplay})</span>
              </motion.a>
            </div>

            <p className="mt-4 flex items-center justify-center gap-1.5 text-center font-sans text-xs text-ink-maroon/65">
              <MapPin className="h-3.5 w-3.5 text-champagne-deep" />
              <span>
                Tap &ldquo;{directionsLabel}&rdquo; to open GPS navigation in
                Google Maps.
              </span>
            </p>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
