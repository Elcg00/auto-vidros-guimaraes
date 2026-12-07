import { Link, useParams } from "react-router-dom";
import { ArrowRight, Check, ChevronRight, Phone } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Seo } from "@/components/Seo";
import { IconeDoServico, IconeWhatsApp } from "@/components/Icones";
import { Orcamento } from "@/components/Orcamento";
import { Perguntas } from "@/components/Perguntas";
import { servicoPorSlug, servicos } from "@/data/servicos";
import { empresa } from "@/config/empresa";
import { img, linkTelefone, linkWhatsApp, registrarCliqueLigar, registrarCliqueWhatsApp } from "@/lib/contato";
import { schemaEmpresa, schemaPerguntas } from "@/lib/seo";
import NaoEncontrada from "./NaoEncontrada";

const Servico = () => {
  const { slug } = useParams();
  const s = servicoPorSlug(slug);
  if (!s) return <NaoEncontrada />;

  const msg = `Olá! Vim pelo site e quero um orçamento de *${s.titulo}*. Posso mandar uma foto?`;
  const outros = servicos.filter((o) => o.slug !== s.slug).slice(0, 3);

  return (
    <Layout>
      <Seo
        titulo={`${s.tituloSeo} | ${empresa.nome}`}
        descricao={s.descricaoSeo}
        caminho={`/servicos/${s.slug}`}
        schemas={[
          schemaEmpresa(),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.tituloSeo,
            description: s.descricaoSeo,
            provider: { "@id": `${empresa.siteUrl}/#empresa` },
            areaServed: empresa.areasAtendidas,
          },
          schemaPerguntas(s.perguntas),
        ]}
      />

      <section className="relative isolate overflow-hidden bg-grafite-950 text-white">
        <img src={img("hero.webp")} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-right opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-grafite-950 via-grafite-950/90 to-grafite-950/40" />
        <div className="container py-10 md:py-20">
          <nav aria-label="Trilha" className="flex items-center gap-1.5 text-sm text-white/50">
            <Link to="/" className="hover:text-white">Início</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/#servicos" className="hover:text-white">Serviços</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white/80">{s.titulo}</span>
          </nav>
          <div className="mt-6 flex items-center gap-4 md:mt-8">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-marca md:h-14 md:w-14">
              <IconeDoServico icone={s.icone} className="h-8 w-8" />
            </span>
            <span className="sobretitulo">Atendimento no local</span>
          </div>
          <h1 className="mt-5 max-w-3xl font-display text-[2rem] font-extrabold md:mt-6 sm:text-4xl md:text-5xl leading-[1.06]">{s.tituloSeo}</h1>
          <p className="mt-4 max-w-2xl text-base text-white/70 sm:text-lg md:mt-5">{s.chamada}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row md:mt-8">
            <a href={linkWhatsApp(msg)} target="_blank" rel="noopener noreferrer" onClick={() => registrarCliqueWhatsApp(`servico-${s.slug}`)} className="botao-whats !px-7 !py-4 text-base">
              <IconeWhatsApp className="h-5 w-5" /> Orçamento no WhatsApp
            </a>
            <a href={linkTelefone} onClick={() => registrarCliqueLigar(`servico-${s.slug}`)} className="botao-contorno-claro !hidden !px-7 !py-4 text-base sm:!inline-flex">
              <Phone className="h-5 w-5" /> {empresa.telefoneExibicao}
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24">
        <div className="container grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16">
          <div>
            <p className="text-lg leading-relaxed text-grafite-900/75">{s.introducao}</p>

            <h2 className="mt-12 text-2xl font-bold sm:text-3xl">Quando é indicado</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {s.sinais.map((x) => (
                <li key={x} className="flex gap-3 rounded-xl border border-grafite-900/[0.08] p-4">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-marca" strokeWidth={2.5} />
                  <span className="text-[0.95rem] text-grafite-900/75">{x}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-12 text-2xl font-bold sm:text-3xl">Como fazemos</h2>
            <ol className="mt-6 space-y-4">
              {s.comoFazemos.map((x, i) => (
                <li key={x} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-grafite-950 font-display text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-1.5 text-grafite-900/75">{x}</span>
                </li>
              ))}
            </ol>
          </div>

          <aside className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
            <div className="rounded-3xl bg-grafite-950 p-7 text-white">
              <p className="font-display text-xl font-bold">Orçamento rápido</p>
              <p className="mt-2 text-sm text-white/60">Mande uma foto do vidro e o modelo do veículo. Respondemos rápido.</p>
              <a href={linkWhatsApp(msg)} target="_blank" rel="noopener noreferrer" onClick={() => registrarCliqueWhatsApp(`servico-lateral-${s.slug}`)} className="botao-whats mt-6 w-full">
                <IconeWhatsApp className="h-5 w-5" /> WhatsApp
              </a>
              <a href={linkTelefone} onClick={() => registrarCliqueLigar(`servico-lateral-${s.slug}`)} className="botao-contorno-claro mt-3 w-full">
                <Phone className="h-5 w-5" /> Ligar agora
              </a>
              <ul className="mt-6 space-y-2 border-t border-white/10 pt-6 text-sm text-white/70">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-marca" /> Atendimento no local</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-marca" /> Garantia no serviço</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-marca" /> {empresa.cidade} e região</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <Perguntas perguntas={s.perguntas} titulo={`Dúvidas sobre ${s.titulo.toLowerCase()}`} fundoCinza />

      <Orcamento servicoInicial={s.titulo} />

      <section className="py-12 md:py-20">
        <div className="container">
          <h2 className="text-2xl font-bold sm:text-3xl">Outros serviços</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {outros.map((o) => (
              <Link key={o.slug} to={`/servicos/${o.slug}`} className="group flex items-center gap-4 rounded-2xl border border-grafite-900/[0.08] p-5 transition hover:border-marca/30 hover:shadow-lg">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-grafite-950 text-white group-hover:bg-marca">
                  <IconeDoServico icone={o.icone} className="h-7 w-7" />
                </span>
                <span className="flex-1 font-display font-bold">{o.titulo}</span>
                <ArrowRight className="h-5 w-5 text-grafite-900/30 transition group-hover:translate-x-1 group-hover:text-marca" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      </Layout>
  );
};

export default Servico;
