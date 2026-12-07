import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { LinkSecao } from "./LinkSecao";
import { IconeWhatsApp } from "./Icones";
import { empresa } from "@/config/empresa";
import { linkTelefone, linkWhatsApp, registrarCliqueLigar, registrarCliqueWhatsApp } from "@/lib/contato";
import { cn } from "@/lib/utils";

const menu = [
  { id: "servicos", rotulo: "Serviços" },
  { id: "guia", rotulo: "Trocar ou reparar?" },
  { id: "como-funciona", rotulo: "Como funciona" },
  { id: "perguntas", rotulo: "Dúvidas" },
  { id: "contato", rotulo: "Contato" },
];

export const Cabecalho = () => {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 24);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  useEffect(() => {
    document.body.style.overflow = aberto ? "hidden" : "";
  }, [aberto]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          rolou
            ? "border-b border-white/10 bg-grafite-950 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.6)] md:bg-grafite-950/85 md:backdrop-blur-xl"
            : "bg-grafite-950",
        )}
      >
        <div className={cn("container flex items-center justify-between transition-all", rolou ? "h-14 md:h-16" : "h-16 md:h-20")}>
          <Link to="/" className="text-[0.95rem] sm:text-lg" aria-label="Página inicial">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
            {menu.map((m) => (
              <LinkSecao
                key={m.id}
                id={m.id}
                className="rounded-full px-3.5 py-2 text-[0.9rem] font-medium text-white/75 transition hover:bg-white/5 hover:text-white"
              >
                {m.rotulo}
              </LinkSecao>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={linkWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => registrarCliqueWhatsApp("cabecalho")}
              className="botao-whats hidden !px-5 !py-2.5 text-sm sm:inline-flex"
            >
              <IconeWhatsApp className="h-4 w-4" /> Orçamento
            </a>
            <button
              type="button"
              onClick={() => setAberto(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10 lg:hidden"
              aria-label="Abrir menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Menu do celular */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-grafite-950/95 backdrop-blur-xl transition-opacity duration-300 lg:hidden",
          aberto ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden={!aberto}
      >
        <div className="container flex h-20 items-center justify-between">
          <Logo className="text-[1.05rem]" />
          <button
            type="button"
            onClick={() => setAberto(false)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10"
            aria-label="Fechar menu"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        <nav className="container mt-6 flex flex-col" aria-label="Menu">
          {[{ id: "inicio", rotulo: "Início" }, ...menu, { id: "orcamento", rotulo: "Pedir orçamento" }].map((m, i) => (
            <LinkSecao
              key={m.id}
              id={m.id}
              onClick={() => setAberto(false)}
              className={cn(
                "border-b border-white/10 py-4 font-display text-2xl font-bold text-white transition-all duration-500",
                aberto ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0",
              )}
            >
              <span style={{ transitionDelay: `${i * 40}ms` }}>{m.rotulo}</span>
            </LinkSecao>
          ))}
        </nav>
        <div className="container mt-8 grid gap-3">
          <a
            href={linkWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => registrarCliqueWhatsApp("menu-celular")}
            className="botao-whats w-full"
          >
            <IconeWhatsApp className="h-5 w-5" /> Chamar no WhatsApp
          </a>
          <a href={linkTelefone} onClick={() => registrarCliqueLigar("menu-celular")} className="botao-contorno-claro w-full">
            <Phone className="h-5 w-5" /> Ligar {empresa.telefoneExibicao}
          </a>
        </div>
      </div>
    </>
  );
};
