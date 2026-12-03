"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Clock, MapPin } from "lucide-react";
import { weddingData } from "@/data/weddingData";
import { RevealSection } from "@/components/animations/MotionPrimitives";
import { RoyalBadge, RoyalDivider } from "@/components/ui/RoyalOrnament";

const emptySubscribe = () => () => {};

function getTimeRemaining(targetDate) {
  const diff = Math.max(0, targetDate.getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
    completed: diff === 0,
  };
}

function CountdownUnit({ label, value, prefersReduced }) {
  return (
    <div className="relative flex flex-col items-center justify-center rounded-2xl border border-champagne-gold/45 bg-royal-maroon-dark/70 px-3 py-5 shadow-[0_12px_35px_rgba(0,0,0,0.35)] backdrop-blur-md sm:px-6 sm:py-7">
      <div className="relative flex h-12 items-center justify-center overflow-hidden sm:h-16">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={prefersReduced ? false : { y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={prefersReduced ? undefined : { y: -18, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="gold-gradient-text font-display text-3xl font-bold tabular-nums sm:text-5xl"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-champagne-light/85 sm:text-xs">
        {label}
      </span>
    </div>
  );
}

export default function CountdownTimer() {
  const prefersReduced = useReducedMotion();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [nowTick, setNowTick] = useState(0);

  const {
    dates: { day2Label, countdownTargetISO },
    weddingVenue: { name: venueName },
  } = weddingData;

  useEffect(() => {
    const initialId = setTimeout(() => setNowTick(Date.now()), 0);
    const timer = setInterval(() => {
      setNowTick(Date.now());
    }, 1000);

    return () => {
      clearTimeout(initialId);
      clearInterval(timer);
    };
  }, []);

  const targetDate = new Date(countdownTargetISO);
  const isValidTarget = !Number.isNaN(targetDate.getTime());

  const timeLeft =
    mounted && isValidTarget && nowTick > 0
      ? getTimeRemaining(targetDate)
      : {
          days: "--",
          hours: "--",
          minutes: "--",
          seconds: "--",
          completed: false,
        };

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section
      id="countdown"
      className="royal-maroon-surface relative overflow-hidden px-4 py-16 text-center text-ivory-white sm:px-6 sm:py-22"
    >
      <div className="relative z-10 mx-auto max-w-4xl">
        <RevealSection>
          <RoyalBadge light>
            <Clock className="h-3.5 w-3.5 text-champagne-gold" />
            <span>Counting Down to Forever</span>
          </RoyalBadge>

          <h2 className="gold-gradient-text mt-5 font-display text-3xl font-bold tracking-wide sm:text-5xl">
            The Royal Celebration Awaits
          </h2>

          <p className="mt-3 font-serif text-lg italic text-ivory-white/90 sm:text-2xl">
            Wedding Ceremony: {day2Label} • 6:00 PM onwards
          </p>

          <p className="mt-1.5 inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-champagne-light/80">
            <MapPin className="h-3.5 w-3.5 text-champagne-gold" />
            <span>{venueName}</span>
          </p>

          <RoyalDivider light className="my-7" />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
            {units.map(({ label, value }) => (
              <CountdownUnit
                key={label}
                label={label}
                value={value}
                prefersReduced={prefersReduced}
              />
            ))}
          </div>

          {timeLeft.completed && (
            <p className="mt-6 font-serif text-xl italic text-champagne-light">
              The auspicious Wedding Ceremony celebrations have begun!
            </p>
          )}
        </RevealSection>
      </div>
    </section>
  );
}
