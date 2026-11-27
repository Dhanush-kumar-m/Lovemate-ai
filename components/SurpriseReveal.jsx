"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Music, VolumeX, Sparkles, RotateCcw } from "lucide-react";
import { useLoveMate } from "@/components/LoveMateProvider";
import GradientButton from "@/components/GradientButton";
import GlassCard from "@/components/GlassCard";

/**
 * Romantic surprise reveal with 700-1000ms fade/scale animation and zero-cost Web Audio ambient melody.
 */
export default function SurpriseReveal() {
  const { state } = useLoveMate();
  const [revealed, setRevealed] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const timerRef = useRef(null);

  const userName = state.profile.userName?.trim() || "My Love";
  const partnerName = state.profile.partnerName?.trim() || "Someone Special";
  const title =
    state.profile.surpriseTitle?.trim() ||
    "Someone made this little world just for you.";
  const message =
    state.profile.surpriseMessage?.trim() ||
    "A place for your smiles, your memories, and all the little things that make you special.";

  const stopAmbientMusic = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setMusicPlaying(false);
  };

  useEffect(() => {
    return () => stopAmbientMusic();
  }, []);

  const toggleAmbientMusic = () => {
    if (musicPlaying) {
      stopAmbientMusic();
      return;
    }

    if (typeof window === "undefined") return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    audioCtxRef.current = ctx;
    setMusicPlaying(true);

    // Gentle warm ambient piano-like chords (Fmaj7 -> Cmaj7 -> Am7 -> G6)
    const chords = [
      [349.23, 440.0, 523.25, 659.25],
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [196.0, 246.94, 293.66, 329.63],
    ];
    let step = 0;

    const playChord = () => {
      if (!audioCtxRef.current) return;
      const now = ctx.currentTime;
      const notes = chords[step % chords.length];
      step += 1;

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.09);

        gain.gain.setValueAtTime(0.0001, now + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.035, now + idx * 0.09 + 0.35);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.7);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.09);
        osc.stop(now + 2.8);
      });
    };

    playChord();
    timerRef.current = setInterval(playChord, 2900);
  };

  return (
    <div className="w-full max-w-2xl mx-auto text-center space-y-6">
      <div className="flex justify-center">
        <button
          type="button"
          onClick={toggleAmbientMusic}
          className="inline-flex items-center gap-2 rounded-full glass-surface px-4 py-2 text-xs sm:text-sm hover:border-roseAccent/50 transition-colors"
        >
          {musicPlaying ? (
            <>
              <VolumeX className="w-4 h-4 text-roseAccent" />
              <span>Pause Gentle Melody</span>
            </>
          ) : (
            <>
              <Music className="w-4 h-4 text-champagne" />
              <span>Play Gentle Melody</span>
            </>
          )}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {!revealed ? (
          <motion.div
            key="cover"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.45 }}
            className="space-y-6 py-8"
          >
            <motion.div
              className="w-24 h-24 mx-auto rounded-full primary-btn-gradient flex items-center justify-center shadow-[0_0_55px_rgba(243,107,145,0.5)]"
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Heart className="w-11 h-11 text-white fill-white/90" />
            </motion.div>

            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.22em] text-champagne">
                For {userName}
              </p>
              <h1 className="font-serif text-3xl sm:text-5xl leading-tight text-[var(--text-primary)]">
                {title}
              </h1>
              <p className="max-w-lg mx-auto text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                A place for your smiles, your memories, and all the little things that make you special.
              </p>
            </div>

            <div className="pt-2">
              <GradientButton
                onClick={() => setRevealed(true)}
                className="px-8 py-4 text-base"
              >
                <span>Open Your Surprise ❤️</span>
              </GradientButton>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="revealed"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <GlassCard className="p-7 sm:p-10 text-center space-y-6 border-roseAccent/30 shadow-[0_0_70px_rgba(243,107,145,0.22)]">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-roseAccent/15 text-roseAccent text-xs uppercase tracking-[0.18em]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>A Secret Note For {userName}</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl text-[var(--text-primary)]">
                You Are Deeply Cherished ❤️
              </h2>

              <p className="font-quote italic text-2xl sm:text-3xl leading-relaxed text-[var(--text-primary)]">
                “{message}”
              </p>

              <div className="pt-2 border-t border-[var(--glass-border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[var(--text-secondary)]">
                <span>With all my heart, {partnerName}</span>
                <button
                  type="button"
                  onClick={() => setRevealed(false)}
                  className="inline-flex items-center gap-1.5 text-lavender hover:underline"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Replay Surprise</span>
                </button>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
