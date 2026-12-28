import { useState } from "react";
import { Play, Square, Disc3, Sliders, Mic, Piano, Home } from "lucide-react";
import BeatMaker from "./BeatMaker";

type Tab = "home" | "beat" | "piano" | "vocals" | "mixer";

export default function App() {
  const [tab, setTab] = useState<Tab>("beat");
  const [playing, setPlaying] = useState(false);
  const [bpm, setBpm] = useState(142);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <header className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
        <div className="flex items-center gap-2 font-semibold tracking-wide">
          <Disc3 className="w-5 h-5 text-fuchsia-400" />
          <span>LILMAXX STUDIO</span>
        </div>
        <div className="flex items-center gap-3">
          <label className="text-xs text-zinc-400 flex items-center gap-1.5">
            BPM
            <input
              type="number"
              value={bpm}
              onChange={(e) => setBpm(Number(e.target.value) || 120)}
              className="w-16 bg-zinc-900 border border-zinc-700 rounded px-2 py-1 text-zinc-100"
            />
          </label>
          <button
            onClick={() => setPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-fuchsia-600 hover:bg-fuchsia-500 text-sm font-medium"
          >
            {playing ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {playing ? "Stop" : "Play"}
          </button>
        </div>
      </header>

      <nav className="flex gap-1 px-4 py-2 border-b border-zinc-800 bg-zinc-900/60 text-sm overflow-x-auto">
        {(
          [
            ["home", "Home", Home],
            ["beat", "Beat Maker", Disc3],
            ["piano", "Piano Roll", Piano],
            ["vocals", "Vocals", Mic],
            ["mixer", "Mixer", Sliders],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded whitespace-nowrap ${
              tab === id ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </nav>

      <main className="flex-1 p-4 sm:p-6">
        <div className="max-w-4xl mx-auto rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 sm:p-6">
          {tab === "beat" ? (
            <BeatMaker bpm={bpm} playing={playing} />
          ) : (
            <>
              <h1 className="text-lg font-semibold capitalize">{tab}</h1>
              <p className="text-sm text-zinc-400 mt-1">
                {playing ? `Playing at ${bpm} BPM` : `Ready at ${bpm} BPM`} — module coming next.
              </p>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
