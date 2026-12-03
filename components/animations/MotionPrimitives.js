"use client";

import Image from "next/image";
import { useMemo, useRef, useSyncExternalStore } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

const emptySubscribe = () => () => {};

function subscribeResize(callback) {
  window.addEventListener("resize", callback, { passive: true });
  return () => window.removeEventListener("resize", callback);
}

/**
 * Scroll-triggered section reveal that respects reduced-motion accessibility
 * and ensures tall mobile blocks always trigger cleanly.
 */
export function RevealSection({
  children,
  className = "",
  delay = 0,
  yOffset = 28,
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered text / word entrance animation.
 */
export function StaggerText({ text, className = "", delay = 0 }) {
  const prefersReduced = useReducedMotion();
  const words = useMemo(() => text.split(" "), [text]);

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.06,
            delayChildren: delay,
          },
        },
      }}
      className={`inline-flex flex-wrap justify-center gap-x-[0.28em] ${className}`}
    >
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          variants={{
            hidden: { opacity: 0, y: 14 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          style={
            word.includes("❤️")
              ? { WebkitTextFillColor: "#E11D48", color: "#E11D48" }
              : undefined
          }
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}

/**
 * Slow rotating royal mandala ornament with optional subtle scroll parallax.
 */
export function RotatingMandala({
  className = "",
  size = 320,
  duration = 60,
  opacity = 0.16,
  reverse = false,
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      style={{ width: size, height: size, opacity }}
      animate={
        prefersReduced
          ? undefined
          : {
              rotate: reverse ? -360 : 360,
            }
      }
      transition={
        prefersReduced
          ? undefined
          : {
              duration,
              repeat: Infinity,
              ease: "linear",
            }
      }
      className={`pointer-events-none select-none ${className}`}
    >
      <Image
        src="/decorations/mandala.svg"
        alt=""
        width={size}
        height={size}
        className="h-full w-full object-contain"
      />
    </motion.div>
  );
}

/**
 * Animated intertwined wedding rings with diamond glint.
 */
export function AnimatedRings({ className = "" }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={`relative inline-flex items-center justify-center ${className}`}
      initial={prefersReduced ? false : { opacity: 0, scale: 0.84 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : {
                y: [0, -5, 0],
                rotate: [-1.5, 1.5, -1.5],
              }
        }
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative"
      >
        <Image
          src="/decorations/wedding-rings.svg"
          alt="Intertwined gold wedding rings"
          width={96}
          height={96}
          className="h-20 w-20 sm:h-24 sm:w-24 drop-shadow-[0_6px_18px_rgba(212,175,55,0.45)]"
        />
        {!prefersReduced && (
          <motion.span
            aria-hidden="true"
            animate={{ opacity: [0.2, 1, 0.2], scale: [0.75, 1.2, 0.75] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-3 top-2 h-2.5 w-2.5 rounded-full bg-champagne-light blur-[1px]"
          />
        )}
      </motion.div>
    </motion.div>
  );
}

/**
 * Mobile-optimized falling petals (rose & marigold) rendered only on client
 * with deterministic seeds and reduced particle count on small screens.
 */
const PETAL_PRESETS = [
  { left: 6, delay: 0, duration: 11, size: 14, drift: 26, rotate: 180 },
  { left: 15, delay: 2.1, duration: 13, size: 16, drift: -22, rotate: -220 },
  { left: 24, delay: 4.5, duration: 10.5, size: 12, drift: 18, rotate: 150 },
  { left: 34, delay: 1.2, duration: 12.5, size: 15, drift: -28, rotate: 240 },
  { left: 45, delay: 3.4, duration: 11.8, size: 13, drift: 20, rotate: -190 },
  { left: 56, delay: 0.7, duration: 13.5, size: 16, drift: -16, rotate: 200 },
  { left: 67, delay: 2.8, duration: 10.8, size: 14, drift: 24, rotate: -170 },
  { left: 77, delay: 5.1, duration: 12.2, size: 12, drift: -20, rotate: 210 },
  { left: 86, delay: 1.7, duration: 11.4, size: 15, drift: 18, rotate: -230 },
  { left: 94, delay: 3.9, duration: 12.9, size: 13, drift: -24, rotate: 165 },
];

export function FallingPetals({
  variant = "rose",
  density = "normal",
  className = "",
}) {
  const prefersReduced = useReducedMotion();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isCompact = useSyncExternalStore(
    subscribeResize,
    () => window.innerWidth < 640,
    () => false
  );

  if (!mounted || prefersReduced) return null;

  const limit = isCompact
    ? density === "light"
      ? 4
      : 6
    : density === "light"
      ? 6
      : 10;

  const activePetals = PETAL_PRESETS.slice(0, limit);

  const colorMap = {
    rose: "from-rose-600/80 via-red-800/80 to-rose-950/75",
    marigold: "from-amber-400/90 via-orange-500/85 to-amber-600/85",
    mixed: "",
  };

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {activePetals.map((p, idx) => {
        const gradient =
          variant === "mixed"
            ? idx % 2 === 0
              ? colorMap.rose
              : colorMap.marigold
            : colorMap[variant] || colorMap.rose;

        return (
          <motion.span
            key={idx}
            initial={{
              y: -36,
              x: 0,
              rotate: 0,
              opacity: 0,
            }}
            animate={{
              y: ["0vh", "105vh"],
              x: [0, p.drift, -p.drift * 0.6, p.drift * 0.4],
              rotate: [0, p.rotate, p.rotate * 1.8],
              opacity: [0, 0.85, 0.8, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              left: `${p.left}%`,
              width: p.size,
              height: p.size * 1.25,
            }}
            className={`absolute -top-6 rounded-tl-[75%] rounded-br-[75%] rounded-tr-[15%] rounded-bl-[35%] bg-gradient-to-br ${gradient} shadow-sm`}
          />
        );
      })}
    </div>
  );
}

/**
 * Floating golden sparkle particles.
 */
const SPARKLE_PRESETS = [
  { left: 10, top: 20, size: 4, delay: 0.2, duration: 4.2 },
  { left: 22, top: 68, size: 5, delay: 1.4, duration: 5.1 },
  { left: 36, top: 32, size: 3, delay: 0.8, duration: 3.9 },
  { left: 49, top: 82, size: 4, delay: 2.1, duration: 4.8 },
  { left: 61, top: 24, size: 5, delay: 0.5, duration: 5.4 },
  { left: 74, top: 58, size: 3, delay: 1.9, duration: 4.1 },
  { left: 85, top: 18, size: 4, delay: 1.1, duration: 4.7 },
  { left: 91, top: 74, size: 5, delay: 2.5, duration: 5.2 },
];

export function GoldenParticles({ className = "" }) {
  const prefersReduced = useReducedMotion();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted || prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {SPARKLE_PRESETS.map((s, idx) => (
        <motion.span
          key={idx}
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
          }}
          animate={{
            y: [0, -22, 0],
            opacity: [0.15, 0.95, 0.15],
            scale: [0.8, 1.4, 0.8],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute rounded-full bg-champagne-light shadow-[0_0_10px_rgba(246,228,173,0.9)]"
        />
      ))}
    </div>
  );
}

/**
 * Scroll-linked vertical parallax container for decorative backdrops.
 */
export function ParallaxBackdrop({
  children,
  offset = 45,
  className = "",
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        style={prefersReduced ? undefined : { y }}
        className="relative h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
