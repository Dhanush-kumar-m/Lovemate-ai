"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  clearChatHistoryOnly,
  createInitialConversation,
  deleteAllPersonalData,
  getDefaultState,
  loadAppState,
  saveAppState,
} from "@/lib/storage";

const LoveMateContext = createContext(null);

export function LoveMateProvider({ children }) {
  const [state, setState] = useState(() => getDefaultState());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loaded = loadAppState();
    setState(loaded);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveAppState(state);
  }, [state, hydrated]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    if (state.settings.theme === "light") {
      root.classList.add("light");
      root.classList.remove("dark");
    } else {
      root.classList.add("dark");
      root.classList.remove("light");
    }

    if (state.settings.animationsEnabled === false) {
      root.classList.add("no-animations");
    } else {
      root.classList.remove("no-animations");
    }
  }, [state.settings.theme, state.settings.animationsEnabled]);

  const updateSettings = useCallback((patch) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const updateProfile = useCallback((patch) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  }, []);

  const addMemory = useCallback((memory) => {
    setState((prev) => ({
      ...prev,
      memories: [{ id: `mem-${Date.now()}`, ...memory }, ...prev.memories],
    }));
  }, []);

  const deleteMemory = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      memories: prev.memories.filter((m) => m.id !== id),
    }));
  }, []);

  const addSpecialDate = useCallback((dateItem) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        specialDates: [
          { id: `date-${Date.now()}`, ...dateItem },
          ...(prev.profile.specialDates || []),
        ],
      },
    }));
  }, []);

  const deleteSpecialDate = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        specialDates: (prev.profile.specialDates || []).filter((d) => d.id !== id),
      },
    }));
  }, []);

  const startNewConversation = useCallback(() => {
    setState((prev) => {
      const nextConv = createInitialConversation(prev.profile);
      return {
        ...prev,
        conversations: [nextConv, ...prev.conversations],
        activeConversationId: nextConv.id,
      };
    });
  }, []);

  const selectConversation = useCallback((convId) => {
    setState((prev) => ({
      ...prev,
      activeConversationId: convId,
    }));
  }, []);

  const appendMessages = useCallback((convId, newMessages, titleSuggestion) => {
    setState((prev) => ({
      ...prev,
      conversations: prev.conversations.map((conv) => {
        if (conv.id !== convId) return conv;
        const shouldRename =
          titleSuggestion &&
          (conv.title === "Midnight Whispers" || conv.messages.length <= 2);
        return {
          ...conv,
          title: shouldRename ? titleSuggestion.slice(0, 36) : conv.title,
          updatedAt: new Date().toISOString(),
          messages: [...conv.messages, ...newMessages],
        };
      }),
    }));
  }, []);

  const clearHistory = useCallback(() => {
    setState((prev) => clearChatHistoryOnly(prev));
  }, []);

  const eraseAllData = useCallback(() => {
    const fresh = deleteAllPersonalData();
    setState(fresh);
  }, []);

  const activeConversation =
    state.conversations.find((c) => c.id === state.activeConversationId) ||
    state.conversations[0];

  return (
    <LoveMateContext.Provider
      value={{
        state,
        hydrated,
        activeConversation,
        updateSettings,
        updateProfile,
        addMemory,
        deleteMemory,
        addSpecialDate,
        deleteSpecialDate,
        startNewConversation,
        selectConversation,
        appendMessages,
        clearHistory,
        eraseAllData,
      }}
    >
      {children}
    </LoveMateContext.Provider>
  );
}

export function useLoveMate() {
  const ctx = useContext(LoveMateContext);
  if (!ctx) {
    throw new Error("useLoveMate must be used within LoveMateProvider");
  }
  return ctx;
}
