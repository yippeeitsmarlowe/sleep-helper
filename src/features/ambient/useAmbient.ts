import { useEffect, useMemo, useRef, useState } from "react";

export type SoundType = "off" | "brown" | "pink" | "tone";
export type Fade = 0 | 300 | 600 | 900;

type AudioState = {
  ctx: AudioContext | null;
  master: GainNode | null;
  filter: BiquadFilterNode | null;
  source: AudioNode | null;
  stopFn: (() => void) | null;
};

function setGainSmooth(ctx: AudioContext, gain: GainNode, value: number) {
  const now = ctx.currentTime;
  gain.gain.cancelScheduledValues(now);
  gain.gain.setTargetAtTime(value, now, 0.06);
}

export function useAmbient() {
  const [sound, setSound] = useState<SoundType>("off");
  const [volume, setVolume] = useState(15);
  const [fade, setFade] = useState<Fade>(300);
  const [running, setRunning] = useState(false);

  const fadeTimer = useRef<number | null>(null);
  const ref = useRef<AudioState>({ ctx: null, master: null, filter: null, source: null, stopFn: null });

  const vol01 = useMemo(() => Math.max(0, Math.min(1, volume / 100)), [volume]);

  const stop = () => {
    if (!running) return;

    const st = ref.current;
    if (fadeTimer.current) {
      window.clearTimeout(fadeTimer.current);
      fadeTimer.current = null;
    }

    if (st.ctx && st.master) setGainSmooth(st.ctx, st.master, 0);

    window.setTimeout(() => {
      try { st.stopFn?.(); } catch {}
      try { st.source?.disconnect?.(); } catch {}
      try { st.filter?.disconnect?.(); } catch {}
      ref.current.filter = null;
      ref.current.source = null;
      ref.current.stopFn = null;
      setRunning(false);
    }, 250);
  };

  const start = async () => {
    if (sound === "off") return;

    let { ctx, master } = ref.current;
    if (!ctx) {
      ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      ref.current.ctx = ctx;
      ref.current.master = master;
    }

    if (ctx.state === "suspended") await ctx.resume();

    if (running) stop();

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 900;
    filter.Q.value = 0.5;
    filter.connect(master!);

    let source: AudioNode | null = null;
    let stopFn: (() => void) | null = null;

    if (sound === "tone") {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const g = ctx.createGain();

      osc1.type = "sine";
      osc2.type = "sine";
      osc1.frequency.value = 110;
      osc2.frequency.value = 110 * 1.01;
      g.gain.value = 0.22;

      osc1.connect(g);
      osc2.connect(g);
      g.connect(filter);

      osc1.start();
      osc2.start();

      source = g;
      stopFn = () => {
        osc1.stop();
        osc2.stop();
        g.disconnect();
      };
    } else {
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

      if (sound === "brown") {
        let last = 0;
        for (let i = 0; i < bufferSize; i++) {
          last = (last + 0.02 * data[i]) / 1.02;
          data[i] = last * 3.5;
        }
        filter.frequency.value = 450;
      } else {
        filter.frequency.value = 800;
      }

      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;
      src.connect(filter);
      src.start();

      source = src;
      stopFn = () => src.stop();
    }

    ref.current.filter = filter;
    ref.current.source = source;
    ref.current.stopFn = stopFn;

    setGainSmooth(ctx, master!, vol01);
    setRunning(true);

    if (fade > 0) {
      fadeTimer.current = window.setTimeout(() => {
        const now = ctx!.currentTime;
        master!.gain.cancelScheduledValues(now);
        master!.gain.setValueAtTime(master!.gain.value, now);
        master!.gain.linearRampToValueAtTime(0, now + 12);
        window.setTimeout(() => stop(), 12500);
      }, fade * 1000);
    }
  };

  useEffect(() => {
    const st = ref.current;
    if (running && st.ctx && st.master) setGainSmooth(st.ctx, st.master, vol01);
  }, [running, vol01]);

  useEffect(() => stop, []);

  return { sound, setSound, volume, setVolume, fade, setFade, running, start, stop };
}
