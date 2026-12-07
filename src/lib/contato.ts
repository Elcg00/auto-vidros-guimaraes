import { empresa, googleAds } from "@/config/empresa";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** Monta o link do WhatsApp com mensagem pronta. */
export const linkWhatsApp = (mensagem?: string) => {
  const texto =
    mensagem ?? `Olá! Vim pelo site da ${empresa.nome} e gostaria de um orçamento.`;
  return `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(texto)}`;
};

export const linkTelefone = `tel:${empresa.telefoneLink}`;

const enviarEvento = (nome: string, dados: Record<string, unknown> = {}) => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: nome, ...dados });
  if (typeof window.gtag === "function") window.gtag("event", nome, dados);
};

const enviarConversao = (sendTo: string) => {
  if (sendTo && typeof window.gtag === "function") {
    window.gtag("event", "conversion", { send_to: sendTo, value: 1.0, currency: "BRL" });
  }
};

/** Chame em todo clique que abre o WhatsApp. `origem` identifica o botão (ex.: "hero", "flutuante"). */
export const registrarCliqueWhatsApp = (origem: string) => {
  enviarConversao(googleAds.conversaoWhatsApp);
  enviarEvento("clique_whatsapp", { origem });
};

/** Chame em todo clique no telefone. */
export const registrarCliqueLigar = (origem: string) => {
  enviarConversao(googleAds.conversaoLigacao);
  enviarEvento("clique_ligar", { origem });
};

/** Envio do formulário de orçamento (abre o WhatsApp com os dados). */
export const registrarEnvioFormulario = (servico: string) => {
  enviarConversao(googleAds.conversaoWhatsApp);
  enviarEvento("envio_formulario_orcamento", { servico });
};

/** Abre um link em nova aba simulando um clique (mais compatível que window.open). */
export const abrirLink = (url: string) => {
  const a = document.createElement("a");
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  document.body.appendChild(a);
  a.click();
  a.remove();
};

/** Caminho de arquivos da pasta public/ (respeita o "base" do Vite). */
export const img = (arquivo: string) => `${import.meta.env.BASE_URL}img/${arquivo}`;
