import { useState } from "react";

type Channel = {
  id: string;
  name: string;
  volume: number;
  pan: number;
  muted: boolean;
  solo: boolean;
};

const INITIAL_CHANNELS: Channel[] = [
  { id: "kick", name: "808 Kick", volume: 85, pan: 0, muted: false, solo: false },
  { id: "snare", name: "Snare", volume: 75, pan: 0, muted: false, solo: false },
  { id: "hat", name: "Hi-Hat", volume: 65, pan: -15, muted: false, solo: false },
  { id: "bass", name: "Sub Bass", volume: 80, pan: 0, muted: false, solo: false },
  { id: "vocal", name: "Vocals", volume: 90, pan: 0, muted: false, solo: false },
];

export default function Mixer() {
  const [channels, setChannels] = useState<Channel[]>(INITIAL_CHANNELS);
  const [masterVolume, setMasterVolume] = useState(90);

  function updateChannel(id: string, patch: Partial<Channel>) {
    setChannels((prev) =>
      prev.map((ch) => (ch.id === id ? { ...ch, ...patch } : ch))
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold">Mixer Console</h2>
          <p className="text-xs text-zinc-400">Adjust volume, pan, mute, and solo for each track.</p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-zinc-400">Master</span>
          <input
            type="range"
            min={0}
            max={100}
            value={masterVolume}
            onChange={(e) => setMasterVolume(Number(e.target.value))}
            className="w-24 accent-fuchsia-500"
          />
          <span className="w-8 text-right font-mono">{masterVolume}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {channels.map((ch) => (
          <div
            key={ch.id}
            className="rounded-lg border border-zinc-800 bg-zinc-950/70 p-3 flex flex-col gap-3"
          >
            <div className="text-xs font-medium text-center truncate">{ch.name}</div>

            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-zinc-400">
                <span>VOL</span>
                <span className="font-mono">{ch.volume}</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={ch.volume}
                onChange={(e) => updateChannel(ch.id, { volume: Number(e.target.value) })}
                className="w-full accent-fuchsia-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-zinc-400">
                <span>PAN</span>
                <span className="font-mono">
                  {ch.pan === 0 ? "C" : ch.pan < 0 ? `L${Math.abs(ch.pan)}` : `R${ch.pan}`}
                </span>
              </div>
              <input
                type="range"
                min={-50}
                max={50}
                value={ch.pan}
                onChange={(e) => updateChannel(ch.id, { pan: Number(e.target.value) })}
                className="w-full accent-amber-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-1.5 mt-auto">
              <button
                onClick={() => updateChannel(ch.id, { muted: !ch.muted })}
                className={`py-1 rounded text-[11px] font-semibold border transition ${
                  ch.muted
                    ? "bg-red-600/80 border-red-400 text-white"
                    : "bg-zinc-900 border-zinc-700 text-zinc-400 hover:text-zinc-200"
                }`}
              >
                M
              </button>
              <button
                onClick={() => updateChannel(ch.id, { solo: !ch.solo })}
                className={`py-1 rounded text-[11px] font-semibold border transition ${
                  ch.solo
                    ? "bg-amber-500 border-amber-300 text-zinc-950"
                    : "bg-zinc-900 border-zinc-700 text-zinc-400 hover:text-zinc-200"
                }`}
              >
                S
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
