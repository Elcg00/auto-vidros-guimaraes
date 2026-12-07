import { Helmet } from "react-helmet-async";
import { empresa } from "@/config/empresa";

export const Seo = ({
  titulo,
  descricao,
  caminho = "/",
  schemas = [],
}: {
  titulo: string;
  descricao: string;
  caminho?: string;
  schemas?: object[];
}) => {
  const url = empresa.siteUrl + caminho;
  return (
    <Helmet>
      <title>{titulo}</title>
      <meta name="description" content={descricao} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={titulo} />
      <meta property="og:description" content={descricao} />
      <meta property="og:url" content={url} />
      <meta name="twitter:title" content={titulo} />
      <meta name="twitter:description" content={descricao} />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(s)}
        </script>
      ))}
    </Helmet>
  );
};
