"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  MessageCircleHeart,
  BookHeart,
  Gift,
  Settings,
  PlusCircle,
  Volume2,
  Palette,
  ShieldCheck,
  Heart,
} from "lucide-react";
import { useLoveMate } from "@/components/LoveMateProvider";
import FloatingParticles from "@/components/FloatingParticles";
import ThemeToggle from "@/components/ThemeToggle";

const ChatIcon = MessageCircleHeart;

/**
 * Responsive application shell with Mobile Bottom Navigation and Desktop Sidebar.
 */
export default function AppShell({ children, showParticlesHearts = false }) {
  const pathname = usePathname();
  const router = useRouter();
  const { state, startNewConversation, selectConversation } = useLoveMate();

  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);

  const mobileNav = [
    { href: "/", label: "Home", icon: Home },
    { href: "/chat", label: "Chat", icon: ChatIcon },
    { href: "/memories", label: "Memories", icon: BookHeart },
    { href: "/settings", label: "Settings", icon: Settings },
  ];

  const handleNewConversation = () => {
    startNewConversation();
    router.push("/chat");
  };

  const handleSelectHistory = (id) => {
    selectConversation(id);
    router.push("/chat");
  };

  return (
    <div className="min-h-[100dvh] midnight-glow-bg relative flex flex-col lg:flex-row">
      <FloatingParticles hearts={showParticlesHearts} />

      {/* Desktop Sidebar */}
      <aside
        aria-label="Desktop navigation"
        className="hidden lg:flex lg:flex-col lg:w-72 lg:shrink-0 border-r border-[var(--glass-border)] glass-surface z-20 p-5 justify-between"
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl primary-btn-gradient flex items-center justify-center shadow-md">
                <Heart className="w-4 h-4 text-white fill-white/85" />
              </div>
              <div>
                <span className="font-serif text-lg block leading-none text-[var(--text-primary)]">
                  LoveMate AI
                </span>
                <span className="text-[11px] text-[var(--text-secondary)]">
                  A little love, anytime
                </span>
              </div>
            </Link>
          </div>

          <button
            type="button"
            onClick={handleNewConversation}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl primary-btn-gradient text-white py-2.5 px-4 text-sm font-medium shadow-md hover:brightness-105 transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>New Conversation</span>
          </button>

          <nav className="space-y-1">
            {[
              { href: "/", label: "Home", icon: Home },
              { href: "/chat", label: "Chat", icon: ChatIcon },
              { href: "/memories", label: "Memories", icon: BookHeart },
              { href: "/surprise", label: "Surprise", icon: Gift },
              { href: "/settings#voice", label: "Voice Settings", icon: Volume2 },
              { href: "/settings#appearance", label: "Appearance", icon: Palette },
              { href: "/settings#privacy", label: "Privacy", icon: ShieldCheck },
            ].map((item) => {
              const Icon = item.icon;
              const basePath = item.href.split("#")[0];
              const active = pathname === basePath && !item.href.includes("#");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                    active
                      ? "bg-white/10 text-[var(--text-primary)] border border-[var(--glass-border)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5"
                  }`}
                >
                  <Icon className="w-4 h-4 text-roseAccent" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Recent Chat History */}
          <div className="pt-2 border-t border-[var(--glass-border)]">
            <span className="block px-2 mb-2 text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              Chat History
            </span>
            <div className="space-y-1 max-h-44 overflow-y-auto pr-1">
              {state.conversations.slice(0, 8).map((conv) => {
                const isActive = conv.id === state.activeConversationId && pathname === "/chat";
                return (
                  <button
                    key={conv.id}
                    type="button"
                    onClick={() => handleSelectHistory(conv.id)}
                    className={`w-full text-left rounded-lg px-3 py-2 text-xs truncate transition-colors ${
                      isActive
                        ? "bg-lavender/15 text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:bg-white/5 hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {conv.title || "Midnight Whispers"}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[var(--glass-border)] flex items-center justify-between">
          <ThemeToggle compact />
          <Link href="/settings" className="text-xs text-[var(--text-secondary)] hover:underline">
            Preferences
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="relative z-10 flex-1 min-w-0 pb-20 lg:pb-0">{children}</main>

      {/* Mobile & Tablet Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 glass-surface border-t border-[var(--glass-border)] px-3 pt-2 pb-safe"
      >
        <div className="max-w-md mx-auto grid grid-cols-4 gap-1">
          {mobileNav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[11px] transition-colors ${
                  active
                    ? "text-roseAccent font-medium bg-white/5"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
