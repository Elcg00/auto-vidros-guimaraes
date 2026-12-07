import { empresa } from "@/config/empresa";

/** Dados estruturados da empresa para o Google (aparece em buscas e no Maps). */
export const schemaEmpresa = () => {
  const s: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${empresa.siteUrl}/#empresa`,
    name: empresa.nome,
    description: `Troca e reparo de para-brisas e vidros automotivos em ${empresa.cidade} e região, com atendimento no local.`,
    url: empresa.siteUrl,
    telephone: empresa.telefoneLink,
    email: empresa.email,
    image: `${empresa.siteUrl}/img/og-image.jpg`,
    logo: `${empresa.siteUrl}/apple-touch-icon.png`,
    priceRange: "$$",
    areaServed: empresa.areasAtendidas.map((c) => ({ "@type": "City", name: c })),
    openingHoursSpecification: empresa.horarios.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.diasGoogle,
      opens: h.abre,
      closes: h.fecha,
    })),
    address: {
      "@type": "PostalAddress",
      addressLocality: empresa.cidade,
      addressRegion: empresa.estado,
      addressCountry: "BR",
      ...(empresa.endereco.rua ? { streetAddress: empresa.endereco.rua } : {}),
      ...(empresa.endereco.cep ? { postalCode: empresa.endereco.cep } : {}),
    },
  };
  const sameAs = [empresa.instagram, empresa.facebook, empresa.google.linkAvaliacoes].filter(Boolean);
  if (sameAs.length) s.sameAs = sameAs;
  if (empresa.google.nota > 0 && empresa.google.totalAvaliacoes > 0) {
    s.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: empresa.google.nota,
      reviewCount: empresa.google.totalAvaliacoes,
    };
  }
  return s;
};

export const schemaPerguntas = (perguntas: { p: string; r: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: perguntas.map((q) => ({
    "@type": "Question",
    name: q.p,
    acceptedAnswer: { "@type": "Answer", text: q.r },
  })),
});
