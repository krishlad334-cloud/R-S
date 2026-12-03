"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Calendar,
  Clock,
  Crown,
  Disc3,
  ExternalLink,
  Flame,
  Flower2,
  MapPin,
  Sun,
} from "lucide-react";
import { weddingData } from "@/data/weddingData";
import {
  FallingPetals,
  GoldenParticles,
  RevealSection,
  RotatingMandala,
} from "@/components/animations/MotionPrimitives";
import {
  OrnamentalCorners,
  RoyalDivider,
} from "@/components/ui/RoyalOrnament";

function MarigoldHaldiDecoration() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 48"
      className="h-10 w-40 opacity-95"
      fill="none"
    >
      <path
        d="M20 18 Q55 34 90 26 Q125 34 160 18"
        stroke="#15803D"
        strokeWidth="2.2"
        fill="none"
        opacity="0.75"
      />
      {[20, 54, 90, 126, 160].map((cx, i) => (
        <g key={cx} transform={`translate(${cx}, ${i === 2 ? 27 : 18})`}>
          <circle
            r={i === 2 ? 14 : 11}
            fill={i % 2 === 0 ? "#F59E0B" : "#FBBF24"}
          />
          <circle
            r={i === 2 ? 9 : 7}
            fill="#FEF08A"
            stroke="#D97706"
            strokeWidth="1.2"
          />
          <circle r="3" fill="#B45309" />
        </g>
      ))}
    </svg>
  );
}

function HennaDecoration({ prefersReduced }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      animate={prefersReduced ? undefined : { rotate: 360 }}
      transition={
        prefersReduced
          ? undefined
          : { duration: 48, repeat: Infinity, ease: "linear" }
      }
      className="h-20 w-20 opacity-85"
      fill="none"
    >
      <circle
        cx="60"
        cy="60"
        r="50"
        stroke="#F6E4AD"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      <circle cx="60" cy="60" r="34" stroke="#D4AF37" strokeWidth="1.2" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <path
          key={deg}
          d="M60 12 C68 26 68 38 60 48 C52 38 52 26 60 12 Z"
          stroke="#F6E4AD"
          strokeWidth="1.2"
          transform={`rotate(${deg} 60 60)`}
        />
      ))}
      <circle cx="60" cy="60" r="8" fill="#D4AF37" opacity="0.8" />
    </motion.svg>
  );
}

function EqualizerBars({ prefersReduced }) {
  const heights = [18, 34, 24, 42, 28, 38, 20];
  return (
    <div aria-hidden="true" className="flex h-12 items-end gap-1.5">
      {heights.map((h, idx) => (
        <motion.span
          key={idx}
          animate={
            prefersReduced
              ? { height: h }
              : { height: [10, h, 14, h * 0.8, 12] }
          }
          transition={{
            duration: 1.05 + idx * 0.12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-1.5 rounded-full bg-gradient-to-t from-fuchsia-500 via-amber-300 to-cyan-300 shadow-[0_0_12px_rgba(232,121,249,0.8)]"
        />
      ))}
    </div>
  );
}

function PoojaKalashDecoration() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 76"
      className="h-16 w-28 opacity-95"
      fill="none"
    >
      <circle
        cx="60"
        cy="38"
        r="30"
        stroke="#EA580C"
        strokeWidth="1"
        strokeDasharray="3 3"
        opacity="0.55"
      />
      <path
        d="M46 42 C42 48 44 62 60 62 C76 62 78 48 74 42 Z"
        fill="#F59E0B"
        fillOpacity="0.28"
        stroke="#B45309"
        strokeWidth="1.6"
      />
      <path
        d="M49 36 H71 L68 42 H52 Z"
        fill="#FBBF24"
        fillOpacity="0.35"
        stroke="#B45309"
        strokeWidth="1.4"
      />
      <path
        d="M52 36 C45 27 42 25 46 21 C50 24 54 29 56 36"
        stroke="#15803D"
        strokeWidth="1.4"
        fill="#22C55E"
        fillOpacity="0.25"
      />
      <path
        d="M68 36 C75 27 78 25 74 21 C70 24 66 29 64 36"
        stroke="#15803D"
        strokeWidth="1.4"
        fill="#22C55E"
        fillOpacity="0.25"
      />
      <circle cx="60" cy="28" r="8" fill="#EA580C" fillOpacity="0.7" />
    </svg>
  );
}

