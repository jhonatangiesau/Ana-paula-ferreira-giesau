# KIT · SITE PARA PROFISSIONAL LIBERAL (base: site Ana Paula Ferreira, Psicóloga)

> **Como usar:** abra uma conversa nova com o Claude (ou outra IA), cole **este arquivo inteiro**
> e envie. A IA vai fazer perguntas em rodadas e só depois construir o site, fase por fase.
> Para atualizar o código embutido no fim deste arquivo: `npm run kit` (no projeto original).

---

## 0. INSTRUÇÕES PARA A IA (leia tudo antes de responder)

Você vai criar um **site institucional de uma página** para um(a) profissional autônomo(a)
(psicólogo, nutricionista, advogado, dentista, fisioterapeuta, personal, arquiteto, coach etc.),
**reaproveitando a arquitetura, o design system, as animações e o código** do site de referência
que está completo no **Apêndice** deste arquivo.

### Regras de trabalho

1. **Primeiro pergunte, depois construa.** Comece pela **Rodada 1** da seção 2. Faça uma rodada
   por mensagem, espere as respostas, e só então passe à próxima. Ofereça opções quando ajudar
   (ex.: paletas, fontes, títulos) e aceite "não sei / você decide".
2. **Nunca invente fatos**: formação, registro profissional, números, depoimentos, preços,
   endereços, prazos, políticas. Se faltar, pergunte ou deixe o campo vazio (o sistema de dados
   esconde blocos vazios). Textos de apresentação escritos por você devem ser marcados como
   **RASCUNHO** no `dados.js` e sinalizados para revisão.
3. **Respeite as normas de publicidade do conselho da profissão** (seção 4). Na dúvida, seja
   conservador e avise o usuário.
4. Depois das perguntas, **resuma tudo** (perfil, seções, paleta, tom) e peça um "OK".
5. Construa **uma fase por vez** (seção 5). Ao fim de cada fase: diga em 2 linhas o que fez e o
   que conferir no celular, e pergunte **"Posso seguir para a Fase X?"**.
6. Entregue **arquivos completos**, prontos para colar. Mantenha a estrutura de pastas do Apêndice.
7. Escreva em **português do Brasil**, com tom adequado à profissão.

---

## 1. O QUE O SITE DE REFERÊNCIA ENTREGA (e deve ser mantido)

**Stack:** HTML semântico + **Tailwind CSS v4 via CLI** (sem CDN) + **JavaScript puro** +
**Lenis** (rolagem suave, ~6 KB) + build em Node sem dependências. Site 100% estático, para a
**Cloudflare Pages** (build `npm run build`, saída `dist`).

**Sistema de dados (o coração do kit):** todo conteúdo editável fica em `js/dados.js`.
O HTML se liga aos dados por atributos, aplicados no navegador (`main.js`) **e** gravados no HTML
final pelo build (`scripts/build.mjs`), para SEO e prévia de links (WhatsApp/Instagram não rodam JS):

| Atributo | Efeito |
|---|---|
| `data-dado="secao.campo"` | troca o texto do elemento (vazio = mantém o texto do HTML) |
| `data-dado-attr="href:auto.whatsappLink; alt:hero.fotoAlt"` | troca atributos; links `http` ganham `target="_blank" rel="noopener"` |
| `data-dado-if="contato.instagram"` | esconde o elemento se o valor estiver vazio |
| `data-dado-lista="ajuda.temas"` + `<template>` com `{{campo}}` | repete o modelo para cada item da lista |

Valores derivados ficam em `SITE.auto` (fim do `dados.js`): link do WhatsApp com mensagem,
texto do registro profissional, telefone formatado, schema.org, etc.

**Seções (na ordem do site de referência):**

| # | Seção | Conteúdo | Animação / UX |
|---|---|---|---|
| 1 | Header | nome + profissão, menu, botão de agendar | barra que vira **pílula flutuante** ao rolar; **pílula deslizante** atrás do link (desktop); menu mobile que abre **em círculo** a partir do ☰ com links em cascata |
| 2 | Hero | título em 2 estilos (sans + **serifa itálica** + trecho colorido), subtítulo, botão + link | foto arredondada com **cartão de vidro** (modalidade) metade sobre a foto |
| 3 | Faixa | frases curtas separadas pelo **símbolo da profissão** (SVG) | marquee infinito, pausa no hover + botão pausar |
| 4 | Sobre | rótulo, título, bio (lista de parágrafos), foto | **selo giratório** com texto circular; **ícones que se desenham** (abordagem, público, formação) |
| 5 | Como posso ajudar | cards de temas/serviços com ícone | cards entram em sequência; ícones desenhados; numeração 01, 02… |
| 6 | Como funciona | etapas do atendimento | **card fixo** (sticky) enquanto as etapas **abrem/fecham com a rolagem**, trilha de luz entre os nós, foto que troca por etapa |
| 7 | Dúvidas (FAQ) | perguntas e respostas | acordeão acessível animado, um aberto por vez |
| 8 | CTA final | convite para o primeiro contato | bloco em degradê, símbolos que se desenham e flutuam |
| 9 | Rodapé | marca, registro, frase, atendimento, redes | ícones de redes com hover; política de privacidade |
| – | Extras | botão flutuante de WhatsApp, `privacidade.html` (LGPD), `404.html` | revelação dos blocos ao rolar **nos dois sentidos** |

**Design system (tokens em `src/input.css` → `@theme`):** paleta (fundo, texto, muted, cor de
ação, cor forte, decorativa, escuro), fontes (sans para texto/títulos + serifa itálica para
destaques), escala tipográfica fluida, breakpoints 480/768/1100/1280, curva `--ease-soft`.
Fundo branco com **textura pontilhada** sutil (`site.textura`: pontos/linhas/nenhuma).

**Componentes de botão:** `btn-flow` (pílula com bolinha + seta; no hover a bolinha cresce e
preenche, o texto rola para cima e a seta gira), variantes `--sm`, `--claro`, `--escuro`;
`link-draw` (sublinhado que se desenha).

---

## 2. ROTEIRO DE PERGUNTAS (faça em rodadas, uma por mensagem)

### Rodada 1 · Profissão e identidade
1. Qual a **profissão** e a **especialidade**? (ex.: nutricionista esportiva, advogado trabalhista)
2. **Nome completo** e **nome de divulgação**?
3. **Registro profissional** (conselho, número, região) — ex.: CRP, CRN, OAB, CRO, CREFITO, CAU.
4. **Formação** (curso, instituição, ano) e **especializações/cursos** relevantes.
5. **Abordagem/método** de trabalho, se houver.
6. **Público atendido** (idade, perfil, empresas/pessoas).
7. Já tem **logo**? Tem **fotos profissionais**? (peça para enviar; sem fotos, use placeholders neutros)

### Rodada 2 · Serviços e atendimento
1. Quais **serviços / temas / áreas de atuação** devem virar cards? (3 a 8; um texto curto de cada, se tiver)
2. **Modalidade:** presencial, online ou ambos? **Cidades/bairros** do presencial?
3. **Como funciona** do primeiro contato em diante? (para as etapas; ex.: contato → avaliação → plano → acompanhamento)
4. **Duração, frequência e formato** das sessões/consultas.
5. Mostrar **valores** no site? Atende **convênio**? Emite **recibo/nota para reembolso**?
6. **Política de cancelamento/remarcação.**
7. **Horários** de atendimento.

### Rodada 3 · Contato e presença online
1. **WhatsApp** (com DDD) e mensagem pré-preenchida desejada.
2. **E-mail**, **Instagram** e outras redes (LinkedIn, TikTok, YouTube, Doctoralia, Facebook).
3. **Link de agenda** online (Calendly, Google Agenda…)? Endereço para **mapa**?
4. **Domínio** desejado/existente.

### Rodada 4 · Identidade visual
1. **Sensação** desejada (ex.: acolhedor, sério, moderno, sofisticado, leve, enérgico).
2. **Cores**: tem paleta/hex? Se não, **proponha 2–3 opções** com contraste AA e espere a escolha.
3. **Fontes**: tem preferência? Se não, proponha 2–3 duplas (sans + serifa itálica) do Google Fonts.
4. **Símbolo da profissão** para a faixa/selos (ex.: Ψ psicologia, balança direito, maçã/folha
   nutrição, dente odontologia, coração/ECG saúde). Será desenhado em **SVG**.
5. **Sites de referência** que gosta e o que **não** quer.
6. Textura de fundo: pontilhado, linhas ou liso?

### Rodada 5 · Conteúdo e tom
1. **Título principal** desejado? (se não, proponha 3 opções respeitando a seção 4)
2. **Bio** em primeira pessoa (3–5 linhas) ou autorização para você rascunhar a partir dos dados.
3. **Perguntas frequentes** que os clientes costumam fazer (e as respostas).
4. Texto do **botão principal** (ex.: "Marcar primeira sessão", "Agendar consulta", "Falar com o escritório").
5. Seções a **remover** ou **acrescentar** (ex.: depoimentos — só se a norma permitir —, mapa, blog, planos/preços, portfólio).
6. Avisos obrigatórios da profissão (ex.: aviso de urgência, "não substitui consulta").

### Rodada 6 · Confirmação
Resuma tudo em tópicos curtos (perfil, seções e ordem, paleta, fontes, símbolo, tom, pendências)
e pergunte: **"Posso começar pela Fase 0?"**

---

## 3. COMO ADAPTAR O SITE DE REFERÊNCIA PARA OUTRA PROFISSÃO

- **`js/dados.js`**: reescreva **inteiro** com os dados do novo cliente (mantendo a estrutura e o
  bloco "NÃO PRECISA EDITAR" do fim). Renomeie campos específicos (ex.: `crpNumero` →
  `registroNumero`, com `registroSigla: "CRN"`), ajustando `auto.crp` → `auto.registro` e todos os
  usos no HTML/`build.mjs`.
- **Símbolo:** o Ψ está em `<symbol id="psi">` no topo do `<body>`, e é **repetido inline** no
  CTA final (`.cta__psi`) com `pathLength="1"` para o efeito de desenho. Troque os `<path>` nos
  dois lugares (traço, não preenchimento; `viewBox` 0 0 40 48 ou ajuste). Pode renomear o id
  para `simbolo` (atualize todos os `<use href="#psi">`).
- **Ícones** dos cards e etapas: `<symbol id="icone-*">` com `pathLength="1"` em cada `<path>`
  (exigido para o traço se desenhar via `<use>`). Crie ícones novos no mesmo estilo (traço 1.4–1.6,
  `viewBox="0 0 24 24"`) e liste os nomes disponíveis no comentário do `dados.js`.
- **Paleta:** troque os tokens em `@theme` (`--color-rosa`, `--color-rosa-forte`,
  `--color-rosa-texto`, `--color-argila`, `--color-dark`…). Se mudar o nome da cor (ex.:
  `azul`), atualize as classes (`bg-rosa`, `text-rosa-forte`…) com busca e troca. Valores rgb
  fixos em sombras/brilhos (`rgb(235 166 163 / x)`, `rgb(176 77 82 / x)`) também devem ser
  trocados pela nova cor. Verifique contraste AA (texto ≥ 4,5:1; títulos grandes ≥ 3:1).
- **Fontes:** link do Google Fonts no `<head>` (index, privacidade, 404) + `--font-sans` /
  `--font-serif` no `@theme`.
- **Seções:** remova/reordene blocos `<section>` no `index.html`, o item do menu (desktop e
  mobile) e o bloco correspondente no `dados.js`. Seções conectadas: menu ↔ ids (`#sobre`,
  `#ajuda`, `#atendimento`, `#duvidas`, `#contato`).
- **Textos específicos de psicologia a revisar:** FAQ (sigilo, CFP, CVV/SAMU), política de
  privacidade (menção ao Código de Ética do Psicólogo), selo do "Sobre", `alt` das fotos, meta
  description, `site.descricao`, frases da faixa.
- **Fotos:** coloque em `fotos-cliente/` e rode `npm run imagens` (gera AVIF/WebP 480–1600px,
  sem EXIF, e `og-image.jpg` 1200×630 a partir de `hero.jpg`). Os nomes base são usados nos
  `srcset` e no campo `imagem` das etapas.

---

## 4. NORMAS DE PUBLICIDADE (verifique sempre a versão vigente do conselho)

Regras gerais seguras para qualquer profissão regulamentada:
- **Sem promessa de resultado/cura**, sem sensacionalismo, sem comparação com colegas.
- **Registro profissional visível** (rodapé e/ou "Sobre").
- **Depoimentos, "antes e depois" e preços** só se a norma do conselho permitir — pergunte.
- Política de privacidade simples (**LGPD**), sem coletar dados desnecessários.

Referências comuns (confirme a versão atual antes de aplicar):
- **Psicologia:** Código de Ética do Psicólogo (CFP) — sem depoimentos, sem promessa; atendimento
  online regulamentado pelo CFP; menores precisam de autorização de responsável.
- **Medicina:** Resolução CFM 2.336/2023 (publicidade médica).
- **Advocacia:** Provimento 205/2021 da OAB (publicidade com caráter informativo e sóbrio).
- **Odontologia, Nutrição, Fisioterapia, Educação Física, Arquitetura etc.:** consulte o código
  de ética e as resoluções de publicidade do respectivo conselho (CFO, CFN, COFFITO, CONFEF, CAU).

---

## 5. FASES DE CONSTRUÇÃO (uma por vez, com OK entre elas)

| Fase | Entrega |
|---|---|
| 0 | Estrutura de pastas, `package.json`, `src/input.css` com tokens da nova paleta/fontes, `<head>` completo, `dados.js` com os dados coletados |
| 1 | Header (barra → pílula, menu desktop com pílula deslizante, menu mobile em círculo) |
| 2 | Hero + cartão de modalidade + faixa com o símbolo |
| 3 | Sobre (selo giratório, ícones desenhados) |
| 4 | Serviços/temas (cards) |
| 5 | Como funciona (card fixo + etapas que abrem/fecham + foto por etapa) |
| 6 | FAQ |
| 7 | CTA final + rodapé + botão flutuante de WhatsApp + privacidade + 404 |
| 8 | Revisão: animações, movimento reduzido, acessibilidade, SEO, responsividade 360/390/768/1280, `npm run build` sem avisos, README com deploy |

---

## 6. LIÇÕES APRENDIDAS (evite repetir estes problemas)

- **Utilitários do Tailwind vencem `@layer components`.** Ex.: a classe `relative` no HTML
  anulava `position: sticky` do componente. Posição/display que mudam por estado devem ficar no
  CSS do componente, não como utilitário no HTML.
- **`position: sticky` quebra com `overflow: hidden`** em qualquer ancestral — use `overflow: clip`.
- **`backdrop-filter` cria bloco de contenção** para filhos `position: fixed` (o painel do menu
  mobile fica fora da barra por isso).
- **Movimento reduzido:** muitos Windows vêm com "Efeitos de animação" desligados. O kit mantém
  transições curtas iniciadas pelo usuário (hover, abertura do menu, rolagem) e corta loops
  automáticos (ou deixa bem lentos). O Lenis precisa de `respectReducedMotion: false` para não
  transformar a rolagem dos links em salto.
- **Animar `border-radius` de 0 para 999px** parece um salto; use um raio real (ex.: 2rem).
- **Etapas que abrem/fecham com a rolagem:** calcule o progresso pela **posição do bloco/seção**
  (não de cada item), senão a mudança de altura realimenta o cálculo. Fixe o card (sticky) com
  uma "pista" de rolagem para cada etapa não pular direto para a última.
- **Listas renderizadas pelo JS:** inicialize comportamentos (acordeão, etapas) **depois** de
  `preencherDados()`.
- **Cache:** CSS/JS não têm hash no nome → `_headers` força revalidação; ao testar, **Ctrl+F5**.
- **Testes com automação de navegador:** abas controladas podem rodar `requestAnimationFrame`
  a ~1 fps; meça estados (classes, posições), não a fluidez.
- **Letras gregas/símbolos** podem não existir nas fontes do site → desenhe em SVG.
- **Conteúdo que só existe com dados** (redes, WhatsApp flutuante, CRP) fica oculto até ser
  preenchido — avise o usuário quais campos destravam o quê.

---

## 7. CHECKLIST FINAL

- [ ] Registro profissional preenchido e visível
- [ ] WhatsApp, e-mail, redes e domínio preenchidos (`npm run build` sem avisos)
- [ ] Textos-rascunho revisados pelo cliente
- [ ] Contraste AA, foco visível, `alt` em todas as imagens, 1 único `<h1>`
- [ ] Sem rolagem horizontal em 360/390/768/1280
- [ ] Deploy na Cloudflare Pages (README) e domínio configurado
- [ ] Sitemap enviado ao Google Search Console

---

<!-- ===================== APÊNDICE GERADO AUTOMATICAMENTE (npm run kit) ===================== -->
<!-- CODIGO-FONTE -->

## APÊNDICE · CÓDIGO-FONTE COMPLETO DO SITE DE REFERÊNCIA

> Gerado em 2026-12-29 a partir do projeto original.
> **Não incluídos** (binários ou de terceiros): fotos em `assets/img/` e `fotos-cliente/`,
> ícones (`favicon.ico`, `icon*.png`, `apple-touch-icon.png`, `icon.svg`), `css/style.css`
> (gerado pelo Tailwind) e `js/vendor/lenis.min.js` (copie de `node_modules/lenis/dist/` após `npm install`).

### Estrutura de pastas

```
index.html · privacidade.html · 404.html · _headers · robots.txt · site.webmanifest · .node-version
package.json · README.md
src/input.css            ← estilos (Tailwind v4)
css/style.css            ← gerado (npm run build:css)
js/dados.js              ← conteúdo
js/main.js               ← comportamento
js/vendor/lenis.min.js   ← rolagem suave
scripts/build.mjs · scripts/imagens.py · scripts/gerar-kit.mjs
assets/img/              ← fotos otimizadas
fotos-cliente/           ← fotos originais (não publicadas)
```

### `package.json`

Dependências e comandos. Depois de copiar: `npm install`.

```json
{
  "name": "ana-paula-ferreira-psicologa",
  "version": "1.0.0",
  "description": "Site da psicóloga Ana Paula Ferreira",
  "private": true,
  "scripts": {
    "dev": "tailwindcss -i src/input.css -o css/style.css --watch",
    "build:css": "tailwindcss -i src/input.css -o css/style.css --minify",
    "build": "npm run build:css && node scripts/build.mjs",
    "imagens": "python scripts/imagens.py",
    "kit": "node scripts/gerar-kit.mjs"
  },
  "devDependencies": {
    "@tailwindcss/cli": "^4.3.5",
    "lenis": "^1.3.27",
    "tailwindcss": "^4.3.5"
  }
}
```

### `.node-version`

Versão do Node usada pela Cloudflare Pages.

```text
22
```

### `index.html`

Página principal: todas as seções, ícones (SVG) e ligações com os dados.

