import { useState } from "react";
import { ArrowRight, Clock, MapPin, ShieldCheck, Star } from "lucide-react";
import { empresa } from "@/config/empresa";
import { servicos } from "@/data/servicos";
import { abrirLink, img, linkWhatsApp, registrarEnvioFormulario } from "@/lib/contato";
import { cn } from "@/lib/utils";

const opcoesRapidas = servicos.slice(0, 4);

export const Hero = () => {
  const temNota = empresa.google.nota > 0;
  const [servico, setServico] = useState(opcoesRapidas[0].titulo);
  const [veiculo, setVeiculo] = useState("");

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      `Olá! Vim pelo site e quero um orçamento de *${servico}*.`,
      veiculo.trim() ? `Veículo: ${veiculo.trim()}` : "",
      "Posso mandar uma foto do vidro?",
    ]
      .filter(Boolean)
      .join("\n");
    registrarEnvioFormulario(servico);
    abrirLink(linkWhatsApp(msg));
  };

  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-grafite-950 text-white">
      {/* Fundo */}
      <picture>
        <source media="(max-width: 767px)" srcSet={img("hero-960.webp")} />
        <img
          src={img("hero.webp")}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[30%_top] opacity-80 md:object-[70%_center] md:opacity-70"
        />
      </picture>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-grafite-950/40 via-grafite-950/80 to-grafite-950 md:bg-gradient-to-r md:from-grafite-950 md:via-grafite-950/85 md:to-grafite-950/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-grafite-950 via-transparent to-transparent" />
      <div className="grade-fundo absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_left,black,transparent_70%)]" />

      <div className="container grid items-center gap-7 pb-16 pt-6 md:gap-12 md:pb-28 md:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <span className="vidro hidden items-center gap-2.5 rounded-full px-4 py-2 text-[0.8rem] sm:inline-flex font-medium text-white/85">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2BD46A] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2BD46A]" />
            </span>
            Atendimento no local em {empresa.cidade} e região
          </span>

          <h1 className="font-display text-[1.95rem] font-extrabold leading-[1.06] sm:mt-6 sm:text-5xl lg:text-[3.6rem]">
            Vidro trincado ou quebrado?{" "}
            <span className="texto-brilho pr-1">
              Resolvemos rápido,
            </span>{" "}
            onde você estiver.
          </h1>

          <p className="mt-3 max-w-xl text-[0.98rem] leading-relaxed text-white/70 sm:mt-6 sm:text-lg">
            <span className="sm:hidden">Atendimento no local em {empresa.cidade} e região, com garantia.</span>
            <span className="hidden sm:inline">
              Troca de para-brisa, reparo de trincas e vidros laterais e traseiros para carros, utilitários e
              caminhões. Vamos até você, com garantia em todos os serviços.
            </span>
          </p>


          <ul className="mt-9 hidden max-w-xl grid-cols-1 sm:grid gap-x-6 gap-y-3 text-sm text-white/75 sm:grid-cols-2">
            {[
              { i: ShieldCheck, t: "Garantia em todos os serviços" },
              { i: MapPin, t: "Vamos até você: casa ou trabalho" },
              { i: Clock, t: "Orçamento rápido pelo WhatsApp" },
              temNota
                ? { i: Star, t: `Nota ${empresa.google.nota.toLocaleString("pt-BR")} no Google (${empresa.google.totalAvaliacoes} avaliações)` }
                : { i: Star, t: `Mais de ${empresa.anosExperiencia} anos de experiência` },
            ].map(({ i: I, t }) => (
              <li key={t} className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-marca/15 text-marca-claro">
                  <I className="h-4 w-4" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Cartão de orçamento rápido */}
        <form
          onSubmit={enviar}
          className="vidro relative rounded-3xl p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] sm:p-8"
          aria-labelledby="titulo-orcamento-rapido"
        >
          <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-marca to-transparent" />
          <p className="hidden font-display text-xs font-bold uppercase tracking-[0.2em] text-marca-claro sm:block">Orçamento expresso</p>
          <h2 id="titulo-orcamento-rapido" className="font-display text-xl font-bold sm:mt-2 sm:text-2xl">
            Do que o seu carro precisa?
          </h2>

          <fieldset className="mt-4 sm:mt-6">
            <legend className="sr-only text-sm font-medium text-white/70 sm:not-sr-only">Serviço</legend>
            <div className="grid sm:mt-3 grid-cols-2 gap-2.5">
              {opcoesRapidas.map((s) => (
                <button
                  type="button"
                  key={s.slug}
                  onClick={() => setServico(s.titulo)}
                  aria-pressed={servico === s.titulo}
                  className={cn(
                    "min-h-[48px] rounded-xl border px-3 py-2.5 text-left text-[0.85rem] sm:py-3 sm:text-sm font-semibold leading-tight transition",
                    servico === s.titulo
                      ? "border-marca bg-marca/15 text-white shadow-[inset_0_0_0_1px_rgba(225,6,0,0.6)]"
                      : "border-white/10 bg-white/[0.03] text-white/75 hover:border-white/25 hover:text-white",
                  )}
                >
                  {s.titulo}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="mt-4 block sm:mt-5">
            <span className="text-sm font-medium text-white/70">Modelo e ano do veículo</span>
            <input
              value={veiculo}
              onChange={(e) => setVeiculo(e.target.value)}
              placeholder="Ex.: Onix 2021"
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-base text-white outline-none transition placeholder:text-white/35 focus:border-marca focus:ring-4 focus:ring-marca/20"
            />
          </label>

          <button type="submit" className="botao-whats mt-4 w-full !py-4 text-base sm:mt-6">
            <span className="sm:hidden">Pedir orçamento</span>
            <span className="hidden sm:inline">Receber orçamento no WhatsApp</span>
            <ArrowRight className="h-5 w-5" />
          </button>
          <p className="mt-3 text-center text-xs leading-relaxed text-white/50 sm:mt-4">
            Abre o WhatsApp com a mensagem pronta. Dica: envie uma foto do vidro para agilizar.
          </p>
        </form>
      </div>
    </section>
  );
};
