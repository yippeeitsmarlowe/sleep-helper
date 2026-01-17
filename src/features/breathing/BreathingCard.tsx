"use client";

import { Card } from "@/components/Card";
import { Select } from "@/components/Select";
import { useBreathing } from "./useBreathing";
import type { PatternId } from "./breathing.types";

export function BreathingCard() {
  const b = useBreathing();

  return (
    <Card title="Breathing">
      <div className="space-y-3">
        <Select<PatternId>
          label="Pattern"
          value={b.pattern}
          onChange={b.setPattern}
          options={[
            { value: "box", label: "Box (4–4–4–4)" },
            { value: "478", label: "4–7–8" },
            { value: "calm", label: "Calm (5–5)" },
          ]}
        />

        <Select<"2" | "5" | "10" | "15">
          label="Duration"
          value={String(b.minutes) as "2" | "5" | "10" | "15"}
          onChange={(v) => b.setMinutes(parseInt(v, 10) as 2 | 5 | 10 | 15)}
          options={[
            { value: "2", label: "2 min" },
            { value: "5", label: "5 min" },
            { value: "10", label: "10 min" },
            { value: "15", label: "15 min" },
          ]}
        />

        <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/10 p-3">
          <div
            className="h-20 w-20 rounded-full border border-white/10 transition-transform duration-700"
            style={{
              transform: `scale(${b.orbScale})`,
              background:
                "radial-gradient(circle at 30% 25%, rgba(143,179,255,.75), rgba(143,179,255,.18) 60%, transparent 70%), radial-gradient(circle at 70% 75%, rgba(126,224,184,.55), rgba(126,224,184,.10) 60%, transparent 70%)",
            }}
          />
          <div>
            <div className="text-lg tracking-tight">{b.running ? b.currentPhase : "Ready"}</div>
            <div className="mt-1 text-xs text-white/60">{b.phaseLeft}s • {b.prettyTotalLeft} left</div>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={b.start}
            disabled={b.running}
            className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-sm hover:bg-white/15 disabled:opacity-40"
          >
            Start
          </button>
          <button
            onClick={() => b.stop(false)}
            disabled={!b.running}
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10 disabled:opacity-40"
          >
            Stop
          </button>
        </div>
      </div>
    </Card>
  );
}