```html
<!doctype html>
<html class="no-js" lang="pt-BR" data-textura="pontos" data-dado-attr="data-textura:site.textura">

<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <!-- Os valores abaixo vêm de js/dados.js (data-dado / data-dado-attr). Não edite aqui. -->
  <title data-dado="auto.titulo">Ana Paula Ferreira · Psicóloga</title>
  <meta name="description" content="" data-dado-attr="content:auto.descricao">
  <meta name="author" content="" data-dado-attr="content:profissional.nomeCompleto">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="/" data-dado-attr="href:auto.url">

  <!-- Open Graph / redes sociais -->
  <meta property="og:locale" content="pt_BR">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="" data-dado-attr="content:auto.titulo">
  <meta property="og:title" content="" data-dado-attr="content:auto.titulo">
  <meta property="og:description" content="" data-dado-attr="content:auto.descricao">
  <meta property="og:url" content="" data-dado-attr="content:auto.url">
  <meta property="og:image" content="" data-dado-attr="content:auto.imagemUrl">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="" data-dado-attr="content:auto.titulo">
  <meta name="twitter:card" content="summary_large_image">

  <!-- Ícones e tema -->
  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="icon" href="/icon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <meta name="theme-color" content="#7A2B2D">

  <!-- Liga as animações antes da primeira pintura (evita piscar) -->
  <script>document.documentElement.classList.replace('no-js', 'js')</script>

  <!-- Fontes: EB Garamond (títulos) + Lora (textos) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Lora:wght@400;500&display=swap">

  <link rel="preload" href="assets/fonts/hiragenda.woff2" as="font" type="font/woff2" crossorigin>

  <!-- Gerado pelo Tailwind a partir de src/input.css (não editar) -->
  <link rel="stylesheet" href="css/style.css">

  <!-- Dados estruturados: gerados automaticamente a partir de js/dados.js -->
  <script type="application/ld+json" id="schema">{}</script>

  <!-- Rolagem suave (Lenis 1.3, ~6 KB comprimido, copiado para js/vendor) -->
  <script src="js/vendor/lenis.min.js" defer></script>
  <script src="js/dados.js" defer></script>
  <script src="js/main.js" defer></script>
</head>

<body>
  <!-- Símbolo Ψ (psi) desenhado em SVG: contorno da EB Garamond, licença livre OFL -->
  <svg width="0" height="0" class="absolute" aria-hidden="true" focusable="false">
    <symbol id="psi" viewBox="0 0 40 48">
      <path fill="currentColor" transform="matrix(0.05108 0 0 -0.05108 1.000 40.548)" d="M248 -5Q235 -5 227 -2Q219 0 219 6Q219 18 252 24Q290 31 310 47Q330 63 330 99V269Q330 289 326 288Q322 288 316 289Q256 297 220 323Q183 349 162 385Q140 421 124 456Q111 486 98 511Q84 536 65 552Q46 567 16 567Q7 567 4 570Q0 573 0 577Q0 587 8 597Q17 607 34 614Q50 621 73 621Q110 622 132 601Q155 580 170 546Q184 513 196 475Q208 438 223 404Q238 369 262 345Q286 321 324 317Q328 316 329 320Q330 325 330 336V551Q330 586 316 600Q301 615 263 622Q230 628 230 642Q230 648 238 650Q246 653 259 653Q286 653 304 652Q321 651 337 650Q353 650 376 650Q398 650 412 650Q426 651 442 652Q458 653 485 653Q498 653 506 650Q514 648 514 642Q514 635 506 630Q498 625 481 622Q444 615 427 600Q410 586 410 551V334Q410 323 412 320Q413 316 420 317Q456 321 478 342Q501 363 516 395Q531 427 543 462Q558 501 574 538Q590 574 616 598Q641 621 683 621Q702 621 716 615Q729 609 736 599Q743 589 744 577Q744 573 740 570Q737 567 728 567Q700 567 680 552Q661 538 649 518Q637 498 630 481Q606 422 582 382Q557 342 520 320Q483 297 421 289Q413 288 412 280Q410 273 410 263V99Q410 63 431 47Q452 31 489 24Q506 21 514 17Q522 13 522 6Q522 0 514 -2Q506 -5 493 -5Q466 -5 448 -4Q431 -2 415 -1Q399 0 376 0Q351 0 332 -1Q314 -2 294 -4Q275 -5 248 -5Z"/>
    </symbol>

    <!-- Ícones dos passos ("Atendimento") -->
    <symbol id="icone-mensagem" viewBox="0 0 24 24">
      <path pathLength="1" d="M4 5.5h16v10.5H10l-6 4.5v-15Z"/><path pathLength="1" d="M8 9.5h8M8 12.5h5"/>
    </symbol>
    <symbol id="icone-encontro" viewBox="0 0 24 24">
      <path pathLength="1" d="M4 6.5h16v13H4z"/><path pathLength="1" d="M4 10.5h16"/><path pathLength="1" d="M8.5 4v4.5M15.5 4v4.5"/><path pathLength="1" d="M12 17s-2.5-1.5-2.5-3.2a1.3 1.3 0 0 1 2.5-.6 1.3 1.3 0 0 1 2.5.6C14.5 15.5 12 17 12 17Z"/>
    </symbol>
    <symbol id="icone-continuidade" viewBox="0 0 24 24">
      <path pathLength="1" d="M3.5 12a3.5 3.5 0 0 1 6-2.5l5 5a3.5 3.5 0 1 0 0-5l-5 5a3.5 3.5 0 0 1-6-2.5Z"/>
    </symbol>
  </svg>
  <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>

  <!-- ================================ HEADER ================================ -->
  <header class="topo fixed inset-x-0 top-0 z-50" data-header>
    <span class="topo__progresso" aria-hidden="true" data-progresso></span>
    <div class="header-bar flex items-center justify-between gap-6">

      <a class="marca shrink-0" href="#inicio" aria-label="Início">
        <span class="marca__nome" data-dado="auto.nome">Ana Paula</span>
        <span class="marca__apoio"><span data-dado="profissional.profissao">Psicóloga</span><span data-dado-if="auto.crp" data-dado="auto.crp"></span></span>
      </a>

      <nav class="hidden lg:block" aria-label="Principal">
        <ul class="nav-lista flex items-center gap-6" role="list" data-nav-desktop>
          <li><a class="nav-link" href="#sobre" data-nav-link>Sobre mim</a></li>
          <li><a class="nav-link" href="#abordagem" data-nav-link>Minha abordagem</a></li>
          <li><a class="nav-link" href="#como-funciona" data-nav-link>Como funciona</a></li>
          <li><a class="nav-link" href="#duvidas" data-nav-link>Dúvidas</a></li>
        </ul>
      </nav>

      <div class="flex items-center gap-1">
        <a class="btn-flow btn-flow--sm header-cta hidden lg:inline-flex" href="#contato" data-dado-attr="href:auto.agendarLink">
          <span class="btn-flow__label"><span class="btn-flow__text" data-dado="contato.botaoAgendar">Marcar primeira sessão</span></span>
          <span class="btn-flow__dot" aria-hidden="true"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        </a>
        <button class="relative -mr-2 grid size-12 place-items-center rounded-full text-ink lg:hidden" type="button"
                aria-expanded="false" aria-controls="menu" data-nav-toggle>
          <span class="sr-only" data-nav-label>Abrir menu</span>
          <span class="nav-toggle__bar" aria-hidden="true"></span>
          <span class="nav-toggle__bar" aria-hidden="true"></span>
        </button>
      </div>

    </div>
  </header>

  <!-- Menu mobile (painel em tela cheia) -->
  <div class="menu-panel fixed inset-0 z-40 flex flex-col justify-between gap-10 overflow-y-auto overscroll-contain bg-bg px-4 pt-24 pb-8 sm:px-6 md:px-8 md:pt-28 lg:hidden"
       id="menu" data-nav>
    <nav aria-label="Menu">
      <ul class="menu-panel__lista max-w-lg border-t border-surface-2" role="list">
        <li><a class="menu-panel__link" href="#sobre" data-nav-link>Sobre mim</a></li>
        <li><a class="menu-panel__link" href="#abordagem" data-nav-link>Minha abordagem</a></li>
        <li><a class="menu-panel__link" href="#como-funciona" data-nav-link>Como funciona</a></li>
        <li><a class="menu-panel__link" href="#duvidas" data-nav-link>Dúvidas</a></li>
      </ul>
    </nav>
    <div class="menu-panel__rodape flex flex-col gap-4 sm:max-w-lg">
      <a class="btn-flow w-full justify-between" href="#contato" data-dado-attr="href:auto.agendarLink">
        <span class="btn-flow__label"><span class="btn-flow__text" data-dado="contato.botaoAgendar">Marcar primeira sessão</span></span>
          <span class="btn-flow__dot" aria-hidden="true"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      </a>
      <p class="text-center text-sm text-muted sm:text-left" data-dado-if="auto.crp" data-dado="auto.crp"></p>
    </div>
  </div>

  <main id="conteudo">

    <!-- ================================= HERO ================================= -->
    <!-- Celular/tablet: foto em tela cheia, título no alto e botão na base.
         Desktop: texto à esquerda, foto à direita. -->
    <section class="hero" id="inicio" aria-labelledby="hero-titulo">
      <div class="hero__grade">

        <div class="hero__texto">
          <h1 class="hero__titulo text-display" id="hero-titulo" data-palavras>
            <em class="block" data-dado="hero.tituloDestaque">Um espaço seguro</em>
            <span data-dado="hero.tituloAntes">para </span><span class="riscado"><span data-dado="hero.tituloCor">cuidar de você</span><svg class="riscado__traco" viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path pathLength="1" d="M42 16C110 2 236 0 280 24c32 20-10 44-108 50C84 79 8 68 8 42 8 18 92 6 214 12"/></svg></span><span data-dado="hero.tituloDepois"> no seu tempo</span>
          </h1>

          <div class="hero__base">
            <p class="hero__sub" data-dado="hero.subtitulo">
              Psicoterapia com escuta acolhedora, ética e sigilosa.
            </p>
            <div class="hero__acoes">
              <a class="btn-flow" href="#contato" data-dado-attr="href:auto.agendarLink">
              <span class="btn-flow__label"><span class="btn-flow__text" data-dado="contato.botaoAgendar">Marcar primeira sessão</span></span>
          <span class="btn-flow__dot" aria-hidden="true"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
            </a>
              <a class="link-draw" href="#abordagem" data-dado="hero.linkSecundario">Conheça minha abordagem</a>
            </div>
          </div>
        </div>

        <div class="hero__midia">
          <div class="hero__quadro">
            <picture>
              <source type="image/avif" srcset="assets/img/detalhe-01-marca-480.avif 480w, assets/img/detalhe-01-marca-800.avif 800w, assets/img/detalhe-01-marca-1200.avif 1200w, assets/img/detalhe-01-marca-1600.avif 1600w" sizes="(min-width: 1100px) 520px, 110vw">
              <source type="image/webp" srcset="assets/img/detalhe-01-marca-480.webp 480w, assets/img/detalhe-01-marca-800.webp 800w, assets/img/detalhe-01-marca-1200.webp 1200w, assets/img/detalhe-01-marca-1600.webp 1600w" sizes="(min-width: 1100px) 520px, 110vw">
              <img class="hero__foto" src="assets/img/detalhe-01-marca-800.webp" width="1200" height="1800"
                   alt="Ana Paula Ferreira, psicóloga, em retrato de estúdio com fundo vinho" data-dado-attr="alt:hero.fotoAlt" fetchpriority="high" data-parallax="0.12" decoding="async">
            </picture>
          </div>
          <ul class="modal-card absolute z-10 hidden divide-y divide-surface-2 lg:-left-20 lg:-bottom-5 lg:block lg:w-72"
              role="list" aria-label="Modalidades de atendimento">
            <li data-dado-if="auto.presencialTexto">
              <a class="modal-card__item" href="#como-funciona">
                <span class="modal-card__icon" aria-hidden="true">
                  <svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>
                </span>
                <span class="leading-tight">
                  <span class="block text-sm font-medium">Presencial</span>
                  <span class="block text-[0.8125rem] text-muted" data-dado="auto.presencialTexto"></span>
                </span>
              </a>
            </li>
            <li data-dado-if="auto.onlineTexto">
              <a class="modal-card__item" href="#como-funciona">
                <span class="modal-card__icon" aria-hidden="true">
                  <svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M8.5 20h7M12 16.5V20"/></svg>
                </span>
                <span class="leading-tight">
                  <span class="block text-sm font-medium">Online</span>
                  <span class="block text-[0.8125rem] text-muted" data-dado="auto.onlineTexto"></span>
                </span>
              </a>
            </li>
          </ul>
        </div>

      </div>
    </section>

    <!-- ============================ FAIXA ANIMADA (Ψ) ============================ -->
    <section class="faixa relative overflow-hidden bg-marca-forte py-4 text-white md:py-5" aria-label="Sobre o atendimento" data-faixa>
      <div class="faixa__janela">
        <div class="faixa__trilha">
          <ul class="faixa__grupo" role="list" data-dado-lista="faixa.itens"><template>
            <li class="faixa__item"><span class="faixa__texto">{{item}}</span><svg class="faixa__psi" viewBox="0 0 40 48" aria-hidden="true" focusable="false"><use href="#psi"/></svg></li>
          </template></ul>
          <ul class="faixa__grupo" role="list" aria-hidden="true" data-dado-lista="faixa.itens"><template>
            <li class="faixa__item"><span class="faixa__texto">{{item}}</span><svg class="faixa__psi" viewBox="0 0 40 48" aria-hidden="true" focusable="false"><use href="#psi"/></svg></li>
          </template></ul>
        </div>
      </div>

      <button class="faixa__pausa" type="button" aria-pressed="false" data-faixa-toggle>
        <span class="sr-only" data-faixa-label>Pausar animação</span>
        <svg class="faixa__icone-pausa size-3" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M5 3v10M11 3v10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
        <svg class="faixa__icone-play size-3" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M5 3.5v9l7.5-4.5z" fill="currentColor"/></svg>
      </button>
    </section>

    <!-- =============================== SOBRE MIM =============================== -->
    <section class="pt-24 pb-20 md:pt-28 md:pb-20 lg:pt-32 lg:pb-24" id="sobre" aria-labelledby="sobre-titulo">
      <div class="mx-auto grid max-w-[82rem] gap-12 px-5 sm:px-6 md:px-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-8 lg:px-10 xl:gap-x-20">

        <!-- Rótulo + título -->
        <header class="revela lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:self-end" data-anima>
          <p class="flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-marca-forte uppercase">
            <svg class="h-4 w-3.5" viewBox="0 0 40 48" aria-hidden="true" focusable="false"><use href="#psi"/></svg>
            <span data-dado="sobre.rotulo">Sobre mim</span>
          </p>
          <h2 class="mt-4 text-[clamp(2.375rem,1.7rem+2.7vw,4rem)] leading-[1.04] tracking-[-0.02em]" id="sobre-titulo" data-palavras>
            <em data-dado="sobre.tituloDestaque">Prazer,</em> <span data-dado="sobre.titulo">eu sou a Ana Paula</span>
          </h2>
        </header>

        <!-- Duas fotos (com profundidade ao rolar) + selo giratório -->
        <div class="duo relative mx-auto w-full max-w-[30rem] lg:col-span-5 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:self-center" data-anima>
          <div class="duo__maior cortina">
            <picture>
              <source type="image/avif" srcset="assets/img/sobre-marca-480.avif 480w, assets/img/sobre-marca-800.avif 800w, assets/img/sobre-marca-1200.avif 1200w, assets/img/sobre-marca-1600.avif 1600w" sizes="(min-width: 480px) 480px, 100vw">
              <source type="image/webp" srcset="assets/img/sobre-marca-480.webp 480w, assets/img/sobre-marca-800.webp 800w, assets/img/sobre-marca-1200.webp 1200w, assets/img/sobre-marca-1600.webp 1600w" sizes="(min-width: 480px) 480px, 100vw">
              <img class="duo__img object-top" src="assets/img/sobre-marca-800.webp" width="1200" height="1800"
                   alt="Ana Paula Ferreira, psicóloga, sorrindo, com a mão no bolso" data-dado-attr="alt:sobre.fotoAlt" loading="lazy" decoding="async">
            </picture>
          </div>
          <div class="duo__menor cortina" data-parallax="-0.08">
            <picture>
              <source type="image/avif" srcset="assets/img/hero-marca-480.avif 480w, assets/img/hero-marca-800.avif 800w, assets/img/hero-marca-1200.avif 1200w, assets/img/hero-marca-1600.avif 1600w" sizes="220px">
              <source type="image/webp" srcset="assets/img/hero-marca-480.webp 480w, assets/img/hero-marca-800.webp 800w, assets/img/hero-marca-1200.webp 1200w, assets/img/hero-marca-1600.webp 1600w" sizes="220px">
              <img class="duo__img object-[50%_14%]" src="assets/img/hero-marca-800.webp" width="1200" height="1800"
                   alt="" loading="lazy" decoding="async">
            </picture>
          </div>

          <!-- Selo: texto girando em volta do Ψ (decorativo; a mesma informação está ao lado) -->
          <div class="selo absolute right-0 bottom-4 size-28 sm:-right-6 md:size-32 lg:-top-9 lg:-right-10 lg:bottom-auto" aria-hidden="true">
            <svg class="size-full" viewBox="0 0 120 120" focusable="false">
              <circle cx="60" cy="60" r="59" fill="#FFFFFF"/>
              <g class="selo__texto">
                <path id="selo-circulo" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" fill="none"/>
                <text font-size="7.4" font-weight="500" fill="#33201B" font-family="Lora, serif">
                  <textPath href="#selo-circulo" textLength="280" lengthAdjust="spacing" data-dado="auto.selo">PSICOLOGIA HISTÓRICO-CULTURAL • ADOLESCENTES E ADULTOS • </textPath>
                </text>
              </g>
              <use href="#psi" x="47" y="44" width="26" height="32" class="text-marca-forte"/>
            </svg>
          </div>
        </div>

        <!-- Texto + informações -->
        <div class="lg:col-span-6 lg:col-start-7 lg:row-start-2">
          <div class="max-w-[36rem] space-y-4 text-[1.0625rem] leading-relaxed md:text-lg" data-acende data-dado-lista="sobre.paragrafos"><template>
            <p>{{item}}</p>
          </template></div>

          <!-- Informações com ícones que se desenham ao aparecer na tela -->
          <dl class="mini-cards mt-12" data-anima>
            <div class="info-icone mini-card" style="--atraso: 0ms" data-dado-if="profissional.abordagem">
              <span class="info-icone__circulo" aria-hidden="true">
                <!-- Broto: desenvolvimento humano -->
                <svg viewBox="0 0 24 24"><path pathLength="1" d="M12 21v-9"/><path pathLength="1" d="M12 13c0-4-3-6.5-7-6.5 0 4 3 6.5 7 6.5Z"/><path pathLength="1" d="M12 11c0-3.5 2.6-5.5 6-5.5 0 3.5-2.6 5.5-6 5.5Z"/><path pathLength="1" d="M7.5 21h9"/></svg>
              </span>
              <dt class="mini-card__rotulo">Abordagem</dt>
              <dd class="mini-card__valor" data-dado="profissional.abordagem"></dd>
            </div>
            <div class="info-icone mini-card" style="--atraso: 180ms" data-dado-if="profissional.publico">
              <span class="info-icone__circulo" aria-hidden="true">
                <!-- Duas pessoas: adolescentes e adultos -->
                <svg viewBox="0 0 24 24"><path pathLength="1" d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path pathLength="1" d="M2.5 20c.6-3.6 3.2-6 6.5-6s5.9 2.4 6.5 6"/><path pathLength="1" d="M16.5 11.5a2.75 2.75 0 1 0 0-5.5"/><path pathLength="1" d="M18 14.5c2 .7 3.2 2.7 3.5 5.5"/></svg>
              </span>
              <dt class="mini-card__rotulo">Atendo</dt>
              <dd class="mini-card__valor" data-dado="profissional.publico"></dd>
            </div>
            <div class="info-icone mini-card" style="--atraso: 360ms" data-dado-if="auto.formacaoTexto">
              <span class="info-icone__circulo" aria-hidden="true">
                <!-- Capelo: formação -->
                <svg viewBox="0 0 24 24"><path pathLength="1" d="M12 4.5 2 9.5l10 5 10-5-10-5Z"/><path pathLength="1" d="M6 11.5v4.5c1.6 1.6 3.8 2.5 6 2.5s4.4-.9 6-2.5v-4.5"/><path pathLength="1" d="M22 9.5v5"/></svg>
              </span>
              <dt class="mini-card__rotulo">Formação</dt>
              <dd class="mini-card__valor" data-dado="auto.formacaoTexto"></dd>
            </div>
          </dl>

          <ul class="mt-4 space-y-1 text-sm text-muted" role="list" data-dado-lista="profissional.cursos" data-dado-if="profissional.cursos"><template>
            <li>{{item}}</li>
          </template></ul>

          <p class="mt-6 text-sm text-muted" data-dado-if="auto.crp">
            Registro profissional: <span class="font-medium text-ink" data-dado="auto.crp"></span>
          </p>
        </div>

      </div>
    </section>

    <!-- ============================= MINHA ABORDAGEM ============================= -->
    <!-- Órbita: você no centro; relações, contexto e história em volta.
         O anel acende conforme o cartão correspondente passa pela tela. -->
    <section class="px-2 pb-2 md:px-4 md:pb-4" id="abordagem" aria-labelledby="abordagem-titulo">
      <div class="abordagem mx-auto max-w-[84rem] rounded-[2rem] text-white md:rounded-[2.75rem]" data-orbita>
        <div class="mx-auto max-w-[76rem] px-5 py-16 sm:px-8 md:px-12 md:py-24 lg:px-14">

          <header class="revela grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12" data-anima>
            <div class="lg:col-span-7">
              <p class="flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase">
                <svg class="h-4 w-3.5" viewBox="0 0 40 48" aria-hidden="true" focusable="false"><use href="#psi"/></svg>
                <span data-dado="abordagem.rotulo">Minha abordagem</span>
              </p>
              <h2 class="mt-4 text-[clamp(2.375rem,1.7rem+2.7vw,4rem)] leading-[1.04] tracking-[-0.02em]" id="abordagem-titulo" data-palavras>
                <em data-dado="abordagem.tituloDestaque">Ninguém se entende</em> <span data-dado="abordagem.titulo">fora da própria história</span>
              </h2>
            </div>
            <p class="max-w-[32rem] text-[1.0625rem] leading-relaxed md:text-lg lg:col-span-5 lg:justify-self-end" data-dado="abordagem.texto"></p>
          </header>

          <div class="abordagem__corpo">
            <div class="orbita" aria-hidden="true">
              <svg class="orbita__svg" viewBox="0 0 400 400" focusable="false">
              <g class="orbita__anel" data-orbita-anel="1">
                <g class="orbita__balanco orbita__balanco--1">
                  <circle class="orbita__linha" cx="200" cy="200" r="92" pathLength="100" stroke-dasharray="75 25" stroke-dashoffset="-87.5"/>
                  <path id="orbita-1" d="M200,200 m-92,0 a92,92 0 1,1 184,0 a92,92 0 1,1 -184,0" fill="none"/>
                  <text class="orbita__texto"><textPath href="#orbita-1" startOffset="25%" text-anchor="middle" data-dado="abordagem.itens.1.titulo"></textPath></text>
                </g>
                <g class="orbita__giro orbita__giro--1">
                  <circle class="orbita__planeta" cx="200" cy="292" r="6"/>
                </g>
              </g>
              <g class="orbita__anel" data-orbita-anel="2">
                <g class="orbita__balanco orbita__balanco--2">
                  <circle class="orbita__linha" cx="200" cy="200" r="138" pathLength="100" stroke-dasharray="84 16" stroke-dashoffset="-83.0"/>
                  <path id="orbita-2" d="M200,200 m-138,0 a138,138 0 1,1 276,0 a138,138 0 1,1 -276,0" fill="none"/>
                  <text class="orbita__texto"><textPath href="#orbita-2" startOffset="25%" text-anchor="middle" data-dado="abordagem.itens.2.titulo"></textPath></text>
                </g>
                <g class="orbita__giro orbita__giro--2">
                  <circle class="orbita__planeta" cx="200" cy="338" r="7"/>
                </g>
              </g>
              <g class="orbita__anel" data-orbita-anel="3">
                <g class="orbita__balanco orbita__balanco--3">
                  <circle class="orbita__linha" cx="200" cy="200" r="184" pathLength="100" stroke-dasharray="88 12" stroke-dashoffset="-81.0"/>
                  <path id="orbita-3" d="M200,200 m-184,0 a184,184 0 1,1 368,0 a184,184 0 1,1 -368,0" fill="none"/>
                  <text class="orbita__texto"><textPath href="#orbita-3" startOffset="25%" text-anchor="middle" data-dado="abordagem.itens.3.titulo"></textPath></text>
                </g>
                <g class="orbita__giro orbita__giro--3">
                  <circle class="orbita__planeta" cx="200" cy="384" r="8"/>
                </g>
              </g>
                <g class="orbita__centro" data-orbita-anel="0">
                  <circle class="orbita__halo" cx="200" cy="200" r="50"/>
                  <circle class="orbita__nucleo" cx="200" cy="200" r="50"/>
                  <text x="200" y="208" text-anchor="middle" class="orbita__voce" data-dado="abordagem.itens.0.titulo">Você</text>
                </g>
              </svg>
            </div>

            <ul class="orbita-cartoes" role="list" data-dado-lista="abordagem.itens"><template>
              <li class="orbita-cartao">
                <h3>{{titulo}}</h3>
                <p>{{texto}}</p>
              </li>
            </template></ul>
          </div>

        </div>
      </div>
    </section>

    <!-- ============================== ATENDIMENTO ============================== -->
    <!-- Card grande em tons de linho/rosé, com luzes por dentro.
         Cards ligados por uma trilha de luz + foto que muda a cada etapa. -->
    <section class="px-2 md:px-4" id="como-funciona" aria-labelledby="atendimento-titulo" data-fixar>
      <div class="painel isolate mx-auto max-w-[84rem] overflow-clip rounded-[2rem] md:rounded-[2.75rem]" data-painel>

      <!-- Fundo vivo: luzes quentes (seguem o mouse) + Ψ gigante girando -->
      <div class="painel__fundo" aria-hidden="true">
        <div class="painel__luz painel__luz--1"><span></span></div>
        <div class="painel__luz painel__luz--2"><span></span></div>
        <svg class="painel__psi" viewBox="0 0 40 48" focusable="false"><use href="#psi"/></svg>
      </div>

      <div class="mx-auto max-w-[76rem] px-5 py-16 sm:px-8 md:px-12 md:py-20 lg:px-14 lg:py-14">

        <!-- Etapas: cards conectados pela luz (esquerda) + foto que muda (direita) -->
        <div class="passos grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16" data-passos>

          <!-- Título + etapas com trilha de luz -->
          <div class="relative min-w-0 lg:col-span-6 lg:self-center">
            <header class="revela mb-8 md:mb-10" data-anima>
              <p class="flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-marca-forte uppercase">
                <svg class="h-4 w-3.5" viewBox="0 0 40 48" aria-hidden="true" focusable="false"><use href="#psi"/></svg>
                <span data-dado="processo.rotulo">Atendimento</span>
              </p>
              <h2 class="mt-4 text-[clamp(2.375rem,1.7rem+2.7vw,4rem)] leading-[1.04] tracking-[-0.02em]" id="atendimento-titulo" data-palavras>
                <em data-dado="processo.tituloDestaque">Como funciona</em> <span data-dado="processo.titulo">o atendimento</span>
              </h2>
            </header>

            <div class="trilha" aria-hidden="true" data-trilha>
              <span class="trilha__luz"></span>
              <span class="trilha__ponta"></span>
            </div>
            <ol class="passos-lista" role="list" data-dado-lista="processo.passos"><template>
              <li class="passo-item">
                <span class="passo-item__no" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#icone-{{icone}}"/></svg></span>
                <div class="passo-item__card">
                  <h3>
                    <button class="passo-item__topo" type="button" aria-expanded="false">
                      <span class="min-w-0">
                        <span class="passo-item__etapa" aria-hidden="true"></span>
                        <span class="passo-item__titulo">{{titulo}}</span>
                      </span>
                      <span class="passo-item__seta" aria-hidden="true"></span>
                    </button>
                  </h3>
                  <div class="passo-item__corpo">
                    <div class="passo-item__interno">
                      <div class="passo-item__foto lg:hidden">
                        <picture>
                          <source type="image/avif" srcset="assets/img/{{imagem}}-480.avif 480w, assets/img/{{imagem}}-800.avif 800w" sizes="(min-width: 768px) 600px, 90vw">
                          <source type="image/webp" srcset="assets/img/{{imagem}}-480.webp 480w, assets/img/{{imagem}}-800.webp 800w" sizes="(min-width: 768px) 600px, 90vw">
                          <img src="assets/img/{{imagem}}-480.webp" width="1200" height="1800" alt="{{imagemAlt}}" loading="lazy" decoding="async" style="object-position: {{foco}}">
                        </picture>
                      </div>
                      <p class="text-[0.9375rem] leading-relaxed text-muted">{{texto}}</p>
                    </div>
                  </div>
                </div>
              </li>
            </template></ol>

            <!-- Botão logo abaixo da última etapa (alinhado aos cards) -->
            <div class="mt-8 sm:mt-6 sm:pl-16 md:pl-[4.25rem]">
              <a class="btn-flow w-full justify-between sm:w-auto sm:justify-center" href="#contato" data-dado-attr="href:auto.agendarLink">
            <span class="btn-flow__label"><span class="btn-flow__text" data-dado="contato.botaoAgendar">Marcar primeira sessão</span></span>
            <span class="btn-flow__dot" aria-hidden="true"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          </a>
            </div>
          </div>

          <!-- Foto que muda a cada etapa (só desktop; decorativa, o conteúdo está nos cards) -->
          <div class="passos-midia hidden lg:col-span-6 lg:block" aria-hidden="true">
            <div class="passos-midia__quadro">
              <div class="passos-midia__fotos" data-dado-lista="processo.passos"><template>
                <picture class="passos-midia__foto">
                  <source type="image/avif" srcset="assets/img/{{imagem}}-800.avif 800w, assets/img/{{imagem}}-1200.avif 1200w" sizes="45vw">
                  <source type="image/webp" srcset="assets/img/{{imagem}}-800.webp 800w, assets/img/{{imagem}}-1200.webp 1200w" sizes="45vw">
                  <img src="assets/img/{{imagem}}-800.webp" width="1200" height="1800" alt="" loading="lazy" decoding="async" style="object-position: {{foco}}">
                </picture>
              </template></div>
              <div class="passos-midia__segmentos" data-passos-segmentos></div>
              <p class="passos-midia__legenda"><span data-passos-numero>01</span><span data-passos-titulo></span></p>
            </div>
          </div>
        </div>


      </div>
      </div>
    </section>

    <!-- ================================ DÚVIDAS ================================ -->
    <section class="py-24 md:py-28 lg:py-32" id="duvidas" aria-labelledby="duvidas-titulo">
      <div class="mx-auto grid max-w-[82rem] gap-12 px-5 sm:px-6 md:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">

        <!-- Coluna fixa: título + cartão de ajuda -->
        <aside class="revela lg:sticky lg:top-28 lg:col-span-4 lg:self-start" data-anima>
          <p class="flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-marca-forte uppercase">
            <svg class="h-4 w-3.5" viewBox="0 0 40 48" aria-hidden="true" focusable="false"><use href="#psi"/></svg>
            <span data-dado="duvidas.rotulo">Dúvidas</span>
          </p>
          <h2 class="mt-4 text-[clamp(2.375rem,1.7rem+2.7vw,4rem)] leading-[1.04] tracking-[-0.02em]" id="duvidas-titulo" data-palavras>
            <em data-dado="duvidas.tituloDestaque">Perguntas</em> <span data-dado="duvidas.titulo">frequentes</span>
          </h2>
          <p class="mt-6 max-w-[24rem] text-[1.0625rem] leading-relaxed text-muted" data-dado="duvidas.texto">
            Algumas dúvidas comuns de quem está pensando em começar a terapia.
          </p>

          <div class="mt-10 hidden max-w-[24rem] rounded-[1.75rem] bg-[#F6E6DC] p-7 lg:block">
            <span class="grid size-11 place-items-center rounded-full bg-white text-marca-forte" aria-hidden="true">
              <svg class="h-5 w-4" viewBox="0 0 40 48" focusable="false"><use href="#psi"/></svg>
            </span>
            <p class="mt-5 font-serif text-[1.625rem] leading-tight" data-dado="duvidas.ajudaTitulo">Ficou com alguma dúvida?</p>
            <p class="mt-2 text-[0.9375rem] text-muted" data-dado="duvidas.ajudaTexto">Me mande uma mensagem.</p>
            <a class="link-draw mt-3" href="#contato" data-dado="duvidas.ajudaLink" data-dado-attr="href:auto.agendarLink">Falar comigo</a>
          </div>
        </aside>

        <!-- Acordeão -->
        <div class="lg:col-span-7 lg:col-start-6">
          <ul class="faq" role="list" data-dado-lista="duvidas.itens" data-faq data-anima><template>
            <li class="faq-item">
              <h3>
                <button class="faq-item__botao" type="button" aria-expanded="false">
                  <span class="faq-item__pergunta">{{pergunta}}</span>
                  <span class="faq-item__icone" aria-hidden="true"></span>
                </button>
              </h3>
              <div class="faq-item__painel" role="region">
                <div class="faq-item__conteudo"><p>{{resposta}}</p></div>
              </div>
            </li>
          </template></ul>

          <!-- No celular, o cartão de ajuda vem depois das perguntas -->
          <div class="mt-10 rounded-[1.75rem] bg-[#F6E6DC] p-7 lg:hidden">
            <p class="font-serif text-[1.625rem] leading-tight" data-dado="duvidas.ajudaTitulo">Ficou com alguma dúvida?</p>
            <p class="mt-2 text-[0.9375rem] text-muted" data-dado="duvidas.ajudaTexto">Me mande uma mensagem.</p>
            <a class="link-draw mt-3" href="#contato" data-dado="duvidas.ajudaLink" data-dado-attr="href:auto.agendarLink">Falar comigo</a>
          </div>
        </div>

      </div>
    </section>

    <!-- =============================== CTA FINAL =============================== -->
    <section class="px-2 md:px-4" id="contato" aria-labelledby="contato-titulo">
      <div class="cta relative isolate overflow-hidden rounded-[2rem] px-6 py-20 text-center text-white md:rounded-[3rem] md:py-28 lg:py-32" data-anima>

        <!-- Ondas em movimento na base (decorativas) -->
        <div class="ondas" aria-hidden="true">
          <svg class="ondas__onda ondas__onda--1" viewBox="0 0 2400 160" preserveAspectRatio="none" focusable="false"><path d="M0 70C150 20 300 20 600 70S1050 120 1200 70s300-50 600 0 450 50 600 0v90H0Z"/></svg>
          <svg class="ondas__onda ondas__onda--2" viewBox="0 0 2400 160" preserveAspectRatio="none" focusable="false"><path d="M0 90c200 40 400 40 600 0s400-40 600 0 400 40 600 0 400-40 600 0v70H0Z"/></svg>
        </div>

        <!-- Dois Ψ que se desenham nas laterais (decorativos) -->
        <svg class="cta__psi cta__psi--1" viewBox="0 0 40 48" aria-hidden="true" focusable="false">
          <path pathLength="1" transform="matrix(0.05108 0 0 -0.05108 1.000 40.548)" d="M248 -5Q235 -5 227 -2Q219 0 219 6Q219 18 252 24Q290 31 310 47Q330 63 330 99V269Q330 289 326 288Q322 288 316 289Q256 297 220 323Q183 349 162 385Q140 421 124 456Q111 486 98 511Q84 536 65 552Q46 567 16 567Q7 567 4 570Q0 573 0 577Q0 587 8 597Q17 607 34 614Q50 621 73 621Q110 622 132 601Q155 580 170 546Q184 513 196 475Q208 438 223 404Q238 369 262 345Q286 321 324 317Q328 316 329 320Q330 325 330 336V551Q330 586 316 600Q301 615 263 622Q230 628 230 642Q230 648 238 650Q246 653 259 653Q286 653 304 652Q321 651 337 650Q353 650 376 650Q398 650 412 650Q426 651 442 652Q458 653 485 653Q498 653 506 650Q514 648 514 642Q514 635 506 630Q498 625 481 622Q444 615 427 600Q410 586 410 551V334Q410 323 412 320Q413 316 420 317Q456 321 478 342Q501 363 516 395Q531 427 543 462Q558 501 574 538Q590 574 616 598Q641 621 683 621Q702 621 716 615Q729 609 736 599Q743 589 744 577Q744 573 740 570Q737 567 728 567Q700 567 680 552Q661 538 649 518Q637 498 630 481Q606 422 582 382Q557 342 520 320Q483 297 421 289Q413 288 412 280Q410 273 410 263V99Q410 63 431 47Q452 31 489 24Q506 21 514 17Q522 13 522 6Q522 0 514 -2Q506 -5 493 -5Q466 -5 448 -4Q431 -2 415 -1Q399 0 376 0Q351 0 332 -1Q314 -2 294 -4Q275 -5 248 -5Z"/>
        </svg>
        <svg class="cta__psi cta__psi--2" viewBox="0 0 40 48" aria-hidden="true" focusable="false">
          <path pathLength="1" transform="matrix(0.05108 0 0 -0.05108 1.000 40.548)" d="M248 -5Q235 -5 227 -2Q219 0 219 6Q219 18 252 24Q290 31 310 47Q330 63 330 99V269Q330 289 326 288Q322 288 316 289Q256 297 220 323Q183 349 162 385Q140 421 124 456Q111 486 98 511Q84 536 65 552Q46 567 16 567Q7 567 4 570Q0 573 0 577Q0 587 8 597Q17 607 34 614Q50 621 73 621Q110 622 132 601Q155 580 170 546Q184 513 196 475Q208 438 223 404Q238 369 262 345Q286 321 324 317Q328 316 329 320Q330 325 330 336V551Q330 586 316 600Q301 615 263 622Q230 628 230 642Q230 648 238 650Q246 653 259 653Q286 653 304 652Q321 651 337 650Q353 650 376 650Q398 650 412 650Q426 651 442 652Q458 653 485 653Q498 653 506 650Q514 648 514 642Q514 635 506 630Q498 625 481 622Q444 615 427 600Q410 586 410 551V334Q410 323 412 320Q413 316 420 317Q456 321 478 342Q501 363 516 395Q531 427 543 462Q558 501 574 538Q590 574 616 598Q641 621 683 621Q702 621 716 615Q729 609 736 599Q743 589 744 577Q744 573 740 570Q737 567 728 567Q700 567 680 552Q661 538 649 518Q637 498 630 481Q606 422 582 382Q557 342 520 320Q483 297 421 289Q413 288 412 280Q410 273 410 263V99Q410 63 431 47Q452 31 489 24Q506 21 514 17Q522 13 522 6Q522 0 514 -2Q506 -5 493 -5Q466 -5 448 -4Q431 -2 415 -1Q399 0 376 0Q351 0 332 -1Q314 -2 294 -4Q275 -5 248 -5Z"/>
        </svg>

        <p class="cta__entra flex items-center justify-center gap-2 text-xs font-medium tracking-[0.16em] text-white uppercase">
          <svg class="h-4 w-3.5" viewBox="0 0 40 48" aria-hidden="true" focusable="false"><use href="#psi"/></svg>
          <span data-dado="ctaFinal.rotulo">Vamos conversar?</span>
        </p>
        <h2 class="cta__entra mx-auto mt-5 max-w-[18ch] text-[clamp(2.5rem,1.6rem+3.6vw,4.75rem)] leading-[1.02] tracking-[-0.02em]"
            style="--atraso: 100ms" id="contato-titulo" data-palavras>
          <em data-dado="ctaFinal.tituloDestaque">O primeiro passo</em> <span data-dado="ctaFinal.titulo">pode ser uma conversa</span>
        </h2>
        <p class="cta__entra mx-auto mt-6 max-w-[34rem] text-[1.0625rem] leading-relaxed text-white md:text-lg" style="--atraso: 200ms" data-dado="ctaFinal.texto">
          Me chame para tirar suas dúvidas ou marcar a primeira sessão.
        </p>

        <div class="cta__entra mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-8" style="--atraso: 300ms">
          <a class="btn-flow btn-flow--claro" href="#contato" data-dado-attr="href:auto.agendarLink">
            <span class="btn-flow__label"><span class="btn-flow__text" data-dado="contato.botaoAgendar">Marcar primeira sessão</span></span>
            <span class="btn-flow__dot" aria-hidden="true"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          </a>
          <a class="link-draw text-white" href="#" data-dado-if="contato.email" data-dado="contato.email" data-dado-attr="href:auto.emailLink"></a>
        </div>
      </div>
    </section>

  </main>

  <!-- ================================= RODAPÉ ================================= -->
  <footer class="rodape relative isolate mt-2 overflow-hidden rounded-t-[2rem] bg-dark text-white md:mt-4 md:rounded-t-[3rem]">
    <div class="mx-auto max-w-[82rem] px-4 pt-16 pb-8 sm:px-6 md:px-8 md:pt-20 lg:px-10">

      <div class="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        <!-- Marca + redes -->
        <div class="lg:col-span-5">
          <p class="marca marca--rodape">
            <span class="marca__nome" data-dado="auto.nome">Ana Paula</span>
            <span class="marca__apoio"><span data-dado="profissional.profissao">Psicóloga</span><span data-dado-if="auto.crp" data-dado="auto.crp"></span></span>
          </p>
          <p class="mt-6 max-w-[22rem] text-[0.9375rem] leading-relaxed text-on-dark-muted" data-dado="rodape.frase">
            Psicoterapia com escuta acolhedora, ética e sigilosa.
          </p>

          <ul class="mt-8 flex gap-3" role="list" aria-label="Redes sociais e contato" data-dado-if="auto.temRedes">
            <li data-dado-if="auto.instagramLink">
              <a class="rede" href="#" data-dado-attr="href:auto.instagramLink">
                <span class="sr-only">Instagram</span>
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor"/></svg>
              </a>
            </li>
            <li data-dado-if="auto.whatsappLink">
              <a class="rede" href="#" data-dado-attr="href:auto.whatsappLink">
                <span class="sr-only">WhatsApp</span>
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.2-1.4A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3a8.2 8.2 0 1 1 7 3.9Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z"/></svg>
              </a>
            </li>
            <li data-dado-if="auto.emailLink">
              <a class="rede" href="#" data-dado-attr="href:auto.emailLink">
                <span class="sr-only">E-mail</span>
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </a>
            </li>
          </ul>
        </div>


        <!-- Contato -->
        <div class="lg:col-span-4 lg:col-start-9">
          <p class="rodape__titulo">Atendimento</p>
          <ul class="mt-5 space-y-3 text-[0.9375rem] text-on-dark-muted" role="list">
            <li data-dado-if="auto.presencialTexto">Presencial em <span data-dado="auto.presencialTexto"></span></li>
            <li data-dado-if="auto.onlineTexto">Online: <span data-dado="auto.onlineTexto"></span></li>
            <li data-dado-if="atendimento.horarios" data-dado="atendimento.horarios"></li>
            <li data-dado-if="auto.whatsappLink"><a class="rodape__link" href="#" data-dado="auto.whatsappTexto" data-dado-attr="href:auto.whatsappLink"></a></li>
            <li data-dado-if="contato.email"><a class="rodape__link" href="#" data-dado="contato.email" data-dado-attr="href:auto.emailLink"></a></li>
            <li data-dado-if="auto.instagramLink"><a class="rodape__link" href="#" data-dado="auto.instagramArroba" data-dado-attr="href:auto.instagramLink"></a></li>
          </ul>
        </div>
      </div>


      <!-- Linha final -->
      <div class="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-[0.8125rem] text-on-dark-muted md:flex-row md:items-center md:justify-between">
        <p>© <span data-dado="auto.ano">2026</span> <span data-dado="auto.nome">Ana Paula Ferreira</span><span data-dado-if="auto.crp"> · <span data-dado="auto.crp"></span></span>. Todos os direitos reservados.</p>
        <a class="rodape__link" href="privacidade.html">Política de privacidade</a>
      </div>

    </div>
  </footer>
  <!-- Botão flutuante de WhatsApp (aparece depois da primeira dobra; só existe se houver número) -->
  <a class="wpp-flutuante" href="#" data-dado-if="auto.whatsappLink" data-dado-attr="href:auto.whatsappLink" data-wpp>
    <span class="wpp-flutuante__rotulo" aria-hidden="true">Fale comigo</span>
    <span class="wpp-flutuante__icone">
      <span class="sr-only">Conversar no WhatsApp</span>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.2-1.4A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3a8.2 8.2 0 1 1 7 3.9Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z"/></svg>
    </span>
  </a>
</body>

</html>
```

