"use client";

import React, { useState } from "react";
import { BookHeart, CalendarHeart, Plus, Trash2, Sparkles, Gift } from "lucide-react";
import AppShell from "@/components/AppShell";
import GlassCard from "@/components/GlassCard";
import GradientButton from "@/components/GradientButton";
import RomanticMessageCard from "@/components/RomanticMessageCard";
import { useLoveMate } from "@/components/LoveMateProvider";
import { getPersonalizedLoveNote } from "@/lib/chatbot";

export default function MemoriesPage() {
  const { state, addMemory, deleteMemory, addSpecialDate, deleteSpecialDate } = useLoveMate();

  const [memTitle, setMemTitle] = useState("");
  const [memDate, setMemDate] = useState("");
  const [memNote, setMemNote] = useState("");

  const [dateTitle, setDateTitle] = useState("");
  const [dateValue, setDateValue] = useState("");
  const [dateNote, setDateNote] = useState("");

  const personalizedNotes = getPersonalizedLoveNote(state.profile, state.memories);

  const handleAddMemory = (e) => {
    e.preventDefault();
    if (!memTitle.trim() || !memNote.trim()) return;
    addMemory({
      title: memTitle.trim(),
      date: memDate || new Date().toISOString().slice(0, 10),
      mood: state.settings.mood,
      note: memNote.trim(),
    });
    setMemTitle("");
    setMemDate("");
    setMemNote("");
  };

  const handleAddDate = (e) => {
    e.preventDefault();
    if (!dateTitle.trim() || !dateValue) return;
    addSpecialDate({
      title: dateTitle.trim(),
      date: dateValue,
      note: dateNote.trim(),
    });
    setDateTitle("");
    setDateValue("");
    setDateNote("");
  };

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-6 sm:py-10 space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-champagne">
              Personal Keepsakes
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl text-[var(--text-primary)] mt-1">
              Memories & Special Dates
            </h1>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Stored privately on your device so LoveMate AI can personalize warm messages for you.
            </p>
          </div>

          <GradientButton href="/surprise" variant="secondary">
            <Gift className="w-4 h-4 text-roseAccent" />
            <span>Open Surprise</span>
          </GradientButton>
        </header>

        {/* Personalized Message Showcase */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {personalizedNotes.slice(0, 2).map((note, idx) => (
            <RomanticMessageCard
              key={idx}
              title={idx === 0 ? "Morning Warmth" : "Heartfelt Reminder"}
              message={note}
            />
          ))}
        </section>

        {/* Forms Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Add Memory */}
          <GlassCard className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <BookHeart className="w-5 h-5 text-roseAccent" />
              <h2 className="font-serif text-xl text-[var(--text-primary)]">
                Save a Favorite Memory
              </h2>
            </div>

            <form onSubmit={handleAddMemory} className="space-y-3">
              <input
                type="text"
                placeholder="Memory title (e.g., Sunset Coffee Walk)"
                value={memTitle}
                onChange={(e) => setMemTitle(e.target.value)}
                className="w-full rounded-xl glass-surface px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:ring-2 focus:ring-lavender"
              />
              <input
                type="date"
                value={memDate}
                onChange={(e) => setMemDate(e.target.value)}
                className="w-full rounded-xl glass-surface px-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-lavender"
              />
              <textarea
                rows={3}
                placeholder="What made this moment unforgettable?"
                value={memNote}
                onChange={(e) => setMemNote(e.target.value)}
                className="w-full rounded-xl glass-surface px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:ring-2 focus:ring-lavender resize-none"
              />
              <GradientButton type="submit" className="w-full">
                <Plus className="w-4 h-4" />
                <span>Add Memory</span>
              </GradientButton>
            </form>
          </GlassCard>

          {/* Add Special Date */}
          <GlassCard className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <CalendarHeart className="w-5 h-5 text-lavender" />
              <h2 className="font-serif text-xl text-[var(--text-primary)]">
                Add a Special Date
              </h2>
            </div>

            <form onSubmit={handleAddDate} className="space-y-3">
              <input
                type="text"
                placeholder="Occasion (e.g., Anniversary, First Trip)"
                value={dateTitle}
                onChange={(e) => setDateTitle(e.target.value)}
                className="w-full rounded-xl glass-surface px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:ring-2 focus:ring-lavender"
              />
              <input
                type="date"
                value={dateValue}
                onChange={(e) => setDateValue(e.target.value)}
                className="w-full rounded-xl glass-surface px-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-lavender"
              />
              <textarea
                rows={3}
                placeholder="Short sweet note for this milestone..."
                value={dateNote}
                onChange={(e) => setDateNote(e.target.value)}
                className="w-full rounded-xl glass-surface px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:ring-2 focus:ring-lavender resize-none"
              />
              <GradientButton type="submit" variant="secondary" className="w-full">
                <Sparkles className="w-4 h-4 text-champagne" />
                <span>Save Special Date</span>
              </GradientButton>
            </form>
          </GlassCard>
        </section>

        {/* Saved Lists */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-6">
          <div className="space-y-3">
            <h3 className="text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              Saved Memories ({state.memories.length})
            </h3>
            {state.memories.length === 0 ? (
              <GlassCard className="p-5 text-sm text-[var(--text-secondary)]">
                No memories saved yet. Add your first moment above!
              </GlassCard>
            ) : (
              state.memories.map((mem) => (
                <GlassCard key={mem.id} className="p-4 flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-serif text-lg text-[var(--text-primary)]">{mem.title}</h4>
                    <p className="text-xs text-champagne mt-0.5">{mem.date}</p>
                    <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">
                      {mem.note}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteMemory(mem.id)}
                    aria-label={`Delete memory ${mem.title}`}
                    className="p-2 rounded-lg hover:bg-white/10 text-[var(--text-secondary)] hover:text-roseAccent transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </GlassCard>
              ))
            )}
          </div>

          <div className="space-y-3">
            <h3 className="text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              Special Dates ({(state.profile.specialDates || []).length})
            </h3>
            {(state.profile.specialDates || []).length === 0 ? (
              <GlassCard className="p-5 text-sm text-[var(--text-secondary)]">
                No special dates added yet.
              </GlassCard>
            ) : (
              (state.profile.specialDates || []).map((d) => (
                <GlassCard key={d.id} className="p-4 flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-serif text-lg text-[var(--text-primary)]">{d.title}</h4>
                    <p className="text-xs text-lavender mt-0.5">{d.date}</p>
                    {d.note && (
                      <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">
                        {d.note}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteSpecialDate(d.id)}
                    aria-label={`Delete date ${d.title}`}
                    className="p-2 rounded-lg hover:bg-white/10 text-[var(--text-secondary)] hover:text-roseAccent transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </GlassCard>
              ))
            )}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
