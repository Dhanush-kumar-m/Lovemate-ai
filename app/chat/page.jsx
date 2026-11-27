"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import AppShell from "@/components/AppShell";
import ChatWindow from "@/components/ChatWindow";

function ChatContent() {
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode");
  return <ChatWindow initialMode={mode} />;
}

export default function ChatPage() {
  return (
    <AppShell>
      <Suspense
        fallback={
          <div className="flex items-center justify-center h-[80dvh] text-sm text-[var(--text-secondary)]">
            Opening your space...
          </div>
        }
      >
        <ChatContent />
      </Suspense>
    </AppShell>
  );
}