### `src/input.css`

Fonte do CSS (Tailwind v4): tokens, componentes e animações. Gera `css/style.css`.

```css
/* ==========================================================================
   Ana Paula Ferreira · Psicóloga: fonte do CSS (Tailwind v4)
   NÃO edite css/style.css: ele é gerado a partir deste arquivo.
     npm run dev    → gera e fica observando mudanças
     npm run build  → gera minificado + grava os dados (pasta dist/)
   ========================================================================== */
@import "tailwindcss" source(none);

/* Fonte do logo (nome). ATENÇÃO: Hiragenda tem licença "Free For Personal
   Use" — para publicar o site é preciso licença comercial do autor
   (ver assets/fonts/hiragenda-LICENCA.txt). Para trocar por uma fonte livre,
   mude --font-marca no @theme (ex.: "Allison", do Google Fonts). */
@font-face {
  font-family: "Hiragenda";
  src: url("../assets/fonts/hiragenda.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

/* Só lê as classes destes arquivos (mantém o CSS final mínimo) */
@source "../index.html";
@source "../404.html";
@source "../js/main.js";
@source "../privacidade.html";

/* --------------------------------------------------------------------------
   TOKENS
   -------------------------------------------------------------------------- */
@theme {
  /* Breakpoints do briefing: 480 / 768 / 1100 (+ 1280 para telas largas) */
  --breakpoint-sm: 30rem;
  --breakpoint-md: 48rem;
  --breakpoint-lg: 68.75rem;
  --breakpoint-xl: 80rem;

  /* Paleta: vinho terroso + creme */
  --color-bg: #FCF7F0;
  --color-surface: #F5ECE2;
  --color-surface-2: #E9DDD1;       /* bordas suaves */
  --color-ink: #33201B;             /* texto principal */
  --color-muted: #6B5650;           /* texto secundário */
  --color-marca: #7A2B2D;           /* vinho terroso da marca: superfícies com texto branco (9:1) */
  --color-marca-texto: #7A2B2D;     /* destaque nos títulos */
  --color-marca-botao: #7A2B2D;
  --color-marca-forte: #5B1F22;     /* links, rótulos, foco e faixa */
  --linho: url("../assets/img/linho.webp") 0 0 / 120px;      /* trama fina das áreas em vinho */
  --ondas: url("../assets/img/ondas.svg");                   /* linhas orgânicas concêntricas */
  --color-marca-claro: #F0C9B8;     /* destaque sobre fundos escuros */
  --color-dark: #301113;            /* rodapé */
  --color-on-dark-muted: #DCC3B8;

  /* Tipografia */
  --font-sans: "Lora", Georgia, "Times New Roman", serif; /* textos */
  --font-serif: "EB Garamond", Georgia, serif;
  --font-marca: "Hiragenda", "Allison", "Segoe Script", cursive; /* logo */

  --text-display: clamp(2.5rem, 1.5rem + 3.9vw, 5rem);
  --text-display--line-height: 1.02;
  --text-display--letter-spacing: -0.02em;

  /* Movimento */
  --ease-soft: cubic-bezier(0.22, 1, 0.36, 1);
}

/* --------------------------------------------------------------------------
   BASE
   -------------------------------------------------------------------------- */
@layer base {
  html {
    scroll-behavior: smooth;
    scroll-padding-top: 5.5rem;
    -webkit-text-size-adjust: 100%;
  }

  body {
    @apply bg-bg font-sans text-[1.0625rem] leading-[1.65] text-ink antialiased;
  }

  /* Textura do fundo: pontilhado (padrão) ou linhas, escolhida em
     js/dados.js → site.textura. Feita só com gradientes CSS (0 bytes de
     imagem). Fica atrás do conteúdo e some suavemente em direção ao rodapé
     da tela, para não brigar com o texto. */
  :root,
  [data-textura="pontos"] {
    --textura: radial-gradient(circle at center, rgb(91 31 34 / 0.22) 1px, transparent 1.5px);
    --textura-tamanho: 22px 22px;
  }

  [data-textura="linhas"] {
    --textura:
      repeating-linear-gradient(90deg, rgb(51 32 27 / 0.055) 0 1px, transparent 1px 100%);
    --textura-tamanho: 7.5rem 100%;
  }

  [data-textura="nenhuma"] {
    --textura: none;
  }

  body::before {
    content: "";
    position: fixed;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background-image: var(--textura);
    background-size: var(--textura-tamanho);
    background-position: center top;
    -webkit-mask-image: radial-gradient(ellipse 110% 85% at 50% 0%, #000 25%, transparent 85%);
    mask-image: radial-gradient(ellipse 110% 85% at 50% 0%, #000 25%, transparent 85%);
  }

  h1, h2, h3 {
    @apply font-serif font-normal text-balance;
  }

  /* Trecho em destaque dos títulos: serifa itálica, como na referência */
  h1 em, h2 em, h3 em {
    @apply italic;
  }

  ::selection {
    @apply bg-marca-claro text-ink;
  }

  :focus-visible {
    @apply rounded-[4px] outline-2 outline-offset-[3px] outline-marca-forte;
  }

  [hidden] {
    display: none !important;
  }

  /* Rolagem suave (Lenis): o JS controla a suavidade, então a do CSS sai */
  html.lenis,
  html.lenis body { height: auto; }
  html.lenis { scroll-behavior: auto; }
  .lenis:not(.lenis-autoToggle).lenis-stopped { overflow: clip; }
  .lenis [data-lenis-prevent] { overscroll-behavior: contain; }
}

/* --------------------------------------------------------------------------
   COMPONENTES
   -------------------------------------------------------------------------- */
@layer components {

  /* ---- Botão principal ----
     Pílula na cor da marca com uma bolinha mais escura + seta à direita.
     No hover: a bolinha se expande e preenche o botão, a seta gira de ↗ para →
     e o texto "rola" para cima, trocando por uma cópia branca. */
  .btn-flow {
    @apply relative isolate inline-flex min-h-12 items-center gap-4 overflow-hidden rounded-full bg-marca-botao
           py-1.5 pr-1.5 pl-6 text-[0.9375rem] font-medium whitespace-nowrap text-white no-underline;
  }

  /* Rolagem do texto: a cópia branca é um text-shadow 1.6em abaixo */
  .btn-flow__label {
    position: relative;
    z-index: 1;
    display: block;
    height: 1.25em;
    overflow: hidden;
    line-height: 1.25;
  }

  .btn-flow__text {
    display: block;
    text-shadow: 0 1.6em 0 var(--btn-texto-hover, #FFFFFF);
    transition: transform 0.55s var(--ease-soft);
  }

  /* Bolinha com a seta */
  .btn-flow__dot {
    position: relative;
    display: grid;
    place-items: center;
    width: 2.25rem;
    height: 2.25rem;
    flex-shrink: 0;
    color: var(--btn-seta, #FFFFFF);
  }

  /* O círculo que cresce e preenche o botão */
  .btn-flow__dot::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: 999px;
    background-color: var(--btn-circulo, var(--color-marca-forte));
    transition: transform 0.7s var(--ease-soft);
  }

  .btn-flow__dot svg {
    width: 1rem;
    height: 1rem;
    transform: rotate(-45deg);
    transition: transform 0.55s var(--ease-soft);
  }

  .btn-flow:hover .btn-flow__dot::before,
  .btn-flow:focus-visible .btn-flow__dot::before {
    transform: scale(18);
  }

  .btn-flow:hover .btn-flow__text,
  .btn-flow:focus-visible .btn-flow__text {
    transform: translateY(-1.6em);
  }

  .btn-flow:hover .btn-flow__dot svg,
  .btn-flow:focus-visible .btn-flow__dot svg {
    transform: rotate(0deg);
  }

  .btn-flow:active {
    transform: translateY(1px);
  }

  /* Versão compacta para o header */
  .btn-flow--sm {
    @apply min-h-10 gap-3 py-1 pr-1 pl-4 text-sm;
  }

  .btn-flow--sm .btn-flow__dot {
    width: 2rem;
    height: 2rem;
  }

  .btn-flow--sm .btn-flow__dot svg {
    width: 0.875rem;
    height: 0.875rem;
  }

  /* ---- Link de texto com sublinhado que se desenha no hover ---- */
  .link-draw {
    @apply relative inline-flex min-h-12 items-center text-[0.9375rem] font-medium text-ink no-underline;
  }

  .link-draw::before,
  .link-draw::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0.7rem;
    height: 1px;
    background-color: currentColor;
  }

  .link-draw::before {
    opacity: 0.2; /* linha base discreta: indica que é clicável */
  }

  .link-draw::after {
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.5s var(--ease-soft);
  }

  .link-draw:hover::after,
  .link-draw:focus-visible::after {
    transform: scaleX(1);
    transform-origin: left;
  }

  /* ---- Header: barra que vira pílula flutuante ao rolar ---- */
  .header-bar {
    margin-inline: auto;
    width: 100%;
    max-width: 82rem;
    height: 4.5rem;
    padding-inline: 1rem;
    border: 1px solid transparent;
    border-radius: 0;
    background-color: transparent;
    -webkit-backdrop-filter: blur(0px) saturate(100%);
    backdrop-filter: blur(0px) saturate(100%);
    transition:
      max-width 0.75s var(--ease-soft),
      margin 0.75s var(--ease-soft),
      height 0.75s var(--ease-soft),
      padding 0.75s var(--ease-soft),
      border-radius 0.75s var(--ease-soft),
      background-color 0.6s ease,
      border-color 0.6s ease,
      box-shadow 0.75s var(--ease-soft),
      -webkit-backdrop-filter 0.6s ease,
      backdrop-filter 0.6s ease;
  }

  @media (min-width: 30rem) { .header-bar { padding-inline: 1.5rem; } }
  @media (min-width: 48rem) { .header-bar { padding-inline: 2rem; height: 5rem; } }
  @media (min-width: 68.75rem) { .header-bar { padding-inline: 2.5rem; } }

  .is-floating .header-bar {
    max-width: min(64rem, calc(100% - 1rem));
    height: 3.75rem;
    margin-top: 0.5rem;
    padding-inline: 1.25rem 0.5rem;
    border-radius: 2rem; /* raio real (não 999px): o arredondamento anima de forma gradual */
    border-color: rgb(255 255 255 / 0.55);
    background-color: rgb(255 255 255 / 0.56);
    background-image: linear-gradient(to bottom, rgb(255 255 255 / 0.45), rgb(255 255 255 / 0.08) 60%);
    box-shadow:
      inset 0 1px 0 rgb(255 255 255 / 0.8),
      0 14px 34px -18px rgb(53 20 15 / 0.35);
    -webkit-backdrop-filter: blur(24px) saturate(170%);
    backdrop-filter: blur(24px) saturate(170%);
  }

  @media (min-width: 48rem) {
    .is-floating .header-bar {
      max-width: min(64rem, calc(100% - 2rem));
      margin-top: 0.875rem;
      padding-inline: 1.75rem 0.5rem;
    }
  }

  .is-floating .marca__apoio { color: var(--color-ink); border-left-color: rgb(51 32 27 / 0.25); }

  /* Celular/tablet: ao rolar, some a barra e fica só o botão ☰ de vidro */
  .topo { pointer-events: none; }
  .topo :is(a, button) { pointer-events: auto; }

  @media (max-width: 68.74rem) {
    .topo .header-bar {
      max-width: 82rem;
      margin-top: 0;
      border-color: transparent;
      background: none;
      box-shadow: none;
      -webkit-backdrop-filter: none;
      backdrop-filter: none;
      height: 4.5rem;
      padding-inline: 1.25rem;
    }

    .topo .marca { transition: opacity 0.35s ease, transform 0.5s var(--ease-soft), visibility 0s; }

    html:not(.is-menu-open) .topo.is-floating .marca {
      visibility: hidden;
      opacity: 0;
      transform: translateY(-1rem);
      transition: opacity 0.35s ease, transform 0.5s var(--ease-soft), visibility 0s 0.35s;
    }

    .topo [data-nav-toggle] {
      margin-right: 0;
      border: 1px solid rgb(255 255 255 / 0.6);
      background: linear-gradient(to bottom, rgb(255 255 255 / 0.6), rgb(255 255 255 / 0.25));
      box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.85), 0 10px 24px -12px rgb(53 20 15 / 0.45);
      -webkit-backdrop-filter: blur(18px) saturate(170%);
      backdrop-filter: blur(18px) saturate(170%);
    }
  }

  /* ---- Logo: nome em fonte de assinatura + profissão/CRP ao lado ----
     Nome compacto (espaço entre palavras reduzido) e, à direita, separado por
     uma linha fina, "Psicóloga" e o CRP em duas linhas pequenas. Tamanhos
     pensados para caber na barra do topo e na pílula flutuante. */
  .marca {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    color: var(--color-ink);
    text-decoration: none;
  }

  .marca__nome {
    font-family: var(--font-marca);
    font-size: 1.5rem;
    font-weight: 400;
    line-height: 1;
    letter-spacing: -0.01em;
    word-spacing: -0.28em; /* aproxima "Ana" de "Paula" */
    white-space: nowrap;
    padding-top: 0.12em;   /* o traço inicial não encosta no topo */
  }

  .marca__apoio {
    display: flex;
    flex-direction: column;
    padding-left: 0.6rem;
    border-left: 1px solid var(--color-surface-2);
    font-family: var(--font-sans);
    font-size: 0.6875rem;
    font-weight: 500;
    line-height: 1.3;
    color: var(--color-muted);
    white-space: nowrap;
  }

  @media (min-width: 48rem) {
    .marca__nome { font-size: 1.75rem; }
  }

  /* Versão do rodapé (fundo escuro, um pouco maior) */
  .marca--rodape { color: #FFFFFF; gap: 0.85rem; }
  .marca--rodape .marca__nome { font-size: 2.25rem; }
  .marca--rodape .marca__apoio {
    padding-left: 0.85rem;
    border-left-color: rgb(255 255 255 / 0.18);
    font-size: 0.8125rem;
    color: var(--color-on-dark-muted);
  }

  /* ---- Menu desktop ----
     Entrada em sequência ao carregar + pílula que desliza por trás do
     link sob o mouse (ou da seção atual). A pílula é posicionada pelo JS. */
  .nav-lista {
    position: relative;
    isolation: isolate;
  }

  .nav-link {
    @apply relative block px-0.5 py-2 text-sm text-ink no-underline transition-colors duration-300;
  }

  .nav-link:hover,
  .nav-link.is-active {
    @apply text-marca-forte;
  }

  .nav-indicador {
    position: absolute;
    top: 50%;
    left: 0;
    z-index: -1;
    height: 2.25rem;
    margin-top: -1.125rem;
    border-radius: 999px;
    background-color: rgb(200 120 96 / 0.22);
    opacity: 0;
    pointer-events: none;
    transition:
      transform 0.55s var(--ease-soft),
      width 0.55s var(--ease-soft),
      opacity 0.35s ease;
  }

  .nav-indicador.is-visivel { opacity: 1; }

  /* Entrada da barra e dos links ao carregar a página */
  .header-bar { animation: barra-entra 0.9s var(--ease-soft) both; }

  .nav-lista > li { animation: link-entra 0.7s var(--ease-soft) both; }
  .nav-lista > li:nth-child(1) { animation-delay: 0.25s; }
  .nav-lista > li:nth-child(2) { animation-delay: 0.32s; }
  .nav-lista > li:nth-child(3) { animation-delay: 0.39s; }
  .nav-lista > li:nth-child(4) { animation-delay: 0.46s; }
  .nav-lista > li:nth-child(5) { animation-delay: 0.53s; }

  @keyframes barra-entra {
    from { opacity: 0; transform: translateY(-1.25rem); }
  }

  @keyframes link-entra {
    from { opacity: 0; transform: translateY(-0.6rem); }
  }

  /* Hambúrguer: duas linhas que viram X */
  .nav-toggle__bar {
    position: absolute;
    width: 1.375rem;
    height: 1.5px;
    border-radius: 2px;
    background-color: currentColor;
    transition: transform 0.4s var(--ease-soft);
  }

  .nav-toggle__bar:nth-of-type(2) { transform: translateY(-4px); }
  .nav-toggle__bar:nth-of-type(3) { transform: translateY(4px); }
  [aria-expanded="true"] > .nav-toggle__bar:nth-of-type(2) { transform: rotate(45deg); }
  [aria-expanded="true"] > .nav-toggle__bar:nth-of-type(3) { transform: rotate(-45deg); }

  /* ---- Painel do menu mobile ----
     Abre como um círculo que se expande a partir do botão ☰ (canto superior
     direito); os links sobem em cascata, numerados. Fica fora da barra para o
     blur não prendê-lo. */
  .menu-panel {
    --origem: calc(100% - 2.6rem) 2.25rem;
    clip-path: circle(0% at var(--origem));
    visibility: hidden;
    transition:
      clip-path 0.45s cubic-bezier(0.55, 0, 0.75, 0.2),
      visibility 0s linear 0.45s;
  }

  @media (min-width: 30rem) { .menu-panel { --origem: calc(100% - 3.1rem) 2.25rem; } }
  @media (min-width: 48rem) { .menu-panel { --origem: calc(100% - 3.6rem) 2.5rem; } }

  .menu-panel.is-open {
    clip-path: circle(150% at var(--origem));
    visibility: visible;
    transition:
      clip-path 0.9s var(--ease-soft),
      visibility 0s;
  }

  .menu-panel__lista { counter-reset: menu; }

  .menu-panel__lista > li {
    counter-increment: menu;
    opacity: 0;
    transform: translateY(1.75rem);
    transition: opacity 0.3s ease, transform 0.3s ease;
  }

  .menu-panel.is-open .menu-panel__lista > li {
    opacity: 1;
    transform: none;
    transition:
      opacity 0.6s ease calc(0.22s + var(--i, 0) * 0.07s),
      transform 0.8s var(--ease-soft) calc(0.22s + var(--i, 0) * 0.07s);
  }

  .menu-panel__lista > li:nth-child(1) { --i: 0; }
  .menu-panel__lista > li:nth-child(2) { --i: 1; }
  .menu-panel__lista > li:nth-child(3) { --i: 2; }
  .menu-panel__lista > li:nth-child(4) { --i: 3; }
  .menu-panel__lista > li:nth-child(5) { --i: 4; }

  .menu-panel__link {
    @apply flex items-baseline gap-4 border-b border-surface-2 py-4 font-serif text-[2rem] leading-tight text-ink no-underline
           transition-[color,padding] duration-300 hover:pl-2 hover:text-marca-forte;
  }

  /* Numeração discreta antes de cada link: 01, 02… */
  .menu-panel__link::before {
    content: counter(menu, decimal-leading-zero);
    font-family: var(--font-sans);
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.1em;
    color: var(--color-marca-forte);
  }

  .menu-panel__rodape {
    opacity: 0;
    transform: translateY(1rem);
    transition: opacity 0.3s ease, transform 0.3s ease;
  }

  .menu-panel.is-open .menu-panel__rodape {
    opacity: 1;
    transform: none;
    transition: opacity 0.6s ease 0.55s, transform 0.8s var(--ease-soft) 0.55s;
  }

  html.is-menu-open {
    overflow: hidden;
  }

  /* ---- Hero: cartão único de modalidade, metade sobre a foto, metade
     sobre o fundo da página (vidro claro + sombra suave) ---- */
  .modal-card {
    @apply rounded-2xl border border-white/70 bg-white/85 p-2 text-ink;
    box-shadow: 0 24px 48px -20px rgb(51 32 27 / 0.35), 0 2px 6px rgb(51 32 27 / 0.06);
    -webkit-backdrop-filter: blur(16px) saturate(140%);
    backdrop-filter: blur(16px) saturate(140%);
  }

  .modal-card__item {
    @apply flex items-center gap-3 rounded-xl px-3 py-2.5 no-underline transition-colors duration-300 hover:bg-marca/20;
  }

  .modal-card__icon {
    @apply grid size-9 shrink-0 place-items-center rounded-full bg-marca/35 text-marca-forte;
  }

  /* ---- Faixa animada com o símbolo Ψ ----
     Duas cópias da lista lado a lado; a trilha anda 50% e recomeça sem
     emenda. Pausa no hover e no botão de pausar. */
  .faixa__janela {
    overflow: hidden;
    -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
    mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
  }

  .faixa__trilha {
    display: flex;
    width: max-content;
    animation: faixa-corre 48s linear infinite;
  }

  .faixa:hover .faixa__trilha,
  .faixa.is-paused .faixa__trilha {
    animation-play-state: paused;
  }

  .faixa__grupo {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .faixa__item {
    display: flex;
    align-items: center;
    gap: clamp(1rem, 0.75rem + 1.2vw, 1.75rem);
    padding-right: clamp(1rem, 0.75rem + 1.2vw, 1.75rem);
    white-space: nowrap;
  }

  .faixa__texto {
    font-size: clamp(1.0625rem, 0.95rem + 0.55vw, 1.4375rem);
    font-weight: 400;
    line-height: 1.2;
    letter-spacing: -0.01em;
  }

  /* Ritmo editorial: itens alternados em serifa itálica */
  .faixa__item:nth-of-type(even) .faixa__texto {
    font-family: var(--font-serif);
    font-style: italic;
    font-size: clamp(1.25rem, 1.1rem + 0.7vw, 1.75rem);
    font-weight: 400;
    letter-spacing: 0;
  }

  /* Ψ em tom claro, "respirando" devagar */
  .faixa__psi {
    width: clamp(0.875rem, 0.8rem + 0.35vw, 1.125rem);
    height: auto;
    flex-shrink: 0;
    color: var(--color-marca-claro);
    animation: psi-respira 5s ease-in-out infinite;
  }

  .faixa__item:nth-of-type(even) .faixa__psi {
    animation-delay: -2.5s;
  }

  @keyframes faixa-corre {
    to { transform: translateX(-50%); }
  }

  @keyframes psi-respira {
    0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.85; }
    50%      { transform: scale(1.12) rotate(-6deg); opacity: 1; }
  }

  .faixa__pausa {
    @apply absolute top-1/2 right-3 grid size-8 -translate-y-1/2 place-items-center rounded-full border border-white/20
           bg-marca-forte/80 text-white transition-colors duration-300 hover:bg-white/20 md:right-5;
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
  }

  .faixa__icone-play { display: none; }
  .faixa.is-paused .faixa__icone-play { display: block; }
  .faixa.is-paused .faixa__icone-pausa { display: none; }

  /* ---- Ícones animados (Sobre mim) ----
     Os traços se desenham quando o bloco entra na tela ([data-anima] recebe
     .is-visible via JS), um ícone de cada vez (--atraso). No hover, o ícone
     dá um leve salto e inclina. Usa transições (não loops), então também
     roda com "movimento reduzido". Sem JS, os ícones aparecem prontos. */
  .info-icone__circulo {
    @apply grid size-14 place-items-center rounded-full bg-[#F5E1D7] text-marca-forte;
    transition:
      background-color 0.4s var(--ease-soft),
      color 0.4s var(--ease-soft),
      transform 0.5s var(--ease-soft);
  }

  .info-icone__circulo svg {
    width: 1.625rem;
    height: 1.625rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.4;
    stroke-linecap: round;
    stroke-linejoin: round;
    transition: transform 0.5s var(--ease-soft);
  }

  /* O traço é controlado no <svg> e herdado pelos caminhos (inclusive os
     ícones via <use>, que exigem pathLength="1" no <symbol>) */
  .info-icone__circulo svg {
    stroke-dasharray: 1;
    stroke-dashoffset: 0;
  }

  .js [data-anima] .info-icone__circulo svg {
    stroke-dashoffset: 1;
    transition:
      stroke-dashoffset 1.4s var(--ease-soft) var(--atraso, 0ms),
      transform 0.5s var(--ease-soft);
  }

  .js [data-anima].is-visible .info-icone__circulo svg {
    stroke-dashoffset: 0;
  }

  /* O círculo de fundo surge junto, crescendo de leve */
  .js [data-anima] .info-icone__circulo {
    transform: scale(0.6);
    opacity: 0;
    transition:
      background-color 0.4s var(--ease-soft),
      color 0.4s var(--ease-soft),
      opacity 0.6s var(--ease-soft) var(--atraso, 0ms),
      transform 0.8s var(--ease-soft) var(--atraso, 0ms);
  }

  .js [data-anima].is-visible .info-icone__circulo {
    transform: scale(1);
    opacity: 1;
  }

  .info-icone:hover .info-icone__circulo,
  .js [data-anima].is-visible .info-icone:hover .info-icone__circulo {
    background-color: var(--color-marca-botao);
    color: #FFFFFF;
    transform: translateY(-4px) scale(1);
    transition-delay: 0ms;
  }

  .info-icone:hover .info-icone__circulo svg {
    transform: rotate(-8deg) scale(1.06);
  }

  /* ==== "Atendimento": fundo branco com luzes suaves + cards ligados por luz + foto ==== */

  /* Fundo: luzes flutuando (e seguindo o mouse via --mx/--my) + Ψ gigante */
  /* Card fixo na tela enquanto as etapas avançam (posição definida pelo JS) */
  .painel.is-fixado {
    position: sticky;
    top: var(--fixar-topo, 6rem);
  }

  /* Card grande da seção: branco → marca-claro, com brilho interno sutil */
  .painel {
    position: relative;
    background:
      radial-gradient(120% 80% at 0% 0%, rgb(255 255 255 / 0.85), transparent 55%),
      linear-gradient(155deg, #FFFFFF 0%, #F9EEE7 50%, #F1DDD2 100%);
    box-shadow:
      inset 0 0 0 1px rgb(255 255 255 / 0.7),
      0 30px 60px -40px rgb(91 31 34 / 0.35);
  }

  .painel__fundo {
    position: absolute;
    inset: 0;
    z-index: -1;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
  }

  .painel__luz {
    position: absolute;
    width: min(40rem, 120vw);
    aspect-ratio: 1;
    transform: translate3d(calc(var(--mx, 0) * 50px), calc(var(--my, 0) * 50px), 0);
    transition: transform 1.4s var(--ease-soft);
  }

  .painel__luz span {
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 999px;
    background: radial-gradient(circle, rgb(200 120 96 / 0.22), rgb(200 120 96 / 0.08) 40%, transparent 66%);
    animation: luz-flutua 18s ease-in-out infinite alternate;
  }

  .painel__luz--1 { top: -16rem; left: -12rem; }

  .painel__luz--2 {
    right: -14rem;
    bottom: -18rem;
    transform: translate3d(calc(var(--mx, 0) * -70px), calc(var(--my, 0) * -70px), 0);
  }

  .painel__luz--2 span { animation-delay: -9s; animation-direction: alternate-reverse; }

  @keyframes luz-flutua {
    0%   { transform: translate(0, 0) scale(1); }
    50%  { transform: translate(7rem, 4rem) scale(1.18); }
    100% { transform: translate(-4rem, 7rem) scale(0.94); }
  }

  .painel__psi {
    position: absolute;
    top: 3rem;
    right: -5rem;
    width: 18rem;
    height: auto;
    color: rgb(255 255 255 / 0.7);
    animation: psi-gira 90s linear infinite;
  }

  @media (min-width: 68.75rem) {
    .painel__psi { top: 50%; right: -6rem; width: 30rem; margin-top: -18rem; }
  }

  @keyframes psi-gira {
    to { transform: rotate(360deg); }
  }

  /* Entrada em sequência dos elementos do painel */
  .js [data-anima] .painel__entra {
    opacity: 0;
    transform: translateY(calc(var(--dir, 1) * 1.25rem));
    transition:
      opacity 0.8s ease var(--atraso, 0ms),
      transform 0.9s var(--ease-soft) var(--atraso, 0ms);
  }

  .js [data-anima].is-visible .painel__entra {
    opacity: 1;
    transform: none;
  }

  /* ---- Etapas: títulos compactos que abrem/fecham com a rolagem ----
     Só a etapa atual fica aberta (texto visível); as outras mostram apenas o
     título. Uma trilha de luz liga os nós. Clicar no título também abre. */
  .passos-lista {
    display: grid;
    gap: 0.75rem;
    margin: 0;
    padding: 0;
    list-style: none;
    counter-reset: passo;
  }

  .passo-item {
    position: relative;
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    counter-increment: passo;
  }

  @media (min-width: 48rem) {
    .passo-item { gap: 1.25rem; }
  }

  /* Nó na trilha */
  .passo-item__no {
    position: relative;
    z-index: 1;
    display: grid;
    place-items: center;
    width: 3rem;
    height: 3rem;
    flex-shrink: 0;
    margin-top: 0.625rem;
    border: 1px solid var(--color-surface-2);
    border-radius: 999px;
    background-color: #FFFFFF;
    color: var(--color-muted);
    transition:
      background-color 0.5s var(--ease-soft),
      color 0.5s var(--ease-soft),
      border-color 0.5s var(--ease-soft),
      box-shadow 0.5s var(--ease-soft);
  }

  .passo-item__no svg {
    width: 1.25rem;
    height: 1.25rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.5;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 1;
    stroke-dashoffset: 0;
    transition: stroke-dashoffset 1s var(--ease-soft) 0.1s;
  }

  .passo-item__no::after {
    content: "";
    position: absolute;
    inset: -6px;
    border: 1px solid var(--color-marca);
    border-radius: 999px;
    opacity: 0;
  }

  /* Card */
  .passo-item__card {
    flex: 1;
    min-width: 0;
    border: 1px solid rgb(255 255 255 / 0.9);
    border-radius: 1.25rem;
    background-color: rgb(255 255 255 / 0.6);
    box-shadow: 0 10px 28px -24px rgb(51 32 27 / 0.3);
    transition:
      background-color 0.5s var(--ease-soft),
      border-color 0.5s var(--ease-soft),
      box-shadow 0.5s var(--ease-soft);
  }

  /* Cabeçalho clicável: etapa + título + seta */
  .passo-item__topo {
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.9rem 1.25rem;
    text-align: left;
  }

  @media (min-width: 48rem) {
    .passo-item__topo { padding: 1rem 1.5rem; }
  }

  .passo-item__etapa {
    font-family: var(--font-sans);
    font-variant-numeric: lining-nums;
    display: block;
    font-size: 0.6875rem;
    font-weight: 500;
    letter-spacing: 0.16em;
    color: var(--color-muted);
    text-transform: uppercase;
    transition: color 0.5s var(--ease-soft);
  }

  .passo-item__etapa::before {
    content: "Etapa " counter(passo, decimal-leading-zero);
  }

  .passo-item__titulo {
    display: block;
    margin-top: 0.15rem;
    font-size: 1.5rem;
    line-height: 1.25;
    letter-spacing: -0.02em;
    color: var(--color-ink);
    transition: color 0.4s var(--ease-soft);
  }

  @media (min-width: 48rem) {
    .passo-item__titulo { font-size: 1.625rem; }
  }

  .passo-item__topo:hover .passo-item__titulo { color: var(--color-marca-forte); }

  /* Seta (chevron) que gira ao abrir */
  .passo-item__seta {
    position: relative;
    width: 2rem;
    height: 2rem;
    flex-shrink: 0;
    border-radius: 999px;
    background-color: rgb(200 120 96 / 0.18);
    transition: transform 0.5s var(--ease-soft), background-color 0.4s var(--ease-soft);
  }

  .passo-item__seta::before {
    content: "";
    position: absolute;
    top: 45%;
    left: 50%;
    width: 0.45rem;
    height: 0.45rem;
    border-right: 1.5px solid var(--color-marca-forte);
    border-bottom: 1.5px solid var(--color-marca-forte);
    transform: translate(-50%, -50%) rotate(45deg);
  }

  /* Corpo que abre/fecha (altura animada) */
  .passo-item__corpo {
    display: grid;
    grid-template-rows: 1fr;
  }

  .passo-item__interno {
    min-height: 0;
    overflow: hidden;
    padding: 0 1.25rem;
  }

  @media (min-width: 48rem) {
    .passo-item__interno { padding: 0 1.5rem; }
  }

  .passo-item__interno > :last-child { margin-bottom: 1.25rem; }

  .js .passo-item__corpo {
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.6s var(--ease-soft);
  }

  .js .passo-item__interno > * {
    opacity: 0;
    transform: translateY(-0.4rem);
    transition: opacity 0.35s ease, transform 0.5s var(--ease-soft);
  }

  /* Foto dentro da etapa (só celular/tablet) */
  .passo-item__foto {
    position: relative;
    aspect-ratio: 2 / 1;
    margin-bottom: 1rem;
    overflow: hidden;
    border-radius: 0.875rem;
    background-color: #7A2B2D;
  }

  .passo-item__foto img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* Estado apagado (só com JS) */
  .js .passo-item:not(.is-aceso) .passo-item__no svg { stroke-dashoffset: 1; }

  /* Etapa já alcançada: nó aceso */
  .passo-item.is-aceso .passo-item__no {
    border-color: transparent;
    background-color: var(--color-marca-botao);
    color: #FFFFFF;
    box-shadow: 0 0 22px rgb(200 120 96 / 0.55);
  }

  .passo-item.is-aceso .passo-item__etapa { color: var(--color-marca-forte); }

  /* Etapa atual: aberta e em destaque */
  .passo-item.is-atual .passo-item__no::after { animation: pulso 2.4s ease-out infinite; }

  .passo-item.is-atual .passo-item__card {
    border-color: rgb(200 120 96 / 0.6);
    background-color: #FFFFFF;
    box-shadow: 0 24px 50px -28px rgb(91 31 34 / 0.38);
  }

  .passo-item.is-atual .passo-item__seta {
    background-color: rgb(200 120 96 / 0.3);
    transform: rotate(180deg);
  }

  .js .passo-item.is-atual .passo-item__corpo { grid-template-rows: 1fr; }

  .js .passo-item.is-atual .passo-item__interno > * {
    opacity: 1;
    transform: none;
    transition-delay: 0.15s;
  }

  /* Modo livre (celular, tablet e telas baixas): todas as etapas abertas para ler
     com calma; a rolagem só acende os nós. Tocar no título fecha/abre. */
  .js .is-livre .passo-item__corpo { grid-template-rows: 1fr; }
  .js .is-livre .passo-item__interno > * { opacity: 1; transform: none; }
  .is-livre .passo-item__seta { transform: rotate(180deg); }
  .is-livre .passo-item__card { background-color: rgb(255 255 255 / 0.82); }
  .js .is-livre .passo-item.is-fechado .passo-item__corpo { grid-template-rows: 0fr; }
  .js .is-livre .passo-item.is-fechado .passo-item__interno > * { opacity: 0; }
  .is-livre .passo-item.is-fechado .passo-item__seta { transform: none; }
  @media (min-width: 64rem) {
    .is-livre .passos-midia { position: sticky; top: 6rem; align-self: start; }
  }

  @keyframes pulso {
    0%   { transform: scale(0.92); opacity: 0.7; }
    100% { transform: scale(1.6); opacity: 0; }
  }

  /* Trilha de luz */
  .trilha {
    position: absolute;
    width: 2px;
    border-radius: 2px;
    background-color: rgb(51 32 27 / 0.1);
    pointer-events: none;
  }

  .trilha__luz {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: linear-gradient(180deg, rgb(200 120 96 / 0.4), var(--color-marca) 55%, var(--color-marca-forte));
    box-shadow: 0 0 12px rgb(200 120 96 / 0.7);
    transform: scaleY(var(--progresso, 0));
    transform-origin: center top;
  }

  /* Ponto de luz que viaja na ponta da trilha */
  .trilha__ponta {
    position: absolute;
    top: 0;
    left: 50%;
    width: 0.625rem;
    height: 0.625rem;
    margin: -0.3125rem 0 0 -0.3125rem;
    border-radius: 999px;
    background-color: var(--color-marca-forte);
    box-shadow:
      0 0 0 4px rgb(200 120 96 / 0.45),
      0 0 18px 6px rgb(200 120 96 / 0.8),
      0 0 40px 12px rgb(200 120 96 / 0.45);
    transform: translateY(calc(var(--progresso, 0) * var(--comprimento, 0px)));
    opacity: var(--ponta-visivel, 0);
    transition: opacity 0.4s ease;
  }

  /* Foto fixa à direita (desktop) */
  .passos-midia__quadro {
    position: relative;
    height: min(64svh, 32rem);
    overflow: hidden;
    border-radius: 2rem;
    background-color: #7A2B2D;
  }

  .passos-midia__foto img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0;
    transform: scale(1.08);
    transition: opacity 0.9s var(--ease-soft), transform 1.6s var(--ease-soft);
  }

  .passos-midia__foto.is-ativa img {
    opacity: 1;
    transform: scale(1);
  }

  /* Escurece a base para a legenda */
  .passos-midia__quadro::after {
    content: "";
    position: absolute;
    inset: 55% 0 0;
    background: linear-gradient(to bottom, transparent, rgb(53 20 15 / 0.6));
    pointer-events: none;
  }

  /* Barrinhas de progresso (estilo stories) */
  .passos-midia__segmentos {
    position: absolute;
    top: 1.25rem;
    inset-inline: 1.25rem;
    z-index: 2;
    display: flex;
    gap: 0.4rem;
  }

  .passos-midia__segmentos span {
    position: relative;
    flex: 1;
    height: 3px;
    overflow: hidden;
    border-radius: 3px;
    background-color: rgb(255 255 255 / 0.3);
  }

  .passos-midia__segmentos span::after {
    content: "";
    position: absolute;
    inset: 0;
    background-color: #FFFFFF;
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.7s var(--ease-soft);
  }

  .passos-midia__segmentos span.is-cheio::after {
    transform: scaleX(1);
  }

  /* Legenda: "02 · Primeira sessão" */
  .passos-midia__legenda {
    position: absolute;
    bottom: 1.5rem;
    left: 1.5rem;
    z-index: 2;
    display: flex;
    align-items: baseline;
    gap: 0.75rem;
    color: #FFFFFF;
    font-size: 1.0625rem;
  }

  .passos-midia__legenda span:first-child {
    font-family: var(--font-serif);
    font-size: 1.75rem;
    font-style: italic;
    color: var(--color-marca-claro);
  }

  /* Informações práticas em "pílulas" de vidro */
  .chip {
    @apply inline-flex items-center gap-2.5 rounded-full border border-white bg-white/85 px-4 py-2.5 text-sm text-ink
           transition-colors duration-300 hover:border-marca;
    -webkit-backdrop-filter: blur(10px);
    backdrop-filter: blur(10px);
  }

  .chip__rotulo {
    @apply text-[0.6875rem] font-medium tracking-[0.14em] text-marca-forte uppercase;
  }

  /* ---- Acordeão de dúvidas ----
     Abre/fecha com animação de altura (grid-template-rows 0fr → 1fr).
     Sem JS, todas as respostas ficam visíveis. */
  .faq {
    margin: 0;
    padding: 0;
    list-style: none;
    border-top: 1px solid var(--color-surface-2);
  }

  .faq-item {
    border-bottom: 1px solid var(--color-surface-2);
    transition: opacity 0.7s var(--ease-soft), transform 0.8s var(--ease-soft);
  }

  .faq-item__botao {
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;
    padding-block: 1.5rem;
    text-align: left;
    font-size: clamp(1.4375rem, 1.35rem + 0.4vw, 1.6875rem);
    line-height: 1.2;
    letter-spacing: -0.015em;
    color: var(--color-ink);
    transition: color 0.3s var(--ease-soft);
  }

  .faq-item__botao:hover,
  .faq-item.is-aberto .faq-item__botao {
    color: var(--color-marca-forte);
  }

  /* "+" que gira e vira "×" */
  .faq-item__icone {
    position: relative;
    width: 2.5rem;
    height: 2.5rem;
    flex-shrink: 0;
    border: 1px solid var(--color-surface-2);
    border-radius: 999px;
    color: var(--color-ink);
    transition:
      background-color 0.4s var(--ease-soft),
      border-color 0.4s var(--ease-soft),
      transform 0.5s var(--ease-soft);
  }

  .faq-item__icone::before,
  .faq-item__icone::after {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0.875rem;
    height: 1.5px;
    margin: -0.75px 0 0 -0.4375rem;
    border-radius: 2px;
    background-color: currentColor;
  }

  .faq-item__icone::after { transform: rotate(90deg); }

  .faq-item__botao:hover .faq-item__icone {
    border-color: var(--color-marca);
  }

  .faq-item.is-aberto .faq-item__icone {
    border-color: transparent;
    background-color: var(--color-marca-botao);
    color: #FFFFFF;
    transform: rotate(135deg);
  }

  .faq-item__painel {
    display: grid;
    grid-template-rows: 1fr;
  }

  .faq-item__conteudo {
    min-height: 0;
    overflow: hidden;
  }

  .faq-item__conteudo p {
    max-width: 40rem;
    padding: 0 3.5rem 1.75rem 0;
    font-size: 1rem;
    line-height: 1.7;
    color: var(--color-muted);
  }

  .js .faq-item__painel {
    grid-template-rows: 0fr;
    visibility: hidden;
    transition: grid-template-rows 0.55s var(--ease-soft), visibility 0s linear 0.55s;
  }

  .js .faq-item.is-aberto .faq-item__painel {
    grid-template-rows: 1fr;
    visibility: visible;
    transition: grid-template-rows 0.55s var(--ease-soft), visibility 0s;
  }

  .js .faq-item__conteudo p {
    opacity: 0;
    transform: translateY(-0.5rem);
    transition: opacity 0.4s ease, transform 0.5s var(--ease-soft);
  }

  .js .faq-item.is-aberto .faq-item__conteudo p {
    opacity: 1;
    transform: none;
    transition-delay: 0.12s;
  }

  /* Entrada em sequência ao rolar até a lista */
  .faq > li:nth-of-type(2) { --atraso: 60ms; }
  .faq > li:nth-of-type(3) { --atraso: 120ms; }
  .faq > li:nth-of-type(4) { --atraso: 180ms; }
  .faq > li:nth-of-type(5) { --atraso: 240ms; }
  .faq > li:nth-of-type(6) { --atraso: 300ms; }
  .faq > li:nth-of-type(n+7) { --atraso: 360ms; }

  .js .faq[data-anima] .faq-item {
    opacity: 0;
    transform: translateY(calc(var(--dir, 1) * 1rem));
    transition-delay: var(--atraso, 0ms);
  }

  .js .faq[data-anima].is-visible .faq-item {
    opacity: 1;
    transform: none;
  }

  /* Variante clara do botão (sobre fundo escuro) */
  .btn-flow--claro {
    background-color: #FFFFFF;
    color: var(--color-ink);
  }

  /* Variante escura do botão: o círculo branco cresce */
  .btn-flow--escuro {
    --btn-circulo: #FFFFFF;
    --btn-seta: var(--color-ink);
    --btn-texto-hover: var(--color-ink);
    background-color: var(--color-ink);
    color: #FFFFFF;
  }

  /* ---- CTA final ---- */
  .cta {
    background:
      var(--linho),
      var(--ondas) 50% 45% / 84rem no-repeat,
      radial-gradient(90% 120% at 100% 0%, rgb(200 120 96 / 0.55), transparent 60%),
      radial-gradient(80% 100% at 0% 100%, rgb(67 23 26 / 0.55), transparent 60%),
      linear-gradient(135deg, #7A2B2D 0%, #6B2528 55%, #5B1F22 100%);
  }

  .cta__psi {
    position: absolute;
    z-index: -1;
    width: clamp(7rem, 4rem + 14vw, 17rem);
    height: auto;
    fill: rgb(255 255 255 / 0.1);
    stroke: rgb(255 255 255 / 0.45);
    stroke-width: 9;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 1;
    stroke-dashoffset: 0;
  }

  .cta__psi--1 { left: -1.5rem; bottom: -2rem; transform: rotate(-12deg); }
  .cta__psi--2 { top: -2.5rem; right: -1.5rem; transform: rotate(14deg); }

  @media (max-width: 47.99rem) {
    .cta__psi--1 { left: -2.5rem; bottom: -3rem; }
    .cta__psi--2 { top: -3rem; right: -2.5rem; }
  }

  /* Os Ψ se desenham quando o bloco entra na tela; depois flutuam devagar */
  .js .cta[data-anima] .cta__psi {
    stroke-dashoffset: 1;
    fill-opacity: 0;
    transition: stroke-dashoffset 2.8s var(--ease-soft) 0.2s, fill-opacity 1.2s ease 1.6s;
  }

  .js .cta[data-anima].is-visible .cta__psi { stroke-dashoffset: 0; fill-opacity: 1; }

  .cta__psi--1 { animation: cta-flutua-1 9s ease-in-out infinite alternate; }
  .cta__psi--2 { animation: cta-flutua-2 11s ease-in-out infinite alternate; }

  @keyframes cta-flutua-1 {
    to { transform: rotate(-4deg) translateY(-1rem); }
  }

  @keyframes cta-flutua-2 {
    to { transform: rotate(6deg) translateY(1rem); }
  }

  .js .cta[data-anima] .cta__entra {
    opacity: 0;
    transform: translateY(calc(var(--dir, 1) * 1.25rem));
    transition:
      opacity 0.8s ease var(--atraso, 0ms),
      transform 0.9s var(--ease-soft) var(--atraso, 0ms);
  }

  .js .cta[data-anima].is-visible .cta__entra {
    opacity: 1;
    transform: none;
  }

  /* ---- Rodapé ---- */
  .rodape { background: linear-gradient(rgb(48 17 19 / 0.5), rgb(48 17 19 / 0.5)), var(--linho), var(--ondas) calc(100% + 30rem) 40% / 72rem no-repeat, var(--color-dark); }

  .rodape__titulo {
    font-size: 0.6875rem;
    font-weight: 500;
    letter-spacing: 0.16em;
    color: var(--color-marca-claro);
    text-transform: uppercase;
  }

  .rodape__link {
    position: relative;
    color: var(--color-on-dark-muted);
    text-decoration: none;
    transition: color 0.3s var(--ease-soft);
  }

  .rodape__link::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: -2px;
    height: 1px;
    background-color: currentColor;
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.45s var(--ease-soft);
  }

  .rodape__link:hover {
    color: #FFFFFF;
  }

  .rodape__link:hover::after {
    transform: scaleX(1);
    transform-origin: left;
  }

  /* Ícones das redes: círculo que enche de cor no hover */
  .rede {
    display: grid;
    place-items: center;
    width: 2.75rem;
    height: 2.75rem;
    border: 1px solid rgb(255 255 255 / 0.16);
    border-radius: 999px;
    color: #FFFFFF;
    transition:
      background-color 0.35s var(--ease-soft),
      border-color 0.35s var(--ease-soft),
      color 0.35s var(--ease-soft),
      transform 0.45s var(--ease-soft);
  }

  .rede svg { width: 1.125rem; height: 1.125rem; }

  .rede:hover {
    border-color: transparent;
    background-color: var(--color-marca);
    color: #FFFFFF;
    transform: translateY(-3px);
  }

  /* ---- Página de política de privacidade ---- */
  .politica h2 {
    margin-bottom: 0.75rem;
    font-size: 1.375rem;
    line-height: 1.3;
    letter-spacing: -0.02em;
    color: var(--color-ink);
  }

  .politica p + p { margin-top: 0.75rem; }

  .politica strong { font-weight: 500; color: var(--color-ink); }

  .link {
    color: var(--color-marca-forte);
    text-decoration: underline;
    text-underline-offset: 0.2em;
  }

  /* ---- Selo giratório (Sobre mim): texto circular em volta do Ψ ---- */
  .selo {
    border-radius: 999px;
    filter: drop-shadow(0 14px 24px rgb(51 32 27 / 0.16));
  }

  .selo__texto {
    transform-box: view-box;
    transform-origin: 50% 50%;
    animation: selo-gira 30s linear infinite;
  }

  @keyframes selo-gira {
    to { transform: rotate(360deg); }
  }

  /* ---- Revelação suave de blocos ao rolar (.revela + data-anima) ---- */
  .js .revela[data-anima] {
    opacity: 0;
    transform: translateY(calc(var(--dir, 1) * 1.5rem));
    transition:
      opacity 0.9s ease var(--atraso, 0ms),
      transform 1s var(--ease-soft) var(--atraso, 0ms);
  }

  .js .revela[data-anima].is-visible {
    opacity: 1;
    transform: none;
  }

  /* ---- Botão flutuante de WhatsApp ----
     Surge (escala + fade) depois da primeira dobra; no hover desliza um
     rótulo "Fale comigo"; um anel pulsa de tempos em tempos. */
  .wpp-flutuante {
    position: fixed;
    right: max(1rem, env(safe-area-inset-right));
    bottom: max(1rem, env(safe-area-inset-bottom));
    z-index: 45;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    text-decoration: none;
    opacity: 0;
    visibility: hidden;
    transform: translateY(1rem) scale(0.85);
    transition:
      opacity 0.5s var(--ease-soft),
      transform 0.6s var(--ease-soft),
      visibility 0s linear 0.6s;
  }

  @media (min-width: 48rem) {
    .wpp-flutuante { right: 1.5rem; bottom: 1.5rem; }
  }

  .wpp-flutuante.is-visivel {
    opacity: 1;
    visibility: visible;
    transform: none;
    transition:
      opacity 0.5s var(--ease-soft),
      transform 0.6s var(--ease-soft),
      visibility 0s;
  }

  /* Some com o menu mobile aberto */
  html.is-menu-open .wpp-flutuante {
    opacity: 0;
    visibility: hidden;
  }

  .wpp-flutuante__icone {
    position: relative;
    display: grid;
    place-items: center;
    width: 3.5rem;
    height: 3.5rem;
    border-radius: 999px;
    background-color: var(--color-marca-forte);
    color: #FFFFFF;
    box-shadow: 0 14px 30px -10px rgb(91 31 34 / 0.6);
    transition: transform 0.45s var(--ease-soft), background-color 0.3s ease;
  }

  .wpp-flutuante__icone svg { width: 1.6rem; height: 1.6rem; }

  .wpp-flutuante__icone::after {
    content: "";
    position: absolute;
    inset: 0;
    border: 2px solid var(--color-marca-forte);
    border-radius: 999px;
    opacity: 0;
    animation: wpp-pulso 3.2s ease-out 2s infinite;
  }

  @keyframes wpp-pulso {
    0%   { transform: scale(1); opacity: 0.6; }
    60%, 100% { transform: scale(1.6); opacity: 0; }
  }

  .wpp-flutuante__rotulo {
    padding: 0.55rem 1rem;
    border-radius: 999px;
    background-color: #FFFFFF;
    color: var(--color-ink);
    font-size: 0.875rem;
    font-weight: 500;
    white-space: nowrap;
    box-shadow: 0 10px 24px -12px rgb(51 32 27 / 0.35);
    opacity: 0;
    transform: translateX(0.75rem);
    transition: opacity 0.35s var(--ease-soft), transform 0.45s var(--ease-soft);
    pointer-events: none;
  }

  .wpp-flutuante:hover .wpp-flutuante__icone,
  .wpp-flutuante:focus-visible .wpp-flutuante__icone {
    transform: scale(1.08) rotate(-8deg);
    background-color: var(--color-marca-forte);
  }

  .wpp-flutuante:hover .wpp-flutuante__rotulo,
  .wpp-flutuante:focus-visible .wpp-flutuante__rotulo {
    opacity: 1;
    transform: none;
  }

  /* ==== HERO ====
     Celular/tablet: retrato em tela cheia, com título no alto e texto + botão
     na base. Desktop (≥1100px): duas colunas. */
  .hero {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    color: #FFFFFF;
    background: var(--linho), #4C1B1D;          /* cor do alto da foto */
  }

  .hero__texto {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 5.75rem 1.5rem 2.75rem;
  }

  .hero__titulo {
    margin-inline: auto;
    max-width: 24rem;
    font-size: clamp(2.125rem, 10.9vw, 4.25rem);
    line-height: 1.06;
    text-align: center;
  }

  .hero__sub { font-size: 1rem; line-height: 1.6; text-align: center; text-wrap: balance; }

  .hero__acoes {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    margin-top: 1.75rem;
  }

  /* Celular e tablet: o título reserva a altura da 1ª tela, a foto aparece
     inteira entre ele e o botão, e o texto vem logo abaixo do botão */
  @media (max-width: 68.74rem) {
    .hero__titulo { min-height: max(26.5rem, calc(100svh - 5.75rem - 3.75rem - 1.25rem)); }
    .hero__base, .hero__acoes { display: contents; }
    .hero__acoes > * { animation: sobe 0.9s 0.8s var(--ease-soft) both; }
    .hero__acoes > .btn-flow { order: 1; max-width: 28rem; }
    .hero__sub { order: 2; max-width: 30rem; margin-top: 2rem; }
    .hero__acoes > .link-draw { order: 3; margin-top: 1.25rem; }
  }

  .hero__midia,
  .hero__quadro { position: absolute; inset: 0; }

  .hero__foto {
    position: absolute;
    top: 11.75rem;
    left: 50%;
    width: max(100%, 52svh);
    max-width: none;
    height: auto;
    margin-left: calc(max(100%, 52svh) / -2);
    -webkit-mask-image: linear-gradient(to bottom, transparent, #000 7%, #000 80%, transparent 99%);
    mask-image: linear-gradient(to bottom, transparent, #000 7%, #000 80%, transparent 99%);
  }

  /* Véu escuro na base: garante a leitura do texto sobre a foto */
  .hero__quadro::after {
    content: "";
    position: absolute;
    inset: auto 0 0;
    height: 22rem;
    background: linear-gradient(to bottom, rgb(48 17 19 / 0), rgb(48 17 19 / 0.82) 55%, #301113);
  }

  @media (max-width: 68.74rem) {
    .hero .link-draw { color: #FFFFFF; }
    .hero .btn-flow {
      width: 100%;
      min-height: 3.75rem;
      justify-content: space-between;
      background-color: #FFFFFF;
      color: var(--color-ink);
      font-size: 1.0625rem;
    }
    .hero .riscado__traco { color: var(--color-marca-claro); stroke-width: 2; }
    html:not(.is-menu-open) .topo:not(.is-floating) :is(.marca, .marca__apoio) { color: #FFFFFF; }
    html:not(.is-menu-open) .topo:not(.is-floating) .marca__apoio { border-left-color: rgb(255 255 255 / 0.4); }
  }

  @media (min-width: 48rem) and (max-width: 68.74rem) {
    .hero__titulo { max-width: 34rem; }
  }

  @media (min-width: 68.75rem) {
    .hero { overflow: visible; color: var(--color-ink); background: none; }
    .hero__grade {
      display: grid;
      grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
      align-items: center;
      gap: clamp(3rem, 5vw, 5rem);
      max-width: 82rem;
      min-height: calc(100svh - 4rem);
      margin-inline: auto;
      padding: 7rem 2.5rem 3rem;
    }
    .hero__texto { display: block; min-height: 0; padding: 0; }
    .hero__sub { text-align: left; }
    .hero__titulo { margin: 0; max-width: 16ch; line-height: 1.04; font-size: var(--text-display); text-align: left; }
    .hero__base { max-width: none; margin: 2rem 0 0; }
    .hero__sub { max-width: 34rem; font-size: 1.25rem; line-height: 1.6; color: var(--color-muted); }
    .hero__acoes { flex-direction: row; gap: 2rem; margin-top: 2.5rem; }
    .hero__midia { position: relative; inset: auto; width: 100%; max-width: 30rem; margin-left: auto; }
    .hero__quadro {
      position: relative;
      aspect-ratio: 4 / 5;
      max-height: calc(100svh - 11rem);
      width: 100%;
      overflow: hidden;
      border-radius: 15rem 15rem 2rem 2rem; /* janela em arco */
      background-color: var(--color-marca);
    }
    .hero__quadro::after { content: none; }
    .hero__foto {
      inset: 0 0 auto;
      width: 100%;
      margin: 0;
      -webkit-mask-image: none;
      mask-image: none;
    }
  }

  /* Trecho circulado "à mão" */
  .riscado { position: relative; display: inline-block; margin-inline: 0.12em; white-space: nowrap; }
  .riscado__traco {
    position: absolute;
    inset: -8% -6% -12%;
    width: 112%;
    height: 120%;
    overflow: visible;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-dasharray: 1;
    pointer-events: none;
  }
  @media (min-width: 68.75rem) { .riscado { color: var(--color-marca-texto); } }

  /* Entrada da primeira dobra */
  .js .riscado__traco { animation: traco-desenha 1.6s 1.1s var(--ease-soft) both; }
  .js .hero__foto { animation: foto-chega 1.8s var(--ease-soft) both; }
  .js .hero__sub { animation: sobe 0.9s 0.65s var(--ease-soft) both; }
  .js .hero__acoes { animation: sobe 0.9s 0.8s var(--ease-soft) both; }
  .js .modal-card { animation: sobe 0.9s 1s var(--ease-soft) both, flutua 7s 2s ease-in-out infinite alternate; }

  @media (min-width: 68.75rem) {
    .js .hero__quadro { animation: cortina-abre 1.4s 0.1s var(--ease-soft) both; }
  }

  @keyframes traco-desenha { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
  @keyframes foto-chega { from { opacity: 0; scale: 1.12; } }
  @keyframes sobe { from { opacity: 0; transform: translateY(1.5rem); } }
  @keyframes flutua { to { translate: 0 -0.75rem; } }
  @keyframes cortina-abre { from { clip-path: inset(100% 0 0 0 round 15rem 15rem 2rem 2rem); } to { clip-path: inset(0 0 0 0 round 15rem 15rem 2rem 2rem); } }

  /* ---- Barra fina de progresso da leitura ---- */
  .topo__progresso {
    position: absolute;
    inset: 0 0 auto;
    height: 3px;
    background-color: var(--color-marca);
    transform: scaleX(var(--lido, 0));
    transform-origin: left;
  }

  /* ---- Títulos: as palavras sobem uma a uma (o JS divide o texto) ---- */
  .palavra {
    display: inline-block;
    transition:
      opacity 0.7s ease calc(var(--n) * 70ms),
      transform 0.9s var(--ease-soft) calc(var(--n) * 70ms);
  }

  .js [data-anima]:not(.is-visible) .palavra {
    opacity: 0;
    transform: translateY(0.55em) rotate(4deg);
    transition-duration: 0s;
    transition-delay: 0s;
  }

  .hero__titulo .palavra { animation: palavra-sobe 1s var(--ease-soft) calc(0.15s + var(--n) * 90ms) both; }
  @keyframes palavra-sobe { from { opacity: 0; transform: translateY(0.6em) rotate(4deg); } }

  /* Até o JS dividir o título ele fica oculto; se o JS falhar, aparece sozinho */
  .js .hero__titulo:not(.is-dividido) { animation: aparece 0.01s 1.5s both; }
  @keyframes aparece { from { opacity: 0; } }

  /* ---- Fotos que se abrem de baixo para cima ---- */
  .js [data-anima] .cortina {
    clip-path: inset(100% 0 0 0 round 1.75rem);
    transition: clip-path 1.3s var(--ease-soft) var(--atraso, 0ms);
  }
  .js [data-anima].is-visible .cortina { clip-path: inset(0 0 0 0 round 1.75rem); }

  /* Profundidade: o JS atualiza --py conforme a rolagem */
  [data-parallax] { translate: 0 var(--py, 0px); }

  /* ---- Sobre mim: duas fotos sobrepostas ---- */
  .duo { padding-bottom: 3.5rem; }
  .duo__maior {
    position: relative;
    width: 86%;
    aspect-ratio: 4 / 5;
    margin-left: auto;
    overflow: hidden;
    border-radius: 1.75rem;
    background-color: var(--color-marca);
  }
  .duo__menor {
    --atraso: 250ms;
    position: absolute;
    bottom: 0;
    left: 0;
    width: 42%;
    aspect-ratio: 4 / 5;
    overflow: hidden;
    border: 6px solid var(--color-bg);
    border-radius: 1.75rem;
    background-color: var(--color-marca);
  }
  .duo__img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .js [data-anima] .duo__img { scale: 1.2; transform-origin: 50% 20%; transition: scale 1.8s var(--ease-soft) var(--atraso, 0ms); }
  .js [data-anima].is-visible .duo__img { scale: 1; }

  /* ---- Três cards pequenos: abordagem, público e formação ---- */
  .mini-cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.625rem; }
  .mini-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1.125rem 0.5rem 1.25rem;
    border-radius: 1.25rem;
    background-color: #FFFFFF;
    box-shadow: 0 14px 30px -22px rgb(53 20 15 / 0.45), inset 0 0 0 1px var(--color-surface-2);
    text-align: center;
  }
  .mini-card .info-icone__circulo { width: 2.75rem; height: 2.75rem; }
  .mini-card .info-icone__circulo svg { width: 1.375rem; height: 1.375rem; }
  .mini-card__rotulo { margin-top: 0.75rem; font-family: var(--font-serif); font-size: 1.125rem; font-style: italic; line-height: 1.1; color: var(--color-marca-forte); }
  .mini-card__valor { margin-top: 0.4rem; font-size: 0.8125rem; line-height: 1.4; text-wrap: balance; }
  .js [data-anima] .mini-card { opacity: 0; translate: 0 1.5rem; transition: opacity 0.8s ease var(--atraso, 0ms), translate 0.9s var(--ease-soft) var(--atraso, 0ms); }
  .js [data-anima].is-visible .mini-card { opacity: 1; translate: 0 0; }
  @media (min-width: 48rem) {
    .mini-cards { gap: 1rem; }
    .mini-card { padding: 1.5rem 1rem; }
    .mini-card__rotulo { font-size: 1.25rem; }
    .mini-card__valor { font-size: 0.9375rem; }
  }

  /* ---- Texto que acende palavra por palavra com a rolagem ---- */
  [data-acende] .palavra-luz { opacity: 0.3; transition: opacity 0.4s ease; }
  [data-acende] .palavra-luz.is-acesa { opacity: 1; }

  /* ==== MINHA ABORDAGEM: órbita ==== */
  .abordagem {
    overflow: clip;
    background:
      radial-gradient(70rem 34rem at 78% 0%, rgb(255 190 150 / 0.13), transparent 70%),
      linear-gradient(to bottom, transparent 55%, rgb(48 17 19 / 0.28)),
      var(--linho),
      var(--ondas) calc(100% + 30rem) -34rem / 72rem no-repeat,
      var(--ondas) -38rem calc(100% + 34rem) / 72rem no-repeat,
      var(--color-marca);
  }

  .abordagem__corpo { margin-top: 1.5rem; }

  /* No celular a órbita fica presa no alto e os cartões passam por baixo */
  .orbita {
    position: sticky;
    top: 0.5rem;
    z-index: 2;
    margin-bottom: 14rem; /* solta a órbita antes de cobrir o último cartão */
    padding-block: 0.75rem 1.25rem;
  }
  /* Fundo da órbita: mesma pintura, de ponta a ponta do painel, sumindo embaixo */
  .orbita::before {
    content: "";
    position: absolute;
    inset: -1rem -50vw 0;
    z-index: -1;
    background: var(--linho), var(--color-marca);
    -webkit-mask-image: linear-gradient(to bottom, transparent, #000 8%, #000 86%, transparent);
    mask-image: linear-gradient(to bottom, transparent, #000 8%, #000 86%, transparent);
  }

  .orbita__svg { display: block; width: min(68vw, 34svh, 22rem); margin-inline: auto; overflow: visible; }

  .orbita__linha {
    fill: none;
    stroke: rgb(255 255 255 / 0.35);
    stroke-width: 1;
    transition: stroke 0.6s ease, stroke-width 0.6s var(--ease-soft);
  }

  .orbita__texto {
    fill: #FFFFFF;
    font-size: 16px;
    font-weight: 500;
    dominant-baseline: central;
    opacity: 0.85;
    transition: opacity 0.6s ease;
  }

  /* Os nomes balançam (nunca ficam de cabeça para baixo); os pontos orbitam */
  .orbita__balanco { transform-origin: 200px 200px; animation: orbita-balanca 14s ease-in-out infinite alternate; }
  .orbita__balanco--2 { animation-duration: 19s; animation-direction: alternate-reverse; }
  .orbita__balanco--3 { animation-duration: 24s; }
  @keyframes orbita-balanca { from { transform: rotate(-38deg); } to { transform: rotate(38deg); } }

  .orbita__planeta {
    fill: var(--color-marca-claro);
    transition: fill 0.6s ease, r 0.6s var(--ease-soft);
  }

  .orbita__giro { transform-origin: 200px 200px; animation: selo-gira 40s linear infinite; }
  .orbita__giro--2 { animation-duration: 60s; animation-direction: reverse; }
  .orbita__giro--3 { animation-duration: 85s; }

  .orbita__centro { transform-origin: 200px 200px; }
  .orbita__nucleo { fill: var(--color-bg); }
  .orbita__voce { fill: var(--color-ink); font-family: var(--font-serif); font-size: 30px; font-style: italic; }
  .orbita__halo {
    fill: none;
    stroke: #FFFFFF;
    transform-origin: 200px 200px;
    opacity: 0;
  }

  .is-ativo .orbita__linha { stroke: #FFFFFF; stroke-width: 2.5; }
  .is-ativo .orbita__texto { opacity: 1; }
  .is-ativo .orbita__planeta { fill: #FFFFFF; r: 11px; }
  .is-ativo > .orbita__halo { animation: pulso 2.4s ease-out infinite; }

  .orbita-cartoes {
    display: grid;
    gap: 1rem;
    margin: -13.5rem 0 0;
    padding: 0;
    list-style: none;
  }

  .orbita-cartao {
    padding: 1.5rem;
    border: 1px solid rgb(255 255 255 / 0.35);
    border-radius: 1.5rem;
    cursor: default;
    transition:
      background-color 0.5s var(--ease-soft),
      color 0.5s var(--ease-soft),
      transform 0.7s var(--ease-soft);
  }

  .orbita-cartao h3 { font-size: 2rem; font-style: italic; line-height: 1.1; }
  .orbita-cartao p { margin-top: 0.6rem; font-size: 1.0625rem; line-height: 1.55; }

  .orbita-cartao.is-ativo {
    background-color: var(--color-bg);
    color: var(--color-ink);
  }

  @media (min-width: 48rem) {
    .orbita-cartao { padding: 2rem; }
  }

  @media (min-width: 68.75rem) {
    .abordagem__corpo {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 5rem;
      margin-top: 4rem;
    }
    .orbita::before { content: none; }
    .orbita { top: max(5.5rem, calc(50svh - 15rem)); align-self: start; margin: 0; padding: 0; background: none; }
    .orbita__svg { width: min(100%, 31rem, calc(100svh - 8rem)); }
    .orbita-cartoes { gap: 1.5rem; margin: 0; }
    .orbita-cartao { padding: 2.25rem 2.5rem; }
    .orbita-cartao.is-ativo { transform: translateX(-1.25rem); }
  }

  /* ---- Ondas da chamada final ---- */
  .ondas { position: absolute; inset: auto 0 0; z-index: -1; height: clamp(5rem, 12vw, 10rem); overflow: hidden; }
  .ondas__onda { position: absolute; bottom: 0; left: 0; width: 200%; height: 100%; fill: rgb(255 255 255 / 0.1); }
  .ondas__onda--1 { animation: onda-corre 16s linear infinite; }
  .ondas__onda--2 { height: 70%; animation: onda-corre 24s linear infinite reverse; }
  @keyframes onda-corre { to { transform: translateX(-50%); } }

  /* ---- Botões: atração leve ao mouse (valores vêm do JS) ---- */
  .btn-flow { translate: var(--ix, 0) var(--iy, 0); transition: translate 0.5s var(--ease-soft); }

  /* Linha da dúvida desliza de leve no hover */
  .faq-item__pergunta { transition: transform 0.5s var(--ease-soft); }
  .faq-item__botao:hover .faq-item__pergunta { transform: translateX(0.5rem); }

  /* Sem JavaScript: sem hambúrguer, botão de agendar sempre visível */
  .no-js [data-nav-toggle] { display: none; }
  .no-js .header-cta { display: inline-flex; }

  /* Pular para o conteúdo */
  .skip-link {
    @apply absolute top-4 left-4 z-[100] -translate-y-[200%] rounded-full bg-marca-forte px-5 py-3 font-medium text-white
           no-underline transition-transform focus:translate-y-0;
  }
}

/* --------------------------------------------------------------------------
   MOVIMENTO REDUZIDO
   -------------------------------------------------------------------------- */
/* Com "movimento reduzido" ativo no sistema (ex.: Windows › Acessibilidade ›
   Efeitos visuais › Efeitos de animação desligado), cortamos movimentos
   grandes ou contínuos, mas mantemos as microinterações curtas de hover
   (onda subindo, sublinhado), que não causam desconforto. */
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }

  /* Sem animações em loop (a crista da onda fica parada) */
  *, *::before, *::after {
    animation: none !important;
    scroll-behavior: auto !important;
  }

  /* A barra do topo mantém a transição para a pílula flutuante e o painel
     mobile mantém a abertura em círculo (respostas à própria rolagem/toque). */

  /* A faixa continua, mas bem mais lenta (e com botão de pausar) */
  .faixa__trilha {
    animation: faixa-corre 140s linear infinite !important;
  }

  /* A órbita continua, bem devagar */
  .orbita__giro { animation: selo-gira 180s linear infinite !important; }

  /* O selo gira, mas bem devagar */
  .selo__texto {
    animation: selo-gira 90s linear infinite !important;
  }

  /* Fundo do painel "Atendimento": bem mais lento */
  .painel__luz span {
    animation: luz-flutua 50s ease-in-out infinite alternate !important;
  }

  .painel__psi {
    animation: psi-gira 240s linear infinite !important;
  }
}
```

