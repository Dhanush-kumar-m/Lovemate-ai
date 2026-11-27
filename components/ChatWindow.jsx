"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Settings, Sparkles, SlidersHorizontal } from "lucide-react";
import { useLoveMate } from "@/components/LoveMateProvider";
import { generateBotReply, QUICK_PROMPTS } from "@/lib/chatbot";
import {
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
  speakText,
  startListening,
  stopSpeaking,
} from "@/lib/speech";
import LoveAura from "@/components/LoveAura";
import MoodSelector from "@/components/MoodSelector";
import ChatBubble from "@/components/ChatBubble";
import ChatInput from "@/components/ChatInput";
import VoiceOrb from "@/components/VoiceOrb";

/**
 * Core LoveMate AI chat workspace with max-width 760px, voice mode, and mood synchronization.
 */
export default function ChatWindow({ initialMode }) {
  const { state, activeConversation, appendMessages } = useLoveMate();
  const [input, setInput] = useState("");
  const [showMoods, setShowMoods] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState(null);
  const [voiceModeOpen, setVoiceModeOpen] = useState(false);
  const [voiceState, setVoiceState] = useState("idle");
  const [interimText, setInterimText] = useState("");
  const [voiceReplyText, setVoiceReplyText] = useState("");
  const [voiceError, setVoiceError] = useState("");
  const [recSupported, setRecSupported] = useState(false);
  const [ttsSupported, setTtsSupported] = useState(false);

  const recognitionRef = useRef(null);
  const scrollEndRef = useRef(null);

  const isTextOnly = state.settings.voiceMode === "text-only" || initialMode === "text";
  const messages = activeConversation?.messages || [];

  useEffect(() => {
    setRecSupported(isSpeechRecognitionSupported());
    setTtsSupported(isSpeechSynthesisSupported());
    return () => {
      stopSpeaking();
      recognitionRef.current?.abort?.();
    };
  }, []);

  useEffect(() => {
    if (initialMode === "voice" && !isTextOnly) {
      setVoiceModeOpen(true);
    }
  }, [initialMode, isTextOnly]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const speakReply = (msg) => {
    if (!ttsSupported || isTextOnly) return;
    setSpeakingMessageId(msg.id);
    speakText(msg.text, {
      voiceURI: state.settings.selectedVoiceURI,
      genderPref: state.settings.voiceGenderPref,
      onStart: () => {
        if (voiceModeOpen) setVoiceState("speaking");
      },
      onEnd: () => {
        setSpeakingMessageId(null);
        if (voiceModeOpen) setVoiceState("idle");
      },
      onError: (errMsg) => {
        setSpeakingMessageId(null);
        if (errMsg && voiceModeOpen) {
          setVoiceError(errMsg);
          setVoiceState("error");
        }
      },
    });
  };

  const handleStopSpeak = () => {
    stopSpeaking();
    setSpeakingMessageId(null);
    if (voiceModeOpen) setVoiceState("idle");
  };

  const sendMessage = (rawText, { fromVoice = false } = {}) => {
    const trimmed = rawText.trim();
    if (!trimmed || !activeConversation) return;

    const now = new Date().toISOString();
    const userMsg = {
      id: `msg-u-${Date.now()}`,
      role: "user",
      mood: state.settings.mood,
      text: trimmed,
      createdAt: now,
    };

    const lastAssistant = [...messages].reverse().find((m) => m.role === "assistant");
    const replyText = generateBotReply({
      userMessage: trimmed,
      mood: state.settings.mood,
      profile: state.profile,
      memories: state.memories,
      lastAssistantText: lastAssistant?.text || "",
    });

    const botMsg = {
      id: `msg-a-${Date.now() + 1}`,
      role: "assistant",
      mood: state.settings.mood,
      text: replyText,
      createdAt: new Date(Date.now() + 250).toISOString(),
    };

    appendMessages(activeConversation.id, [userMsg, botMsg], trimmed);
    setInput("");

    if (fromVoice) {
      setVoiceReplyText(replyText);
      if (ttsSupported && !isTextOnly) {
        speakReply(botMsg);
      } else {
        setVoiceState("idle");
      }
    } else if (state.settings.autoSpeakReplies && ttsSupported && !isTextOnly) {
      speakReply(botMsg);
    }
  };

  const toggleListening = ({ forVoiceModal = false } = {}) => {
    if (!recSupported) return;

    if (voiceState === "listening") {
      recognitionRef.current?.stop?.();
      setVoiceState("idle");
      return;
    }

    stopSpeaking();
    setVoiceError("");
    setInterimText("");
    setVoiceState("listening");

    recognitionRef.current = startListening({
      onStart: () => setVoiceState("listening"),
      onInterim: (text) => {
        setInterimText(text);
        if (!forVoiceModal) setInput(text);
      },
      onResult: (finalText) => {
        setInterimText(finalText);
        if (forVoiceModal) {
          setVoiceState("thinking");
          setTimeout(() => sendMessage(finalText, { fromVoice: true }), 350);
        } else {
          setInput(finalText);
          setVoiceState("idle");
        }
      },
      onError: (err) => {
        setVoiceError(err);
        setVoiceState("error");
      },
      onEnd: () => {
        setVoiceState((curr) => (curr === "listening" ? "idle" : curr));
      },
    });
  };

  return (
    <div className="flex flex-col h-[calc(100dvh-5rem)] lg:h-[100dvh] w-full max-w-[760px] mx-auto px-3 sm:px-6 pt-3 sm:pt-5 pb-3">
      {/* Minimal Chat Header */}
      <header className="glass-surface rounded-2xl px-4 py-3 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <LoveAura size="xs" showLabel={false} />
          <div className="min-w-0">
            <h1 className="font-serif text-base sm:text-lg text-[var(--text-primary)] truncate">
              {state.profile.companionName || "LoveMate AI"}
            </h1>
            <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>Ready • {isTextOnly ? "Text Mode" : "Voice & Text"}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowMoods((v) => !v)}
            aria-expanded={showMoods}
            aria-label="Toggle mood selector"
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium glass-surface hover:border-lavender/40 transition-colors"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-lavender" />
            <span className="hidden sm:inline">Mood</span>
          </button>

          {!isTextOnly && (
            <button
              type="button"
              onClick={() => setVoiceModeOpen(true)}
              aria-label="Open voice mode"
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium primary-btn-gradient text-white shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Voice Mode</span>
            </button>
          )}

          <Link
            href="/settings"
            aria-label="Chat settings"
            className="w-9 h-9 rounded-xl glass-surface flex items-center justify-center hover:border-roseAccent/40 transition-colors"
          >
            <Settings className="w-4 h-4 text-[var(--text-secondary)]" />
          </Link>
        </div>
      </header>

      {/* Expandable Mood Selector */}
      {showMoods && (
        <div className="mt-3 shrink-0">
          <MoodSelector />
        </div>
      )}

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
        {messages.map((msg) => (
          <ChatBubble
            key={msg.id}
            message={msg}
            speechSupported={ttsSupported && !isTextOnly}
            isSpeaking={speakingMessageId === msg.id}
            onSpeak={speakReply}
            onStopSpeak={handleStopSpeak}
          />
        ))}
        <div ref={scrollEndRef} />
      </div>

      {/* Quick Starters & Voice Fallback Notice */}
      <div className="shrink-0 space-y-2.5 pt-1">
        {!recSupported && !isTextOnly && (
          <p className="text-[11px] text-center text-[var(--text-secondary)]">
            Microphone voice input isn&apos;t supported in this browser—feel free to type anytime.
          </p>
        )}

        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => sendMessage(prompt)}
              className="shrink-0 rounded-full glass-surface px-3.5 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-roseAccent/40 transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        <ChatInput
          value={input}
          onChange={setInput}
          onSubmit={() => sendMessage(input)}
          isListening={voiceState === "listening"}
          speechRecognitionSupported={recSupported}
          textOnlyMode={isTextOnly}
          onToggleListening={() => toggleListening({ forVoiceModal: false })}
          onOpenVoiceMode={() => setVoiceModeOpen(true)}
        />
      </div>

      {/* Immersive Voice Mode */}
      <VoiceOrb
        open={voiceModeOpen}
        voiceState={voiceState}
        moodId={state.settings.mood}
        spokenText={interimText}
        replyText={voiceReplyText}
        errorMessage={voiceError}
        speechRecognitionSupported={recSupported}
        onStartListen={() => toggleListening({ forVoiceModal: true })}
        onStopListen={() => toggleListening({ forVoiceModal: true })}
        onMuteStop={handleStopSpeak}
        onClose={() => {
          handleStopSpeak();
          recognitionRef.current?.abort?.();
          setVoiceModeOpen(false);
        }}
      />
    </div>
  );
}
