/**
 * DADOS DA EMPRESA — edite tudo aqui.
 * O site inteiro (textos, botões, rodapé, Google, WhatsApp) lê deste arquivo.
 *
 * Itens marcados com "CONFIRMAR" foram preenchidos com base no site antigo
 * ou deixados vazios porque precisam de informação real da empresa.
 * Campos vazios ("" ou []) fazem a seção correspondente simplesmente não aparecer.
 */

export const empresa = {
  nome: "Auto Vidros Guimarães",
  cidade: "Goiânia",
  estado: "GO",

  // Contato
  telefoneExibicao: "(62) 98205-1552",
  telefoneLink: "+5562982051552", // usado no botão "Ligar"
  whatsapp: "5562982051552", // só números, com 55 + DDD
  email: "autovidrosguimaraes@gmail.com",

  // CONFIRMAR: o site antigo dizia "mais de 10" e "mais de 20" anos em lugares diferentes.
  anosExperiencia: 10,

  // CONFIRMAR: horário real. Use "" em emergencia para esconder a linha.
  horarios: [
    {
      dias: "Segunda a sexta",
      abre: "08:00",
      fecha: "18:00",
      diasGoogle: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    },
    { dias: "Sábado", abre: "08:00", fecha: "13:00", diasGoogle: ["Saturday"] },
  ],
  emergencia: "Emergências: chame no WhatsApp a qualquer hora",

  // CONFIRMAR: cidades/bairros que vocês realmente atendem no local.
  areasAtendidas: ["Goiânia", "Aparecida de Goiânia", "Senador Canedo", "Trindade", "Goianira"],

  // Endereço da loja/oficina. Deixe rua vazia se vocês só atendem no local do cliente
  // (aí o mapa e o endereço não aparecem).
  endereco: {
    rua: "", // ex.: "Av. T-63, 1234 - Setor Bueno"
    cep: "",
    linkMapa: "", // link "Compartilhar" do Google Maps
  },

  // Redes sociais (deixe "" para esconder o ícone)
  instagram: "", // ex.: "https://instagram.com/autovidrosguimaraes"
  facebook: "",

  // Avaliações do Google — preencha com os números REAIS do seu Perfil da Empresa.
  // Enquanto nota = 0, o selo de avaliação não aparece.
  google: {
    nota: 0, // ex.: 4.9
    totalAvaliacoes: 0, // ex.: 87
    linkAvaliacoes: "", // link do seu perfil no Google
  },

  // Endereço final do site (troque quando tiver domínio próprio)
  siteUrl: "https://autovidros-guimaraes.vercel.app",
};

/**
 * Google Ads — mantido do site antigo.
 * conversaoWhatsApp: conversão já existente na sua conta.
 * conversaoLigacao: crie uma conversão "clique para ligar" no Google Ads e cole o rótulo aqui
 *   (formato "AW-XXXXXXXXX/YYYYYYYY"). Enquanto estiver vazio, o clique no telefone
 *   é enviado só como evento (aparece no GA4/Tag Manager).
 */
export const googleAds = {
  id: "AW-11180829976",
  conversaoWhatsApp: "AW-11180829976/M3N2CNPqlbEcEJjat9Mp",
  conversaoLigacao: "",
};

/**
 * Depoimentos REAIS de clientes (copie do Google com permissão).
 * Enquanto a lista estiver vazia, a seção de depoimentos não aparece.
 */
export const depoimentos: { nome: string; texto: string; servico?: string }[] = [];

/**
 * Fotos de trabalhos (antes e depois). Coloque as imagens em public/img/trabalhos/
 * e liste aqui. Enquanto vazio, a galeria não aparece.
 * Exemplo: { titulo: "Troca de para-brisa — Hilux", antes: "/img/trabalhos/hilux-antes.webp", depois: "/img/trabalhos/hilux-depois.webp" }
 */
export const trabalhos: { titulo: string; antes: string; depois: string }[] = [];