### `js/dados.js`

Conteúdo editável + valores derivados (`SITE.auto`) e schema.org. Reescreva os dados para cada cliente.

```js
/* ==========================================================================
   DADOS DO SITE: edite SÓ este arquivo, salve e recarregue a página.
   --------------------------------------------------------------------------
   • Textos entre aspas: "assim". Para deixar vazio: "".
   • Campo vazio = o bloco correspondente some do site (ex.: sem Instagram,
     o ícone do Instagram não aparece).
   • Não apague as vírgulas no fim das linhas.
   • Antes de publicar, rode: npm run build  (grava os dados no HTML final)
   ========================================================================== */

window.DADOS = {

  profissional: {
    nomeCompleto: "Ana Paula Ferreira",
    nomeDivulgacao: "",            // ex.: "Ana Paula Ferreira". Vazio = usa o nome completo
    profissao: "Psicóloga",
    crpNumero: "",                 // ex.: "12/12345"
    crpRegiao: "",                 // ex.: "12ª Região"
    abordagem: "Psicologia Histórico-Cultural",
    publico: "Adolescentes e adultos",
    graduacao: "Psicologia",
    instituicao: "IELUSC",
    anoFormacao: "2026",
    cursos: [                      // outros cursos/especializações (aparecem na seção "Sobre mim")
      // "Especialização em ..., Instituição (ano)",
    ],
  },

  atendimento: {
    modalidade: "ambos",           // "online" | "presencial" | "ambos"
    cidadesPresencial: ["Joinville", "Itapoá"],
    estado: "SC",
    abrangenciaOnline: "Todo o Brasil",
    bairro: "",
    endereco: "",                  // rua e número (se quiser mostrar)
    cep: "",
    duracaoSessao: "60",             // ex.: "50 minutos"
    frequencia: "",                // ex.: "Semanal"
    horarios: "",                  // ex.: "Segunda a sexta, das 8h às 20h"
    mostrarValores: false,         // true = mostra o valor abaixo
    valor: "",                     // ex.: "R$ 200 por sessão"
    convenios: "",                 // ex.: "Emito recibo para reembolso"
  },

  contato: {
    whatsapp: "",                  // só números, com DDI e DDD. Ex.: "5547999998888"
    whatsappMensagem: "Olá! Vim pelo site e gostaria de agendar uma conversa.",
    email: "",
    instagram: "",                 // só o usuário, sem @. Ex.: "anapaulaferreira.psi"
    linkAgenda: "",                // opcional (Calendly, Google Agenda...)
    botaoAgendar: "Agendar primeira conversa", // texto de todos os botões de agendamento
  },

  // Primeira dobra do site.
  hero: {
    tituloDestaque: "Um espaço seguro",     // 1ª linha, em itálico serifado
    tituloAntes: "para ",                   // 2ª parte: texto normal (mantenha o espaço no fim)
    tituloCor: "cuidar de você",            // trecho em destaque, circulado à mão
    tituloDepois: " no seu tempo",          // continuação após o trecho em destaque
    subtitulo: "Psicoterapia com escuta acolhedora, ética e sigilosa. Atendimento presencial em Joinville e Itapoá e online para todo o Brasil.",
    linkSecundario: "Conheça minha abordagem", // link de texto junto do botão (leva para "Minha abordagem")
    fotoAlt: "Ana Paula Ferreira, psicóloga, de braços cruzados, com olhar sereno para o lado, em retrato com fundo vinho",
  },

  // Faixa animada abaixo da primeira dobra (separada pelo símbolo Ψ).
  // Adicione, remova ou reordene à vontade.
  faixa: {
    itens: [
      "Escuta acolhedora",
      "Ética e sigilo",
      "Psicoterapia",
      "Presencial em Joinville e Itapoá",
      "Online para todo o Brasil",
      "No seu tempo",
    ],
  },

  // Seção "Sobre mim". RASCUNHO dos textos, feito só com os dados informados:
  // revise e ajuste com as palavras da Ana Paula.
  sobre: {
    rotulo: "Sobre mim",
    tituloDestaque: "Prazer,",                 // em itálico serifado
    titulo: "eu sou a Ana Paula",
    paragrafos: [
      "Sou psicóloga formada pelo IELUSC, em Joinville, e atendo adolescentes e adultos, presencialmente em Joinville e Itapoá e online para todo o Brasil.",
      "Meu trabalho segue a Psicologia Histórico-Cultural, que compreende cada pessoa a partir da sua história, das suas relações e do contexto em que vive. Na terapia, olhamos juntos para o que você sente sem separar isso da vida que você leva.",
      "Aqui você encontra um espaço de escuta atenta, ética e sem julgamentos, para falar com calma, no seu tempo.",
    ],
    fotoAlt: "Ana Paula Ferreira, psicóloga, sorrindo, com a mão no bolso, em retrato com fundo vinho",
  },

  // Seção "Minha abordagem". RASCUNHO dos textos: revise com a Ana Paula.
  // São sempre 4 itens: o 1º é o centro da órbita; os outros, os três anéis
  // (de dentro para fora). O título aparece no anel e no cartão.
  abordagem: {
    rotulo: "Minha abordagem",
    tituloDestaque: "Ninguém se entende",     // em itálico serifado
    titulo: "fora da própria história",
    texto: "Trabalho com a Psicologia Histórico-Cultural, que tem origem nos estudos de Vigotski. Ela não olha só para o sintoma: busca compreender como o que você sente se formou na vida que você vive.",
    itens: [
      {
        titulo: "Você",
        texto: "O ponto de partida é o que você sente e pensa hoje, dito com as suas palavras e no seu ritmo.",
      },
      {
        titulo: "Suas relações",
        texto: "Família, amizades, amores, colegas. É na convivência que aprendemos a sentir, a falar e a nos enxergar.",
      },
      {
        titulo: "Seu contexto",
        texto: "Trabalho, estudos, cidade, cultura. As condições em que você vive também fazem parte do que você sente.",
      },
      {
        titulo: "Sua história",
        texto: "O que você viveu ajuda a entender o agora. E, como a história continua, há espaço para construir novos sentidos.",
      },
    ],
  },

  // Seção "Como funciona" (passo a passo). RASCUNHO dos textos: revise.
  // Ícones disponíveis para os passos: "mensagem", "encontro", "continuidade"
  // imagem: nome base de uma foto otimizada em assets/img (ex.: "hero" usa
  //         hero-800.webp etc.). Para usar fotos novas, coloque em
  //         fotos-cliente/ e rode: npm run imagens
  // foco:   enquadramento da foto ("horizontal vertical", ex.: "50% 20%")
  // Duração, frequência, valor e reembolso vêm do bloco "atendimento" acima
  // e só aparecem quando preenchidos.
  processo: {
    rotulo: "Atendimento",
    tituloDestaque: "Como funciona",          // em itálico serifado
    titulo: "o atendimento",
    passos: [
      {
        icone: "mensagem",
        imagem: "primeiro-contato",
        foco: "50% 48%",
        imagemAlt: "Pessoa de suéter aconchegante segurando o celular para enviar uma mensagem",
        titulo: "Primeiro contato",
        texto: "Você me chama pelo WhatsApp. Respondo suas dúvidas e combinamos juntos o melhor dia e horário.",
      },
      {
        icone: "encontro",
        imagem: "sessao",
        foco: "50% 40%",
        imagemAlt: "Psicóloga com caderno de anotações escutando uma pessoa durante a sessão",
        titulo: "Primeira sessão",
        texto: "Um encontro para nos conhecermos: você conta o que te trouxe até aqui, no seu ritmo, e eu explico como funciona o processo terapêutico.",
      },
      {
        icone: "continuidade",
        imagem: "continuidade",
        foco: "45% 55%",
        imagemAlt: "Dente-de-leão com sementes levadas pelo vento",
        titulo: "Continuidade",
        texto: "Seguimos com encontros regulares, num ritmo combinado entre nós. O processo é construído em conjunto e respeita o seu tempo.",
      },
    ],
  },

  // Seção "Dúvidas" (FAQ em acordeão). RASCUNHO das respostas: revise.
  // Cada item: { pergunta, resposta }. A ordem aqui é a ordem no site.
  duvidas: {
    rotulo: "Dúvidas",
    tituloDestaque: "Perguntas",              // em itálico serifado
    titulo: "frequentes",
    texto: "Reuni aqui algumas dúvidas comuns de quem está pensando em começar a terapia.",
    ajudaTitulo: "Ficou com alguma dúvida?",
    ajudaTexto: "Me mande uma mensagem e respondo com calma.",
    ajudaLink: "Falar comigo",
    itens: [
      {
        pergunta: "Como funciona a primeira sessão?",
        resposta: "É um primeiro encontro para nos conhecermos. Você conta o que te trouxe até aqui, no seu ritmo, e eu explico como funciona o processo terapêutico. É também um momento para tirar dúvidas e combinarmos juntos como seguir.",
      },
      {
        pergunta: "O que eu falar fica em sigilo?",
        resposta: "Sim. O sigilo é um dever ético da psicóloga, previsto no Código de Ética Profissional do Psicólogo. O que é conversado na sessão fica entre nós, salvo nas situações excepcionais previstas no próprio Código.",
      },
      {
        pergunta: "A terapia online funciona?",
        resposta: "O atendimento online é reconhecido e regulamentado pelo Conselho Federal de Psicologia e segue os mesmos cuidados éticos do presencial. Para muitas pessoas, ele facilita a rotina. O importante é estar em um lugar reservado, com boa conexão, onde você se sinta à vontade para falar.",
      },
      {
        pergunta: "Você atende adolescentes? Como funciona?",
        resposta: "Sim, atendo adolescentes e adultos. Para menores de 18 anos, o atendimento precisa da autorização de pelo menos um responsável, como prevê o Código de Ética. O espaço de escuta do adolescente é respeitado e cuidado ao longo de todo o processo.",
      },
      {
        pergunta: "Quanto tempo dura o processo terapêutico?",
        resposta: "Não existe um prazo fixo. A duração depende de cada pessoa, das suas questões e dos objetivos que construímos juntos. Ao longo do caminho, conversamos sobre como você está e sobre os próximos passos.",
      },
      {
        pergunta: "Preciso estar passando por algo grave para fazer terapia?",
        resposta: "Não. A terapia pode ser um apoio em momentos difíceis, mas também é um espaço para se conhecer melhor, refletir sobre escolhas e cuidar da saúde emocional no dia a dia.",
      },
      // ---- Preencha e tire as barras "//" para estas aparecerem no site ----
      // {
      //   pergunta: "Como funcionam cancelamentos e remarcações?",
      //   resposta: "Ex.: peço que cancelamentos sejam avisados com pelo menos 24 horas de antecedência...",
      // },
      // {
      //   pergunta: "Atende convênio? Emite recibo para reembolso?",
      //   resposta: "Ex.: não atendo por convênio, mas emito recibo para você solicitar reembolso ao seu plano...",
      // },
      // {
      //   pergunta: "Quanto tempo dura cada sessão?",
      //   resposta: "Ex.: cada sessão dura 50 minutos e, em geral, os encontros são semanais.",
      // },
      {
        pergunta: "Como faço para agendar?",
        resposta: "É só me chamar pelo WhatsApp, no botão “Agendar primeira conversa”. Respondo suas dúvidas e combinamos o melhor dia e horário para você.",
      },
      {
        pergunta: "Este site atende emergências?",
        resposta: "Não. Este não é um serviço de urgência. Em caso de crise, ligue para o CVV (188, gratuito, 24 horas) ou para o SAMU (192), ou procure o pronto-socorro mais próximo.",
      },
    ],
  },

  // CTA final (bloco vinho antes do rodapé)
  ctaFinal: {
    rotulo: "Vamos conversar?",
    tituloDestaque: "O primeiro passo",       // em itálico serifado
    titulo: "pode ser uma conversa",
    texto: "Me chame para tirar suas dúvidas ou marcar a primeira sessão. Atendimento presencial em Joinville e Itapoá e online para todo o Brasil.",
  },

  // Rodapé
  rodape: {
    frase: "Psicoterapia com escuta acolhedora, ética e sigilosa.",
  },

  site: {
    dominio: "",                   // ex.: "https://anapaulaferreira.com.br" (sem barra no fim)
    titulo: "",                    // vazio = "Nome · Profissão"
    textura: "pontos",             // fundo: "pontos" | "linhas" | "nenhuma"
    descricao: "Psicóloga com atendimento presencial em Joinville e Itapoá (SC) e online para todo o Brasil. Escuta acolhedora, ética e sigilosa.",
    imagemCompartilhamento: "assets/img/og-marca.jpg", // 1200×630, aparece ao compartilhar o link
  },

};


/* ==========================================================================
   NÃO PRECISA EDITAR DAQUI PARA BAIXO.
   Monta os valores derivados (links, textos combinados, dados estruturados).
   ========================================================================== */
(function (root) {
  "use strict";

  var d = root.DADOS;
  var p = d.profissional, a = d.atendimento, c = d.contato, s = d.site;

  var juntar = function (lista) { // ["A","B","C"] → "A, B e C"
    lista = (lista || []).filter(Boolean);
    return lista.length < 2 ? lista.join("") : lista.slice(0, -1).join(", ") + " e " + lista[lista.length - 1];
  };

  var nome = p.nomeDivulgacao || p.nomeCompleto;
  var dominio = (s.dominio || "").replace(/\/+$/, "");
  var absoluto = function (caminho) {
    return dominio && caminho ? dominio + "/" + caminho.replace(/^\/+/, "") : "";
  };
  var crp = p.crpNumero ? "CRP " + p.crpNumero + (p.crpRegiao ? " · " + p.crpRegiao : "") : "";
  var temPresencial = a.modalidade === "presencial" || a.modalidade === "ambos";
  var temOnline = a.modalidade === "online" || a.modalidade === "ambos";
  var cidades = juntar(a.cidadesPresencial);
  var modalidades = { online: "Atendimento online", presencial: "Atendimento presencial", ambos: "Atendimento online e presencial" };

  var auto = {
    nome: nome,
    titulo: s.titulo || nome + " · " + p.profissao,
    descricao: s.descricao,
    crp: crp,
    modalidadeTexto: modalidades[a.modalidade] || "",
    presencialTexto: temPresencial && cidades ? cidades + (a.estado ? " (" + a.estado + ")" : "") : "",
    onlineTexto: temOnline ? (a.abrangenciaOnline || "Atendimento online") : "",
    url: dominio ? dominio + "/" : "",
    imagemUrl: absoluto(s.imagemCompartilhamento),
    whatsappLink: c.whatsapp
      ? "https://wa.me/" + c.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(c.whatsappMensagem || "")
      : "",
    emailLink: c.email ? "mailto:" + c.email : "",
    // "(47) 99999-8888" a partir de "5547999998888"
    whatsappTexto: (function (n) {
      n = (n || "").replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "");
      if (n.length === 11) return "(" + n.slice(0, 2) + ") " + n.slice(2, 7) + "-" + n.slice(7);
      if (n.length === 10) return "(" + n.slice(0, 2) + ") " + n.slice(2, 6) + "-" + n.slice(6);
      return n;
    })(c.whatsapp),
    temRedes: c.whatsapp || c.instagram || c.email ? "sim" : "",
    instagramLink: c.instagram ? "https://www.instagram.com/" + c.instagram.replace(/^@/, "") + "/" : "",
    instagramArroba: c.instagram ? "@" + c.instagram.replace(/^@/, "") : "",
    valorVisivel: a.mostrarValores && a.valor ? a.valor : "",
    ano: String(new Date().getFullYear()),
    // "Psicologia · IELUSC · 2026"
    formacaoTexto: [p.graduacao, p.instituicao, p.anoFormacao].filter(Boolean).join(" · "),
    // "Presencial em Joinville e Itapoá · Online"
    modalidadeResumo: [
      temPresencial && cidades ? "Presencial em " + cidades : "",
      temOnline ? "Online" : "",
    ].filter(Boolean).join(" · "),
    // Texto do selo giratório (em volta do Ψ)
    selo: [p.abordagem, p.publico].filter(Boolean).join(" • ").toUpperCase() + " • ",
  };
  // Botão de agendar: WhatsApp > link de agenda > seção de contato
  auto.agendarLink = auto.whatsappLink || c.linkAgenda || "#contato";

  // Dados estruturados (schema.org): só inclui o que estiver preenchido
  var limpar = function (obj) {
    Object.keys(obj).forEach(function (k) {
      var v = obj[k];
      if (v && typeof v === "object" && !Array.isArray(v)) limpar(v);
      if (v === "" || v == null || (Array.isArray(v) && !v.length) ||
          (v && typeof v === "object" && !Array.isArray(v) &&
           Object.keys(v).filter(function (x) { return x !== "@type"; }).length === 0)) delete obj[k];
    });
    return obj;
  };

  var areas = (temPresencial ? (a.cidadesPresencial || []) : []).map(function (cidade) {
    return { "@type": "City", name: cidade + (a.estado ? ", " + a.estado : "") };
  });
  if (temOnline) areas.push({ "@type": "Country", name: "Brasil" });

  auto.schema = limpar({
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    name: auto.titulo,
    description: auto.descricao,
    url: auto.url,
    image: auto.imagemUrl,
    telephone: c.whatsapp ? "+" + c.whatsapp.replace(/\D/g, "") : "",
    email: c.email,
    sameAs: auto.instagramLink ? [auto.instagramLink] : [],
    areaServed: areas,
    address: temPresencial ? {
      "@type": "PostalAddress",
      streetAddress: a.endereco,
      addressLocality: (a.cidadesPresencial || [])[0] || "",
      addressRegion: a.estado,
      postalCode: a.cep,
      addressCountry: "BR",
    } : {},
    founder: {
      "@type": "Person",
      name: p.nomeCompleto,
      jobTitle: p.profissao,
      knowsAbout: p.abordagem,
      alumniOf: p.instituicao ? { "@type": "CollegeOrUniversity", name: p.instituicao } : {},
      hasCredential: crp ? { "@type": "EducationalOccupationalCredential", name: crp } : {},
    },
  });

  root.SITE = Object.assign({}, d, { auto: auto });
})(window);
```

