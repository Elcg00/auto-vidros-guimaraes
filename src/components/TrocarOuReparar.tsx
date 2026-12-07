import { useState } from "react";
import { CheckCircle2, AlertTriangle, RotateCcw } from "lucide-react";
import { IconeWhatsApp } from "./Icones";
import { linkWhatsApp, registrarCliqueWhatsApp } from "@/lib/contato";
import { useRevelar } from "@/hooks/use-revelar";
import { cn } from "@/lib/utils";

type Opcao = { valor: string; rotulo: string; detalhe: string; reparavel: boolean };
type Pergunta = { id: string; titulo: string; opcoes: Opcao[] };

const perguntas: Pergunta[] = [
  {
    id: "tamanho",
    titulo: "Qual o tamanho do dano?",
    opcoes: [
      { valor: "impacto", rotulo: "Impacto pequeno", detalhe: "Menor que uma moeda de R$\u00a01", reparavel: true },
      { valor: "curta", rotulo: "Trinca curta", detalhe: "Até uns 15 cm", reparavel: true },
      { valor: "longa", rotulo: "Trinca grande", detalhe: "Mais de 15 cm ou vários danos", reparavel: false },
    ],
  },
  {
    id: "posicao",
    titulo: "Onde ele está?",
    opcoes: [
      { valor: "fora", rotulo: "Fora da visão", detalhe: "Lado do passageiro ou parte de baixo", reparavel: true },
      { valor: "frente", rotulo: "Na frente do motorista", detalhe: "Bem na linha de visão", reparavel: false },
    ],
  },
  {
    id: "borda",
    titulo: "Está perto da borda?",
    opcoes: [
      { valor: "longe", rotulo: "Longe da borda", detalhe: "Mais de 5 cm da borda", reparavel: true },
      { valor: "perto", rotulo: "Encosta na borda", detalhe: "Menos de 5 cm ou chegando nela", reparavel: false },
    ],
  },
];

export const TrocarOuReparar = () => {
  const ref = useRevelar<HTMLElement>();
  const [respostas, setRespostas] = useState<Record<string, Opcao>>({});
  const completo = perguntas.every((p) => respostas[p.id]);
  const reparavel = completo && perguntas.every((p) => respostas[p.id].reparavel);

  const mensagem = completo
    ? `Olá! Fiz o teste "Trocar ou reparar?" no site:\n` +
      perguntas.map((p) => `• ${p.titulo} ${respostas[p.id].rotulo}`).join("\n") +
      `\nResultado: ${reparavel ? "provável reparo" : "provável troca"}. Posso mandar uma foto para vocês avaliarem?`
    : "";

  return (
    <section id="guia" ref={ref} className="relative overflow-hidden bg-grafite-950 py-20 text-white md:py-28">
      <div className="grade-fundo absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]" />
      <div className="absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-marca/20 blur-[120px]" />

      <div className="container relative grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="revelar">
          <span className="sobretitulo">Guia rápido</span>
          <h2 className="titulo-secao mt-4">Trocar ou reparar o para-brisa?</h2>
          <p className="mt-4 leading-relaxed text-white/65 sm:mt-5">
            Nem toda trinca exige trocar o vidro. Responda 3 perguntas e veja o que geralmente é indicado no seu caso —
            o reparo costuma ser bem mais barato e rápido.
          </p>
          <p className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-[0.8rem] leading-relaxed text-white/55 sm:mt-5 sm:p-4 sm:text-sm">
            Este guia é uma orientação geral. A avaliação final é feita pelo nosso técnico, de preferência com uma foto do
            vidro.
          </p>
        </div>

        <div className="revelar space-y-5 sm:space-y-7" style={{ ["--atraso" as string]: "120ms" }}>
          {perguntas.map((p, idx) => (
            <fieldset key={p.id}>
              <legend className="flex items-center gap-3 font-display text-base font-bold sm:text-lg">
                <span
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-full text-xs transition",
                    respostas[p.id] ? "bg-marca text-white" : "bg-white/10 text-white/70",
                  )}
                >
                  {idx + 1}
                </span>
                {p.titulo}
              </legend>
              <div className={cn("mt-3 grid gap-2 sm:mt-4 sm:gap-3", p.opcoes.length === 3 ? "sm:grid-cols-3" : "grid-cols-2")}>
                {p.opcoes.map((o) => {
                  const ativo = respostas[p.id]?.valor === o.valor;
                  return (
                    <button
                      key={o.valor}
                      type="button"
                      aria-pressed={ativo}
                      onClick={() => setRespostas((r) => ({ ...r, [p.id]: o }))}
                      className={cn(
                        "flex min-h-[48px] flex-col justify-center rounded-xl border px-3.5 py-2.5 text-left transition sm:rounded-2xl sm:p-4",
                        p.opcoes.length === 3 && "max-sm:flex-row max-sm:items-center max-sm:justify-between max-sm:gap-3",
                        ativo
                          ? "border-marca bg-marca/15 shadow-[inset_0_0_0_1px_rgba(225,6,0,0.7)]"
                          : "border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07]",
                      )}
                    >
                      <span className="block text-[0.92rem] font-semibold leading-tight sm:text-base">{o.rotulo}</span>
                      <span className={cn("block text-[0.78rem] leading-snug text-white/55 sm:mt-1 sm:text-[0.82rem]", p.opcoes.length === 3 ? "max-sm:text-right" : "mt-0.5")}>{o.detalhe}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}

          <div
            aria-live="polite"
            className={cn(
              "overflow-hidden rounded-2xl border transition-all duration-500",
              !completo && "border-dashed border-white/15 bg-transparent",
              completo && reparavel && "border-[#2BD46A]/40 bg-[#2BD46A]/10",
              completo && !reparavel && "border-marca/50 bg-marca/10",
            )}
          >
            {!completo ? (
              <p className="p-4 text-sm text-white/50 sm:p-5">Responda as 3 perguntas para ver o resultado.</p>
            ) : (
              <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div className="flex gap-4">
                  {reparavel ? (
                    <CheckCircle2 className="h-8 w-8 shrink-0 text-[#2BD46A]" />
                  ) : (
                    <AlertTriangle className="h-8 w-8 shrink-0 text-marca-claro" />
                  )}
                  <div>
                    <p className="font-display text-xl font-bold">
                      {reparavel ? "Provavelmente dá para reparar" : "Provavelmente é caso de troca"}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-white/65">
                      {reparavel
                        ? "Quanto antes, melhor: com calor e buracos a trinca tende a crescer."
                        : "Danos grandes, na visão do motorista ou na borda comprometem a segurança do vidro."}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => setRespostas({})}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:bg-white/10"
                    aria-label="Refazer o teste"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                  <a
                    href={linkWhatsApp(mensagem)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => registrarCliqueWhatsApp("guia-trocar-reparar")}
                    className="botao-whats"
                  >
                    <IconeWhatsApp className="h-5 w-5" /> Enviar foto
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
