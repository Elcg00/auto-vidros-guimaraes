import { Camera, MessageSquareText, Truck, BadgeCheck } from "lucide-react";
import { useRevelar } from "@/hooks/use-revelar";

const passos = [
  { i: Camera, t: "Envie uma foto", d: "Mande pelo WhatsApp uma foto do vidro e o modelo e ano do veículo." },
  { i: MessageSquareText, t: "Receba o orçamento", d: "Respondemos com o valor e o prazo, sem compromisso." },
  { i: Truck, t: "Vamos até você", d: "Agendamos no melhor horário, em casa, no trabalho ou onde o carro estiver." },
  { i: BadgeCheck, t: "Pronto, com garantia", d: "Serviço finalizado, conferido e com garantia." },
];

export const ComoFunciona = () => {
  const ref = useRevelar<HTMLElement>();
  return (
    <section id="como-funciona" ref={ref} className="bg-[#F6F6F7] py-14 md:py-28">
      <div className="container">
        <div className="revelar max-w-2xl sm:mx-auto sm:text-center">
          <span className="sobretitulo sm:justify-center">Como funciona</span>
          <h2 className="titulo-secao mt-4">Do orçamento ao vidro novo em 4 passos</h2>
          <p className="mt-4 hidden text-grafite-900/60 sm:block">Simples, rápido e sem você precisar sair de onde está.</p>
        </div>

        <ol className="relative mt-8 grid gap-3 sm:mt-14 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
          <span
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-gradient-to-r from-marca/0 via-marca/40 to-marca/0 lg:block"
          />
          {passos.map(({ i: I, t, d }, idx) => (
            <li
              key={t}
              style={{ ["--atraso" as string]: `${idx * 110}ms` }}
              className="revelar relative flex gap-4 rounded-2xl bg-white p-4 shadow-[0_20px_50px_-30px_rgba(9,9,11,0.25)] sm:block sm:p-7 sm:text-center"
            >
              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-grafite-950 text-white sm:mx-auto sm:h-16 sm:w-16 sm:rounded-2xl sm:ring-8 sm:ring-[#F6F6F7]">
                <I className="h-6 w-6 sm:h-7 sm:w-7" />
                <span className="absolute -right-2 -top-2 flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-marca font-display text-xs font-bold text-white">
                  {idx + 1}
                </span>
              </span>
              <div>
                <h3 className="text-base font-bold sm:mt-6 sm:text-lg">{t}</h3>
                <p className="mt-1 text-[0.9rem] leading-relaxed text-grafite-900/60 sm:mt-2 sm:text-[0.95rem]">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
