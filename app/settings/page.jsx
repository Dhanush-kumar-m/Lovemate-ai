"use client";

import React, { useEffect, useState } from "react";
import { Check, ShieldCheck, Trash2, Palette, Heart } from "lucide-react";
import AppShell from "@/components/AppShell";
import GlassCard from "@/components/GlassCard";
import GradientButton from "@/components/GradientButton";
import ThemeToggle from "@/components/ThemeToggle";
import VoiceSelector from "@/components/VoiceSelector";
import MoodSelector from "@/components/MoodSelector";
import { useLoveMate } from "@/components/LoveMateProvider";

const PersonalIcon = Heart;

export default function SettingsPage() {
  const { state, updateProfile, updateSettings, clearHistory, eraseAllData } = useLoveMate();

  const [userName, setUserName] = useState(state.profile.userName || "");
  const [partnerName, setPartnerName] = useState(state.profile.partnerName || "");
  const [companionName, setCompanionName] = useState(state.profile.companionName || "LoveMate AI");
  const [surpriseTitle, setSurpriseTitle] = useState(state.profile.surpriseTitle || "");
  const [surpriseMessage, setSurpriseMessage] = useState(state.profile.surpriseMessage || "");
  const [savedProfile, setSavedProfile] = useState(false);
  const [statusNotice, setStatusNotice] = useState("");

  useEffect(() => {
    setUserName(state.profile.userName || "");
    setPartnerName(state.profile.partnerName || "");
    setCompanionName(state.profile.companionName || "LoveMate AI");
    setSurpriseTitle(state.profile.surpriseTitle || "");
    setSurpriseMessage(state.profile.surpriseMessage || "");
  }, [state.profile]);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({
      userName: userName.trim() || "My Love",
      partnerName: partnerName.trim() || "Someone Special",
      companionName: companionName.trim() || "LoveMate AI",
      surpriseTitle: surpriseTitle.trim() || "Someone made this little world just for you.",
      surpriseMessage: surpriseMessage.trim(),
    });
    setSavedProfile(true);
    setTimeout(() => setSavedProfile(false), 2200);
  };

  const handleClearChat = () => {
    clearHistory();
    setStatusNotice("Chat history cleared on this device.");
    setTimeout(() => setStatusNotice(""), 2600);
  };

  const handleEraseAll = () => {
    eraseAllData();
    setStatusNotice("All local personal data and conversations have been reset.");
    setTimeout(() => setStatusNotice(""), 2800);
  };

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-6 sm:py-10 space-y-8 pb-12">
        <header>
          <p className="text-xs uppercase tracking-[0.18em] text-champagne">
            Personalization & Controls
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-[var(--text-primary)] mt-1">
            Settings
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Customize names, surprise message, voice options, Midnight Romance appearance, and privacy.
          </p>
        </header>

        {/* Personalization Section */}
        <GlassCard className="p-5 sm:p-6 space-y-5">
          <div className="flex items-center gap-2">
            <PersonalIcon className="w-5 h-5 text-roseAccent" />
            <h2 className="font-serif text-xl text-[var(--text-primary)]">
              Personalization & Surprise Note
            </h2>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="user-name"
                  className="block text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="user-name"
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="e.g., Dhana"
                  className="w-full rounded-xl glass-surface px-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-lavender"
                />
              </div>

              <div>
                <label
                  htmlFor="partner-name"
                  className="block text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-1.5"
                >
                  Partner&apos;s Name
                </label>
                <input
                  id="partner-name"
                  type="text"
                  value={partnerName}
                  onChange={(e) => setPartnerName(e.target.value)}
                  placeholder="e.g., Dhanush"
                  className="w-full rounded-xl glass-surface px-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-lavender"
                />
              </div>

              <div>
                <label
                  htmlFor="companion-name"
                  className="block text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-1.5"
                >
                  Companion Name
                </label>
                <input
                  id="companion-name"
                  type="text"
                  value={companionName}
                  onChange={(e) => setCompanionName(e.target.value)}
                  placeholder="LoveMate AI"
                  className="w-full rounded-xl glass-surface px-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-lavender"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="surprise-title"
                className="block text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-1.5"
              >
                Surprise Headline
              </label>
              <input
                id="surprise-title"
                type="text"
                value={surpriseTitle}
                onChange={(e) => setSurpriseTitle(e.target.value)}
                className="w-full rounded-xl glass-surface px-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-lavender"
              />
            </div>

            <div>
              <label
                htmlFor="surprise-msg"
                className="block text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-1.5"
              >
                Surprise Personal Message
              </label>
              <textarea
                id="surprise-msg"
                rows={3}
                value={surpriseMessage}
                onChange={(e) => setSurpriseMessage(e.target.value)}
                className="w-full rounded-xl glass-surface px-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-lavender resize-none"
              />
            </div>

            <div className="flex justify-end">
              <GradientButton type="submit">
                {savedProfile ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Saved Personalization</span>
                  </>
                ) : (
                  <span>Save Personalization</span>
                )}
              </GradientButton>
            </div>
          </form>
        </GlassCard>

        {/* Voice Settings */}
        <section id="voice">
          <VoiceSelector />
        </section>

        {/* Appearance & Mood */}
        <section id="appearance">
          <GlassCard className="p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Palette className="w-5 h-5 text-lavender" />
                <div>
                  <h2 className="font-serif text-xl text-[var(--text-primary)]">
                    Appearance & Accessibility
                  </h2>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                    Switch between Midnight Dark Mode and Warm Ivory Light Mode.
                  </p>
                </div>
              </div>
              <ThemeToggle />
            </div>

            <MoodSelector />

            <label className="flex items-center justify-between gap-3 rounded-xl glass-surface px-4 py-3 cursor-pointer">
              <div>
                <span className="block text-sm font-medium text-[var(--text-primary)]">
                  Enable smooth animations & floating particles
                </span>
                <span className="block text-xs text-[var(--text-secondary)]">
                  Turn off for a still, low-motion experience (also honors OS reduced motion).
                </span>
              </div>
              <input
                type="checkbox"
                checked={state.settings.animationsEnabled !== false}
                onChange={(e) => updateSettings({ animationsEnabled: e.target.checked })}
                className="w-4 h-4 accent-roseAccent"
              />
            </label>
          </GlassCard>
        </section>

        {/* Privacy & Data Deletion */}
        <section id="privacy">
          <GlassCard className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-champagne" />
              <h2 className="font-serif text-xl text-[var(--text-primary)]">
                Privacy, Transparency & Data Control
              </h2>
            </div>

            <div className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              <p>
                <strong className="text-[var(--text-primary)]">AI Companion Notice:</strong> LoveMate AI is an interactive JavaScript romantic companion experience—not a real person or human counselor.
              </p>
              <p>
                <strong className="text-[var(--text-primary)]">Local Device Storage:</strong> Your chats, names, memories, and preferences are stored only in your browser&apos;s LocalStorage on this device and are never uploaded to an external database.
              </p>
              <p>
                <strong className="text-[var(--text-primary)]">Microphone & Speech:</strong> Voice input uses your browser&apos;s Web Speech API only when you tap the microphone button. Some browsers may process speech recognition through their built-in speech service.
              </p>
            </div>

            {statusNotice && (
              <div className="rounded-xl bg-lavender/15 border border-lavender/35 px-4 py-2.5 text-xs sm:text-sm text-[var(--text-primary)]">
                {statusNotice}
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={handleClearChat}
                className="inline-flex items-center gap-2 rounded-full glass-surface px-4 py-2.5 text-xs sm:text-sm hover:border-roseAccent/50 transition-colors"
              >
                <Trash2 className="w-4 h-4 text-roseAccent" />
                <span>Clear Chat History</span>
              </button>

              <button
                type="button"
                onClick={handleEraseAll}
                className="inline-flex items-center gap-2 rounded-full border border-roseAccent/50 bg-roseAccent/15 px-4 py-2.5 text-xs sm:text-sm text-roseAccent hover:bg-roseAccent/25 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete All Personal Data</span>
              </button>
            </div>
          </GlassCard>
        </section>
      </div>
    </AppShell>
  );
}