### `js/main.js`

Preenchimento dos dados, header/menus, faixa, animações ao rolar, rolagem suave (Lenis), etapas, FAQ, WhatsApp flutuante.

```js
/* Ana Paula Ferreira · Psicóloga: main.js (JavaScript vanilla) */
(() => {
  'use strict';

  // Sinaliza que o JS está ativo (permite estilos progressivos via .js no <html>)
  document.documentElement.classList.replace('no-js', 'js');

  /* ========================================================================
     1. DADOS: preenchimento com js/dados.js
     Marcações no HTML:
       data-dado="auto.nome"                    → texto do elemento
       data-dado-attr="href:auto.whatsappLink"  → atributo(s); vários: "href:x; aria-label:y"
       data-dado-if="contato.instagram"         → esconde o elemento se o valor estiver vazio
     Valor vazio em data-dado mantém o texto que já está no HTML.
     Links externos (http) recebem target="_blank" e rel="noopener" automaticamente.
     A mesma lógica roda no build (scripts/build.mjs) para gravar no HTML final.
     ======================================================================== */
  const preencherDados = () => {
    const SITE = window.SITE;
    if (!SITE) return;

    const buscar = (caminho, base = SITE) =>
      caminho.trim().split('.').reduce((obj, k) => (obj == null ? obj : obj[k]), base);

    const pegar = (caminho) => {
      const valor = buscar(caminho);
      if (Array.isArray(valor)) return valor.join(', ');
      return valor == null || valor === false ? '' : String(valor);
    };

    const escapar = (txt) => String(txt)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

    // Listas: data-dado-lista="faixa.itens" + <template> com {{item}} (ou {{campo}} para objetos)
    document.querySelectorAll('[data-dado-lista]').forEach((el) => {
      const modelo = el.querySelector(':scope > template');
      const lista = buscar(el.dataset.dadoLista);
      if (!modelo || !Array.isArray(lista)) return;
      [...el.children].forEach((filho) => { if (filho !== modelo) filho.remove(); });
      const html = lista.map((item) => modelo.innerHTML.trim().replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, chave) => {
        const valor = typeof item === 'object' && item !== null ? buscar(chave, item) : (chave === 'item' ? item : '');
        return escapar(valor == null ? '' : valor);
      })).join('');
      modelo.insertAdjacentHTML('afterend', html);
    });

    document.querySelectorAll('[data-dado]').forEach((el) => {
      const valor = pegar(el.dataset.dado);
      if (valor) el.textContent = valor;
    });

    document.querySelectorAll('[data-dado-attr]').forEach((el) => {
      el.dataset.dadoAttr.split(';').forEach((par) => {
        const i = par.indexOf(':');
        if (i < 0) return;
        const nome = par.slice(0, i).trim();
        const valor = pegar(par.slice(i + 1));
        if (!valor) return;
        el.setAttribute(nome, valor);
        if (nome === 'href' && /^https?:/.test(valor)) {
          el.setAttribute('target', '_blank');
          el.setAttribute('rel', 'noopener');
        }
      });
    });

    document.querySelectorAll('[data-dado-if]').forEach((el) => {
      el.hidden = !pegar(el.dataset.dadoIf);
    });

    const schema = document.getElementById('schema');
    if (schema) schema.textContent = JSON.stringify(SITE.auto.schema, null, 2);
  };

  /* ========================================================================
     2. HEADER: pílula flutuante ao rolar + menu mobile + seção ativa
     ======================================================================== */
  const iniciarHeader = () => {
    const header = document.querySelector('[data-header]');
    const painel = document.querySelector('[data-nav]');
    const toggle = document.querySelector('[data-nav-toggle]');
    const rotulo = document.querySelector('[data-nav-label]');
    if (!header) return;

    // ---- Barra vira pílula flutuante depois de rolar um pouco ----
    let agendado = false;
    let atualizarPilula = () => {}; // definida mais abaixo (menu desktop)

    // Com folga (entra em 40px, sai em 12px) para não "piscar" perto do topo.
    // Enquanto a barra muda de forma, a pílula do menu acompanha os links.
    const aoRolar = () => {
      agendado = false;
      const y = window.scrollY;
      const flutuando = header.classList.contains('is-floating');
      const deveFlutuar = flutuando ? y > 12 : y > 40;
      if (deveFlutuar !== flutuando) {
        header.classList.toggle('is-floating', deveFlutuar);
        acompanharBarra();
      }
    };
    let quadroBarra = 0;
    const acompanharBarra = () => {
      const fim = performance.now() + 800;
      cancelAnimationFrame(quadroBarra);
      const passo = () => {
        atualizarPilula();
        if (performance.now() < fim) quadroBarra = requestAnimationFrame(passo);
      };
      passo();
    };
    window.addEventListener('scroll', () => {
      if (!agendado) {
        agendado = true;
        requestAnimationFrame(aoRolar);
      }
    }, { passive: true });
    aoRolar();

    // ---- Menu mobile ----
    if (painel && toggle) {
      const desktop = window.matchMedia('(min-width: 1100px)');
      let aberto = false;

      const focaveis = () =>
        [...header.querySelectorAll('a[href], button'), ...painel.querySelectorAll('a[href], button')]
          .filter((el) => el.offsetParent !== null);

      const definirMenu = (abrir, { devolverFoco = false } = {}) => {
        aberto = abrir;
        toggle.setAttribute('aria-expanded', String(abrir));
        if (rotulo) rotulo.textContent = abrir ? 'Fechar menu' : 'Abrir menu';
        painel.classList.toggle('is-open', abrir);
        document.documentElement.classList.toggle('is-menu-open', abrir);
        // Pausa a rolagem suave com o menu aberto (a página não rola por trás)
        if (window.rolagem) { if (abrir) window.rolagem.stop(); else window.rolagem.start(); }
        if (abrir) {
          const primeiro = painel.querySelector('a[href]');
          if (primeiro) primeiro.focus({ preventScroll: true });
        } else if (devolverFoco) {
          toggle.focus();
        }
      };

      toggle.addEventListener('click', () => definirMenu(!aberto));

      // Fecha ao escolher um link
      painel.addEventListener('click', (e) => {
        if (aberto && e.target.closest('a')) definirMenu(false);
      });

      document.addEventListener('keydown', (e) => {
        if (!aberto) return;
        if (e.key === 'Escape') {
          definirMenu(false, { devolverFoco: true });
          return;
        }
        // Mantém o foco do teclado dentro do header + menu enquanto aberto
        if (e.key === 'Tab') {
          const lista = focaveis();
          if (!lista.length) return;
          const primeiro = lista[0];
          const ultimo = lista[lista.length - 1];
          if (e.shiftKey && document.activeElement === primeiro) {
            e.preventDefault();
            ultimo.focus();
          } else if (!e.shiftKey && document.activeElement === ultimo) {
            e.preventDefault();
            primeiro.focus();
          }
        }
      });

      // Ao chegar no layout desktop, fecha o menu mobile
      desktop.addEventListener('change', (e) => {
        if (e.matches && aberto) definirMenu(false);
      });
    }

    // ---- Pílula deslizante do menu desktop ----
    const listaDesktop = document.querySelector('[data-nav-desktop]');
    if (listaDesktop) {
      const pilula = document.createElement('span');
      pilula.className = 'nav-indicador';
      pilula.setAttribute('aria-hidden', 'true');
      listaDesktop.appendChild(pilula);
      const linksDesktop = [...listaDesktop.querySelectorAll('.nav-link')];
      let sobMouse = null;
      const folga = 14; // px de "respiro" da pílula em volta do texto

      const moverPara = (link) => {
        if (!link || !link.offsetWidth) { pilula.classList.remove('is-visivel'); return; }
        pilula.style.width = `${link.offsetWidth + folga * 2}px`;
        // (offsetLeft não serve: a animação dos <li> os torna referência de posição)
        const x = link.getBoundingClientRect().left - listaDesktop.getBoundingClientRect().left;
        pilula.style.transform = `translateX(${x - folga}px)`;
        pilula.classList.add('is-visivel');
      };
      atualizarPilula = () => moverPara(sobMouse || listaDesktop.querySelector('.nav-link.is-active'));

      linksDesktop.forEach((link) => {
        link.addEventListener('mouseenter', () => { sobMouse = link; atualizarPilula(); });
        link.addEventListener('focus', () => { sobMouse = link; atualizarPilula(); });
        link.addEventListener('blur', () => { sobMouse = null; atualizarPilula(); });
      });
      listaDesktop.addEventListener('mouseleave', () => { sobMouse = null; atualizarPilula(); });
      window.addEventListener('resize', atualizarPilula);
      document.fonts?.ready.then(atualizarPilula);
    }

    // ---- Seção ativa no menu ----
    const links = [...document.querySelectorAll('[data-nav-link]')];
    const ids = [...new Set(links.map((l) => l.getAttribute('href').slice(1)))];
    const secoes = ids.map((id) => document.getElementById(id)).filter(Boolean);

    if ('IntersectionObserver' in window && secoes.length) {
      const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          links.forEach((link) => {
            const ativo = link.getAttribute('href') === `#${entrada.target.id}`;
            link.classList.toggle('is-active', ativo);
            if (ativo) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
          });
        });
        atualizarPilula();
      }, { rootMargin: '-45% 0px -50% 0px' });

      // De volta ao topo (primeira dobra): nenhuma seção ativa
      const hero = document.getElementById('inicio');
      if (hero) {
        new IntersectionObserver(([entrada]) => {
          if (!entrada.isIntersecting) return;
          links.forEach((link) => { link.classList.remove('is-active'); link.removeAttribute('aria-current'); });
          atualizarPilula();
        }, { rootMargin: '-45% 0px -50% 0px' }).observe(hero);
      }

      secoes.forEach((secao) => observador.observe(secao));
    }
  };

  /* ========================================================================
     3. FAIXA ANIMADA: botão de pausar/retomar (acessibilidade: WCAG 2.2.2)
     ======================================================================== */
  const iniciarFaixa = () => {
    document.querySelectorAll('[data-faixa]').forEach((faixa) => {
      const botao = faixa.querySelector('[data-faixa-toggle]');
      const rotulo = faixa.querySelector('[data-faixa-label]');
      if (!botao) return;
      botao.addEventListener('click', () => {
        const pausada = faixa.classList.toggle('is-paused');
        botao.setAttribute('aria-pressed', String(pausada));
        if (rotulo) rotulo.textContent = pausada ? 'Retomar animação' : 'Pausar animação';
      });
    });
  };

  /* ========================================================================
     4. ANIMAÇÕES AO ROLAR: [data-anima] recebe .is-visible ao entrar na tela
     ======================================================================== */
  const iniciarAnimacoes = () => {
    const alvos = document.querySelectorAll('[data-anima]');
    if (!alvos.length) return;
    if (!('IntersectionObserver' in window)) {
      alvos.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    // Anima ao entrar na tela nos DOIS sentidos: ao sair, o bloco volta ao
    // estado inicial e guarda de que lado saiu (--dir: 1 = por baixo,
    // -1 = por cima), para entrar de novo vindo da direção certa.
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        const el = entrada.target;
        if (entrada.isIntersecting) {
          el.classList.add('is-visible');
        } else {
          el.style.setProperty('--dir', entrada.boundingClientRect.top < 0 ? -1 : 1);
          el.classList.remove('is-visible');
        }
      });
    // Dispara quando o topo do bloco passa ~12% acima da base da tela
    // (funciona também para blocos mais altos que a tela, como a lista no celular)
    }, { threshold: 0, rootMargin: '0px 0px -12% 0px' });
    alvos.forEach((el) => observador.observe(el));
  };

  /* ========================================================================
     4a. TÍTULOS E TEXTOS: divide em palavras para animar uma a uma
     ======================================================================== */
  const dividir = (raiz, classe) => {
    const palavras = [];
    const andar = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    const nos = [];
    while (andar.nextNode()) if (andar.currentNode.data.trim()) nos.push(andar.currentNode);
    nos.forEach((no) => {
      const partes = no.data.split(/(\s+)/).map((parte) => {
        if (!parte.trim()) return document.createTextNode(parte);
        const span = document.createElement('span');
        span.className = classe;
        span.textContent = parte;
        span.style.setProperty('--n', palavras.length);
        palavras.push(span);
        return span;
      });
      no.replaceWith(...partes);
    });
    return palavras;
  };

  const iniciarTextos = () => {
    document.querySelectorAll('[data-palavras]').forEach((titulo) => {
      dividir(titulo, 'palavra');
      titulo.classList.add('is-dividido');
    });
  };

  /* ========================================================================
     4c. EFEITOS LIGADOS À ROLAGEM: progresso da leitura, profundidade das
         fotos, texto que acende e órbita da abordagem
     ======================================================================== */
  const iniciarEfeitosDeRolagem = () => {
    const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const progresso = document.querySelector('[data-progresso]');
    const camadas = menosMovimento ? [] : [...document.querySelectorAll('[data-parallax]')]
      .map((el) => ({ el, caixa: el.closest('.hero__quadro, .duo'), forca: Number(el.dataset.parallax) }));
    const textos = menosMovimento ? [] : [...document.querySelectorAll('[data-acende]')]
      .map((el) => ({ el, palavras: dividir(el, 'palavra-luz') }));

    const orbita = document.querySelector('[data-orbita]');
    const cartoes = orbita ? [...orbita.querySelectorAll('.orbita-cartao')] : [];
    const aneis = orbita ? [...orbita.querySelectorAll('[data-orbita-anel]')] : [];
    const desktop = window.matchMedia('(min-width: 1100px)');
    let ativo = -1;
    const acender = (i) => {
      if (i === ativo) return;
      ativo = i;
      cartoes.forEach((c, n) => c.classList.toggle('is-ativo', n === i));
      aneis.forEach((a) => a.classList.toggle('is-ativo', Number(a.dataset.orbitaAnel) === i));
    };
    // Passar o mouse num cartão também acende o anel
    cartoes.forEach((c, i) => c.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') acender(i); }));

    const atualizar = () => {
      const vh = window.innerHeight;
      const total = document.documentElement.scrollHeight - vh;
      if (progresso) progresso.style.setProperty('--lido', total > 0 ? Math.min(1, window.scrollY / total).toFixed(4) : 0);

      camadas.forEach(({ el, caixa, forca }) => {
        const r = caixa.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        // Hero: parte de zero no topo da página. Demais: zero no centro da tela.
        const desvio = caixa.classList.contains('hero__quadro') ? window.scrollY : vh / 2 - (r.top + r.height / 2);
        el.style.setProperty('--py', `${(desvio * forca).toFixed(1)}px`);
      });

      textos.forEach(({ el, palavras }) => {
        const r = el.getBoundingClientRect();
        if (r.top > vh * 1.1) return;
        const p = (vh * 0.88 - r.top) / (r.height + vh * 0.22);
        palavras.forEach((w, i) => w.classList.toggle('is-acesa', i / palavras.length < p));
      });

      if (cartoes.length) {
        const r = orbita.getBoundingClientRect();
        if (r.top < vh && r.bottom > 0) {
          const foco = vh * (desktop.matches ? 0.5 : 0.62);
          let melhor = 0;
          let menor = Infinity;
          cartoes.forEach((c, i) => {
            const b = c.getBoundingClientRect();
            const d = Math.abs(b.top + b.height / 2 - foco);
            if (d < menor) { menor = d; melhor = i; }
          });
          acender(melhor);
        }
      }
    };

    let agendado = false;
    const agendar = () => {
      if (agendado) return;
      agendado = true;
      requestAnimationFrame(() => { agendado = false; atualizar(); });
    };
    window.addEventListener('scroll', agendar, { passive: true });
    window.addEventListener('resize', agendar);
    window.addEventListener('load', agendar);
    atualizar();
  };

  /* Botões principais: leve atração na direção do mouse */
  const iniciarBotoes = () => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    document.querySelectorAll('.btn-flow').forEach((botao) => {
      botao.addEventListener('pointermove', (e) => {
        const r = botao.getBoundingClientRect();
        botao.style.setProperty('--ix', `${((e.clientX - r.left - r.width / 2) * 0.12).toFixed(1)}px`);
        botao.style.setProperty('--iy', `${((e.clientY - r.top - r.height / 2) * 0.2).toFixed(1)}px`);
      });
      botao.addEventListener('pointerleave', () => {
        botao.style.setProperty('--ix', '0px');
        botao.style.setProperty('--iy', '0px');
      });
    });
  };

  /* ========================================================================
     4b. ROLAGEM SUAVE (Lenis) + links internos com transição suave
     ======================================================================== */
  const suavizar = (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2); // easeInOutQuart
  const folgaDoHeader = () => (document.querySelector('[data-header]')?.offsetHeight || 72) + 16;

  const iniciarRolagemSuave = () => {
    if (typeof window.Lenis === 'function') {
      const lenis = new window.Lenis({
        lerp: 0.085,           // quanto menor, mais "macio" (0.1 é o padrão)
        smoothWheel: true,     // roda do mouse e touchpad
        wheelMultiplier: 0.95,
        // Mantém a suavidade mesmo com "movimento reduzido" no sistema (pedido
        // do cliente): é uma rolagem iniciada pela própria pessoa, sem saltos.
        respectReducedMotion: false,
      });
      window.rolagem = lenis;
      const quadro = (tempo) => { lenis.raf(tempo); requestAnimationFrame(quadro); };
      requestAnimationFrame(quadro);
    }

    // Plano B sem Lenis: animação própria até a posição
    const rolarAte = (y, duracao) => new Promise((pronto) => {
      const inicio = window.scrollY;
      const distancia = y - inicio;
      const t0 = performance.now();
      const passo = (agora) => {
        const t = Math.min(1, (agora - t0) / duracao);
        window.scrollTo(0, inicio + distancia * suavizar(t));
        if (t < 1) requestAnimationFrame(passo); else pronto();
      };
      requestAnimationFrame(passo);
    });

    // Links internos (#sobre, #abordagem…): desliza até a seção em vez de saltar
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
      const id = link.getAttribute('href').slice(1);
      const alvo = id ? document.getElementById(id) : null;
      if (!alvo) return;
      e.preventDefault();

      const destino = alvo.getBoundingClientRect().top + window.scrollY - (id === 'inicio' ? 0 : folgaDoHeader());
      const distancia = Math.abs(destino - window.scrollY);
      const duracao = Math.min(1600, Math.max(700, distancia * 0.35)); // ms, conforme a distância
      const focar = () => {
        if (!alvo.hasAttribute('tabindex')) alvo.setAttribute('tabindex', '-1');
        alvo.focus({ preventScroll: true }); // leitores de tela e teclado acompanham
      };

      if (window.rolagem) {
        window.rolagem.start();
        window.rolagem.scrollTo(Math.max(0, destino), { duration: duracao / 1000, easing: suavizar, onComplete: focar });
      } else {
        rolarAte(Math.max(0, destino), duracao).then(focar);
      }
      if (history.replaceState) history.replaceState(null, '', `#${id}`);
    });
  };

  /* ========================================================================
     5. ATENDIMENTO: etapas que abrem/fecham com a rolagem (ou clique),
        trilha de luz entre os nós, foto que muda + luzes que seguem o mouse
     ======================================================================== */
  const iniciarPassos = () => {
    const raiz = document.querySelector('[data-passos]');
    if (!raiz) return;
    const trilha = raiz.querySelector('[data-trilha]');
    const itens = [...raiz.querySelectorAll('.passo-item')];
    const fotos = [...raiz.querySelectorAll('.passos-midia__foto')];
    const segmentos = raiz.querySelector('[data-passos-segmentos]');
    const legendaNumero = raiz.querySelector('[data-passos-numero]');
    const legendaTitulo = raiz.querySelector('[data-passos-titulo]');
    if (!trilha || itens.length < 2) return;
    const caixa = trilha.parentElement;
    const total = itens.length;

    if (segmentos) segmentos.innerHTML = itens.map(() => '<span></span>').join('');
    const barras = segmentos ? [...segmentos.children] : [];

    // Trilha: liga o centro do 1º nó ao do último (remedida enquanto as
    // etapas abrem/fecham, pois as posições mudam)
    const medir = () => {
      const base = caixa.getBoundingClientRect();
      const nos = itens.map((item) => item.querySelector('.passo-item__no').getBoundingClientRect());
      const primeiro = nos[0];
      const ultimo = nos[total - 1];
      const topo = primeiro.top + primeiro.height / 2 - base.top;
      const comprimento = Math.max(1, ultimo.top + ultimo.height / 2 - base.top - topo);
      Object.assign(trilha.style, {
        left: `${primeiro.left + primeiro.width / 2 - base.left - 1}px`,
        top: `${topo}px`,
        height: `${comprimento}px`,
      });
      trilha.style.setProperty('--comprimento', `${comprimento}px`);
    };

    let quadroMedida = 0;
    const acompanharAnimacao = () => {
      const fim = performance.now() + 750;
      cancelAnimationFrame(quadroMedida);
      const passo = () => {
        medir();
        if (performance.now() < fim) quadroMedida = requestAnimationFrame(passo);
      };
      passo();
    };

    let livre = false; // true = todas as etapas abertas (ver prepararFixacao)
    let atual = null;
    const ativar = (indice) => {
      if (indice === atual) return;
      atual = indice;
      itens.forEach((item, i) => {
        item.classList.toggle('is-aceso', i <= indice);
        item.classList.toggle('is-atual', i === indice);
        item.querySelector('.passo-item__topo')?.setAttribute('aria-expanded', String(livre ? !item.classList.contains('is-fechado') : i === indice));
      });
      fotos.forEach((f, i) => f.classList.toggle('is-ativa', i === indice));
      barras.forEach((b, i) => b.classList.toggle('is-cheio', i <= indice));
      if (legendaNumero) legendaNumero.textContent = String(indice + 1).padStart(2, '0');
      if (legendaTitulo) legendaTitulo.textContent = itens[indice].querySelector('.passo-item__titulo')?.textContent || '';
      acompanharAnimacao();
    };

    // ---- Fixação: o card fica parado na tela enquanto as etapas avançam ----
    // Em telas grandes, se o card couber, a seção ganha uma "pista" de rolagem
    // extra e o card fica sticky, centralizado: 1º terço da pista → etapa 1,
    // 2º → etapa 2, último → etapa 3. No celular, no tablet e em telas baixas
    // vale o modo livre: tudo aberto, e a rolagem só acende os nós.
    const secao = raiz.closest('[data-fixar]');
    const cartao = secao?.querySelector('[data-painel]');
    let fixado = false;
    let topoFixo = 0;
    let pista = 1;

    const prepararFixacao = () => {
      if (!secao || !cartao) return;
      raiz.classList.remove('is-livre');
      cartao.classList.remove('is-fixado');
      secao.style.minHeight = '';
      const vh = window.innerHeight;
      const folga = folgaDoHeader();
      // +40px de reserva: a etapa com texto mais longo deixa o card um pouco maior
      const altura = cartao.offsetHeight + 40;
      fixado = window.innerWidth >= 1100 && altura + folga <= vh;
      livre = !fixado;
      raiz.classList.toggle('is-livre', livre);
      atual = null; // reaplica os estados no modo certo
      if (!fixado) return;
      topoFixo = Math.round(folga + (vh - folga - altura) / 2);
      pista = Math.round(vh * 0.95 * total); // quase uma tela de rolagem por etapa: dá tempo de ler
      cartao.style.setProperty('--fixar-topo', `${topoFixo}px`);
      cartao.classList.add('is-fixado');
      secao.style.minHeight = `${altura + pista}px`;
    };

    let travadoEm = null; // posição da rolagem quando a pessoa clicou num título
    const atualizar = () => {
      const vh = window.innerHeight;
      let progresso;
      let indice = null;
      if (fixado) {
        progresso = (topoFixo - secao.getBoundingClientRect().top) / pista;
      } else {
        // Linha de leitura a 60% da tela: acende cada nó quando ele passa por ela
        const linha = vh * 0.6;
        const t = trilha.getBoundingClientRect();
        progresso = (linha - t.top) / t.height;
        indice = Math.max(0, itens.filter((item) => {
          const no = item.querySelector('.passo-item__no').getBoundingClientRect();
          return no.top + no.height / 2 <= linha;
        }).length - 1);
      }
      progresso = Math.min(1, Math.max(0, progresso));
      trilha.style.setProperty('--progresso', progresso.toFixed(4));
      trilha.style.setProperty('--ponta-visivel', progresso > 0 && progresso < 1 ? 1 : 0);

      // Depois de um clique, a rolagem só volta a mandar após ~80px de movimento
      if (travadoEm !== null && Math.abs(window.scrollY - travadoEm) < 80) return;
      travadoEm = null;
      ativar(indice ?? Math.min(total - 1, Math.floor(progresso * total)));
    };

    itens.forEach((item, i) => {
      item.querySelector('.passo-item__topo')?.addEventListener('click', () => {
        if (livre) {
          const fechado = item.classList.toggle('is-fechado');
          item.querySelector('.passo-item__topo').setAttribute('aria-expanded', String(!fechado));
          acompanharAnimacao();
          return;
        }
        travadoEm = window.scrollY;
        ativar(i);
      });
    });

    let agendado = false;
    window.addEventListener('scroll', () => {
      if (agendado) return;
      agendado = true;
      requestAnimationFrame(() => { agendado = false; atualizar(); medir(); });
    }, { passive: true });
    const recalcular = () => { prepararFixacao(); medir(); atualizar(); medir(); };
    // No celular, a barra do navegador que aparece e some também dispara "resize":
    // só recalcula quando a largura muda ou a altura muda bastante (evita pulos)
    let largura = window.innerWidth;
    let alturaTela = window.innerHeight;
    window.addEventListener('resize', () => {
      if (window.innerWidth === largura && Math.abs(window.innerHeight - alturaTela) < 140) { medir(); return; }
      largura = window.innerWidth;
      alturaTela = window.innerHeight;
      recalcular();
    });
    window.addEventListener('load', recalcular);
    // A altura do texto só é definitiva com as fontes carregadas e a 1ª etapa aberta
    document.fonts?.ready.then(() => setTimeout(recalcular, 700));
    atualizar();   // abre a 1ª etapa (define a altura real do card)
    recalcular();

    // Luzes do fundo seguem o mouse (só em dispositivos com mouse)
    const painel = document.querySelector('[data-painel]');
    if (painel && window.matchMedia('(pointer: fine)').matches) {
      let quadro = 0;
      painel.addEventListener('pointermove', (e) => {
        cancelAnimationFrame(quadro);
        quadro = requestAnimationFrame(() => {
          const r = painel.getBoundingClientRect();
          painel.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
          painel.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
        });
      });
      painel.addEventListener('pointerleave', () => {
        painel.style.setProperty('--mx', 0);
        painel.style.setProperty('--my', 0);
      });
    }
  };

  /* ========================================================================
     6. DÚVIDAS: acordeão acessível (um aberto por vez)
     ======================================================================== */
  const iniciarFaq = () => {
    document.querySelectorAll('[data-faq]').forEach((lista, l) => {
      const itens = [...lista.querySelectorAll('.faq-item')];
      itens.forEach((item, i) => {
        const botao = item.querySelector('.faq-item__botao');
        const painel = item.querySelector('.faq-item__painel');
        if (!botao || !painel) return;
        const id = `faq-${l}-${i}`;
        botao.id = `${id}-botao`;
        painel.id = `${id}-painel`;
        botao.setAttribute('aria-controls', painel.id);
        painel.setAttribute('aria-labelledby', botao.id);

        botao.addEventListener('click', () => {
          const abrir = !item.classList.contains('is-aberto');
          itens.forEach((outro) => {
            outro.classList.remove('is-aberto');
            outro.querySelector('.faq-item__botao')?.setAttribute('aria-expanded', 'false');
          });
          if (abrir) {
            item.classList.add('is-aberto');
            botao.setAttribute('aria-expanded', 'true');
          }
        });
      });
    });
  };

  /* ========================================================================
     7. BOTÃO FLUTUANTE DE WHATSAPP: aparece depois da primeira dobra
     ======================================================================== */
  const iniciarWhatsappFlutuante = () => {
    const botao = document.querySelector('[data-wpp]');
    if (!botao || botao.hidden) return;
    const hero = document.getElementById('inicio');
    const contato = document.getElementById('contato');
    let agendado = false;
    const atualizar = () => {
      agendado = false;
      const limite = hero ? hero.offsetHeight * 0.6 : 400;
      // Na chamada final já existe um botão: o flutuante sai para não cobrir o texto
      const naChamada = contato && contato.getBoundingClientRect().top < window.innerHeight * 0.75;
      botao.classList.toggle('is-visivel', window.scrollY > limite && !naChamada);
    };
    window.addEventListener('scroll', () => {
      if (!agendado) { agendado = true; requestAnimationFrame(atualizar); }
    }, { passive: true });
    atualizar();
  };

  preencherDados();
  iniciarTextos();
  iniciarRolagemSuave();
  iniciarFaq();
  iniciarWhatsappFlutuante();
  iniciarHeader();
  iniciarFaixa();
  iniciarAnimacoes();
  iniciarPassos();
  iniciarEfeitosDeRolagem();
  iniciarBotoes();
})();
```

### `scripts/build.mjs`

Build: grava os dados no HTML final, gera `dist/`, sitemap e robots.

```js
/* ==========================================================================
   Build: grava os dados de js/dados.js direto no HTML e gera a pasta dist/.
   Sem dependências. Uso: npm run build  (ou: node scripts/build.mjs)
   Assim o Google, o WhatsApp e o Instagram leem os dados mesmo sem rodar JS.
   ========================================================================== */
