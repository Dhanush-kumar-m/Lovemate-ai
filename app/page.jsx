"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Gift, Sparkles, MessageSquareText } from "lucide-react";
import AppShell from "@/components/AppShell";
import LoveAura from "@/components/LoveAura";
import GradientButton from "@/components/GradientButton";
import MoodSelector from "@/components/MoodSelector";
import RomanticMessageCard from "@/components/RomanticMessageCard";
import ThemeToggle from "@/components/ThemeToggle";
import { useLoveMate } from "@/components/LoveMateProvider";
import { getPersonalizedLoveNote } from "@/lib/chatbot";

export default function HomePage() {
  const { state } = useLoveMate();
  const dailyNote = useMemo(() => {
    const notes = getPersonalizedLoveNote(state.profile, state.memories);
    return notes[0];
  }, [state.profile, state.memories]);

  return (
    <AppShell>
      <div className="min-h-[100dvh] signature-gradient/60 px-4 sm:px-8 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto space-y-10">
          {/* Top Bar */}
          <header className="flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2.5 lg:hidden">
              <div className="w-8 h-8 rounded-xl primary-btn-gradient flex items-center justify-center shadow-md">
                <Heart className="w-4 h-4 text-white fill-white/85" />
              </div>
              <span className="font-serif text-lg text-[var(--text-primary)]">
                LoveMate AI
              </span>
            </div>

            <div className="hidden lg:inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-champagne">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Your Little World Of Love</span>
            </div>

            <div className="flex items-center gap-2.5">
              <Link
                href="/surprise"
                className="inline-flex items-center gap-1.5 rounded-full glass-surface px-3.5 py-2 text-xs sm:text-sm font-medium hover:border-roseAccent/50 transition-colors"
              >
                <Gift className="w-4 h-4 text-roseAccent" />
                <span>Surprise</span>
              </Link>
              <ThemeToggle compact />
            </div>
          </header>

          {/* Hero Section */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-center flex flex-col items-center space-y-6 pt-2 sm:pt-6"
          >
            <LoveAura size="md" />

            <div className="space-y-3 max-w-2xl">
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.12] tracking-tight text-[var(--text-primary)]">
                A little love, anytime.
              </h1>
              <p className="font-quote italic text-lg sm:text-xl text-champagne/90">
                Every conversation deserves a little magic.
              </p>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed">
                Your personal companion for sweet conversations, warm words, and beautiful moments—designed to feel calm, intimate, and welcoming every day.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto pt-2">
              <GradientButton href="/chat" className="w-full sm:w-auto px-7 py-3.5">
                <Heart className="w-4 h-4 fill-white/85" />
                <span>Start Your Love Story</span>
              </GradientButton>

              <GradientButton
                href="/chat?mode=text"
                variant="secondary"
                className="w-full sm:w-auto px-6 py-3.5"
              >
                <MessageSquareText className="w-4 h-4 text-lavender" />
                <span>Explore Without Voice</span>
              </GradientButton>
            </div>
          </motion.section>

          {/* Mood Selector */}
          <section className="max-w-3xl mx-auto">
            <MoodSelector />
          </section>

          {/* Personalized Romantic Note + Surprise Teaser */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-3xl mx-auto pb-4">
            <RomanticMessageCard
              title={`Note for ${state.profile.userName || "You"}`}
              message={dailyNote}
            />

            <div className="glass-surface rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-roseAccent">
                  <Gift className="w-3.5 h-3.5" />
                  Special Experience
                </span>
                <h2 className="font-serif text-2xl text-[var(--text-primary)]">
                  A Surprise Waiting For You
                </h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Step into a quiet starlit reveal crafted with personal words and an optional gentle melody.
                </p>
              </div>
              <div>
                <GradientButton href="/surprise" variant="secondary" className="w-full sm:w-auto">
                  <span>Open Surprise Page ❤️</span>
                </GradientButton>
              </div>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
