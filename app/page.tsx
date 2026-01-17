"use client";

import { useState } from "react";
import { BreathingCard } from "@/features/breathing/BreathingCard";
import { AmbientCard } from "@/features/ambient/AmbientCard";
import { WindDownCard } from "@/features/winddown/WindDownCard";

export default function HomePage() {
  const [dim, setDim] = useState(false);

  return (
    <div className={dim ? "min-h-screen brightness-[0.78] saturate-90" : "min-h-screen"}>
      <main className="mx-auto max-w-5xl p-5">
        <header className="mb-5 flex items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Sleep Helper</h1>
            <p className="mt-1 text-sm text-white/60">Breathing • wind-down • gentle ambient</p>
          </div>

          <button
            onClick={() => setDim((v) => !v)}
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10"
            title="Instant dim mode"
          >
            {dim ? "Undim" : "Dim"}
          </button>
        </header>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <BreathingCard />
          <AmbientCard />
          <div className="md:col-span-2">
            <WindDownCard />
          </div>
        </section>

        <footer className="mt-5 border-t border-white/10 pt-4 text-xs text-white/60">
          Tip: If you feel lightheaded during breathing, stop and switch to a gentler pattern.
        </footer>
      </main>
    </div>
  );
}