import { readFileSync, writeFileSync, rmSync, mkdirSync, cpSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(raiz, 'dist');

// 1. Carrega js/dados.js como o navegador faria
const contexto = { window: {} };
vm.runInNewContext(readFileSync(join(raiz, 'js/dados.js'), 'utf8'), contexto, { filename: 'js/dados.js' });
const SITE = contexto.window.SITE;
if (!SITE) throw new Error('js/dados.js não definiu window.SITE');

const pegar = (caminho) => {
  const valor = caminho.trim().split('.').reduce((obj, k) => (obj == null ? obj : obj[k]), SITE);
  if (Array.isArray(valor)) return valor.join(', ');
  return valor == null || valor === false ? '' : String(valor);
};

const escapar = (txt) => txt
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const avisos = [];

// Preenche um modelo de lista: {{item}} para textos, {{campo}} para objetos
const preencherModelo = (modelo, item) => modelo.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, chave) => {
  const valor = typeof item === 'object' && item !== null
    ? chave.split('.').reduce((o, k) => (o == null ? o : o[k]), item)
    : (chave === 'item' ? item : '');
  return escapar(valor == null ? '' : String(valor));
});

// 2a. Listas: <ul data-dado-lista="faixa.itens"><template>…{{item}}…</template></ul>
//     Gera um item por elemento da lista, logo depois do <template>.
function renderizarListas(html) {
  const re = /(<([a-zA-Z][\w-]*)\b[^<>]*\bdata-dado-lista="([\w.]+)"[^<>]*>)(\s*<template>([\s\S]*?)<\/template>)[\s\S]*?(<\/\2>)/g;
  return html.replace(re, (_, abertura, _tag, caminho, blocoModelo, modelo, fechamento) => {
    const lista = caminho.split('.').reduce((o, k) => (o == null ? o : o[k]), SITE);
    if (!Array.isArray(lista)) {
      avisos.push(`data-dado-lista="${caminho}" não é uma lista em js/dados.js.`);
      return abertura + blocoModelo + fechamento;
    }
    const itens = lista.map((item) => preencherModelo(modelo.trim(), item)).join('');
    return abertura + blocoModelo + itens + fechamento;
  });
}

