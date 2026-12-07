import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useRevelar } from "@/hooks/use-revelar";

export const Perguntas = ({
  perguntas,
  titulo = "Perguntas frequentes",
  fundoCinza = false,
}: {
  perguntas: { p: string; r: string }[];
  titulo?: string;
  fundoCinza?: boolean;
}) => {
  const ref = useRevelar<HTMLElement>();
  return (
    <section id="perguntas" ref={ref} className={`py-14 md:py-28 ${fundoCinza ? "bg-[#F6F6F7]" : ""}`}>
      <div className="container grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <div className="revelar">
          <span className="sobretitulo">Dúvidas</span>
          <h2 className="titulo-secao mt-4">{titulo}</h2>
          <p className="mt-4 text-grafite-900/60">Não achou sua resposta? Chame no WhatsApp que a gente explica.</p>
        </div>
        <Accordion type="single" collapsible className="revelar">
          {perguntas.map((q, i) => (
            <AccordionItem key={q.p} value={`q${i}`} className="border-grafite-900/10">
              <AccordionTrigger className="py-5 text-left font-display text-[1.05rem] font-bold hover:text-marca hover:no-underline">
                {q.p}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-[0.98rem] leading-relaxed text-grafite-900/65">{q.r}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
