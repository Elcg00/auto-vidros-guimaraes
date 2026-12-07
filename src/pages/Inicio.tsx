import { Layout } from "@/components/Layout";
import { Seo } from "@/components/Seo";
import { Hero } from "@/components/Hero";
import { FaixaConfianca } from "@/components/FaixaConfianca";
import { Servicos } from "@/components/Servicos";
import { TrocarOuReparar } from "@/components/TrocarOuReparar";
import { ComoFunciona } from "@/components/ComoFunciona";
import { Diferenciais } from "@/components/Diferenciais";
import { Galeria } from "@/components/Galeria";
import { Depoimentos } from "@/components/Depoimentos";
import { Orcamento } from "@/components/Orcamento";
import { Perguntas } from "@/components/Perguntas";
import { Contato } from "@/components/Contato";
import { perguntasGerais } from "@/data/servicos";
import { empresa } from "@/config/empresa";
import { schemaEmpresa, schemaPerguntas } from "@/lib/seo";

const Inicio = () => (
  <Layout>
    <Seo
      titulo={`${empresa.nome} | Para-brisa e Vidros Automotivos em ${empresa.cidade}`}
      descricao={`Troca de para-brisa, reparo de trincas e vidros laterais e traseiros em ${empresa.cidade} e região. Atendimento no local, garantia e orçamento rápido pelo WhatsApp.`}
      schemas={[schemaEmpresa(), schemaPerguntas(perguntasGerais)]}
    />
    <Hero />
    <FaixaConfianca />
    <Servicos />
    <TrocarOuReparar />
    <Diferenciais />
    <ComoFunciona />
    <Galeria />
    <Depoimentos />
    <Orcamento />
    <Perguntas perguntas={perguntasGerais} />
    <Contato />
  </Layout>
);

export default Inicio;
