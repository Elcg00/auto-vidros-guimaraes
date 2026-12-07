import { useState } from "react";
import { Lock, Send, Phone } from "lucide-react";
import { empresa } from "@/config/empresa";
import { servicos } from "@/data/servicos";
import { abrirLink, linkTelefone, linkWhatsApp, registrarCliqueLigar, registrarEnvioFormulario } from "@/lib/contato";
import { useRevelar } from "@/hooks/use-revelar";

const mascaraTelefone = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
};

export const Orcamento = ({ servicoInicial = "" }: { servicoInicial?: string }) => {
  const ref = useRevelar<HTMLElement>();
  const [dados, setDados] = useState({ nome: "", telefone: "", veiculo: "", servico: servicoInicial, detalhes: "" });
  const [erros, setErros] = useState<Record<string, string>>({});

  const alterar = (campo: keyof typeof dados) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const valor = campo === "telefone" ? mascaraTelefone(e.target.value) : e.target.value;
    setDados((d) => ({ ...d, [campo]: valor }));
    if (erros[campo]) setErros((er) => ({ ...er, [campo]: "" }));
  };

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const novos: Record<string, string> = {};
    if (dados.nome.trim().length < 2) novos.nome = "Informe seu nome";
    if (dados.veiculo.trim().length < 2) novos.veiculo = "Informe o modelo e o ano";
    if (!dados.servico) novos.servico = "Escolha um serviço";
    if (dados.telefone && dados.telefone.replace(/\D/g, "").length < 10) novos.telefone = "Telefone incompleto";
    setErros(novos);
    if (Object.keys(novos).length) return;

    const msg = [
      `Olá! Meu nome é *${dados.nome.trim()}* e quero um orçamento.`,
      `• Serviço: ${dados.servico}`,
      `• Veículo: ${dados.veiculo.trim()}`,
      dados.telefone ? `• Telefone: ${dados.telefone}` : "",
      dados.detalhes.trim() ? `• Detalhes: ${dados.detalhes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    registrarEnvioFormulario(dados.servico);
    abrirLink(linkWhatsApp(msg));
  };

  const erro = (c: string) => erros[c] && <span className="mt-1.5 block text-xs font-medium text-marca">{erros[c]}</span>;

  return (
    <section id="orcamento" ref={ref} className="relative overflow-hidden bg-grafite-950 py-20 text-white md:py-28">
      <div className="absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-marca/20 blur-[120px]" />
      <div className="container relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="revelar">
          <span className="sobretitulo">Orçamento sem compromisso</span>
          <h2 className="titulo-secao mt-4">Conte o que aconteceu. A gente responde rápido.</h2>
          <p className="mt-5 max-w-md leading-relaxed text-white/65">
            Preencha os dados e seu pedido chega direto no nosso WhatsApp, já organizado. Se puder, envie também uma foto
            do vidro na conversa.
          </p>

          <div className="mt-6 space-y-4 sm:mt-10">
            <a
              href={linkTelefone}
              onClick={() => registrarCliqueLigar("orcamento")}
              className="vidro flex items-center gap-4 rounded-2xl p-5 transition hover:bg-white/10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-marca">
                <Phone className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm text-white/55">Prefere ligar?</span>
                <span className="font-display text-xl font-bold">{empresa.telefoneExibicao}</span>
              </span>
            </a>
          </div>
        </div>

        <form
          onSubmit={enviar}
          noValidate
          className="revelar rounded-3xl bg-white p-5 text-grafite-900 shadow-2xl sm:p-9"
          style={{ ["--atraso" as string]: "120ms" }}
        >
          <h3 className="text-2xl font-bold">Pedir orçamento</h3>
          <p className="mt-1 text-sm text-grafite-900/55">Leva menos de 1 minuto.</p>

          <div className="mt-6 grid gap-4 sm:mt-7 sm:grid-cols-2 sm:gap-5">
            <label className="block sm:col-span-2">
              <span className="text-sm font-semibold">Seu nome *</span>
              <input className="campo mt-2" value={dados.nome} onChange={alterar("nome")} autoComplete="name" placeholder="Como podemos te chamar?" aria-invalid={!!erros.nome} />
              {erro("nome")}
            </label>
            <label className="block">
              <span className="text-sm font-semibold">Telefone / WhatsApp</span>
              <input className="campo mt-2" value={dados.telefone} onChange={alterar("telefone")} inputMode="tel" autoComplete="tel" placeholder="(62) 90000-0000" aria-invalid={!!erros.telefone} />
              {erro("telefone")}
            </label>
            <label className="block">
              <span className="text-sm font-semibold">Veículo (modelo e ano) *</span>
              <input className="campo mt-2" value={dados.veiculo} onChange={alterar("veiculo")} placeholder="Ex.: HB20 2020" aria-invalid={!!erros.veiculo} />
              {erro("veiculo")}
            </label>
            <label className="block sm:col-span-2">
              <span className="text-sm font-semibold">Serviço *</span>
              <select className="campo mt-2 appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22><path d=%22M1 1l5 5 5-5%22 stroke=%22%2309090B%22 stroke-width=%221.6%22 fill=%22none%22/></svg>')] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10" value={dados.servico} onChange={alterar("servico")} aria-invalid={!!erros.servico}>
                <option value="">Selecione</option>
                {servicos.map((s) => (
                  <option key={s.slug} value={s.titulo}>
                    {s.titulo}
                  </option>
                ))}
                <option value="Não sei / preciso de avaliação">Não sei, preciso de uma avaliação</option>
              </select>
              {erro("servico")}
            </label>
            <label className="block sm:col-span-2">
              <span className="text-sm font-semibold">Detalhes (opcional)</span>
              <textarea className="campo mt-2 min-h-[96px] resize-y" value={dados.detalhes} onChange={alterar("detalhes")} placeholder="Ex.: trinca de uns 10 cm do lado do passageiro; o carro tem sensor de chuva." />
            </label>
          </div>

          <button type="submit" className="botao-marca mt-7 w-full !py-4 text-base">
            <Send className="h-5 w-5" /> Enviar pelo WhatsApp
          </button>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-grafite-900/50">
            <Lock className="h-3.5 w-3.5" /> Seus dados vão só para a nossa equipe.
          </p>
        </form>
      </div>
    </section>
  );
};
