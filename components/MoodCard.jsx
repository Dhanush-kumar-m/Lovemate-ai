"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, Feather, Flame, Smile, Moon, CloudRain } from "lucide-react";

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
 * Individual mood card displaying icon, mood label, aura color indicator, and active state.
 */
export default function MoodCard({ mood, selected, onSelect }) {
  const Icon = ICON_MAP[mood.icon] || Heart;

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(mood.id)}
      aria-pressed={selected}
      whileTap={{ scale: 0.96 }}
      className={`group shrink-0 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-left transition-all duration-200 border focus:outline-none focus-visible:ring-2 focus-visible:ring-lavender ${
        selected
          ? `bg-gradient-to-br ${mood.cardGradient} border-white/30 shadow-lg`
          : "glass-surface hover:border-white/25 opacity-85 hover:opacity-100"
      }`}
      style={
        selected
          ? { boxShadow: `0 8px 24px ${mood.glow}` }
          : undefined
      }
    >
      <span
        className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
        style={{
          backgroundColor: `${mood.primary}25`,
          color: mood.primary,
        }}
      >
        <Icon className="w-4 h-4" />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-xs sm:text-sm font-medium text-[var(--text-primary)]">
          {mood.label}
        </span>
        <span className="text-[10px] text-[var(--text-secondary)]">{mood.auraName}</span>
      </span>
    </motion.button>
  );
}