function MandapArchDecoration() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 104"
      className="h-24 w-48 opacity-95"
      fill="none"
    >
      <path
        d="M18 96 V44 C18 27 48 27 68 16 C82 8 92 4 100 2 C108 4 118 8 132 16 C152 27 182 27 182 44 V96"
        stroke="#F6E4AD"
        strokeWidth="2.2"
      />
      <path
        d="M32 96 V50 C32 36 56 36 74 26 C86 19 94 16 100 14 C106 16 114 19 126 26 C144 36 168 36 168 50 V96"
        stroke="#D4AF37"
        strokeWidth="1.3"
        opacity="0.8"
      />
      <circle cx="100" cy="40" r="12" stroke="#F6E4AD" strokeWidth="1.4" />
      <circle cx="100" cy="40" r="4" fill="#D4AF37" />
      <path d="M54 96 H146" stroke="#D4AF37" strokeWidth="1.2" opacity="0.65" />
    </svg>
  );
}

const THEME_STYLES = {
  haldi: {
    card: "border-amber-400/75 bg-gradient-to-br from-[#FFFDF2] via-[#FEF3C7] to-[#FDE68A]/80 text-[#451A03] shadow-[0_20px_50px_-15px_rgba(217,119,6,0.28)]",
    dateText: "text-amber-800",
    title: "text-amber-950",
    muted: "text-amber-900/85",
    divider: "border-amber-600/25",
    iconBg: "bg-amber-500/20 text-amber-800 border-amber-500/40",
  },
  mehndi: {
    card: "border-emerald-400/45 bg-gradient-to-br from-[#063729] via-[#0B4A38] to-[#04281E] text-emerald-50 shadow-[0_20px_50px_-15px_rgba(6,78,59,0.5)]",
    dateText: "text-champagne-light",
    title: "text-champagne-light",
    muted: "text-emerald-100/85",
    divider: "border-champagne-gold/25",
    iconBg: "bg-emerald-400/15 text-champagne-light border-champagne-gold/45",
  },
  dj: {
    card: "border-fuchsia-400/50 bg-gradient-to-br from-[#19092C] via-[#280D44] to-[#10061E] text-purple-50 shadow-[0_22px_55px_-12px_rgba(168,85,247,0.45)]",
    dateText: "text-cyan-200",
    title:
      "text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-fuchsia-200 to-cyan-200",
    muted: "text-purple-100/85",
    divider: "border-fuchsia-400/25",
    iconBg: "bg-fuchsia-500/20 text-cyan-200 border-cyan-300/45",
  },
  pooja: {
    card: "border-orange-400/70 bg-gradient-to-br from-[#FFF9F2] via-[#FFEDD5] to-[#FDE68A]/75 text-[#4A1C07] shadow-[0_20px_50px_-15px_rgba(234,88,12,0.26)]",
    dateText: "text-orange-800",
    title: "text-orange-950",
    muted: "text-orange-900/85",
    divider: "border-orange-600/25",
    iconBg: "bg-orange-500/20 text-orange-800 border-orange-500/40",
  },
  wedding: {
    card: "border-2 border-champagne-gold/80 bg-gradient-to-br from-[#580B1B] via-[#6E1226] to-[#34050F] text-ivory-white shadow-[0_28px_75px_-14px_rgba(52,5,15,0.75)]",
    dateText: "text-champagne-light",
    title: "gold-gradient-text",
    muted: "text-ivory-white/90",
    divider: "border-champagne-gold/35",
    iconBg: "bg-champagne-gold/25 text-champagne-light border-champagne-gold/60",
  },
};

