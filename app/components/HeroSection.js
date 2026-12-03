"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarHeart, ChevronDown, HeartHandshake, Send } from "lucide-react";
import {
  buildWhatsAppVisitNotificationUrl,
  weddingData,
} from "@/data/weddingData";
import {
  AnimatedRings,
  FallingPetals,
  GoldenParticles,
  ParallaxBackdrop,
  RotatingMandala,
  StaggerText,
} from "@/components/animations/MotionPrimitives";
import { RoyalBadge, RoyalDivider } from "@/components/ui/RoyalOrnament";

export default function HeroSection() {
  const prefersReduced = useReducedMotion();
  const visitNotifyUrl = buildWhatsAppVisitNotificationUrl();

  return (
    <section
      id="hero"
      className="royal-maroon-surface relative flex min-h-[94vh] flex-col items-center justify-center overflow-hidden px-4 py-16 text-center text-ivory-white sm:min-h-screen sm:px-6 sm:py-24"
    >
      {/* Subtle Parallax Royal Palace Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-30">
        <ParallaxBackdrop offset={36} className="h-full w-full">
          <Image
            src={weddingData.hero.backdropImage}
            alt=""
            fill
            priority
            className="object-cover object-center"
          />
        </ParallaxBackdrop>
        <div className="absolute inset-0 bg-gradient-to-b from-royal-maroon-dark/80 via-royal-maroon/55 to-royal-maroon-dark/95" />
      </div>

      {/* Rotating Mandala Watermark */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <RotatingMandala
          size={640}
          duration={80}
          opacity={0.14}
          className="max-w-[95vw]"
        />
      </div>

      {/* Floating Petals & Golden Sparkles */}
      <FallingPetals variant="mixed" density="normal" />
      <GoldenParticles />

      {/* Outer Ornamental Arch Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[2rem] border border-champagne-gold/30 sm:inset-6 sm:rounded-[2.5rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-[1.8rem] border border-champagne-gold/15 sm:inset-8 sm:rounded-[2.2rem]"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <RoyalBadge light>
            <CalendarHeart className="h-3.5 w-3.5 text-champagne-gold" />
            <span>{weddingData.dates.shortRange}</span>
          </RoyalBadge>
        </motion.div>

        <div className="mt-6">
          <AnimatedRings />
        </div>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="mt-4 font-sans text-xs font-medium uppercase tracking-[0.3em] text-champagne-light/90"
        >
          Shubh Vivah
        </motion.p>

        <h1 className="gold-gradient-text mt-3 font-display text-4xl font-bold leading-tight tracking-wide drop-shadow-[0_6px_28px_rgba(0,0,0,0.5)] sm:text-6xl md:text-7xl">
          <StaggerText text={weddingData.hero.heading} delay={0.2} />
        </h1>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-4 font-serif text-xl italic text-ivory-white/95 sm:text-3xl"
        >
          {weddingData.hero.subtitle}
        </motion.p>

        <RoyalDivider light className="my-7" />

        {/* Quick Navigation CTAs */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="flex w-full max-w-md flex-col items-center justify-center gap-3 sm:max-w-xl sm:flex-row"
        >
          <a
            href="#events"
            className="gold-shimmer-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-sans text-sm font-semibold tracking-wide text-royal-maroon-dark shadow-lg transition hover:brightness-105 active:scale-95 sm:w-auto"
          >
            <span>Explore Celebrations</span>
          </a>

          <a
            href="#rsvp"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-champagne-gold/60 bg-royal-maroon-dark/60 px-6 py-3 font-sans text-sm font-semibold tracking-wide text-champagne-light backdrop-blur-sm transition hover:bg-royal-maroon hover:text-white active:scale-95 sm:w-auto"
          >
            <HeartHandshake className="h-4 w-4 text-champagne-gold" />
            <span>RSVP via WhatsApp</span>
          </a>
        </motion.div>

        {/* Honest Client-Side Guest Visit Notification Button */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-6"
        >
          <a
            href={visitNotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-champagne-gold/30 bg-black/25 px-4 py-2 text-xs text-champagne-light/90 transition hover:border-champagne-gold/65 hover:bg-black/40"
          >
            <Send className="h-3.5 w-3.5 text-champagne-gold" />
            <span>Tap to let the family know you opened the invite</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll Down Prompt */}
      <motion.a
        href="#invitation"
        aria-label="Scroll to Wedding Invitation"
        animate={prefersReduced ? undefined : { y: [0, 7, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-5 z-10 inline-flex flex-col items-center gap-1 text-[11px] uppercase tracking-[0.22em] text-champagne-light/75 transition hover:text-champagne-light"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4" />
      </motion.a>
    </section>
  );
}
