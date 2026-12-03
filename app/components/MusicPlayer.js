"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Music, Pause, Volume2, VolumeX, X } from "lucide-react";
import { weddingData } from "@/data/weddingData";

export default function MusicPlayer({
  isPlaying,
  hasError,
  onToggle,
  visible,
}) {
  const prefersReduced = useReducedMotion();
  const [hintDismissed, setHintDismissed] = useState(false);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {!isPlaying && !hintDismissed && !hasError && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            className="flex items-center gap-2 rounded-full border border-champagne-gold/55 bg-royal-maroon-dark/90 px-3.5 py-1.5 text-[11px] font-medium text-champagne-light shadow-lg backdrop-blur-md"
          >
            <span>
              {weddingData.music.hint} • {weddingData.music.movieTitle}
            </span>
            <button
              type="button"
              aria-label="Dismiss music hint"
              onClick={() => setHintDismissed(true)}
              className="cursor-pointer rounded-full p-0.5 text-champagne-light/70 hover:text-white"
            >
              <X className="h-3 w-3" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {hasError && (
        <div className="rounded-full border border-amber-400/50 bg-royal-maroon-dark/95 px-3 py-1 text-[11px] text-amber-200 shadow-md">
          Tap button to retry audio
        </div>
      )}

      <motion.button
        type="button"
        onClick={() => {
          setHintDismissed(true);
          onToggle();
        }}
        aria-label={
          isPlaying
            ? `Pause ${weddingData.music.songTitle}`
            : `Play ${weddingData.music.songTitle}`
        }
        aria-pressed={isPlaying}
        whileHover={prefersReduced ? undefined : { scale: 1.05 }}
        whileTap={prefersReduced ? undefined : { scale: 0.94 }}
        className="group flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-full border border-champagne-gold/70 bg-royal-maroon-dark/92 px-4 py-2.5 text-champagne-light shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md transition hover:border-champagne-light"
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
          {isPlaying ? (
            <Music className="h-4 w-4" />
          ) : (
            <VolumeX className="h-4 w-4" />
          )}
        </motion.span>

        <div className="flex flex-col items-start pr-1 text-left">
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-champagne-light">
            {isPlaying
              ? `Playing: ${weddingData.music.songTitle}`
              : `${weddingData.music.songTitle} • Off`}
          </span>
          <span className="flex items-center gap-1 text-[10px] text-ivory-white/75">
            {isPlaying ? (
              <>
                <Pause className="h-2.5 w-2.5" />
                <span>Tap to pause</span>
              </>
            ) : (
              <>
                <Volume2 className="h-2.5 w-2.5" />
                <span>{weddingData.music.movieTitle}</span>
              </>
            )}
          </span>
        </div>

        {/* Mini live equalizer indicator when playing */}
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
