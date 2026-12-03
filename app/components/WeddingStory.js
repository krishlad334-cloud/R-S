"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Camera, Heart } from "lucide-react";
import { weddingData } from "@/data/weddingData";
import {
  RevealSection,
  RotatingMandala,
} from "@/components/animations/MotionPrimitives";
import {
  OrnamentalCorners,
  RoyalBadge,
  RoyalDivider,
} from "@/components/ui/RoyalOrnament";

export default function WeddingStory() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="story"
      className="royal-maroon-surface relative overflow-hidden px-4 py-16 text-ivory-white sm:px-6 sm:py-24"
    >
      <div className="pointer-events-none absolute top-10 right-[-120px] opacity-15">
        <RotatingMandala size={380} duration={85} opacity={0.45} />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <RevealSection className="text-center">
          <RoyalBadge light>
            <Heart className="h-3.5 w-3.5 fill-champagne-gold/40 text-champagne-gold" />
            <span>Rohit &amp; Sadhana</span>
          </RoyalBadge>

          <h2 className="gold-gradient-text mt-5 font-display text-3xl font-bold tracking-wide sm:text-5xl">
            {weddingData.story.title}
          </h2>

          <p className="mx-auto mt-3 max-w-2xl font-serif text-lg italic text-ivory-white/85 sm:text-2xl">
            {weddingData.story.subtitle}
          </p>

          <RoyalDivider light className="my-8" />
        </RevealSection>

        {/* Story Chapters Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {weddingData.story.chapters.map((chapter, idx) => (
            <RevealSection key={chapter.id} delay={idx * 0.12}>
              <motion.article
                whileHover={prefersReduced ? undefined : { y: -5 }}
                transition={{ type: "spring", stiffness: 240, damping: 20 }}
                className="relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-champagne-gold/40 bg-royal-maroon-dark/70 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md"
              >
                {/* Image Reveal Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-champagne-gold/30">
                  <motion.div
                    initial={prefersReduced ? false : { scale: 1.08, opacity: 0.7 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={chapter.image}
                      alt={chapter.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-royal-maroon-dark/90 via-transparent to-black/20" />
                  <span className="absolute top-3 left-3 rounded-full border border-champagne-gold/55 bg-royal-maroon-dark/80 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-light backdrop-blur-sm">
                    {chapter.step}
                  </span>
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[10px] text-champagne-light/90 backdrop-blur-sm">
                    <Camera className="h-3 w-3 text-champagne-gold" />
                    <span>Photo Placeholder</span>
                  </span>
                </div>

                {/* Story Content */}
                <div className="relative flex flex-1 flex-col p-6">
                  <OrnamentalCorners light />
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne-gold">
                    {chapter.dateLabel}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-champagne-light">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 font-serif text-lg leading-relaxed text-ivory-white/85">
                    {chapter.description}
                  </p>
                  <p className="mt-auto pt-4 font-sans text-[11px] italic text-champagne-light/65">
                    {chapter.caption}
                  </p>
                </div>
              </motion.article>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}
