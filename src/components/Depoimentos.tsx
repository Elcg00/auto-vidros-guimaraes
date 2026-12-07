import { Quote, Star } from "lucide-react";
import { depoimentos, empresa } from "@/config/empresa";
import { useRevelar } from "@/hooks/use-revelar";

/** Só aparece quando há depoimentos reais cadastrados em src/config/empresa.ts */
export const Depoimentos = () => {
  const ref = useRevelar<HTMLElement>();
  if (depoimentos.length === 0) return null;
  const { nota, totalAvaliacoes, linkAvaliacoes } = empresa.google;
  return (
    <section ref={ref} className="py-14 md:py-28">
      <div className="container">
        <div className="revelar flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="sobretitulo">Clientes</span>
            <h2 className="titulo-secao mt-4">Quem já resolveu com a gente</h2>
          </div>
          {nota > 0 && (
            <a
              href={linkAvaliacoes || undefined}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-2xl border border-grafite-900/10 px-5 py-3"
            >
              <span className="font-display text-3xl font-extrabold">{nota.toLocaleString("pt-BR")}</span>
              <span>
                <span className="flex text-[#F5B301]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </span>
                <span className="text-xs text-grafite-900/60">{totalAvaliacoes} avaliações no Google</span>
              </span>
            </a>
          )}
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {depoimentos.map((d) => (
            <blockquote key={d.nome + d.texto} className="revelar rounded-2xl border border-grafite-900/[0.08] p-7">
              <Quote className="h-7 w-7 text-marca" />
              <p className="mt-4 leading-relaxed text-grafite-900/80">{d.texto}</p>
              <footer className="mt-5 text-sm">
                <strong>{d.nome}</strong>
                {d.servico && <span className="text-grafite-900/50"> · {d.servico}</span>}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};
