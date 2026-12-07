import { trabalhos } from "@/config/empresa";
import { AntesDepois } from "./AntesDepois";
import { useRevelar } from "@/hooks/use-revelar";

/** Só aparece quando há fotos cadastradas em src/config/empresa.ts */
export const Galeria = () => {
  const ref = useRevelar<HTMLElement>();
  if (trabalhos.length === 0) return null;
  return (
    <section id="trabalhos" ref={ref} className="bg-[#F6F6F7] py-14 md:py-28">
      <div className="container">
        <div className="revelar max-w-2xl">
          <span className="sobretitulo">Trabalhos realizados</span>
          <h2 className="titulo-secao mt-4">Arraste e veja o antes e depois</h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trabalhos.map((t) => (
            <div key={t.titulo} className="revelar">
              <AntesDepois {...t} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
