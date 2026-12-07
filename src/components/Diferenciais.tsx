import { Check } from "lucide-react";
import { empresa } from "@/config/empresa";
import { useRevelar } from "@/hooks/use-revelar";
import { img } from "@/lib/contato";

const itens = [
  { t: "Vamos até você", d: "Atendimento no local em casa, no trabalho ou onde o carro estiver." },
  { t: "Vidro certo para o seu modelo", d: "Conferimos sensor de chuva, câmera, aquecimento e suportes antes de instalar." },
  { t: "Instalação pelo processo correto", d: "Primer, cola de poliuretano e respeito ao tempo de cura: sem infiltração nem ruído." },
  { t: "Limpeza depois do serviço", d: "Retiramos os estilhaços e deixamos o carro limpo." },
  { t: "Garantia em todos os serviços", d: "Você recebe o serviço conferido e com garantia." },
];

export const Diferenciais = () => {
  const ref = useRevelar<HTMLElement>();
  return (
    <section ref={ref} className="py-14 md:py-28">
      <div className="container grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="revelar relative order-2 hidden lg:order-1 lg:block">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-grafite-950 sm:aspect-[5/4] lg:aspect-[4/5]">
            <img
              src={img("hero-960.webp")}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-[80%_center] opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-grafite-950 via-grafite-950/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8">
              <p className="font-display text-6xl font-black italic text-white">
                +{empresa.anosExperiencia}
                <span className="ml-2 align-top text-2xl not-italic text-marca">anos</span>
              </p>
              <p className="mt-2 max-w-xs text-white/70">cuidando dos vidros de carros, utilitários e caminhões em {empresa.cidade}.</p>
            </div>
          </div>
          <div className="vidro absolute -right-3 top-8 hidden rounded-2xl bg-white/80 p-5 shadow-xl backdrop-blur-xl sm:block lg:-right-8">
            <p className="font-display text-sm font-bold text-grafite-900">Atendimento no local</p>
            <p className="mt-1 text-xs text-grafite-900/60">{empresa.areasAtendidas.slice(0, 3).join(" · ")}</p>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="revelar">
            <span className="sobretitulo">Por que nos escolher</span>
            <h2 className="titulo-secao mt-4">Segurança não é detalhe. Vidro bem instalado também não.</h2>
            <p className="mt-4 leading-relaxed text-grafite-900/65 sm:mt-5">
              O para-brisa ajuda a sustentar a estrutura do carro e é o apoio do airbag do passageiro. Por isso cada
              instalação da {empresa.nome} segue o processo correto, do início ao fim.
            </p>
          </div>
          <ul className="mt-7 space-y-4 sm:mt-8 sm:space-y-5">
            {itens.map((it, i) => (
              <li key={it.t} className="revelar flex gap-4" style={{ ["--atraso" as string]: `${i * 70}ms` }}>
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-marca text-white">
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
                <div>
                  <h3 className="font-sans text-base font-bold tracking-normal">{it.t}</h3>
                  <p className="mt-0.5 text-[0.95rem] text-grafite-900/60">{it.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
