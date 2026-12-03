"use client";

import { useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  BellRing,
  Check,
  Copy,
  MessageCircle,
  PhoneCall,
  Share2,
} from "lucide-react";
import {
  buildWhatsAppContactUrl,
  buildWhatsAppShareText,
  buildWhatsAppShareUrl,
  buildWhatsAppVisitNotificationUrl,
  weddingData,
} from "@/data/weddingData";
import { RevealSection } from "@/components/animations/MotionPrimitives";
import {
  OrnamentalCorners,
  RoyalBadge,
  RoyalDivider,
} from "@/components/ui/RoyalOrnament";

const emptySubscribe = () => () => {};

export default function WhatsAppButton() {
  const prefersReduced = useReducedMotion();
  const siteUrl = useSyncExternalStore(
    emptySubscribe,
    () => window.location.href.split("#")[0],
    () => weddingData.whatsapp.fallbackWebsiteUrl
  );
  const [copied, setCopied] = useState(false);

  const shareUrl = buildWhatsAppShareUrl(siteUrl);
  const visitNotificationUrl = buildWhatsAppVisitNotificationUrl();
  const familyContactUrl = buildWhatsAppContactUrl();

  const handleCopyInvite = async () => {
    const shareText = buildWhatsAppShareText(siteUrl);

    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="share"
      className="silk-shimmer-bg relative overflow-hidden px-4 py-16 sm:px-6 sm:py-22"
    >
      <div className="mx-auto max-w-5xl">
        <RevealSection className="text-center">
          <RoyalBadge>
            <Share2 className="h-3.5 w-3.5 text-champagne-deep" />
            <span>Share &amp; Connect</span>
          </RoyalBadge>

          <h2 className="gold-gradient-dark-text mt-5 font-display text-3xl font-bold tracking-wide sm:text-5xl">
            Spread the Joy on WhatsApp
          </h2>

          <RoyalDivider className="my-7" />
        </RevealSection>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Card A: Share Wedding Invitation */}
          <RevealSection delay={0.08}>
            <div className="royal-card-surface relative flex h-full flex-col justify-between rounded-[2rem] p-6 sm:p-8">
              <OrnamentalCorners />
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-700 text-white shadow-md">
                  <Share2 className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-royal-maroon">
                  Share Wedding Invitation
                </h3>
                <p className="mt-2 font-serif text-lg leading-relaxed text-ink-maroon/80">
                  Forward Rohit &amp; Sadhana&apos;s digital wedding card with
                  relatives and friends via WhatsApp in one tap.
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <motion.a
                  href={shareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.14em] text-white shadow-md transition hover:bg-emerald-800"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Share on WhatsApp</span>
                </motion.a>

                <button
                  type="button"
                  onClick={handleCopyInvite}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full border border-royal-maroon/25 bg-white px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.14em] text-royal-maroon transition hover:bg-warm-beige/60"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-700" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Invite</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </RevealSection>

          {/* Card B: Guest Visit Notification & Contact Family */}
          <RevealSection delay={0.16}>
            <div className="royal-card-surface relative flex h-full flex-col justify-between rounded-[2rem] p-6 sm:p-8">
              <OrnamentalCorners />
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal-maroon text-champagne-light shadow-md">
                  <BellRing className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-royal-maroon">
                  Notify &amp; Contact Family
                </h3>
                <p className="mt-2 font-serif text-lg leading-relaxed text-ink-maroon/80">
                  Opened the invitation? Send a quick WhatsApp hello to{" "}
                  <span className="font-semibold text-royal-maroon">
                    {weddingData.whatsapp.phoneDisplay}
                  </span>{" "}
                  so the family knows you viewed the card.
                </p>
                <p className="mt-2 font-sans text-[11px] leading-relaxed text-ink-maroon/65">
                  Note: Because this is a pure static website without a server,
                  tapping below opens a pre-filled WhatsApp message for you to
                  send directly.
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <motion.a
                  href={visitNotificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  className="gold-shimmer-btn inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.14em] text-royal-maroon-dark shadow-md transition hover:brightness-105"
                >
                  <BellRing className="h-4 w-4" />
                  <span>Send Visit Ping</span>
                </motion.a>

                <a
                  href={familyContactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-royal-maroon/25 bg-white px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.14em] text-royal-maroon transition hover:bg-warm-beige/60"
                >
                  <PhoneCall className="h-4 w-4 text-emerald-700" />
                  <span>Contact Family</span>
                </a>
              </div>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
