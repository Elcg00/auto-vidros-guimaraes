import { cn } from "@/lib/utils";

/** Logo em texto (mesmo desenho do logo original: AUTO em vermelho, VIDROS e GUIMARÃES). */
export const Logo = ({ claro = true, className }: { claro?: boolean; className?: string }) => (
  <span className={cn("inline-flex select-none flex-col items-center leading-none", className)} aria-label="Auto Vidros Guimarães">
    <span className="font-display text-[1.45em] font-black italic tracking-[-0.02em]">
      <span className="text-marca [text-shadow:0_0_18px_rgba(225,6,0,0.45)]">AUTO</span>
      <span className={claro ? "text-white" : "text-grafite-900"}>VIDROS</span>
    </span>
    <span
      className={cn(
        "mt-[0.28em] font-display text-[0.5em] font-semibold uppercase tracking-[0.42em] pl-[0.42em]",
        claro ? "text-white/70" : "text-grafite-900/60",
      )}
    >
      Guimarães
    </span>
  </span>
);
