"use client";

import { Card } from "@/components/Card";
import { useLocalStorage } from "./useLocalStorage";

type Checks = {
  water: boolean;
  lights: boolean;
  temp: boolean;
  phone: boolean;
  stretch: boolean;
};

const defaults: Checks = { water: false, lights: false, temp: false, phone: false, stretch: false };

export function WindDownCard() {
  const [checks, setChecks] = useLocalStorage<Checks>("sleep.checks", defaults);
  const [brainDump, setBrainDump] = useLocalStorage<string>("sleep.brainDump", "");
  const [tomorrow, setTomorrow] = useLocalStorage<string>("sleep.tomorrow", "");

  const toggle = (k: keyof Checks) => setChecks({ ...checks, [k]: !checks[k] });

  const reset = () => {
    setChecks(defaults);
    setBrainDump("");
    setTomorrow("");
  };

  return (
    <Card
      title="Wind-down"
      right={
        <button onClick={reset} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs hover:bg-white/10">
          Reset
        </button>
      }
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-black/10 p-3">
          {(
            [
              ["water", "Small sip of water (not a full bottle)"],
              ["lights", "Dim lights / night mode on"],
              ["temp", "Room cooler if possible"],
              ["phone", "Phone away / Do Not Disturb"],
              ["stretch", "60s gentle stretch"],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="flex items-center gap-3 py-2 text-sm">
              <input type="checkbox" checked={checks[key]} onChange={() => toggle(key)} />
              <span>{label}</span>
            </label>
          ))}
        </div>

        <div className="space-y-3 rounded-2xl border border-white/10 bg-black/10 p-3">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm text-white/60">Brain dump (optional)</span>
              <button
                onClick={() => setBrainDump("")}
                className="rounded-xl border border-white/10 bg-white/5 px-2 py-1 text-xs hover:bg-white/10"
              >
                Clear
              </button>
            </div>
            <textarea
              value={brainDump}
              onChange={(e) => setBrainDump(e.target.value)}
              rows={5}
              className="w-full rounded-xl border border-white/10 bg-black/20 p-3 text-sm outline-none focus:ring-2 focus:ring-white/10"
              placeholder="Write anything your brain is holding onto."
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm text-white/60">Tomorrow (1–3 bullets)</span>
              <span className="text-xs text-white/40">Auto-saved</span>
            </div>
            <textarea
              value={tomorrow}
              onChange={(e) => setTomorrow(e.target.value)}
              rows={4}
              className="w-full rounded-xl border border-white/10 bg-black/20 p-3 text-sm outline-none focus:ring-2 focus:ring-white/10"
              placeholder={"• One important task\n• One small win\n• One nice thing"}
            />
          </div>

          <p className="text-xs text-white/60">Everything is stored locally in your browser.</p>
        </div>
      </div>
    </Card>
  );
}
