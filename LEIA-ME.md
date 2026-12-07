# Site — Auto Vidros Guimarães

## Onde editar as informações
Quase tudo fica em **`src/config/empresa.ts`**: telefone, WhatsApp, horários, cidades atendidas,
endereço, redes sociais, nota do Google, depoimentos e fotos de antes e depois.
Os textos dos serviços (e das páginas de cada serviço) ficam em **`src/data/servicos.ts`**.

Seções que só aparecem depois de preenchidas (para não exibir nada falso):
- **Depoimentos**: lista `depoimentos` (use avaliações reais do Google)
- **Galeria antes e depois**: lista `trabalhos` (coloque as fotos em `public/img/trabalhos/`)
- **Nota do Google**: `google.nota` e `google.totalAvaliacoes`
- **Endereço e "Como chegar"**: `endereco.rua`
- **Ícones de Instagram e Facebook**: `instagram` e `facebook`

## Páginas
- `/` — página principal
- `/servicos/troca-de-para-brisa`, `/servicos/reparo-de-trincas`, etc. — uma página por serviço
  (use como página de destino de cada grupo de anúncios no Google Ads)

## Google Ads
A tag `AW-11180829976` e a conversão de WhatsApp do site antigo foram mantidas.
Conversão registrada em: todos os botões de WhatsApp, formulário de orçamento, mini-formulário do topo e guia
"Trocar ou reparar?". Cliques no telefone geram o evento `clique_ligar`; para contar como conversão no Google Ads,
crie a conversão de "clique para ligar" e cole o rótulo em `googleAds.conversaoLigacao`.

## Rodar no computador
    npm install
    npm run dev

## Publicar no Lovable
Suba esta pasta para o repositório GitHub ligado ao projeto do Lovable (substituindo os arquivos antigos).
A estrutura é a mesma do Lovable (Vite + React + Tailwind).
