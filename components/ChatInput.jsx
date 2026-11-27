"use client";

import React from "react";
import { Mic, MicOff, Send, Sparkles } from "lucide-react";

/**
 * Glass-like chat input bar with text input, microphone button, voice mode button, and send button.
 */
export default function ChatInput({
  value,
  onChange,
  onSubmit,
  isListening = false,
  speechRecognitionSupported = false,
  textOnlyMode = false,
  onToggleListening,
  onOpenVoiceMode,
  disabled = false,
}) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (value.trim() && !disabled) {
        onSubmit();
      }
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (value.trim() && !disabled) onSubmit();
      }}
      className="glass-surface rounded-2xl p-2 sm:p-2.5 flex items-end gap-2 shadow-[0_12px_36px_rgba(9,11,26,0.35)]"
    >
      {!textOnlyMode && (
        <button
          type="button"
          onClick={onToggleListening}
          disabled={!speechRecognitionSupported}
          aria-label={
            !speechRecognitionSupported
              ? "Voice input unavailable in this browser"
              : isListening
              ? "Stop listening"
              : "Speak using microphone"
          }
          title={
            !speechRecognitionSupported
              ? "Voice input isn't supported in this browser"
              : isListening
              ? "Listening... click to stop"
              : "Speak message"
          }
          className={`shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-lavender ${
            !speechRecognitionSupported
              ? "opacity-40 cursor-not-allowed bg-white/5"
              : isListening
              ? "bg-roseAccent text-white animate-pulse shadow-[0_0_20px_rgba(243,107,145,0.6)]"
              : "bg-white/5 hover:bg-white/15 text-[var(--text-primary)]"
          }`}
        >
          {speechRecognitionSupported ? (
            <Mic className="w-5 h-5" />
          ) : (
            <MicOff className="w-5 h-5" />
          )}
        </button>
      )}

      <textarea
        rows={1}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={
          isListening
            ? "Listening to your voice..."
            : "Write something sweet or share how you feel..."
        }
        aria-label="Message input"
        className="flex-1 bg-transparent resize-none max-h-28 py-2.5 px-2 text-sm sm:text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none"
      />

      {!textOnlyMode && (
        <button
          type="button"
          onClick={onOpenVoiceMode}
          aria-label="Open immersive voice mode"
          title="Immersive Voice Mode"
          className="hidden sm:flex shrink-0 w-11 h-11 rounded-xl items-center justify-center bg-white/5 hover:bg-white/15 text-lavender transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-lavender"
        >
          <Sparkles className="w-5 h-5" />
        </button>
      )}

      <button
        type="submit"
        disabled={!value.trim() || disabled}
        aria-label="Send message"
        className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-xl primary-btn-gradient text-white flex items-center justify-center transition-all duration-200 hover:brightness-105 disabled:opacity-40 disabled:pointer-events-none focus:outline-none focus-visible:ring-2 focus-visible:ring-lavender"
      >
        <Send className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
    </form>
  );
}
