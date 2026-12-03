"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
  const ytContainerRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const ytReadyRef = useRef(false);
  const pendingPlayRef = useRef(false);
  const userPausedRef = useRef(false);
  const hasStartedRef = useRef(false);
  const initialSeekDoneRef = useRef(false);

  const { youtubeVideoId, startSeconds, customAudioSrc } = weddingData.music;
  const hasCustomAudio = Boolean(customAudioSrc);

  const scrollToTopExact = useCallback(() => {
    if (typeof window === "undefined") return;
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (!invitationOpened && window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
    scrollToTopExact();
  }, [invitationOpened, scrollToTopExact]);

  useEffect(() => {
    const overflowValue = invitationOpened ? "" : "hidden";
    document.documentElement.style.overflow = overflowValue;
    document.body.style.overflow = overflowValue;
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [invitationOpened]);

  const startMusicFromOffset = useCallback(async () => {
    if (userPausedRef.current) return;
    setAudioError(false);

    if (hasCustomAudio) {
      const audio = audioRef.current;
      if (!audio) return;
      try {
        if (!hasStartedRef.current) {
          audio.currentTime = startSeconds;
        }
        audio.volume = 0.5;
        await audio.play();
        hasStartedRef.current = true;
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
        setAudioError(true);
      }
      return;
    }

    const player = ytPlayerRef.current;
    if (ytReadyRef.current && player) {
      try {
        if (!hasStartedRef.current) {
          initialSeekDoneRef.current = false;
          player.seekTo(startSeconds, true);
        }
        player.unMute();
        player.setVolume(75);
        player.playVideo();
        hasStartedRef.current = true;
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
        setAudioError(true);
      }
    } else {
      pendingPlayRef.current = true;
    }
  }, [hasCustomAudio, startSeconds]);

  // Preload official YouTube IFrame API so clicking anywhere starts Kudmayi instantly at 0:15
  useEffect(() => {
    if (hasCustomAudio || !youtubeVideoId) return;

    let mounted = true;

    const createPlayer = () => {
      if (!mounted || !ytContainerRef.current || ytPlayerRef.current) return;
      if (!window.YT || !window.YT.Player) return;

      ytPlayerRef.current = new window.YT.Player(ytContainerRef.current, {
        videoId: youtubeVideoId,
        width: "200",
        height: "200",
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          start: startSeconds,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            if (!mounted) return;
            ytReadyRef.current = true;
            if (pendingPlayRef.current && !userPausedRef.current) {
              pendingPlayRef.current = false;
              initialSeekDoneRef.current = false;
              event.target.unMute();
              event.target.setVolume(75);
              event.target.seekTo(startSeconds, true);
              event.target.playVideo();
              hasStartedRef.current = true;
              setIsPlaying(true);
            }
          },
          onStateChange: (event) => {
            if (!mounted || !window.YT) return;
            const { PLAYING, PAUSED, ENDED } = window.YT.PlayerState;

            if (event.data === PLAYING) {
              if (!initialSeekDoneRef.current) {
                initialSeekDoneRef.current = true;
                const current = event.target.getCurrentTime?.() ?? 0;
                if (current < startSeconds - 1) {
                  event.target.seekTo(startSeconds, true);
                }
              }
              hasStartedRef.current = true;
              setAudioError(false);
              setIsPlaying(true);
            } else if (event.data === PAUSED) {
              setIsPlaying(false);
            } else if (event.data === ENDED) {
              // Loop back cleanly to the 15th second
              event.target.seekTo(startSeconds, true);
              event.target.playVideo();
            }
          },
          onError: () => {
            if (!mounted) return;
            setIsPlaying(false);
            setAudioError(true);
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      createPlayer();
    } else {
      const existingCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof existingCallback === "function") {
          existingCallback();
        }
        createPlayer();
      };

      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        tag.async = true;
        document.body.appendChild(tag);
      }
    }

    return () => {
      mounted = false;
      if (ytPlayerRef.current && typeof ytPlayerRef.current.destroy === "function") {
        ytPlayerRef.current.destroy();
        ytPlayerRef.current = null;
      }
      ytReadyRef.current = false;
    };
  }, [hasCustomAudio, startSeconds, youtubeVideoId]);

  // First click anywhere on the website immediately triggers music at 0:15
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (!hasStartedRef.current && !userPausedRef.current) {
        startMusicFromOffset();
      }
    };

    window.addEventListener("pointerdown", handleFirstInteraction, {
      once: true,
      capture: true,
    });
    return () => {
      window.removeEventListener("pointerdown", handleFirstInteraction, {
        capture: true,
      });
    };
  }, [startMusicFromOffset]);

  const toggleMusic = async () => {
    if (hasCustomAudio) {
      const audio = audioRef.current;
      if (!audio) return;

      if (isPlaying) {
        userPausedRef.current = true;
        audio.pause();
        setIsPlaying(false);
      } else {
        userPausedRef.current = false;
        await startMusicFromOffset();
      }
      return;
    }

    const player = ytPlayerRef.current;
    if (!ytReadyRef.current || !player) {
      userPausedRef.current = false;
      pendingPlayRef.current = true;
      return;
    }

    if (isPlaying) {
      userPausedRef.current = true;
      player.pauseVideo();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      await startMusicFromOffset();
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Hidden non-intrusive background YouTube audio container (zero YouTube UI shown) */}
      {!hasCustomAudio && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed bottom-0 right-0 -z-50 h-[200px] w-[200px] overflow-hidden opacity-[0.001]"
        >
          <div ref={ytContainerRef} />
        </div>
      )}

      {hasCustomAudio && (
        <audio
          ref={audioRef}
          src={customAudioSrc}
          loop
          preload="auto"
          onEnded={() => setIsPlaying(false)}
          onError={() => {
            setIsPlaying(false);
            setAudioError(true);
          }}
        />
      )}

      <OpeningAnimation
        isOpen={invitationOpened}
        onStartMusicSync={() => {
          scrollToTopExact();
          startMusicFromOffset();
        }}
        onEnter={() => {
          scrollToTopExact();
          setInvitationOpened(true);
          requestAnimationFrame(scrollToTopExact);
        }}
      />

      <motion.main
        initial={false}
        animate={{ opacity: invitationOpened ? 1 : 0 }}
        transition={{ duration: prefersReduced ? 0.2 : 0.65 }}
        aria-hidden={!invitationOpened}
        className={
          invitationOpened
            ? "min-h-screen w-full overflow-x-hidden"
            : "pointer-events-none h-screen w-full overflow-hidden"
        }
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
