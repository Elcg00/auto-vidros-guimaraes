import { Award, Car, MapPinned, ShieldCheck } from "lucide-react";
import { empresa } from "@/config/empresa";

export const FaixaConfianca = () => (
  <section aria-label="Diferenciais" className="relative z-10 -mt-10 md:-mt-12">
    <div className="container">
      <ul className="grid grid-cols-2 overflow-hidden rounded-2xl border border-grafite-900/5 bg-white shadow-[0_25px_60px_-25px_rgba(9,9,11,0.35)] lg:grid-cols-4">
        {[
          { i: Award, n: `+${empresa.anosExperiencia} anos`, t: "de experiência" },
          { i: MapPinned, n: "No local", t: "vamos até você" },
          { i: ShieldCheck, n: "Garantia", t: "em todos os serviços" },
          { i: Car, n: "Todo porte", t: "carros a caminhões" },
        ].map(({ i: I, n, t }, idx) => (
          <li
            key={n}
            className={`flex items-center gap-3.5 px-4 py-3.5 sm:p-6 ${idx % 2 === 0 ? "border-r" : ""} ${idx < 2 ? "border-b lg:border-b-0" : ""} lg:border-r lg:last:border-r-0`}
          >
            <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-marca/10 text-marca sm:flex">
              <I className="h-5 w-5" />
            </span>
            <span>
              <strong className="block font-display text-base font-extrabold leading-tight sm:text-xl">{n}</strong>
              <span className="block text-[0.78rem] leading-snug text-grafite-900/60 sm:text-[0.82rem]">{t}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
