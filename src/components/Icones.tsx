import type { IconeServico } from "@/data/servicos";

type P = { className?: string };
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 48 48",
};

export const IconeWhatsApp = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.77 6.68c0 5.2-4.24 9.44-9.45 9.44zm8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.6 23.6l6-1.57a11.33 11.33 0 0 0 5.44 1.38h.01c6.26 0 11.36-5.1 11.37-11.37 0-3.04-1.18-5.89-3.33-8.03z" />
  </svg>
);

const Parabrisa = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden="true">
    <path d="M8 34c2-12 6-18 16-18s14 6 16 18c-10 2.5-22 2.5-32 0Z" />
    <path d="M14 30c3-6 7-9 10-9" opacity=".55" />
    <path d="M24 16v-3M20 13h8" />
  </svg>
);
const Trinca = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden="true">
    <circle cx="24" cy="24" r="3" />
    <path d="M24 21l-2-9M27 23l9-5M27 25l10 4M24 27l1 10M21 25l-9 5M21 23l-8-6" />
    <path d="M30 17l3-3M33 31l2 3M15 33l-2 2" opacity=".55" />
  </svg>
);
const Lateral = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden="true">
    <path d="M7 32V20c0-2 1-3 3-3h10l6-5h8c4 0 7 3 8 7l1 4v9H7Z" />
    <path d="M24 17l5-4h5c2.5 0 4.2 1.7 4.8 4l.7 3H24v-3Z" />
    <circle cx="15" cy="33" r="3.5" />
    <circle cx="35" cy="33" r="3.5" />
  </svg>
);
const Polimento = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden="true">
    <path d="M10 36c3-10 7-15 14-15s11 5 14 15" />
    <path d="M24 8l1.6 4.4L30 14l-4.4 1.6L24 20l-1.6-4.4L18 14l4.4-1.6L24 8Z" />
    <path d="M36 6l.8 2.2L39 9l-2.2.8L36 12l-.8-2.2L33 9l2.2-.8L36 6Z" />
  </svg>
);
const Caminhao = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden="true">
    <path d="M5 31V14h22v17" />
    <path d="M27 19h8l6 7v5H27" />
    <path d="M30 19v6h10" opacity=".55" />
    <circle cx="13" cy="33" r="3.5" />
    <circle cx="35" cy="33" r="3.5" />
  </svg>
);
const Frota = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden="true">
    <path d="M6 22v-4c0-1.5 1-2.5 2.5-2.5h7l4-3.5h5c3 0 5 2 5.5 4.5" />
    <path d="M16 34v-6c0-1.5 1-2.5 2.5-2.5h7l4-3.5h5c3 0 5 2 5.5 4.5l.5 2.5V34H16Z" />
    <circle cx="22" cy="35" r="2.8" />
    <circle cx="37" cy="35" r="2.8" />
  </svg>
);

const mapa: Record<IconeServico, (p: P) => JSX.Element> = {
  parabrisa: Parabrisa,
  trinca: Trinca,
  lateral: Lateral,
  polimento: Polimento,
  caminhao: Caminhao,
  frota: Frota,
};

export const IconeDoServico = ({ icone, className }: { icone: IconeServico; className?: string }) => {
  const C = mapa[icone];
  return <C className={className} />;
};
