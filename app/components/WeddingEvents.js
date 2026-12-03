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
  Music2,
  Sparkles,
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
  RoyalBadge,
  RoyalDivider,
} from "@/components/ui/RoyalOrnament";

function MarigoldHaldiDecoration({ prefersReduced }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <svg
        aria-hidden="true"
        viewBox="0 0 180 54"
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
      {/* Animated Turmeric Urli / Haldi Bowl Glow */}
      <motion.div
        aria-hidden="true"
        animate={prefersReduced ? undefined : { scale: [1, 1.06, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        className="flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-400/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-900"
      >
        <span className="h-2 w-2 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]" />
        <span>Haldi &amp; Marigold Blessings</span>
      </motion.div>
    </div>
  );
}

function HennaDecoration({ prefersReduced }) {
  return (
    <div className="relative flex flex-col items-center">
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        animate={prefersReduced ? undefined : { rotate: 360 }}
        transition={
          prefersReduced
            ? undefined
            : { duration: 48, repeat: Infinity, ease: "linear" }
        }
        className="h-20 w-20 opacity-80"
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
    </div>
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
              : {
                  height: [10, h, 14, h * 0.8, 12],
                }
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

function PoojaKalashDecoration({ prefersReduced }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <svg
        aria-hidden="true"
        viewBox="0 0 120 76"
        className="h-16 w-28 opacity-95"
        fill="none"
      >
        {/* Sacred Mandala Halo */}
        <circle
          cx="60"
          cy="38"
          r="30"
          stroke="#EA580C"
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.55"
        />
        {/* Kalash Pot */}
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
        {/* Coconut & Mango Leaves */}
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
      <motion.span
        aria-hidden="true"
        animate={prefersReduced ? undefined : { opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        className="rounded-full border border-orange-500/35 bg-orange-500/15 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-orange-900"
      >
        Sacred Devotional Morning
      </motion.span>
    </div>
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
    badge: "bg-amber-500/20 border-amber-600/35 text-amber-900",
    title: "text-amber-950",
    muted: "text-amber-900/85",
    divider: "border-amber-600/25",
    button:
      "bg-gradient-to-r from-amber-600 to-yellow-600 text-white hover:from-amber-700 hover:to-yellow-700",
    iconBg: "bg-amber-500/20 text-amber-800 border-amber-500/40",
  },
  mehndi: {
    card: "border-emerald-400/45 bg-gradient-to-br from-[#063729] via-[#0B4A38] to-[#04281E] text-emerald-50 shadow-[0_20px_50px_-15px_rgba(6,78,59,0.5)]",
    badge: "bg-emerald-400/15 border-champagne-gold/45 text-champagne-light",
    title: "text-champagne-light",
    muted: "text-emerald-100/85",
    divider: "border-champagne-gold/25",
    button: "gold-shimmer-btn text-royal-maroon-dark hover:brightness-105",
    iconBg: "bg-emerald-400/15 text-champagne-light border-champagne-gold/45",
  },
  dj: {
    card: "border-fuchsia-400/50 bg-gradient-to-br from-[#19092C] via-[#280D44] to-[#10061E] text-purple-50 shadow-[0_22px_55px_-12px_rgba(168,85,247,0.45)]",
    badge: "bg-fuchsia-500/20 border-cyan-300/45 text-cyan-200",
    title:
      "text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-fuchsia-200 to-cyan-200",
    muted: "text-purple-100/85",
    divider: "border-fuchsia-400/25",
    button:
      "bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-600 text-white hover:brightness-110",
    iconBg: "bg-fuchsia-500/20 text-cyan-200 border-cyan-300/45",
  },
  pooja: {
    card: "border-orange-400/70 bg-gradient-to-br from-[#FFF9F2] via-[#FFEDD5] to-[#FDE68A]/75 text-[#4A1C07] shadow-[0_20px_50px_-15px_rgba(234,88,12,0.26)]",
    badge: "bg-orange-500/15 border-orange-600/35 text-orange-900",
    title: "text-orange-950",
    muted: "text-orange-900/85",
    divider: "border-orange-600/25",
    button:
      "bg-gradient-to-r from-orange-600 to-amber-600 text-white hover:brightness-105",
    iconBg: "bg-orange-500/20 text-orange-800 border-orange-500/40",
  },
  wedding: {
    card: "border-2 border-champagne-gold/80 bg-gradient-to-br from-[#580B1B] via-[#6E1226] to-[#34050F] text-ivory-white shadow-[0_28px_75px_-14px_rgba(52,5,15,0.75)]",
    badge: "bg-champagne-gold/25 border-champagne-gold/65 text-champagne-light",
    title: "gold-gradient-text",
    muted: "text-ivory-white/90",
    divider: "border-champagne-gold/35",
    button: "gold-shimmer-btn text-royal-maroon-dark hover:brightness-105",
    iconBg: "bg-champagne-gold/25 text-champagne-light border-champagne-gold/60",
  },
};

function EventCard({ event, index }) {
  const prefersReduced = useReducedMotion();
  const styles = THEME_STYLES[event.theme] || THEME_STYLES.wedding;
  const isWeddingHighlight = Boolean(event.isHighlight);

  const renderIcon = () => {
    switch (event.theme) {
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

  return (
    <RevealSection delay={index * 0.08} className="h-full">
      <motion.article
        whileHover={prefersReduced ? undefined : { y: -6 }}
        transition={{ type: "spring", stiffness: 250, damping: 22 }}
        className={`relative flex h-full flex-col overflow-hidden rounded-[2rem] border p-6 sm:p-8 ${styles.card} ${
          isWeddingHighlight ? "lg:p-10" : ""
        }`}
      >
        {isWeddingHighlight && <OrnamentalCorners light />}

        {/* Theme-specific animated accents */}
        {event.theme === "haldi" && (
          <FallingPetals variant="marigold" density="light" />
        )}

        {event.theme === "pooja" && (
          <div className="pointer-events-none absolute -bottom-16 -right-16 opacity-20">
            <RotatingMandala size={240} duration={64} opacity={0.45} />
          </div>
        )}

        {event.theme === "wedding" && (
          <>
            <FallingPetals variant="rose" density="normal" />
            <GoldenParticles />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15">
              <RotatingMandala size={420} duration={75} opacity={0.4} />
            </div>
          </>
        )}

        {event.theme === "dj" && (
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

        {/* Top Header Row */}
        <div className="relative z-10 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] ${styles.badge}`}
              >
                <Calendar className="h-3 w-3" />
                <span>{event.date}</span>
              </span>
              {isWeddingHighlight && (
                <span className="inline-flex items-center gap-1 rounded-full bg-champagne-gold px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-royal-maroon-dark shadow">
                  <Sparkles className="h-3 w-3" />
                  <span>Main Highlight</span>
                </span>
              )}
            </div>

            <h3
              className={`mt-4 font-display font-bold tracking-wide ${
                isWeddingHighlight
                  ? "text-3xl sm:text-4xl"
                  : "text-2xl sm:text-3xl"
              } ${styles.title}`}
            >
              {event.title}
            </h3>
            <p className={`mt-1 font-serif text-base italic ${styles.muted}`}>
              {event.subtitle}
            </p>
          </div>

          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${styles.iconBg}`}
          >
            {renderIcon()}
          </div>
        </div>

        {/* Theme Illustration Centerpiece */}
        <div className="relative z-10 my-5 flex items-center justify-center">
          {event.theme === "haldi" && (
            <MarigoldHaldiDecoration prefersReduced={prefersReduced} />
          )}
          {event.theme === "mehndi" && (
            <HennaDecoration prefersReduced={prefersReduced} />
          )}
          {event.theme === "dj" && (
            <EqualizerBars prefersReduced={prefersReduced} />
          )}
          {event.theme === "pooja" && (
            <PoojaKalashDecoration prefersReduced={prefersReduced} />
          )}
          {event.theme === "wedding" && <MandapArchDecoration />}
        </div>

        {/* Details Grid */}
        <div
          className={`relative z-10 space-y-3 border-t pt-5 text-sm ${styles.divider}`}
        >
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 opacity-80" />
            <div>
              <span className="font-semibold">Time:</span>{" "}
              <span className={styles.muted}>{event.time}</span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 opacity-80" />
            <div>
              <span className="font-semibold">Venue:</span>{" "}
              <span className={styles.muted}>{event.venue}</span>
              {event.address && (
                <p className={`mt-0.5 text-xs ${styles.muted}`}>
                  {event.address}
                </p>
              )}
            </div>
          </div>
        </div>

        <p
          className={`relative z-10 mt-5 text-sm leading-relaxed ${styles.muted} ${
            isWeddingHighlight ? "mx-auto max-w-2xl text-center sm:text-base" : ""
          }`}
        >
          {event.description}
        </p>

        {/* Render Google Maps Button ONLY when actual mapsUrl / address is provided */}
        {event.mapsUrl && (
          <div className="relative z-10 mt-auto pt-6">
            <a
              href={event.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] shadow-md transition active:scale-95 ${styles.button}`}
            >
              <MapPin className="h-4 w-4" />
              <span>Google Maps Directions</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </a>
          </div>
        )}
      </motion.article>
    </RevealSection>
  );
}

export default function WeddingEvents() {
  const prefersReduced = useReducedMotion();
  const dayOneEvents = weddingData.events.filter((e) => e.dayGroup === "day-1");
  const mantriPoojaEvent = weddingData.events.find(
    (e) => e.id === "mantri-pooja"
  );
  const weddingEvent = weddingData.events.find((e) => e.id === "wedding");

  return (
    <section
      id="events"
      className="silk-shimmer-bg relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <RevealSection className="text-center">
          <RoyalBadge>
            <Music2 className="h-3.5 w-3.5 text-champagne-deep" />
            <span>Wedding Schedule &amp; Functions</span>
          </RoyalBadge>

          <h2 className="gold-gradient-dark-text mt-5 font-display text-3xl font-bold tracking-wide sm:text-5xl">
            Wedding Timeline &amp; Events
          </h2>

          <p className="mx-auto mt-3 max-w-2xl font-serif text-lg italic text-ink-maroon/85 sm:text-2xl">
            Two auspicious days of rituals, vibrant celebrations, and royal vows
            for Rohit &amp; Sadhana.
          </p>

          <RoyalDivider className="my-7" />
        </RevealSection>

        {/* Chronological Two-Day Animated Event Timeline */}
        <RevealSection delay={0.08}>
          <div className="mb-14 grid gap-6 md:grid-cols-2">
            {weddingData.timeline.map((day, dIdx) => (
              <motion.div
                key={day.dayId}
                whileHover={prefersReduced ? undefined : { y: -3 }}
                className="royal-card-surface relative rounded-[2rem] p-6 sm:p-8"
              >
                <OrnamentalCorners />
                <span className="inline-block rounded-full border border-champagne-gold/55 bg-royal-maroon px-3.5 py-1 font-sans text-[11px] font-bold tracking-[0.2em] text-champagne-light">
                  {day.dateLabel}
                </span>

                <p className="mt-3 flex items-center gap-1.5 font-sans text-xs font-semibold text-deep-red">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>{day.venueLabel}</span>
                </p>

                <div className="relative mt-5 space-y-4 border-l-2 border-champagne-gold/50 pl-5">
                  {day.entries.map((entry, eIdx) => (
                    <motion.div
                      key={`${day.dayId}-${entry.title}`}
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
                          entry.isHighlight
                            ? "bg-royal-maroon ring-2 ring-champagne-gold"
                            : "bg-champagne-gold"
                        }`}
                      />
                      <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-champagne-deep">
                        {entry.time}
                      </p>
                      <p className="font-display text-lg font-bold text-royal-maroon sm:text-xl">
                        {entry.title}
                      </p>
                      {entry.venue && (
                        <p className="font-sans text-xs text-ink-maroon/75">
                          Venue: {entry.venue}
                        </p>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </RevealSection>

        {/* Combined Day 1 Section: 09 December 2026 (Haldi, Mehndi & DJ Night at Bride's Home) */}
        <RevealSection delay={0.1}>
          <div className="mb-14 rounded-[2.25rem] border border-champagne-gold/45 bg-ivory-white/75 p-5 shadow-[0_20px_50px_-18px_rgba(52,5,15,0.16)] sm:p-8">
            <div className="mb-7 text-center">
              <RoyalBadge>
                <Calendar className="h-3.5 w-3.5 text-champagne-deep" />
                <span>09 December 2026 • 7:00 PM to 11:00 PM</span>
              </RoyalBadge>
              <h3 className="mt-3 font-display text-2xl font-bold text-royal-maroon sm:text-3xl">
                Haldi, Mehndi &amp; DJ Night
              </h3>
              <p className="mt-1.5 inline-flex items-center gap-1.5 font-serif text-lg italic text-deep-red">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>Venue: Bride&apos;s Home (Girl&apos;s House)</span>
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {dayOneEvents.map((event, idx) => (
                <EventCard key={event.id} event={event} index={idx} />
              ))}
            </div>
          </div>
        </RevealSection>

        {/* Day 2 Section: 10 December 2026 (Mantri Pooja + Main Highlight Wedding Ceremony) */}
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
