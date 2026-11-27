"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart, Volume2, Square } from "lucide-react";

/**
 * Message bubble for User (rose-to-lavender gradient) and LoveMate AI (plum glass surface).
 */
export default function ChatBubble({
  message,
  isSpeaking = false,
  speechSupported = false,
  onSpeak,
  onStopSpeak,
}) {
  const isUser = message.role === "user";
  const timeString = message.createdAt
    ? new Date(message.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.32, ease: "easeOut" }}
      className={`flex items-end gap-2.5 ${isUser ? "justify-end" : "justify-start"}`}
    >
      {!isUser && (
        <div
          className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center primary-btn-gradient shadow-md mb-1"
          aria-hidden="true"
        >
          <Heart className="w-4 h-4 text-white fill-white/80" />
        </div>
      )}

      <div
        className={`max-w-[82%] sm:max-w-[74%] rounded-2xl px-4 py-3 text-sm sm:text-[15px] leading-relaxed ${
          isUser
            ? "primary-btn-gradient text-white rounded-br-sm shadow-[0_8px_28px_rgba(243,107,145,0.28)]"
            : "glass-surface text-[var(--text-primary)] rounded-bl-sm border-[var(--glass-border)] shadow-[0_6px_24px_rgba(184,161,255,0.1)]"
        }`}
      >
        <p className="whitespace-pre-wrap break-words">{message.text}</p>

        <div
          className={`mt-2 flex items-center justify-between gap-3 text-[11px] ${
            isUser ? "text-white/75" : "text-[var(--text-secondary)]"
          }`}
        >
          <span>{timeString}</span>

          {!isUser && speechSupported && (
            <button
              type="button"
              onClick={() => (isSpeaking ? onStopSpeak?.() : onSpeak?.(message))}
              aria-label={isSpeaking ? "Stop voice playback" : "Listen to reply"}
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-lavender"
            >
              {isSpeaking ? (
                <>
                  <Square className="w-3 h-3 text-roseAccent fill-roseAccent" />
                  <span>Stop</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-lavender" />
                  <span>Listen</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