// 2b. Aplica data-dado / data-dado-attr / data-dado-if (mesma regra do main.js)
function processar(html) {
  html = renderizarListas(html);
  let saida = '';
  let pos = 0;
  const tagAbertura = /<([a-zA-Z][\w-]*)(\s[^<>]*?\bdata-dado(?:-attr|-if)?="[^"]*"[^<>]*?)(\/?)>/g;
  let m;

  while ((m = tagAbertura.exec(html))) {
    const [inteira, tag, atributosOriginais, autoFecha] = m;
    let atributos = atributosOriginais;
    const lerAttr = (nome) => (atributos.match(new RegExp(`\\s${nome}="([^"]*)"`)) || [])[1];
    const definirAttr = (nome, valor) => {
      const re = new RegExp(`(\\s${nome}=")[^"]*(")`);
      atributos = re.test(atributos)
        ? atributos.replace(re, `$1${escapar(valor)}$2`)
        : `${atributos} ${nome}="${escapar(valor)}"`;
    };

    // Atributos
    const mapa = lerAttr('data-dado-attr');
    if (mapa) {
      for (const par of mapa.split(';')) {
        const i = par.indexOf(':');
        if (i < 0) continue;
        const nome = par.slice(0, i).trim();
        const valor = pegar(par.slice(i + 1));
        if (!valor) continue;
        definirAttr(nome, valor);
        if (nome === 'href' && /^https?:/.test(valor)) {
          definirAttr('target', '_blank');
          definirAttr('rel', 'noopener');
        }
      }
    }

    // Condicional
    const condicao = lerAttr('data-dado-if');
    if (condicao !== undefined && !pegar(condicao) && !/\shidden(\s|=|$)/.test(atributos)) {
      atributos += ' hidden';
    }

    saida += html.slice(pos, m.index) + `<${tag}${atributos}${autoFecha}>`;
    pos = m.index + inteira.length;

    // Texto
    const caminhoTexto = lerAttr('data-dado');
    if (caminhoTexto !== undefined && !autoFecha) {
      const valor = pegar(caminhoTexto);
      const fim = html.indexOf('<', pos);
      if (html.startsWith(`</${tag}`, fim)) {
        if (valor) {
          saida += escapar(valor);
          pos = fim;
        }
      } else {
        avisos.push(`data-dado="${caminhoTexto}" em <${tag}> tem tags internas; texto não gravado.`);
      }
    }
  }
  saida += html.slice(pos);

  // Dados estruturados
  return saida.replace(
    /(<script type="application\/ld\+json" id="schema">)[\s\S]*?(<\/script>)/,
    (_, a, b) => `${a}\n${JSON.stringify(SITE.auto.schema, null, 2).replace(/</g, '\\u003c')}\n  ${b}`,
  );
}

