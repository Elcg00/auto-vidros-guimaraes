import { Phone } from "lucide-react";
import { IconeWhatsApp } from "./Icones";
import { linkTelefone, linkWhatsApp, registrarCliqueLigar, registrarCliqueWhatsApp } from "@/lib/contato";

/** Barra fixa no celular (Ligar + WhatsApp) e botão flutuante no computador. */
export const BotoesFixos = () => (
  <>
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-grafite-950/95 p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-[1fr_1.4fr] gap-2.5">
        <a
          href={linkTelefone}
          onClick={() => registrarCliqueLigar("barra-celular")}
          className="botao-contorno-claro !py-3 text-[0.95rem]"
        >
          <Phone className="h-[18px] w-[18px]" /> Ligar
        </a>
        <a
          href={linkWhatsApp()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => registrarCliqueWhatsApp("barra-celular")}
          className="botao-whats !py-3 text-[0.95rem]"
        >
          <IconeWhatsApp className="h-5 w-5" /> WhatsApp
        </a>
      </div>
    </div>

    <a
      href={linkWhatsApp()}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => registrarCliqueWhatsApp("flutuante")}
      aria-label="Conversar no WhatsApp"
      className="group fixed bottom-6 right-6 z-40 hidden h-16 w-16 animate-pulsar items-center justify-center rounded-full bg-[#1FAF54] text-white shadow-2xl transition hover:scale-105 md:flex"
    >
      <IconeWhatsApp className="h-8 w-8" />
      <span className="pointer-events-none absolute right-[calc(100%+12px)] whitespace-nowrap rounded-full bg-grafite-950 px-4 py-2 text-sm font-semibold opacity-0 shadow-xl transition group-hover:opacity-100">
        Orçamento pelo WhatsApp
      </span>
    </a>
  </>
);
