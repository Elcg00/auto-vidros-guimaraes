export type IconeServico = "parabrisa" | "trinca" | "lateral" | "polimento" | "caminhao" | "frota";

export interface Servico {
  slug: string;
  icone: IconeServico;
  titulo: string;
  resumo: string;
  // Página do serviço
  tituloSeo: string;
  descricaoSeo: string;
  chamada: string;
  introducao: string;
  sinais: string[];
  comoFazemos: string[];
  perguntas: { p: string; r: string }[];
}

export const servicos: Servico[] = [
  {
    slug: "troca-de-para-brisa",
    icone: "parabrisa",
    titulo: "Troca de para-brisa",
    resumo: "Substituição completa com vidro de qualidade, cola de poliuretano e vedação perfeita.",
    tituloSeo: "Troca de Para-brisa em Goiânia",
    descricaoSeo:
      "Troca de para-brisa em Goiânia e região com atendimento no local, vidro de qualidade e garantia. Orçamento rápido pelo WhatsApp.",
    chamada: "Para-brisa trincado ou quebrado? A gente troca no mesmo dia.",
    introducao:
      "O para-brisa faz parte da estrutura de segurança do carro: ajuda a sustentar o teto em capotamentos e é o apoio do airbag do passageiro. Uma troca mal feita pode causar infiltração, ruído e até falha nesses sistemas. Por isso fazemos a instalação seguindo o processo correto, do preparo da moldura ao tempo de cura da cola.",
    sinais: [
      "Trinca maior que uma régua de 15 cm ou que continua crescendo",
      "Dano bem na linha de visão do motorista",
      "Quebra próxima da borda do vidro",
      "Vários impactos espalhados ou vidro muito arranhado",
      "Infiltração de água ou ruído de vento vindo do para-brisa",
    ],
    comoFazemos: [
      "Avaliação do dano e confirmação do modelo exato do vidro (com sensor, câmera, aquecimento, etc.)",
      "Remoção cuidadosa do vidro antigo, protegendo painel e pintura",
      "Limpeza da moldura e aplicação de primer e cola de poliuretano",
      "Instalação, alinhamento e teste de vedação",
      "Orientação sobre o tempo de cura antes de rodar e lavar o carro",
    ],
    perguntas: [
      {
        p: "Quanto tempo demora a troca do para-brisa?",
        r: "A instalação costuma levar entre 1 e 2 horas, dependendo do modelo. Depois disso, a cola precisa de um tempo de cura antes de rodar, que nosso técnico informa na hora conforme o produto e o clima.",
      },
      {
        p: "Vocês vão até onde o carro está?",
        r: "Sim. Atendemos no local em Goiânia e região: em casa, no trabalho ou onde for melhor para você. Combine pelo WhatsApp.",
      },
      {
        p: "Meu carro tem sensor de chuva ou câmera no para-brisa. Vocês fazem?",
        r: "Fazemos. Basta informar o modelo e o ano no pedido de orçamento para separarmos o vidro com o suporte correto.",
      },
    ],
  },
  {
    slug: "reparo-de-trincas",
    icone: "trinca",
    titulo: "Reparo de trincas",
    resumo: "Recuperamos pequenos impactos antes que virem uma trinca grande, sem precisar trocar o vidro.",
    tituloSeo: "Reparo de Trinca no Para-brisa em Goiânia",
    descricaoSeo:
      "Reparo de trinca e impacto no para-brisa em Goiânia. Evite a troca do vidro e economize. Atendimento no local e orçamento pelo WhatsApp.",
    chamada: "Pedrinha no para-brisa? Repare antes que vire uma trinca.",
    introducao:
      "Um impacto pequeno, aquele \"olho de boi\" ou estrela causado por pedra, tende a crescer com calor, buracos e lavagem com água fria. Quando tratado cedo, ele pode ser reparado com resina especial, que devolve a resistência ao vidro e deixa a marca bem menos visível — custando bem menos que uma troca.",
    sinais: [
      "Impacto menor que uma moeda de R$ 1",
      "Trinca curta, que ainda não chegou à borda do vidro",
      "Dano fora da linha de visão direta do motorista",
      "Marca recente, sem sujeira acumulada dentro",
    ],
    comoFazemos: [
      "Avaliação para confirmar se o dano pode ser reparado com segurança",
      "Limpeza do ponto de impacto",
      "Injeção de resina sob pressão para preencher a fissura",
      "Cura da resina com luz UV e acabamento com polimento",
    ],
    perguntas: [
      {
        p: "Toda trinca pode ser reparada?",
        r: "Não. Em geral, impactos pequenos e trincas curtas, longe da borda e fora da visão do motorista, podem ser reparados. Se o dano for maior, indicamos a troca. Mande uma foto pelo WhatsApp que avaliamos na hora.",
      },
      {
        p: "A marca some completamente?",
        r: "O reparo devolve a resistência e reduz bastante a marca, mas pode ficar um pequeno sinal visível. O objetivo principal é impedir que a trinca aumente.",
      },
      {
        p: "Quanto tempo leva?",
        r: "Normalmente menos de uma hora, e o carro pode ser usado logo em seguida.",
      },
    ],
  },
  {
    slug: "vidros-laterais-e-traseiros",
    icone: "lateral",
    titulo: "Vidros laterais e traseiros",
    resumo: "Troca de vidros de porta, quebra-vento e vigia, inclusive após arrombamento.",
    tituloSeo: "Troca de Vidro Lateral e Traseiro em Goiânia",
    descricaoSeo:
      "Troca de vidro de porta, quebra-vento e vidro traseiro (vigia) em Goiânia. Atendimento rápido, inclusive após arrombamento.",
    chamada: "Vidro da porta quebrou? Deixe seu carro fechado e seguro hoje mesmo.",
    introducao:
      "Vidro lateral quebrado deixa o carro aberto, exposto a chuva e a furtos. Trocamos vidros de porta, quebra-vento e vidro traseiro (vigia), fazemos a limpeza dos estilhaços e conferimos o funcionamento da máquina de vidro.",
    sinais: [
      "Vidro estilhaçado após arrombamento ou acidente",
      "Vidro solto, caído dentro da porta ou desalinhado",
      "Vidro traseiro com desembaçador danificado",
      "Riscos profundos que atrapalham a visibilidade",
    ],
    comoFazemos: [
      "Identificação do vidro correto para o modelo e a posição",
      "Remoção dos estilhaços de dentro da porta e do carro",
      "Instalação do vidro novo e ajuste das canaletas",
      "Teste de subida, descida e vedação",
    ],
    perguntas: [
      {
        p: "Vocês limpam os cacos de vidro?",
        r: "Sim. Removemos os estilhaços de dentro da porta e fazemos uma limpeza no interior do carro.",
      },
      {
        p: "Fazem vidro traseiro com desembaçador?",
        r: "Fazemos. Informe o modelo e o ano para confirmarmos o vidro correto.",
      },
    ],
  },
  {
    slug: "polimento-de-vidros",
    icone: "polimento",
    titulo: "Polimento de vidros",
    resumo: "Remoção de riscos leves, manchas e marcas de palheta para devolver a transparência.",
    tituloSeo: "Polimento de Vidro Automotivo em Goiânia",
    descricaoSeo:
      "Polimento de para-brisa e vidros automotivos em Goiânia: remoção de riscos leves, manchas de água e marcas de palheta.",
    chamada: "Vidro embaçado de riscos e manchas? Recupere a visibilidade.",
    introducao:
      "Com o tempo, palhetas gastas, poeira e chuva ácida deixam o vidro opaco e cheio de pequenos riscos, o que atrapalha muito a visão à noite e na chuva. O polimento remove marcas superficiais e manchas, devolvendo transparência sem precisar trocar o vidro.",
    sinais: [
      "Arco riscado na área das palhetas",
      "Manchas de água que não saem com lavagem",
      "Ofuscamento com farol de outros carros à noite",
      "Vidro com aspecto opaco ou leitoso",
    ],
    comoFazemos: [
      "Avaliação da profundidade dos riscos",
      "Limpeza e descontaminação do vidro",
      "Polimento com compostos e boinas próprias para vidro",
      "Acabamento e orientação sobre troca das palhetas",
    ],
    perguntas: [
      {
        p: "O polimento tira qualquer risco?",
        r: "Remove riscos leves e manchas. Se o risco prende a unha, provavelmente é profundo demais para polir e avaliamos outras soluções.",
      },
    ],
  },
  {
    slug: "vidros-para-caminhoes-e-vans",
    icone: "caminhao",
    titulo: "Caminhões, vans e utilitários",
    resumo: "Vidros para veículos comerciais e de grande porte, com agilidade para o seu veículo voltar a rodar.",
    tituloSeo: "Para-brisa de Caminhão e Van em Goiânia",
    descricaoSeo:
      "Troca de para-brisa e vidros de caminhões, vans e utilitários em Goiânia. Agilidade para seu veículo de trabalho voltar a rodar.",
    chamada: "Veículo de trabalho parado é prejuízo. Resolvemos rápido.",
    introducao:
      "Atendemos caminhões, vans, ônibus e utilitários. Sabemos que veículo de trabalho parado custa caro, por isso priorizamos agilidade na localização da peça e no agendamento.",
    sinais: [
      "Para-brisa trincado (pode gerar multa e reprovação em vistoria)",
      "Vidros laterais ou de porta danificados",
      "Infiltração na cabine",
    ],
    comoFazemos: [
      "Levantamento do modelo e localização do vidro",
      "Agendamento no melhor horário para a sua operação",
      "Instalação com equipe preparada para veículos grandes",
    ],
    perguntas: [
      {
        p: "Vocês atendem frota de empresa?",
        r: "Sim. Veja também nosso atendimento corporativo para frotas.",
      },
    ],
  },
  {
    slug: "atendimento-corporativo-frotas",
    icone: "frota",
    titulo: "Atendimento para frotas",
    resumo: "Condições e prioridade para empresas, locadoras e frotistas.",
    tituloSeo: "Vidros Automotivos para Frotas e Empresas em Goiânia",
    descricaoSeo:
      "Atendimento corporativo de vidros automotivos para frotas, locadoras e empresas em Goiânia. Agilidade, padrão de serviço e nota fiscal.",
    chamada: "Um parceiro de vidros para manter sua frota rodando.",
    introducao:
      "Para empresas, locadoras, transportadoras e frotistas, oferecemos atendimento com prioridade de agenda, padrão de serviço e nota fiscal. Fale com a gente para montar um atendimento sob medida para a sua frota.",
    sinais: [
      "Frota com vários veículos e trocas frequentes",
      "Necessidade de atendimento no pátio da empresa",
      "Controle de custos e notas fiscais por veículo",
    ],
    comoFazemos: [
      "Conversa para entender o tamanho e a rotina da frota",
      "Proposta com condições para a sua empresa",
      "Atendimento no local, com agendamento prioritário",
    ],
    perguntas: [
      {
        p: "Emitem nota fiscal?",
        r: "Fale com a nossa equipe pelo WhatsApp para alinharmos os detalhes de faturamento da sua empresa.",
      },
    ],
  },
];

