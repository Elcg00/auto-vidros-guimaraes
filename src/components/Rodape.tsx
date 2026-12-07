import { Link } from "react-router-dom";
import { Facebook, Instagram, Mail, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { LinkSecao } from "./LinkSecao";
import { empresa } from "@/config/empresa";
import { servicos } from "@/data/servicos";
import { linkTelefone, registrarCliqueLigar } from "@/lib/contato";

export const Rodape = () => (
  <footer className="bg-grafite-950 pb-28 pt-12 text-white/65 md:pb-10 md:pt-16">
    <div className="container">
      <div className="grid gap-9 md:grid-cols-2 md:gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Logo className="text-xl" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed md:mt-6">
            Troca e reparo de para-brisas e vidros automotivos em {empresa.cidade} e região, com atendimento no local e
            garantia.
          </p>
          <div className="mt-6 flex gap-2.5">
            {empresa.instagram && (
              <a href={empresa.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 transition hover:bg-marca hover:text-white">
                <Instagram className="h-[18px] w-[18px]" />
              </a>
            )}
            {empresa.facebook && (
              <a href={empresa.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 transition hover:bg-marca hover:text-white">
                <Facebook className="h-[18px] w-[18px]" />
              </a>
            )}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">Serviços</h3>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 text-sm md:mt-5 md:block md:space-y-3">
            {servicos.map((s) => (
              <li key={s.slug}>
                <Link to={`/servicos/${s.slug}`} className="block py-2 transition hover:text-white md:py-0">
                  {s.titulo}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden lg:block">
          <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">Navegação</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              ["inicio", "Início"],
              ["guia", "Trocar ou reparar?"],
              ["como-funciona", "Como funciona"],
              ["orcamento", "Orçamento"],
              ["perguntas", "Dúvidas"],
              ["contato", "Contato"],
            ].map(([id, r]) => (
              <li key={id}>
                <LinkSecao id={id} className="transition hover:text-white">
                  {r}
                </LinkSecao>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">Contato</h3>
          <ul className="mt-3 space-y-1 text-sm md:mt-5 md:space-y-3">
            <li>
              <a href={linkTelefone} onClick={() => registrarCliqueLigar("rodape")} className="inline-flex items-center gap-2 py-2 transition hover:text-white md:py-0">
                <Phone className="h-4 w-4 text-marca" /> {empresa.telefoneExibicao}
              </a>
            </li>
            <li>
              <a href={`mailto:${empresa.email}`} className="inline-flex items-center gap-2 py-2 transition [overflow-wrap:anywhere] hover:text-white md:py-0">
                <Mail className="h-4 w-4 shrink-0 text-marca" /> {empresa.email}
              </a>
            </li>
            {empresa.horarios.map((h) => (
              <li key={h.dias}>
                {h.dias}: {h.abre} às {h.fecha}
              </li>
            ))}
            {empresa.endereco.rua && <li>{empresa.endereco.rua} — {empresa.cidade}/{empresa.estado}</li>}
          </ul>
        </div>
      </div>

      <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs sm:flex-row md:mt-14 md:pt-8">
        <p>© {new Date().getFullYear()} {empresa.nome}. Todos os direitos reservados.</p>
        <p className="hidden sm:block">Vidros automotivos em {empresa.areasAtendidas.slice(0, 3).join(", ")} e região.</p>
      </div>
    </div>
  </footer>
);
