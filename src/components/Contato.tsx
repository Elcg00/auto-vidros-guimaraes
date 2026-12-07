import { Mail, MapPin, Navigation } from "lucide-react";
import { empresa } from "@/config/empresa";
import { useRevelar } from "@/hooks/use-revelar";

export const Contato = () => {
  const ref = useRevelar<HTMLElement>();
  const { rua, cep, linkMapa } = empresa.endereco;
  const mapa = linkMapa || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${rua}, ${empresa.cidade}`)}`;
  return (
    <section id="contato" ref={ref} className="bg-[#F6F6F7] py-14 md:py-28">
      <div className="container grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div className="revelar">
          <span className="sobretitulo">Onde atendemos</span>
          <h2 className="titulo-secao mt-4">Vamos até você em {empresa.cidade} e região</h2>
          <p className="mt-5 max-w-lg leading-relaxed text-grafite-900/65">
            Atendemos no local: em casa, no trabalho, no estacionamento. Se a sua cidade não estiver na lista, fale com a
            gente mesmo assim.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-2.5">
            {empresa.areasAtendidas.map((a) => (
              <li key={a} className="inline-flex items-center gap-1.5 rounded-full border border-grafite-900/10 bg-white px-4 py-2 text-sm font-semibold">
                <MapPin className="h-4 w-4 text-marca" /> {a}
              </li>
            ))}
          </ul>
        </div>

        <div className="revelar divide-y divide-grafite-900/[0.08] rounded-2xl bg-white" style={{ ["--atraso" as string]: "120ms" }}>
          <a href={`mailto:${empresa.email}`} className="flex items-center gap-4 p-5 sm:p-6 transition hover:bg-grafite-900/[0.02]">
            <Mail className="h-6 w-6 shrink-0 text-marca" />
            <span>
              <span className="block text-sm text-grafite-900/55">E-mail</span>
              <span className="text-[0.92rem] font-semibold sm:font-display sm:text-base sm:font-bold">
                {empresa.email.split("@")[0]}
                <wbr />@{empresa.email.split("@")[1]}
              </span>
            </span>
          </a>
          {rua && (
            <a href={mapa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-6 transition hover:bg-grafite-900/[0.02]">
              <Navigation className="h-6 w-6 shrink-0 text-marca" />
              <span>
                <span className="block text-sm text-grafite-900/55">Endereço · como chegar</span>
                <span className="font-display font-bold">{rua}</span>
                <span className="block text-sm text-grafite-900/55">
                  {empresa.cidade} - {empresa.estado}
                  {cep && ` · ${cep}`}
                </span>
              </span>
            </a>
          )}
          <div className="p-6 text-sm text-grafite-900/65">
            {empresa.horarios.map((h) => (
              <p key={h.dias}>
                <strong className="text-grafite-900">{h.dias}:</strong> {h.abre} às {h.fecha}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