export const servicoPorSlug = (slug?: string) => servicos.find((s) => s.slug === slug);

export const perguntasGerais = [
  {
    p: "Como peço um orçamento?",
    r: "Pelo WhatsApp ou pelo formulário do site. Se puder, mande uma foto do dano e informe modelo e ano do veículo — assim o orçamento sai muito mais rápido.",
  },
  {
    p: "Vocês atendem no local?",
    r: "Sim. Vamos até você em Goiânia e região: em casa, no trabalho ou onde o carro estiver.",
  },
  {
    p: "Trinca pequena precisa trocar o para-brisa?",
    r: "Nem sempre. Impactos pequenos e trincas curtas, longe da borda e fora da visão do motorista, geralmente podem ser reparados. Use o nosso guia \"Trocar ou reparar?\" ou mande uma foto que avaliamos.",
  },
  {
    p: "O serviço tem garantia?",
    r: "Sim, todos os nossos serviços têm garantia. Os detalhes da garantia de cada serviço são informados no orçamento.",
  },
  {
    p: "Posso rodar com o para-brisa trincado?",
    r: "Trincas na área de visão do motorista podem gerar multa e reprovação em vistoria, além de comprometer a segurança. O ideal é avaliar o quanto antes, porque uma trinca pequena costuma crescer.",
  },
  {
    p: "Fazem vidros de caminhões e vans?",
    r: "Fazemos. Atendemos carros de passeio, utilitários, vans e caminhões, e também frotas de empresas.",
  },
];
