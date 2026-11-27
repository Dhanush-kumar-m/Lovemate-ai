"use client";

import React from "react";
import { MOODS } from "@/lib/moods";
import { useLoveMate } from "@/components/LoveMateProvider";
import MoodCard from "@/components/MoodCard";

/**
 * Horizontal collection of mood cards synced with Love Aura & chatbot tone.
 */
export default function MoodSelector({ className = "" }) {
  const { state, updateSettings } = useLoveMate();

  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-2 px-1">
        <span className="text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">
          Your Current Mood
        </span>
        <span className="text-xs text-[var(--text-secondary)]">
          Changes Love Aura & tone
        </span>
      </div>
      <div
        className="flex items-center gap-2.5 overflow-x-auto pb-1.5 no-scrollbar"
        role="group"
        aria-label="Mood selector"
      >
        {MOODS.map((mood) => (
          <MoodCard
            key={mood.id}
            mood={mood}
            selected={state.settings.mood === mood.id}
            onSelect={(id) => updateSettings({ mood: id })}
          />
        ))}
      </div>
    </div>
  );
}
