"use client";

import { Card } from "@/components/Card";
import { Select } from "@/components/Select";
import { useAmbient, type Fade, type SoundType } from "./useAmbient";

export function AmbientCard() {
  const a = useAmbient();

  return (
    <Card title="Ambient">
      <div className="space-y-3">
        <Select<SoundType>
          label="Sound"
          value={a.sound}
          onChange={a.setSound}
          options={[
            { value: "off", label: "Off" },
            { value: "brown", label: "Brown noise (deep)" },
            { value: "pink", label: "Pink noise (soft)" },
            { value: "tone", label: "Warm drone" },
          ]}
        />

        <label className="flex items-center justify-between gap-3">
          <span className="text-sm text-white/60">Volume</span>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={100}
              value={a.volume}
              onChange={(e) => a.setVolume(parseInt(e.target.value, 10))}
              className="w-44 accent-white"
            />
            <span className="text-xs tabular-nums text-white/60">{a.volume}%</span>
          </div>
        </label>

        <Select<"0" | "300" | "600" | "900">
          label="Fade out"
          value={String(a.fade) as "0" | "300" | "600" | "900"}
          onChange={(v) => a.setFade(parseInt(v, 10) as Fade)}
          options={[
            { value: "0", label: "No fade" },
            { value: "300", label: "5 min" },
            { value: "600", label: "10 min" },
            { value: "900", label: "15 min" },
          ]}
        />

        <div className="flex gap-2">
          <button
            onClick={a.start}
            disabled={a.running || a.sound === "off"}
            className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-sm hover:bg-white/15 disabled:opacity-40"
          >
            Enable audio
          </button>
          <button
            onClick={a.stop}
            disabled={!a.running}
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10 disabled:opacity-40"
          >
            Stop
          </button>
        </div>

        <p className="text-xs text-white/60">Browsers require a click to start audio. Keep it low.</p>
      </div>
    </Card>
  );
}
