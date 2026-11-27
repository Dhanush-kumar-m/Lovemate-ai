"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AppShell from "@/components/AppShell";
import SurpriseReveal from "@/components/SurpriseReveal";

export default function SurprisePage() {
  return (
    <AppShell showParticlesHearts>
      <div className="min-h-[100dvh] signature-gradient px-4 sm:px-8 py-6 sm:py-10 flex flex-col justify-between">
        <div className="max-w-4xl w-full mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full glass-surface px-4 py-2 text-xs sm:text-sm text-[var(--text-primary)] hover:border-lavender/50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back Home</span>
          </Link>
        </div>

        <div className="my-auto py-8">
          <SurpriseReveal />
        </div>

        <div className="text-center text-xs text-[var(--text-secondary)] pb-4">
          Crafted with care in Midnight Romance • LoveMate AI
        </div>
      </div>
    </AppShell>
  );
}
