import { useState } from "react";

/** Comparador arrastável de antes e depois. */
export const AntesDepois = ({ antes, depois, titulo }: { antes: string; depois: string; titulo: string }) => {
  const [pos, setPos] = useState(50);
  return (
    <figure className="overflow-hidden rounded-2xl border border-grafite-900/10 bg-white">
      <div className="relative aspect-[4/3] select-none">
        <img src={depois} alt={`${titulo} — depois`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img src={antes} alt={`${titulo} — antes`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
          <div className="absolute inset-y-0 -ml-px w-0.5 bg-white shadow" />
          <div className="absolute top-1/2 -ml-5 -mt-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xs font-bold text-grafite-900 shadow-lg">
            ⇆
          </div>
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-grafite-950/80 px-3 py-1 text-xs font-semibold text-white">Antes</span>
        <span className="absolute right-3 top-3 rounded-full bg-marca px-3 py-1 text-xs font-semibold text-white">Depois</span>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Comparar antes e depois: ${titulo}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="px-5 py-4 font-display font-bold">{titulo}</figcaption>
    </figure>
  );
};
