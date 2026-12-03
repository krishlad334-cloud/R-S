"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Music, Pause, Play } from "lucide-react";
import { weddingData } from "@/data/weddingData";

export default function MusicPlayer({
  isPlaying,
  hasError,
  onToggle,
  visible,
}) {
  const prefersReduced = useReducedMotion();
  const { songTitle, movieTitle } = weddingData.music;

  if (!visible) return null;

  return (
    <div className="fixed bottom-[max(0.85rem,env(safe-area-inset-bottom))] right-3 z-40 max-w-[calc(100vw-1.5rem)] sm:bottom-6 sm:right-6">
      <motion.button
        type="button"
        onClick={onToggle}
        aria-label={isPlaying ? `Pause ${songTitle}` : `Play ${songTitle}`}
        aria-pressed={isPlaying}
        whileHover={prefersReduced ? undefined : { scale: 1.05 }}
        whileTap={prefersReduced ? undefined : { scale: 0.94 }}
        className="flex min-h-[46px] max-w-full cursor-pointer items-center gap-2.5 rounded-full border border-champagne-gold/70 bg-royal-maroon-dark/92 px-3.5 py-2 text-champagne-light shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md transition hover:border-champagne-light sm:min-h-[48px] sm:px-4"
      >
        <motion.span
          animate={
            isPlaying && !prefersReduced ? { rotate: 360 } : { rotate: 0 }
          }
          transition={
            isPlaying && !prefersReduced
              ? { duration: 4.5, repeat: Infinity, ease: "linear" }
              : { duration: 0.2 }
          }
          className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-champagne-light via-champagne-gold to-champagne-deep text-royal-maroon-dark"
        >
          <Music className="h-4 w-4" />
        </motion.span>

        <div className="flex flex-col items-start pr-1 text-left">
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-champagne-light">
            {songTitle}
          </span>
          <span className="flex items-center gap-1 text-[10px] text-ivory-white/75">
            {isPlaying ? (
              <>
                <Pause className="h-2.5 w-2.5" />
                <span>Playing • Tap to pause</span>
              </>
            ) : (
              <>
                <Play className="h-2.5 w-2.5" />
                <span>{hasError ? "Tap to play" : movieTitle}</span>
              </>
            )}
          </span>
        </div>

        {isPlaying && !prefersReduced && (
          <div aria-hidden="true" className="flex h-4 items-end gap-0.5 pr-1">
            {[10, 16, 12].map((h, i) => (
              <motion.span
                key={i}
                animate={{ height: [4, h, 6, h * 0.7] }}
                transition={{
                  duration: 0.9 + i * 0.15,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-1 rounded-full bg-champagne-gold"
              />
            ))}
          </div>
        )}
      </motion.button>
    </div>
  );
}
