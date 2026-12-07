import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { servicos } from "@/data/servicos";
import { IconeDoServico } from "./Icones";
import { useRevelar } from "@/hooks/use-revelar";

export const Servicos = () => {
  const ref = useRevelar<HTMLElement>();
  return (
    <section id="servicos" ref={ref} className="py-14 md:py-28">
      <div className="container">
        <div className="revelar flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="sobretitulo">Nossos serviços</span>
            <h2 className="titulo-secao mt-4">Tudo para o vidro do seu veículo, com o cuidado que ele exige</h2>
          </div>
          <p className="hidden max-w-sm text-grafite-900/60 md:block">
            Do pequeno impacto de pedra à troca completa do para-brisa. Toque em um serviço para ver os detalhes.
          </p>
        </div>

        <div className="mt-8 grid gap-2.5 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {servicos.map((s, i) => (
            <Link
              key={s.slug}
              to={`/servicos/${s.slug}`}
              style={{ ["--atraso" as string]: `${(i % 3) * 90}ms` }}
              className="revelar group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-grafite-900/[0.08] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-marca/30 hover:shadow-[0_30px_60px_-30px_rgba(225,6,0,0.35)] sm:flex-col sm:items-stretch sm:gap-0 sm:p-7"
            >
              <span className="absolute inset-x-0 top-0 hidden h-1 origin-left scale-x-0 bg-gradient-to-r from-marca to-marca-claro transition-transform duration-500 group-hover:scale-x-100 sm:block" />
              <div className="flex shrink-0 items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-grafite-950 text-white transition-colors duration-300 group-hover:bg-marca sm:h-14 sm:w-14 sm:rounded-2xl">
                  <IconeDoServico icone={s.icone} className="h-7 w-7 sm:h-8 sm:w-8" />
                </span>
                <span className="hidden font-display text-sm font-bold text-grafite-900/20 sm:block">0{i + 1}</span>
              </div>
              <div className="min-w-0 flex-1 sm:flex sm:flex-col">
                <h3 className="text-base font-bold sm:mt-6 sm:text-xl">{s.titulo}</h3>
                <p className="mt-0.5 line-clamp-2 text-[0.85rem] leading-snug text-grafite-900/60 sm:mt-2.5 sm:line-clamp-none sm:flex-1 sm:text-base sm:leading-relaxed sm:text-grafite-900/65">
                  {s.resumo}
                </p>
                <span className="mt-6 hidden items-center gap-1.5 font-display text-sm font-bold text-marca sm:inline-flex">
                  Ver detalhes
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-grafite-900/30 sm:hidden" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
