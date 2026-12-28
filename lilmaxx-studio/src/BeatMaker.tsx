import { useEffect, useRef, useState } from "react";

type TrackId = "kick" | "snare" | "hat" | "bass";

const TRACKS: { id: TrackId; label: string }[] = [
  { id: "kick", label: "808 Kick" },
  { id: "snare", label: "Snare" },
  { id: "hat", label: "Hi-Hat" },
  { id: "bass", label: "Sub Bass" },
];

const STEPS = 16;

function createEmptyGrid(): Record<TrackId, boolean[]> {
  return {
    kick: Array(STEPS).fill(false),
    snare: Array(STEPS).fill(false),
    hat: Array(STEPS).fill(false),
    bass: Array(STEPS).fill(false),
  };
}

export default function BeatMaker({ bpm, playing }: { bpm: number; playing: boolean }) {
  const [grid, setGrid] = useState<Record<TrackId, boolean[]>>(() => {
    const initial = createEmptyGrid();
    initial.kick[0] = true;
    initial.kick[7] = true;
    initial.snare[4] = true;
    initial.snare[12] = true;
    for (let i = 0; i < STEPS; i += 2) initial.hat[i] = true;
    return initial;
  });
  const [step, setStep] = useState(0);
  const ctxRef = useRef<AudioContext | null>(null);
  const gridRef = useRef(grid);
  gridRef.current = grid;

  function triggerSound(track: TrackId) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") void ctx.resume();

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (track === "kick") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.16);
      gain.gain.setValueAtTime(0.9, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    } else if (track === "bass") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(55, now);
      gain.gain.setValueAtTime(0.5, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    } else if (track === "snare") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(95, now + 0.08);
      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    } else {
      osc.type = "square";
      osc.frequency.setValueAtTime(6200, now);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    }

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  useEffect(() => {
    if (!playing) return;
    const stepMs = (60 / Math.max(40, Math.min(240, bpm)) / 4) * 1000;
    let current = 0;

    const timer = window.setInterval(() => {
      setStep(current);
      TRACKS.forEach((t) => {
        if (gridRef.current[t.id][current]) triggerSound(t.id);
      });
      current = (current + 1) % STEPS;
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [playing, bpm]);

  function toggleCell(track: TrackId, index: number) {
    setGrid((prev) => {
      const nextRow = [...prev[track]];
      nextRow[index] = !nextRow[index];
      if (nextRow[index]) triggerSound(track);
      return { ...prev, [track]: nextRow };
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold">16-Step Beat Maker</h2>
          <p className="text-xs text-zinc-400">Tap pads to build a pattern, then press Play above.</p>
        </div>
        <button
          onClick={() => setGrid(createEmptyGrid())}
          className="px-3 py-1.5 rounded border border-zinc-700 text-xs text-zinc-300 hover:bg-zinc-800"
        >
          Clear
        </button>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[560px] space-y-2">
          {TRACKS.map((track) => (
            <div
              key={track.id}
              className="grid grid-cols-[96px_repeat(16,minmax(0,1fr))] gap-1.5 items-center"
            >
              <span className="text-xs text-zinc-300 font-medium">{track.label}</span>
              {grid[track.id].map((active, i) => {
                const isCurrent = playing && step === i;
                return (
                  <button
                    key={i}
                    onClick={() => toggleCell(track.id, i)}
                    className={`h-9 rounded border text-[10px] transition ${
                      active
                        ? "bg-fuchsia-600 border-fuchsia-400 text-white"
                        : "bg-zinc-900 border-zinc-800 text-zinc-500 hover:border-zinc-600"
                    } ${isCurrent ? "ring-2 ring-amber-300" : ""}`}
                    aria-label={`${track.label} step ${i + 1}`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
