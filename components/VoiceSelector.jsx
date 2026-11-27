"use client";

import React, { useEffect, useState } from "react";
import { Volume2, Check, MessageSquareText, Sparkles } from "lucide-react";
import {
  getAvailableVoices,
  isSpeechSynthesisSupported,
  speakText,
  stopSpeaking,
} from "@/lib/speech";
import { useLoveMate } from "@/components/LoveMateProvider";
import GlassCard from "@/components/GlassCard";
import GradientButton from "@/components/GradientButton";

/**
 * Voice selection panel supporting available browser voices, male/female preference filter,
 * text-only mode, preview button, and preference saving.
 */
export default function VoiceSelector() {
  const { state, updateSettings } = useLoveMate();
  const [voices, setVoices] = useState([]);
  const [supported, setSupported] = useState(false);
  const [genderPref, setGenderPref] = useState(state.settings.voiceGenderPref || "all");
  const [selectedURI, setSelectedURI] = useState(state.settings.selectedVoiceURI || "");
  const [textOnly, setTextOnly] = useState(state.settings.voiceMode === "text-only");
  const [autoSpeak, setAutoSpeak] = useState(Boolean(state.settings.autoSpeakReplies));
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setGenderPref(state.settings.voiceGenderPref || "all");
    setSelectedURI(state.settings.selectedVoiceURI || "");
    setTextOnly(state.settings.voiceMode === "text-only");
    setAutoSpeak(Boolean(state.settings.autoSpeakReplies));
  }, [state.settings]);

  useEffect(() => {
    const ok = isSpeechSynthesisSupported();
    setSupported(ok);
    if (!ok) return;

    const load = () => {
      setVoices(getAvailableVoices());
    };
    load();

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.addEventListener?.("voiceschanged", load);
      return () => {
        window.speechSynthesis.removeEventListener?.("voiceschanged", load);
      };
    }
  }, []);

  const filteredVoices = voices.filter((v) => {
    if (genderPref === "all") return true;
    return v.inferredGender === genderPref || v.inferredGender === "unknown";
  });

  const handlePreview = () => {
    const name = state.profile.userName?.trim() || "love";
    speakText(
      `Hey ${name}, this is how I will sound whenever we share a quiet moment together.`,
      {
        voiceURI: selectedURI,
        genderPref,
      }
    );
  };

  const handleSave = () => {
    stopSpeaking();
    updateSettings({
      voiceMode: textOnly ? "text-only" : "voice",
      voiceGenderPref: genderPref,
      selectedVoiceURI: selectedURI,
      autoSpeakReplies: textOnly ? false : autoSpeak,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2200);
  };

  return (
    <GlassCard className="p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-serif text-xl text-[var(--text-primary)]">
            Voice & Reply Experience
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
            Choose spoken voice preferences or switch to peaceful text-only conversations.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setTextOnly((v) => !v)}
          aria-pressed={textOnly}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium border transition-colors ${
            textOnly
              ? "primary-btn-gradient text-white border-transparent"
              : "glass-surface text-[var(--text-primary)] hover:border-lavender/40"
          }`}
        >
          <MessageSquareText className="w-4 h-4" />
          <span>{textOnly ? "Text-Only Mode Active" : "Switch to Text-Only"}</span>
        </button>
      </div>

      {!supported ? (
        <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-xs sm:text-sm text-[var(--text-primary)]">
          Speech synthesis is not available in this browser. LoveMate AI will continue seamlessly in text mode.
        </div>
      ) : (
        !textOnly && (
          <div className="space-y-4">
            <div>
              <span className="block text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-2">
                Voice Preference
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "all", label: "All Voices" },
                  { id: "female", label: "Female Preference" },
                  { id: "male", label: "Male Preference" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setGenderPref(opt.id)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm border transition-all ${
                      genderPref === opt.id
                        ? "border-roseAccent bg-roseAccent/20 text-[var(--text-primary)]"
                        : "glass-surface text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-[var(--text-secondary)] mt-2">
                Note: Browser voices vary by device and don&apos;t always expose gender metadata, so all compatible voices are shown for selection.
              </p>
            </div>

            <div>
              <label
                htmlFor="voice-select"
                className="block text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-2"
              >
                Available Device Voices ({filteredVoices.length})
              </label>
              <select
                id="voice-select"
                value={selectedURI}
                onChange={(e) => setSelectedURI(e.target.value)}
                className="w-full rounded-xl glass-surface px-4 py-3 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-lavender bg-midnight/80"
              >
                <option value="">Automatic Best Match</option>
                {filteredVoices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                    {v.inferredGender !== "unknown" ? ` • ${v.inferredGender}` : ""}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-center justify-between gap-3 rounded-xl glass-surface px-4 py-3 cursor-pointer">
              <div>
                <span className="block text-sm font-medium text-[var(--text-primary)]">
                  Auto-speak companion replies
                </span>
                <span className="block text-xs text-[var(--text-secondary)]">
                  Automatically read new LoveMate replies aloud in chat.
                </span>
              </div>
              <input
                type="checkbox"
                checked={autoSpeak}
                onChange={(e) => setAutoSpeak(e.target.checked)}
                className="w-4 h-4 accent-roseAccent"
              />
            </label>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <GradientButton variant="secondary" onClick={handlePreview}>
                <Volume2 className="w-4 h-4 text-lavender" />
                <span>Preview Voice</span>
              </GradientButton>

              <GradientButton onClick={handleSave}>
                {savedNotice ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Saved</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Save Preference</span>
                  </>
                )}
              </GradientButton>
            </div>
          </div>
        )
      )}

      {textOnly && (
        <div className="flex justify-end">
          <GradientButton onClick={handleSave}>
            {savedNotice ? (
              <>
                <Check className="w-4 h-4" />
                <span>Saved</span>
              </>
            ) : (
              <span>Save Text-Only Preference</span>
            )}
          </GradientButton>
        </div>
      )}
    </GlassCard>
  );
}
