"use client";

import React from "react";
import { Heart, Sparkles } from "lucide-react";
import GlassCard from "@/components/GlassCard";

/**
 * Elegant card rendering a personalized romantic note in Cormorant Garamond.
 */
export default function RomanticMessageCard({ title = "A Little Love Note", message, dateLabel }) {
  return (
    <GlassCard className="p-6 sm:p-7 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-roseAccent/15 blur-2xl"
      />
      <div className="relative z-10 space-y-3">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-champagne">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            {title}
          </span>
          {dateLabel && <span className="text-[var(--text-secondary)]">{dateLabel}</span>}
        </div>

        <p className="font-quote italic text-xl sm:text-2xl leading-relaxed text-[var(--text-primary)]">
          “{message}”
        </p>

        <div className="flex items-center gap-1.5 text-xs text-roseAccent pt-1">
          <Heart className="w-3.5 h-3.5 fill-roseAccent" />
          <span>Made with warmth for you</span>
        </div>
      </div>
    </GlassCard>
  );
}
