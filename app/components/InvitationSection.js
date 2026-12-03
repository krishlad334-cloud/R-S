"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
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

export default function InvitationSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="invitation"
      className="silk-shimmer-bg relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Background Rotating Mandala */}
      <div className="pointer-events-none absolute -top-24 -right-24 opacity-20">
        <RotatingMandala size={340} duration={70} opacity={0.35} />
      </div>
      <div className="pointer-events-none absolute -bottom-24 -left-24 opacity-20">
        <RotatingMandala size={320} duration={75} opacity={0.35} reverse />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Main Royal Invitation Card */}
        <RevealSection>
          <div className="royal-card-surface relative rounded-[2rem] px-6 py-12 text-center sm:px-14 sm:py-16">
            <OrnamentalCorners />

            <RoyalBadge>
              <Sparkles className="h-3.5 w-3.5 text-champagne-deep" />
              <span>{weddingData.invitation.badge}</span>
            </RoyalBadge>

            <h2 className="gold-gradient-dark-text mt-5 font-display text-3xl font-bold tracking-wide sm:text-5xl">
              {weddingData.invitation.heading}
            </h2>

            <RoyalDivider className="my-6" />

            <div className="mx-auto max-w-2xl space-y-5 font-serif text-xl leading-relaxed text-ink-maroon/90 sm:text-2xl sm:leading-relaxed">
              {weddingData.invitation.paragraphs.map((para, index) => (
                <motion.p
                  key={index}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            <p className="mt-8 font-script text-3xl text-royal-maroon sm:text-4xl">
              {weddingData.couple.coupleDisplay}
            </p>
            <p className="mt-2 font-sans text-xs font-medium uppercase tracking-[0.22em] text-champagne-deep">
              {weddingData.invitation.signOff}
            </p>
          </div>
        </RevealSection>

        {/* Bride & Groom Introduction */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {[weddingData.couple.groomIntro, weddingData.couple.brideIntro].map(
            (person, idx) => (
              <RevealSection key={person.name} delay={0.1 + idx * 0.12}>
                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="royal-card-surface relative flex h-full flex-col items-center rounded-3xl px-6 py-8 text-center"
                >
                  <OrnamentalCorners />

                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-champagne-gold/60 bg-royal-maroon text-champagne-light shadow-md">
                    <Heart className="h-6 w-6 fill-champagne-gold/30 text-champagne-light" />
                  </div>

                  <span className="mt-4 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne-deep">
                    {person.role}
                  </span>

                  <h3 className="mt-1 font-display text-2xl font-bold text-royal-maroon sm:text-3xl">
                    {person.name}
                  </h3>

                  <p className="mt-2 font-sans text-xs font-medium text-deep-red/80">
                    {person.familyNote}
                  </p>

                  <p className="mt-4 font-serif text-lg leading-relaxed text-ink-maroon/85">
                    {person.description}
                  </p>
                </motion.div>
              </RevealSection>
            )
          )}
        </div>
      </div>
    </section>
  );
}
