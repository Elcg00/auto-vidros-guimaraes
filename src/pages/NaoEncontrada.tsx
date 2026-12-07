import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/Layout";

const NaoEncontrada = () => (
  <Layout>
    <Helmet>
      <title>Página não encontrada | Auto Vidros Guimarães</title>
      <meta name="robots" content="noindex" />
    </Helmet>
    <section className="container flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-display text-7xl font-black italic text-marca">404</p>
      <h1 className="mt-4 text-3xl font-bold">Essa página trincou.</h1>
      <p className="mt-3 text-grafite-900/60">O endereço não existe ou mudou de lugar.</p>
      <Link to="/" className="botao-marca mt-8">Voltar para o início</Link>
    </section>
  </Layout>
);

export default NaoEncontrada;
