"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles, Volume2, VolumeX } from "lucide-react";
import { weddingData } from "@/data/weddingData";
import {
  FallingPetals,
  GoldenParticles,
  RotatingMandala,
} from "@/components/animations/MotionPrimitives";
import {
  GoldCoupleHeading,
  OrnamentalCorners,
  RoyalDivider,
} from "@/components/ui/RoyalOrnament";

export default function OpeningAnimation({
  isOpen,
  onEnter,
  onStartMusicSync,
}) {
  const prefersReduced = useReducedMotion();
  const [gatesOpening, setGatesOpening] = useState(false);
  const [startMusicOnOpen, setStartMusicOnOpen] = useState(false);

  const handleOpenClick = () => {
    if (gatesOpening) return;
    if (startMusicOnOpen && onStartMusicSync) {
      onStartMusicSync();
    }
    setGatesOpening(true);
    const delay = prefersReduced ? 150 : 1050;
    setTimeout(() => {
      onEnter();
    }, delay);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="opening-curtain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.25 : 0.65, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-royal-maroon-dark"
          role="dialog"
          aria-modal="true"
          aria-label="Rohit and Sadhana Wedding Invitation Gate"
        >
          {/* Left & Right Royal Wedding Gates */}
          <motion.div
            initial={{ x: "0%" }}
            animate={{ x: gatesOpening ? "-102%" : "0%" }}
            transition={{
              duration: prefersReduced ? 0.2 : 1.05,
              ease: [0.77, 0, 0.175, 1],
            }}
            className="absolute inset-y-0 left-0 w-1/2 border-r-2 border-champagne-gold/60 bg-gradient-to-br from-[#520A19] via-[#3A0510] to-[#26030A] shadow-[8px_0_40px_rgba(0,0,0,0.65)]"
          >
            <div className="absolute inset-4 border border-champagne-gold/25 sm:inset-8" />
            <div className="absolute right-4 top-1/2 hidden -translate-y-1/2 sm:block">
              <div className="h-16 w-2 rounded-full bg-gradient-to-b from-champagne-light via-champagne-gold to-champagne-deep shadow-lg" />
            </div>
          </motion.div>

          <motion.div
            initial={{ x: "0%" }}
            animate={{ x: gatesOpening ? "102%" : "0%" }}
            transition={{
              duration: prefersReduced ? 0.2 : 1.05,
              ease: [0.77, 0, 0.175, 1],
            }}
            className="absolute inset-y-0 right-0 w-1/2 border-l-2 border-champagne-gold/60 bg-gradient-to-bl from-[#520A19] via-[#3A0510] to-[#26030A] shadow-[-8px_0_40px_rgba(0,0,0,0.65)]"
          >
            <div className="absolute inset-4 border border-champagne-gold/25 sm:inset-8" />
            <div className="absolute left-4 top-1/2 hidden -translate-y-1/2 sm:block">
              <div className="h-16 w-2 rounded-full bg-gradient-to-b from-champagne-light via-champagne-gold to-champagne-deep shadow-lg" />
            </div>
          </motion.div>

          {/* Ambient Petals, Golden Sparkles & Rotating Mandala */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <RotatingMandala
              size={520}
              duration={72}
              opacity={0.18}
              className="max-w-[92vw]"
            />
          </div>
          <FallingPetals variant="rose" density="normal" />
          <GoldenParticles />

          {/* Floral Corner Swag SVG Decorations */}
          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? false : { opacity: 0, y: -20 }}
            animate={{ opacity: 0.9, y: 0 }}
            transition={{ duration: 1 }}
            className="pointer-events-none absolute top-0 left-1/2 w-full max-w-2xl -translate-x-1/2 px-4"
          >
            <Image
              src="/decorations/royal-arch.svg"
              alt=""
              width={600}
              height={180}
              priority
              className="mx-auto w-full opacity-75"
            />
          </motion.div>

          {/* Center Royal Medallion Card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.92, y: 18 }}
            animate={
              gatesOpening
                ? { opacity: 0, scale: 1.06 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mx-4 w-full max-w-lg rounded-3xl border border-champagne-gold/50 bg-royal-maroon-dark/85 px-6 py-10 text-center shadow-[0_24px_80px_rgba(0,0,0,0.7)] backdrop-blur-md sm:px-10 sm:py-12"
          >
            <OrnamentalCorners light />

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-champagne-light/90 sm:text-xs"
            >
              {weddingData.openingScreen.eyebrow}
            </motion.p>

            <RoyalDivider light className="my-4" />

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.35, duration: 0.7 }}
              className="gold-gradient-text font-display text-3xl font-bold tracking-[0.12em] sm:text-5xl"
            >
              <GoldCoupleHeading text={weddingData.openingScreen.title} />
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-4 font-serif text-xl italic text-ivory-white/95 sm:text-2xl"
            >
              {weddingData.openingScreen.tagline}
            </motion.p>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65, duration: 0.6 }}
              className="mt-2 font-sans text-xs tracking-[0.2em] text-champagne-light/75 uppercase"
            >
              {weddingData.dates.shortRange}
            </motion.p>

            <div className="mt-8 flex flex-col items-center gap-4">
              <motion.button
                type="button"
                onClick={handleOpenClick}
                whileHover={prefersReduced ? undefined : { scale: 1.03 }}
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                disabled={gatesOpening}
                className="gold-shimmer-btn group relative inline-flex min-h-[52px] w-full max-w-xs cursor-pointer items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-display text-xs font-bold tracking-[0.18em] text-royal-maroon-dark shadow-[0_10px_35px_rgba(212,175,55,0.45)] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-light sm:text-sm"
              >
                <Sparkles className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:rotate-12" />
                <span>{weddingData.openingScreen.buttonLabel}</span>
              </motion.button>

              {/* Optional music choice inside user click gesture */}
              <button
                type="button"
                onClick={() => setStartMusicOnOpen((prev) => !prev)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-champagne-gold/30 bg-royal-maroon/60 px-4 py-1.5 text-xs text-champagne-light/90 transition hover:border-champagne-gold/60 hover:bg-royal-maroon"
              >
                {startMusicOnOpen ? (
                  <Volume2 className="h-3.5 w-3.5 text-champagne-gold" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5 text-champagne-light/65" />
                )}
                <span>
                  {startMusicOnOpen
                    ? `Playing ${weddingData.music.songTitle} when opened`
                    : `Optional: Play ${weddingData.music.songTitle} on open`}
                </span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
