import { useEffect, useMemo, useRef, useState } from "react";
import { PATTERNS, type PatternId } from "./breathing.types";

function mmss(totalSeconds: number) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, "0")}`;
}

export function useBreathing() {
  const [pattern, setPattern] = useState<PatternId>("478");
  const [minutes, setMinutes] = useState<2 | 5 | 10 | 15>(5);

  const phases = useMemo(() => PATTERNS[pattern], [pattern]);

  const [running, setRunning] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [phaseLeft, setPhaseLeft] = useState(phases[0].secs);
  const [totalLeft, setTotalLeft] = useState(minutes * 60);

  const tickRef = useRef<number | null>(null);

  useEffect(() => {
    if (!running) {
      setPhaseIndex(0);
      setPhaseLeft(phases[0].secs);
    }
  }, [phases, running]);

  useEffect(() => {
    if (!running) setTotalLeft(minutes * 60);
  }, [minutes, running]);

  const stop = (finished = false) => {
    setRunning(false);
    if (tickRef.current) window.clearInterval(tickRef.current);
    tickRef.current = null;

    if (!finished) {
      setPhaseIndex(0);
      setPhaseLeft(phases[0].secs);
      setTotalLeft(minutes * 60);
    }
  };

  const start = () => {
    if (running) return;

    setRunning(true);
    setPhaseIndex(0);
    setPhaseLeft(phases[0].secs);
    setTotalLeft(minutes * 60);

    tickRef.current = window.setInterval(() => {
      setTotalLeft((t) => t - 1);
      setPhaseLeft((p) => p - 1);
    }, 1000);
  };

  useEffect(() => {
    if (!running) return;

    if (totalLeft <= 0) {
      stop(true);
      return;
    }

    if (phaseLeft <= 0) {
      const next = (phaseIndex + 1) % phases.length;
      setPhaseIndex(next);
      setPhaseLeft(phases[next].secs);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phaseLeft, totalLeft, running]);

  const current = phases[phaseIndex];

  return {
    pattern,
    setPattern,
    minutes,
    setMinutes,
    running,
    start,
    stop,
    currentPhase: current.name,
    phaseLeft: Math.max(0, phaseLeft),
    prettyTotalLeft: mmss(totalLeft),
    orbScale: current.scale,
  };
}