// 3. Gera dist/
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

const copiar = ['css', 'js', 'assets', '404.html', 'favicon.ico', 'icon.svg', 'icon.png', 'icon-512.png', 'apple-touch-icon.png', 'robots.txt', 'site.webmanifest', '_headers'];
for (const item of copiar) {
  const origem = join(raiz, item);
  if (existsSync(origem)) cpSync(origem, join(dist, item), { recursive: true });
}

for (const pagina of ['index.html', 'privacidade.html']) {
  writeFileSync(join(dist, pagina), processar(readFileSync(join(raiz, pagina), 'utf8')));
}

// 3b. SEO: sitemap.xml e robots.txt com o endereço do sitemap (precisa do domínio)
const a = SITE.auto;
if (a.url) {
  const hoje = new Date().toISOString().slice(0, 10);
  writeFileSync(join(dist, 'sitemap.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + `  <url><loc>${escapar(a.url)}</loc><lastmod>${hoje}</lastmod><priority>1.0</priority></url>\n`
    + `  <url><loc>${escapar(a.url)}privacidade.html</loc><lastmod>${hoje}</lastmod><priority>0.3</priority></url>\n`
    + '</urlset>\n');
  writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${a.url}sitemap.xml\n`);
}

// 4. Avisos úteis antes de publicar
if (!a.url) avisos.push('site.dominio vazio: canonical, og:url e og:image ficarão sem endereço completo.');
if (!a.crp) avisos.push('CRP vazio: o registro é obrigatório no site.');
if (!a.whatsappLink) avisos.push('contato.whatsapp vazio: botões de WhatsApp ficarão ocultos.');

console.log('✔ Build concluído em dist/');
avisos.forEach((msg) => console.warn('⚠ ' + msg));
```

### `scripts/imagens.py`

Otimiza fotos de `fotos-cliente/` (AVIF/WebP) e gera a imagem de compartilhamento.

```python
"""
Otimiza as fotos de fotos-cliente/ para assets/img/.

Gera, para cada foto (.jpg, .jpeg, .png, .webp), versões AVIF e WebP nas
larguras 480/800/1200/1600, sem metadados EXIF (que podem conter localização
GPS). Fotos menores que uma largura NÃO são ampliadas: o arquivo daquela
largura é gerado no tamanho original (assim todo srcset do site encontra o
arquivo). Também gera a imagem de compartilhamento og-marca.jpg (1200x630) a
partir de detalhe-01-marca.jpg.

Uso (na raiz do projeto):  python scripts/imagens.py   (ou npm run imagens)
Requer: pip install pillow  (Pillow 11+ já lê/grava AVIF)
"""
from pathlib import Path
from PIL import Image, ImageOps

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = RAIZ / "fotos-cliente"
DESTINO = RAIZ / "assets" / "img"
LARGURAS = [480, 800, 1200, 1600]
EXTENSOES = {".jpg", ".jpeg", ".png", ".webp"}

# Cortes por foto (frações da imagem: esquerda, topo, direita, base).
# Ex.: "nome-da-foto": (0.0, 0.0, 1.0, 0.92) remove os 8% de baixo
# (útil para tirar marcas d'água no rodapé da imagem).
CORTES = {
}

DESTINO.mkdir(parents=True, exist_ok=True)


def abrir(caminho: Path) -> Image.Image:
    im = Image.open(caminho)
    im = ImageOps.exif_transpose(im)  # aplica a rotação do EXIF antes de descartá-lo
    im = im.convert("RGB")
    corte = CORTES.get(caminho.stem)
    if corte:
        e, t, d, b = corte
        im = im.crop((round(im.width * e), round(im.height * t), round(im.width * d), round(im.height * b)))
    return im


for foto in sorted(p for p in ORIGEM.iterdir() if p.suffix.lower() in EXTENSOES):
    original = abrir(foto)
    nome = foto.stem
    for largura in LARGURAS:
        alvo = min(largura, original.width)  # nunca amplia
        altura = round(original.height * alvo / original.width)
        im = original if alvo == original.width else original.resize((alvo, altura), Image.LANCZOS)
        im.save(DESTINO / f"{nome}-{largura}.webp", "WEBP", quality=80, method=6)
        im.save(DESTINO / f"{nome}-{largura}.avif", "AVIF", quality=58, speed=4)
    aviso = "  (pequena: não foi ampliada)" if original.width < 1200 else ""
    print(f"ok  {nome}  ({original.width}x{original.height}){aviso}")

# Imagem para compartilhamento (WhatsApp, Instagram, Google): 1200x630
principal = ORIGEM / "detalhe-01-marca.jpg"
if principal.exists():
    im = abrir(principal)
    alvo_w, alvo_h = 1200, 630
    escala = alvo_w / im.width
    im = im.resize((alvo_w, round(im.height * escala)), Image.LANCZOS)
    topo = round(im.height * 0.045)  # enquadra o rosto, próximo ao topo
    im.crop((0, topo, alvo_w, topo + alvo_h)).save(
        DESTINO / "og-marca.jpg", "JPEG", quality=82, optimize=True, progressive=True
    )
    print("ok  og-marca.jpg (1200x630)")
```

### `privacidade.html`

Política de privacidade (LGPD) — rascunho a adaptar.

```html
<!doctype html>
<html class="no-js" lang="pt-BR" data-textura="nenhuma">

<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Política de privacidade · Ana Paula Ferreira</title>
  <meta name="description" content="Como os dados pessoais são tratados neste site, de acordo com a LGPD.">
  <meta name="robots" content="noindex, follow">
  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="icon" href="/icon.svg" type="image/svg+xml">
  <meta name="theme-color" content="#FCF7F0">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Lora:wght@400;500&display=swap">
  <link rel="stylesheet" href="css/style.css">
  <script src="js/dados.js" defer></script>
  <script src="js/main.js" defer></script>
</head>

<body>
  <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>

  <header class="mx-auto flex max-w-[48rem] items-center justify-between px-4 pt-8 sm:px-6">
    <a class="marca" href="./">
      <span class="marca__nome" data-dado="auto.nome">Ana Paula</span>
      <span class="marca__apoio"><span data-dado="profissional.profissao">Psicóloga</span><span data-dado-if="auto.crp" data-dado="auto.crp"></span></span>
    </a>
    <a class="link-draw" href="./">← Voltar ao site</a>
  </header>

  <!-- RASCUNHO: texto geral, revise antes de publicar. -->
  <main class="mx-auto max-w-[48rem] px-4 pt-16 pb-24 sm:px-6" id="conteudo">
    <p class="text-xs font-medium tracking-[0.16em] text-marca-forte uppercase">LGPD · Lei nº 13.709/2018</p>
    <h1 class="mt-4 text-[clamp(2.25rem,1.6rem+2.6vw,3.5rem)] leading-[1.05] tracking-[-0.02em]"><em>Política</em> de privacidade</h1>
    <p class="mt-4 text-sm text-muted">Última atualização: novembro de 2026.</p>

    <div class="politica mt-12 space-y-10 text-[1.0625rem] leading-relaxed text-muted">
      <section>
        <h2>Quem é responsável pelos dados</h2>
        <p>Este site pertence a <strong data-dado="profissional.nomeCompleto">Ana Paula Ferreira</strong>, psicóloga<span data-dado-if="auto.crp"> (<span data-dado="auto.crp"></span>)</span>, que é a responsável pelo tratamento dos dados pessoais descritos nesta política.</p>
      </section>

      <section>
        <h2>Quais dados este site coleta</h2>
        <p>O site é apenas informativo: não tem formulários, cadastro, área de login nem ferramentas de rastreamento ou publicidade, e não usa cookies próprios.</p>
        <p>Como em qualquer site, a empresa de hospedagem (Cloudflare) registra dados técnicos de acesso, como endereço IP e tipo de navegador, para segurança e funcionamento. As fontes de texto são carregadas do Google Fonts, que também recebe o endereço IP do visitante.</p>
      </section>

      <section>
        <h2>Quando você entra em contato</h2>
        <p>Ao clicar em “Agendar primeira conversa”, você é direcionado ao WhatsApp ou a outro canal de sua escolha. As informações que você enviar por lá, como nome, telefone e o motivo do contato, são usadas apenas para responder e organizar o atendimento.</p>
        <p>Esses dados são tratados com sigilo, conforme a LGPD e o Código de Ética Profissional do Psicólogo, e não são compartilhados com terceiros, exceto quando exigido por lei.</p>
      </section>

      <section>
        <h2>Seus direitos</h2>
        <p>Pela LGPD, você pode, a qualquer momento, pedir para confirmar se seus dados são tratados, acessar, corrigir ou excluir seus dados e revogar o seu consentimento.</p>
        <p data-dado-if="contato.email">Para isso, escreva para <a class="link" href="#" data-dado="contato.email" data-dado-attr="href:auto.emailLink"></a>.</p>
      </section>

      <section>
        <h2>Alterações</h2>
        <p>Esta política pode ser atualizada. A data no topo da página indica a versão mais recente.</p>
      </section>
    </div>
  </main>
</body>

</html>
```

### `404.html`

Página de erro.

```html
<!doctype html>
<html lang="pt-BR">

<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Página não encontrada · Ana Paula Ferreira</title>
  <meta name="robots" content="noindex">
  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="icon" href="/icon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Lora:wght@400;500&display=swap">
  <link rel="stylesheet" href="/css/style.css">
</head>

<body>
  <main class="mx-auto flex min-h-svh max-w-xl flex-col items-start justify-center gap-6 px-4 py-16 sm:px-6">
    <p class="text-sm font-medium tracking-[0.14em] text-muted uppercase">Erro 404</p>
    <h1 class="text-display"><em class="block">Página</em> não encontrada</h1>
    <p class="text-lg text-muted">O endereço pode ter mudado ou não existir mais.</p>
    <a class="btn-flow mt-2" href="/">
      <span class="btn-flow__label"><span class="btn-flow__text">Voltar para o início</span></span>
          <span class="btn-flow__dot" aria-hidden="true"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    </a>
  </main>
</body>

</html>
```

### `_headers`

Cabeçalhos de cache e segurança (Cloudflare Pages).

```text
# Cloudflare Pages: cabeçalhos HTTP
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-Frame-Options: SAMEORIGIN

# Fotos não mudam de nome sem mudar de conteúdo: cache longo
/assets/img/*
  Cache-Control: public, max-age=31536000, immutable

# CSS e JS mantêm o mesmo nome a cada versão: o navegador sempre confere
# se há atualização (evita visitante preso numa versão antiga)
/css/*
  Cache-Control: public, max-age=0, must-revalidate
/js/*
  Cache-Control: public, max-age=0, must-revalidate
```

### `site.webmanifest`

Manifesto (ícones e cores).

```json
{
  "short_name": "Ana Paula Ferreira",
  "name": "Ana Paula Ferreira · Psicóloga",
  "lang": "pt-BR",
  "icons": [
    { "src": "/icon.png", "type": "image/png", "sizes": "192x192" },
    { "src": "/icon-512.png", "type": "image/png", "sizes": "512x512" }
  ],
  "start_url": "/",
  "display": "browser",
  "background_color": "#FCF7F0",
  "theme_color": "#7A2B2D"
}
```

### `robots.txt`

Robots padrão (o build gera um com sitemap quando há domínio).

```text
User-agent: *
Allow: /
```

### `.gitignore`

Arquivos ignorados pelo Git.

```text
# Dependências e build (a Cloudflare Pages gera o dist/ sozinha)
node_modules/
dist/
.cache/

# Configurações locais da máquina / editores (não versionar)
.claude/
.idea/
.vscode/
.mcp.json

# Sistema
.DS_Store
Thumbs.db
```
