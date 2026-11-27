"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, Feather, Flame, Smile, Moon, CloudRain } from "lucide-react";
import { getMoodById } from "@/lib/moods";
import { useLoveMate } from "@/components/LoveMateProvider";

const ICON_MAP = {
  Heart,
  Sparkles,
  Feather,
  Flame,
  Smile,
  Moon,
  CloudRain,
};

/**
 * Signature Love Aura animated glowing orb that adapts to the active mood.
 */
export default function LoveAura({
  moodId,
  size = "md",
  showLabel = true,
  state = "idle",
  className = "",
}) {
  const { state: appState } = useLoveMate();
  const mood = getMoodById(moodId || appState.settings.mood);
  const animationsEnabled = appState.settings.animationsEnabled !== false;
  const Icon = ICON_MAP[mood.icon] || Heart;

  const sizeClasses = {
    xs: "w-9 h-9",
    sm: "w-14 h-14",
    md: "w-28 h-28 sm:w-32 sm:h-32",
    lg: "w-44 h-44 sm:w-52 sm:h-52",
  };

  const iconSizes = {
    xs: "w-4 h-4",
    sm: "w-5 h-5",
    md: "w-8 h-8",
    lg: "w-11 h-11",
  };

  const isSpeaking = state === "speaking";
  const isListening = state === "listening";
  const isThinking = state === "thinking";

  return (
    <div className={`inline-flex flex-col items-center gap-3 ${className}`}>
      <div className={`relative flex items-center justify-center ${sizeClasses[size] || sizeClasses.md}`}>
        {/* Outer atmospheric halo */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 rounded-full blur-2xl opacity-70"
          style={{
            background: `radial-gradient(circle, ${mood.primary} 0%, ${mood.secondary} 55%, transparent 78%)`,
          }}
          animate={
            animationsEnabled
              ? {
                  scale: isSpeaking ? [1, 1.24, 1] : isListening ? [1, 1.18, 1] : [1, 1.08, 1],
                  opacity: isSpeaking ? [0.65, 0.95, 0.65] : [0.5, 0.75, 0.5],
                }
              : {}
          }
          transition={{
            duration: isSpeaking ? 1.6 : 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Listening ripples */}
        {isListening && animationsEnabled && (
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2"
            style={{ borderColor: mood.primary }}
            initial={{ scale: 0.9, opacity: 0.8 }}
            animate={{ scale: 1.55, opacity: 0 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
          />
        )}

        {/* Core glowing orb */}
        <motion.div
          className="relative z-10 w-full h-full rounded-full flex items-center justify-center border border-white/25 shadow-2xl"
          style={{
            background: `radial-gradient(circle at 30% 25%, #FFFFFF55 0%, ${mood.primary} 48%, ${mood.secondary} 100%)`,
            boxShadow: `0 0 42px ${mood.glow}, inset 0 0 24px rgba(255,255,255,0.28)`,
          }}
          animate={
            animationsEnabled
              ? {
                  rotate: isThinking ? 360 : 0,
                  scale: isSpeaking ? [1, 1.07, 0.98, 1.05, 1] : [1, 1.03, 1],
                }
              : {}
          }
          transition={{
            rotate: { duration: 4, repeat: Infinity, ease: "linear" },
            scale: { duration: isSpeaking ? 1.5 : 2.8, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <Icon className={`${iconSizes[size] || iconSizes.md} text-white drop-shadow`} />
        </motion.div>
      </div>

      {showLabel && (
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-surface text-xs tracking-wide">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: mood.primary }}
            aria-hidden="true"
          />
          <span className="font-medium opacity-90">{mood.label} Aura</span>
          <span className="opacity-60">• {mood.auraName}</span>
        </div>
      )}
    </div>
  );
}
