"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useLoveMate } from "@/components/LoveMateProvider";

/**
 * Dark (default) / Light mode toggle button.
 */
export default function ThemeToggle({ compact = false }) {
  const { state, updateSettings } = useLoveMate();
  const isLight = state.settings.theme === "light";

  const toggle = () => {
    updateSettings({ theme: isLight ? "dark" : "light" });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isLight ? "Switch to Midnight dark mode" : "Switch to Warm Ivory light mode"}
      className="inline-flex items-center gap-2 rounded-full glass-surface px-3.5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 hover:border-lavender/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-lavender"
    >
      {isLight ? (
        <>
          <Moon className="w-4 h-4 text-roseLight" />
          {!compact && <span>Dark Mode</span>}
        </>
      ) : (
        <>
          <Sun className="w-4 h-4 text-champagne" />
          {!compact && <span>Light Mode</span>}
        </>
      )}
    </button>
  );
}