function EventCard({ event, index, className = "" }) {
  const prefersReduced = useReducedMotion();
  const {
    theme,
    date,
    time,
    venue,
    address,
    mapsUrl,
    description,
    subtitle,
    isHighlight,
  } = event;

  const title = event.id
    .split("-")
    .map((part) => (part === "dj" ? "DJ" : part[0].toUpperCase() + part.slice(1)))
    .join(" ");

  const styles = THEME_STYLES[theme] || THEME_STYLES.wedding;

  const renderIcon = () => {
    switch (theme) {
      case "haldi":
        return <Sun className="h-6 w-6" />;
      case "mehndi":
        return <Flower2 className="h-6 w-6" />;
      case "dj":
        return <Disc3 className="h-6 w-6" />;
      case "pooja":
        return <Flame className="h-6 w-6" />;
      default:
        return <Crown className="h-6 w-6" />;
    }
  };

  const displayTitle =
    event.id === "wedding"
      ? "Wedding Ceremony"
      : event.id === "haldi"
        ? "Haldi Ceremony"
        : event.id === "mehndi"
          ? "Mehndi Ceremony"
          : title;

  return (
    <RevealSection delay={index * 0.08} className={`h-full ${className}`}>
      <motion.article
        whileHover={prefersReduced ? undefined : { y: -6 }}
        transition={{ type: "spring", stiffness: 250, damping: 22 }}
        className={`relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border p-5 sm:rounded-[2rem] sm:p-7 lg:p-8 ${styles.card} ${
          isHighlight ? "lg:p-10" : ""
        }`}
      >
        {isHighlight && <OrnamentalCorners light />}

        {theme === "haldi" && <FallingPetals variant="marigold" density="light" />}

        {theme === "pooja" && (
          <div className="pointer-events-none absolute -bottom-16 -right-16 opacity-20">
            <RotatingMandala size={240} duration={64} opacity={0.45} />
          </div>
        )}

        {theme === "wedding" && (
          <>
            <FallingPetals variant="rose" density="normal" />
            <GoldenParticles />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15">
              <RotatingMandala size={420} duration={75} opacity={0.4} />
            </div>
          </>
        )}

        {theme === "dj" && (
          <>
            <motion.div
              aria-hidden="true"
              animate={
                prefersReduced
                  ? undefined
                  : { opacity: [0.25, 0.55, 0.25], scale: [1, 1.15, 1] }
              }
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-fuchsia-500/25 blur-3xl"
            />
            <motion.div
              aria-hidden="true"
              animate={
                prefersReduced
                  ? undefined
                  : { opacity: [0.2, 0.5, 0.2], scale: [1.1, 1, 1.1] }
              }
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-cyan-400/20 blur-3xl"
            />
          </>
        )}

        {/* Header */}
        <div className="relative z-10 flex items-start justify-between gap-4">
          <div>
            <p
              className={`flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-[0.16em] ${styles.dateText}`}
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>{date}</span>
            </p>
            <h3
              className={`mt-2 font-display font-bold tracking-wide ${
                isHighlight ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"
              } ${styles.title}`}
            >
              {displayTitle}
            </h3>
            <p className={`mt-1 font-serif text-base italic ${styles.muted}`}>
              {subtitle}
            </p>
          </div>

          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${styles.iconBg}`}
          >
            {renderIcon()}
          </div>
        </div>

        {/* Visual Motif */}
        <div className="relative z-10 my-5 flex items-center justify-center">
          {theme === "haldi" && <MarigoldHaldiDecoration />}
          {theme === "mehndi" && <HennaDecoration prefersReduced={prefersReduced} />}
          {theme === "dj" && <EqualizerBars prefersReduced={prefersReduced} />}
          {theme === "pooja" && <PoojaKalashDecoration />}
          {theme === "wedding" && <MandapArchDecoration />}
        </div>

        {/* Details */}
        <div
          className={`relative z-10 space-y-3 border-t pt-5 text-sm ${styles.divider}`}
        >
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 opacity-80" />
            <div>
              <span className="font-semibold">Time:</span>{" "}
              <span className={styles.muted}>{time}</span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 opacity-80" />
            <div className="min-w-0 break-words">
              <span className="font-semibold">Venue:</span>{" "}
              <span className={styles.muted}>{venue}</span>
              {address && (
                <p className={`mt-0.5 text-xs leading-relaxed break-words ${styles.muted}`}>
                  {address}
                </p>
              )}
            </div>
          </div>
        </div>

        <p
          className={`relative z-10 mt-5 text-sm leading-relaxed ${styles.muted} ${
            isHighlight ? "mx-auto max-w-2xl text-center sm:text-base" : ""
          }`}
        >
          {description}
        </p>

        {/* Google Maps CTA ONLY when event has an assigned Maps URL (Wedding Ceremony) */}
        {mapsUrl && (
          <div className="relative z-10 mt-6 flex justify-center">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-shimmer-btn inline-flex min-h-[48px] w-full max-w-sm items-center justify-center gap-2 rounded-full px-6 py-3 font-sans text-xs font-bold uppercase tracking-[0.16em] text-royal-maroon-dark shadow-lg transition hover:brightness-105 active:scale-95"
            >
              <MapPin className="h-4 w-4" />
              <span>Open Wedding Venue in Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </motion.article>
    </RevealSection>
  );
}

export default function WeddingEvents() {
  const prefersReduced = useReducedMotion();
  const { timeline, events } = weddingData;
  const dayOneEvents = events.filter(({ dayGroup }) => dayGroup === "day-1");
  const mantriPoojaEvent = events.find(({ id }) => id === "mantri-pooja");
  const weddingEvent = events.find(({ id }) => id === "wedding");

  return (
    <section
      id="events"
      className="silk-shimmer-bg relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <RevealSection className="text-center">
          <h2 className="gold-gradient-dark-text font-display text-3xl font-bold tracking-wide sm:text-5xl">
            Wedding Timeline &amp; Events
          </h2>

          <p className="mx-auto mt-3 max-w-2xl font-serif text-lg italic text-ink-maroon/85 sm:text-2xl">
            Two auspicious days of rituals, vibrant celebrations, and royal vows
            for Rohit &amp; Sadhana.
          </p>

          <RoyalDivider className="my-7" />
        </RevealSection>

        {/* Chronological Two-Day Timeline */}
        <RevealSection delay={0.08}>
          <div className="mb-14 grid gap-6 md:grid-cols-2">
            {timeline.map(({ dayId, dateLabel, venueLabel, entries }, dIdx) => (
              <motion.div
                key={dayId}
                whileHover={prefersReduced ? undefined : { y: -3 }}
                className="royal-card-surface relative rounded-[2rem] p-6 sm:p-8"
              >
                <OrnamentalCorners />
                <span className="inline-block rounded-full border border-champagne-gold/55 bg-royal-maroon px-3.5 py-1 font-sans text-[11px] font-bold tracking-[0.2em] text-champagne-light">
                  {dateLabel}
                </span>

                <p className="mt-3 flex items-center gap-1.5 font-sans text-xs font-semibold text-deep-red">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>{venueLabel}</span>
                </p>

                <div className="relative mt-5 space-y-4 border-l-2 border-champagne-gold/50 pl-5">
                  {entries.map(({ time, title, venue, isHighlight }, eIdx) => (
                    <motion.div
                      key={`${dayId}-${title}`}
                      initial={prefersReduced ? false : { opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.45,
                        delay: dIdx * 0.1 + eIdx * 0.08,
                      }}
                      className="relative"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-ivory-white ${
                          isHighlight
                            ? "bg-royal-maroon ring-2 ring-champagne-gold"
                            : "bg-champagne-gold"
                        }`}
                      />
                      <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-champagne-deep">
                        {time}
                      </p>
                      <p className="font-display text-lg font-bold text-royal-maroon sm:text-xl">
                        {title}
                      </p>
                      {venue && (
                        <p className="font-sans text-xs text-ink-maroon/75">
                          Venue: {venue}
                        </p>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </RevealSection>

        {/* Combined Day 1 Section: 09 December 2026 at Bride's Home */}
        <RevealSection delay={0.1}>
          <div className="mb-14 rounded-[2.25rem] border border-champagne-gold/45 bg-ivory-white/75 p-5 shadow-[0_20px_50px_-18px_rgba(52,5,15,0.16)] sm:p-8">
            <div className="mb-7 text-center">
              <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-champagne-deep">
                09 December 2026 • 7:00 PM to 11:00 PM
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-royal-maroon sm:text-3xl">
                Haldi, Mehndi &amp; DJ Night
              </h3>
              <p className="mt-1.5 inline-flex items-center gap-1.5 font-serif text-lg italic text-deep-red">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>Bride&apos;s Home (Girl&apos;s House)</span>
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
              {dayOneEvents.map((event, idx) => (
                <EventCard
                  key={event.id}
                  event={event}
                  index={idx}
                  className={idx === 2 ? "md:col-span-2 lg:col-span-1" : ""}
                />
              ))}
            </div>
          </div>
        </RevealSection>

        {/* Day 2 Section: 10 December 2026 */}
        <div className="space-y-8">
          {mantriPoojaEvent && (
            <EventCard event={mantriPoojaEvent} index={3} />
          )}

          {weddingEvent && <EventCard event={weddingEvent} index={4} />}
        </div>
      </div>
    </section>
  );
}
