"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Compass,
  Crown,
  ExternalLink,
  MapPin,
  MessageCircle,
} from "lucide-react";
import {
  buildWhatsAppContactUrl,
  weddingData,
} from "@/data/weddingData";
import { RevealSection } from "@/components/animations/MotionPrimitives";
import {
  OrnamentalCorners,
  RoyalBadge,
  RoyalDivider,
} from "@/components/ui/RoyalOrnament";

export default function VenueSection() {
  const prefersReduced = useReducedMotion();
  const contactUrl = buildWhatsAppContactUrl();

  const venueList = [
    weddingData.venues.weddingPlot,
    weddingData.venues.bridesHome,
    weddingData.venues.mantriPooja,
  ];

  return (
    <section
      id="venue"
      className="silk-shimmer-bg relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <RevealSection className="text-center">
          <RoyalBadge>
            <Compass className="h-3.5 w-3.5 text-champagne-deep" />
            <span>Event Venues</span>
          </RoyalBadge>

          <h2 className="gold-gradient-dark-text mt-5 font-display text-3xl font-bold tracking-wide sm:text-5xl">
            Celebration Venues
          </h2>

          <p className="mx-auto mt-3 max-w-2xl font-serif text-lg italic text-ink-maroon/80 sm:text-xl">
            Separate locations for each celebration so every guest arrives at
            the right place with ease.
          </p>

          <RoyalDivider className="my-7" />
        </RevealSection>

        <div className="grid gap-6 md:grid-cols-3">
          {venueList.map((venue, idx) => (
            <RevealSection key={venue.id} delay={idx * 0.08} className="h-full">
              <motion.div
                whileHover={prefersReduced ? undefined : { y: -4 }}
                className={`relative flex h-full flex-col justify-between rounded-[2rem] p-6 text-center sm:p-7 ${
                  venue.isMainWeddingVenue
                    ? "royal-maroon-surface border-2 border-champagne-gold/70 text-ivory-white shadow-[0_22px_55px_-12px_rgba(52,5,15,0.55)]"
                    : "royal-card-surface text-ink-maroon"
                }`}
              >
                <OrnamentalCorners light={venue.isMainWeddingVenue} />

                <div>
                  <div
                    className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full border shadow ${
                      venue.isMainWeddingVenue
                        ? "border-champagne-gold/60 bg-champagne-gold/20 text-champagne-light"
                        : "border-champagne-gold/60 bg-royal-maroon text-champagne-light"
                    }`}
                  >
                    {venue.isMainWeddingVenue ? (
                      <Crown className="h-5 w-5" />
                    ) : (
                      <MapPin className="h-5 w-5" />
                    )}
                  </div>

                  <p
                    className={`mt-4 font-sans text-[11px] font-bold uppercase tracking-[0.18em] ${
                      venue.isMainWeddingVenue
                        ? "text-champagne-gold"
                        : "text-champagne-deep"
                    }`}
                  >
                    {venue.occasions}
                  </p>

                  <h3
                    className={`mt-2 font-display text-2xl font-bold ${
                      venue.isMainWeddingVenue
                        ? "gold-gradient-text"
                        : "text-royal-maroon"
                    }`}
                  >
                    {venue.name}
                  </h3>

                  <p
                    className={`mt-1.5 font-sans text-xs font-semibold ${
                      venue.isMainWeddingVenue
                        ? "text-ivory-white/80"
                        : "text-deep-red"
                    }`}
                  >
                    {venue.timingNote}
                  </p>

                  {venue.address ? (
                    <p
                      className={`mt-3 font-serif text-base leading-relaxed ${
                        venue.isMainWeddingVenue
                          ? "text-ivory-white/85"
                          : "text-ink-maroon/80"
                      }`}
                    >
                      {venue.address}
                    </p>
                  ) : (
                    <p
                      className={`mt-3 font-sans text-xs italic ${
                        venue.isMainWeddingVenue
                          ? "text-champagne-light/70"
                          : "text-ink-maroon/60"
                      }`}
                    >
                      Google Maps directions will be enabled once the exact
                      street address is updated.
                    </p>
                  )}
                </div>

                {venue.mapsUrl && (
                  <div className="mt-6">
                    <motion.a
                      href={venue.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                      className="gold-shimmer-btn inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-[0.14em] text-royal-maroon-dark shadow-md transition hover:brightness-105"
                    >
                      <MapPin className="h-4 w-4" />
                      <span>Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </motion.a>
                  </div>
                )}
              </motion.div>
            </RevealSection>
          ))}
        </div>

        {/* Direct Family Assistance CTA */}
        <RevealSection delay={0.2} className="mt-8 text-center">
          <motion.a
            href={contactUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-royal-maroon/30 bg-white/90 px-7 py-3 font-sans text-xs font-bold uppercase tracking-[0.16em] text-royal-maroon shadow-sm transition hover:border-royal-maroon/60 hover:bg-warm-beige/60"
          >
            <MessageCircle className="h-4 w-4 text-emerald-700" />
            <span>
              Ask Family for Directions ({weddingData.whatsapp.phoneDisplay})
            </span>
          </motion.a>
        </RevealSection>
      </div>
    </section>
  );
}
