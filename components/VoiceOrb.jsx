"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mic, MicOff, VolumeX, X, AlertCircle } from "lucide-react";
import LoveAura from "@/components/LoveAura";

/**
 * Full-screen immersive Voice Mode overlay with states: idle, listening, thinking, speaking, error.
 */
export default function VoiceOrb({
  open,
  voiceState = "idle", // "idle" | "listening" | "thinking" | "speaking" | "error"
  moodId,
  spokenText = "",
  replyText = "",
  errorMessage = "",
  speechRecognitionSupported = false,
  onStartListen,
  onStopListen,
  onMuteStop,
  onClose,
}) {
  if (!open) return null;

  const stateLabels = {
    idle: "Tap the orb to speak softly",
    listening: "Listening to your heart...",
    thinking: "Composing a warm reply...",
    speaking: "Speaking with love...",
    error: "Voice hiccup",
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      role="dialog"
      aria-modal="true"
      aria-label="LoveMate AI Voice Mode"
      className="fixed inset-0 z-50 signature-gradient flex flex-col items-center justify-between px-6 py-8 sm:py-12"
    >
      <div className="w-full max-w-xl flex items-center justify-between">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-surface text-xs uppercase tracking-[0.18em]">
          <span className="w-2 h-2 rounded-full bg-roseAccent animate-pulse" />
          <span>Voice Companion</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close voice mode"
          className="w-10 h-10 rounded-full glass-surface flex items-center justify-center hover:bg-white/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-lavender"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex flex-col items-center text-center max-w-lg my-auto">
        <button
          type="button"
          onClick={voiceState === "listening" ? onStopListen : onStartListen}
          disabled={!speechRecognitionSupported}
          aria-label={voiceState === "listening" ? "Stop listening" : "Start listening"}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-lavender rounded-full p-3 transition-transform hover:scale-[1.02]"
        >
          <LoveAura
            moodId={moodId}
            size="lg"
            showLabel={false}
            state={voiceState === "error" ? "idle" : voiceState}
          />
        </button>

        <p className="mt-6 font-serif text-2xl sm:text-3xl text-[var(--text-primary)]">
          {stateLabels[voiceState] || stateLabels.idle}
        </p>

        {spokenText && (
          <p className="mt-4 text-sm sm:text-base text-lavender italic">
            “{spokenText}”
          </p>
        )}

        {replyText && (
          <p className="mt-4 glass-surface rounded-2xl px-5 py-4 text-sm sm:text-base leading-relaxed text-[var(--text-primary)]">
            {replyText}
          </p>
        )}

        {voiceState === "error" && errorMessage && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-roseAccent/15 border border-roseAccent/40 px-4 py-2.5 text-xs sm:text-sm text-roseAccent">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {!speechRecognitionSupported && (
          <p className="mt-4 text-xs sm:text-sm text-[var(--text-secondary)]">
            Microphone recognition is unavailable in this browser. Close voice mode to chat via text anytime.
          </p>
        )}
      </div>

      <div className="flex items-center gap-4 pb-safe">
        <button
          type="button"
          onClick={voiceState === "listening" ? onStopListen : onStartListen}
          disabled={!speechRecognitionSupported}
          className="inline-flex items-center gap-2 rounded-full primary-btn-gradient px-6 py-3 text-sm font-medium text-white shadow-lg disabled:opacity-40"
        >
          {speechRecognitionSupported ? (
            <>
              <Mic className="w-4 h-4" />
              <span>{voiceState === "listening" ? "Stop Mic" : "Speak"}</span>
            </>
          ) : (
            <>
              <MicOff className="w-4 h-4" />
              <span>Mic Unavailable</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onMuteStop}
          className="inline-flex items-center gap-2 rounded-full glass-surface px-5 py-3 text-sm font-medium hover:bg-white/10"
        >
          <VolumeX className="w-4 h-4 text-roseAccent" />
          <span>Mute</span>
        </button>
      </div>
    </motion.div>
  );
}
