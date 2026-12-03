"use client";

import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import { weddingData } from "@/data/weddingData";
import OpeningAnimation from "@/app/components/OpeningAnimation";
import HeroSection from "@/app/components/HeroSection";
import InvitationSection from "@/app/components/InvitationSection";
import CountdownTimer from "@/app/components/CountdownTimer";
import WeddingEvents from "@/app/components/WeddingEvents";
import WeddingStory from "@/app/components/WeddingStory";
import VenueSection from "@/app/components/VenueSection";
import RSVPSection from "@/app/components/RSVPSection";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import MusicPlayer from "@/app/components/MusicPlayer";
import Footer from "@/app/components/Footer";

export default function HomePage() {
  const prefersReduced = useReducedMotion();
  const [invitationOpened, setInvitationOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (!invitationOpened) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [invitationOpened]);

  const startAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      setAudioError(false);
      audio.volume = 0.42;
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setAudioError(true);
    }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }
    await startAudio();
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Optional Indian Instrumental Audio Element (plays only after user gesture) */}
      <audio
        ref={audioRef}
        src={weddingData.music.src}
        loop
        preload="none"
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false);
          setAudioError(true);
        }}
      />

      <OpeningAnimation
        isOpen={invitationOpened}
        onStartMusicSync={startAudio}
        onEnter={() => setInvitationOpened(true)}
      />

      <motion.main
        initial={prefersReduced ? false : { opacity: 0.92 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        aria-hidden={!invitationOpened}
        className="min-h-screen w-full overflow-x-hidden"
      >
        <HeroSection />
        <InvitationSection />
        <CountdownTimer />
        <WeddingEvents />
        <WeddingStory />
        <VenueSection />
        <RSVPSection />
        <WhatsAppButton />
        <Footer />
      </motion.main>

      <MusicPlayer
        visible={invitationOpened}
        isPlaying={isPlaying}
        hasError={audioError}
        onToggle={toggleMusic}
      />
    </MotionConfig>
  );
}
