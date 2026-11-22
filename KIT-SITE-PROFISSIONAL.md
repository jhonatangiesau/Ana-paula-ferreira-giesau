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

> Gerado em 2026-11-22 a partir do projeto original.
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
  <meta name="theme-color" content="#FFFFFF">

  <!-- Fontes: DM Sans (texto e títulos) + Cormorant (itálico de destaque e marca) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,500;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap">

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
  <!-- Símbolo Ψ (psi) desenhado em SVG: as fontes do site não têm a letra grega -->
  <svg width="0" height="0" class="absolute" aria-hidden="true" focusable="false">
    <symbol id="psi" viewBox="0 0 40 48">
      <g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M7 9c0 13 5 20 13 20s13-7 13-20"/>
        <path d="M20 4v40"/>
        <path d="M14 44h12M4 9h6M30 9h6M17 4h6"/>
      </g>
    </symbol>

    <!-- Ícones dos temas ("Como posso ajudar"): traço fino, desenháveis (pathLength=1) -->
    <symbol id="icone-ansiedade" viewBox="0 0 24 24">
      <path pathLength="1" d="M3 9h11a3 3 0 1 0-3-3"/><path pathLength="1" d="M3 13h15a3 3 0 1 1-3 3"/><path pathLength="1" d="M3 17h6"/>
    </symbol>
    <symbol id="icone-tristeza" viewBox="0 0 24 24">
      <path pathLength="1" d="M7 15a4 4 0 1 1 1.2-7.8A5 5 0 0 1 18 9a3 3 0 0 1 0 6H7Z"/><path pathLength="1" d="M9 18l-1 2.5M13 18l-1 2.5M17 18l-1 2.5"/>
    </symbol>
    <symbol id="icone-estresse" viewBox="0 0 24 24">
      <path pathLength="1" d="M3 8.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7Z"/><path pathLength="1" d="M21.5 10.5v3"/><path pathLength="1" d="M6.5 10v4"/>
    </symbol>
    <symbol id="icone-luto" viewBox="0 0 24 24">
      <path pathLength="1" d="M20 4C11 4 5 9 5 16c0 1.4.3 2.6.8 3.6C14 19 20 13 20 4Z"/><path pathLength="1" d="M4 21c3-5 6.5-8.5 11-12"/>
    </symbol>
    <symbol id="icone-autoestima" viewBox="0 0 24 24">
      <path pathLength="1" d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z"/>
    </symbol>
    <symbol id="icone-relacionamentos" viewBox="0 0 24 24">
      <path pathLength="1" d="M9 16.5a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"/><path pathLength="1" d="M15 17.5a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"/>
    </symbol>
    <symbol id="icone-familia" viewBox="0 0 24 24">
      <path pathLength="1" d="M3.5 11 12 4l8.5 7"/><path pathLength="1" d="M5.5 9.5V20h13V9.5"/><path pathLength="1" d="M12 17.5s-3-1.8-3-4a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 2.2-3 4-3 4Z"/>
    </symbol>
    <symbol id="icone-adolescencia" viewBox="0 0 24 24">
      <path pathLength="1" d="M12 3.5l2.4 5 5.4.6-4 3.7 1.1 5.4L12 15.5l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6 2.4-5Z"/>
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
  <header class="fixed inset-x-0 top-0 z-50" data-header>
    <div class="header-bar flex items-center justify-between gap-6">

      <a class="flex shrink-0 flex-col leading-none text-ink no-underline" href="#inicio" aria-label="Início">
        <span class="font-serif text-[1.375rem] font-medium whitespace-nowrap md:text-[1.625rem]" data-dado="auto.nome">Ana Paula Ferreira</span>
        <span class="mt-1 text-[0.6875rem] font-medium tracking-[0.14em] text-muted uppercase" data-dado="profissional.profissao">Psicóloga</span>
      </a>

      <nav class="hidden lg:block" aria-label="Principal">
        <ul class="nav-lista flex items-center gap-6" role="list" data-nav-desktop>
          <li><a class="nav-link" href="#sobre" data-nav-link>Sobre mim</a></li>
          <li><a class="nav-link" href="#ajuda" data-nav-link>Como posso ajudar</a></li>
          <li><a class="nav-link" href="#atendimento" data-nav-link>Atendimento</a></li>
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
        <li><a class="menu-panel__link" href="#ajuda" data-nav-link>Como posso ajudar</a></li>
        <li><a class="menu-panel__link" href="#atendimento" data-nav-link>Atendimento</a></li>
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
    <section class="relative" id="inicio" aria-labelledby="hero-titulo">
      <div class="mx-auto grid max-w-[82rem] gap-12 px-4 pt-28 pb-6 sm:px-6 md:px-8 md:pt-36 md:pb-10
                  lg:min-h-svh lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-10 lg:pt-32 lg:pb-16 xl:gap-20">

        <!-- Texto: headline → subheadline → botões -->
        <div class="lg:col-span-7">
          <h1 class="max-w-[13ch] text-display" id="hero-titulo">
            <em class="block" data-dado="hero.tituloDestaque">Um espaço seguro</em>
            <span data-dado="hero.tituloAntes">para </span><span class="text-rosa-texto" data-dado="hero.tituloCor">cuidar de você</span><span data-dado="hero.tituloDepois">, no seu tempo</span>
          </h1>

          <p class="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted md:mt-8 md:text-xl" data-dado="hero.subtitulo">
            Psicoterapia com escuta acolhedora, ética e sigilosa.
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 md:mt-10">
            <a class="btn-flow" href="#contato" data-dado-attr="href:auto.agendarLink">
              <span class="btn-flow__label"><span class="btn-flow__text" data-dado="contato.botaoAgendar">Marcar primeira sessão</span></span>
          <span class="btn-flow__dot" aria-hidden="true"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
            </a>
            <a class="link-draw" href="#ajuda" data-dado="hero.linkSecundario">Como posso ajudar você</a>
          </div>
        </div>

        <!-- Foto + cartão de modalidade (metade sobre a foto, metade sobre o fundo) -->
        <div class="relative mb-24 sm:mb-20 lg:col-span-5 lg:mb-0 lg:ml-auto lg:w-full lg:max-w-[30rem]">
          <div class="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-[#8E9196] md:aspect-[16/11] lg:aspect-[4/5] lg:rounded-[2rem]">
            <picture>
              <source type="image/avif"
                      srcset="assets/img/detalhe-01-480.avif 480w, assets/img/detalhe-01-800.avif 800w, assets/img/detalhe-01-1200.avif 1200w, assets/img/detalhe-01-1600.avif 1600w"
                      sizes="(min-width: 1100px) 480px, (min-width: 768px) 90vw, 100vw">
              <source type="image/webp"
                      srcset="assets/img/detalhe-01-480.webp 480w, assets/img/detalhe-01-800.webp 800w, assets/img/detalhe-01-1200.webp 1200w, assets/img/detalhe-01-1600.webp 1600w"
                      sizes="(min-width: 1100px) 480px, (min-width: 768px) 90vw, 100vw">
              <img class="absolute inset-0 size-full object-cover object-[50%_14%] md:object-[50%_24%] lg:object-[50%_16%]"
                   src="assets/img/detalhe-01-800.webp" width="1200" height="1800"
                   alt="Ana Paula Ferreira, psicóloga, de braços cruzados e olhar sereno em retrato de estúdio"
                   data-dado-attr="alt:hero.fotoAlt"
                   fetchpriority="high" decoding="async">
            </picture>
          </div>

          <ul class="modal-card absolute inset-x-4 -bottom-14 z-10 divide-y divide-surface-2
                     sm:inset-x-auto sm:left-6 sm:-bottom-12 sm:w-80
                     lg:-left-16 lg:bottom-10 lg:w-72"
              role="list" aria-label="Modalidades de atendimento">
            <li data-dado-if="auto.presencialTexto">
              <a class="modal-card__item" href="#atendimento">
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
              <a class="modal-card__item" href="#atendimento">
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
    <section class="faixa relative overflow-hidden bg-dark py-4 text-white md:py-5" aria-label="Sobre o atendimento" data-faixa>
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
    <section class="pt-20 pb-14 md:pt-28 md:pb-20 lg:pt-32 lg:pb-24" id="sobre" aria-labelledby="sobre-titulo">
      <div class="mx-auto grid max-w-[82rem] gap-10 px-4 sm:px-6 md:px-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-8 lg:px-10 xl:gap-x-20">

        <!-- Rótulo + título -->
        <header class="revela lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:self-end" data-anima>
          <p class="flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-rosa-forte uppercase">
            <svg class="h-4 w-3.5" viewBox="0 0 40 48" aria-hidden="true" focusable="false"><use href="#psi"/></svg>
            <span data-dado="sobre.rotulo">Sobre mim</span>
          </p>
          <h2 class="mt-4 text-[clamp(2.25rem,1.6rem+2.6vw,3.75rem)] leading-[1.04] tracking-[-0.035em]" id="sobre-titulo">
            <em data-dado="sobre.tituloDestaque">Prazer,</em> <span data-dado="sobre.titulo">eu sou a Ana Paula</span>
          </h2>
        </header>

        <!-- Foto + selo giratório -->
        <div class="revela relative mx-auto w-full max-w-[30rem] lg:col-span-5 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:self-center" style="--atraso: 120ms" data-anima>
          <div class="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-[#8E9196] lg:rounded-[2rem]">
            <picture>
              <source type="image/avif"
                      srcset="assets/img/sobre-480.avif 480w, assets/img/sobre-800.avif 800w, assets/img/sobre-1200.avif 1200w"
                      sizes="(min-width: 1100px) 480px, (min-width: 480px) 480px, 100vw">
              <source type="image/webp"
                      srcset="assets/img/sobre-480.webp 480w, assets/img/sobre-800.webp 800w, assets/img/sobre-1200.webp 1200w"
                      sizes="(min-width: 1100px) 480px, (min-width: 480px) 480px, 100vw">
              <img class="absolute inset-0 size-full object-cover object-[50%_18%]"
                   src="assets/img/sobre-800.webp" width="1200" height="1800"
                   alt="Ana Paula Ferreira, psicóloga, sorrindo, com as mãos nos bolsos, em retrato de estúdio"
                   data-dado-attr="alt:sobre.fotoAlt"
                   loading="lazy" decoding="async">
            </picture>
          </div>

          <!-- Selo: texto girando em volta do Ψ (decorativo; a mesma informação está ao lado) -->
          <div class="selo absolute -top-7 right-3 size-28 sm:-right-6 md:size-32 lg:-top-9 lg:-right-10" aria-hidden="true">
            <svg class="size-full" viewBox="0 0 120 120" focusable="false">
              <circle cx="60" cy="60" r="59" fill="#FFFFFF"/>
              <g class="selo__texto">
                <path id="selo-circulo" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" fill="none"/>
                <text font-size="7.4" font-weight="500" fill="#1F1A17" font-family="DM Sans, sans-serif">
                  <textPath href="#selo-circulo" textLength="280" lengthAdjust="spacing" data-dado="auto.selo">PSICOLOGIA HISTÓRICO-CULTURAL • ADOLESCENTES E ADULTOS • </textPath>
                </text>
              </g>
              <use href="#psi" x="47" y="44" width="26" height="32" class="text-rosa-forte"/>
            </svg>
          </div>
        </div>

        <!-- Texto + informações -->
        <div class="lg:col-span-6 lg:col-start-7 lg:row-start-2">
          <div class="revela max-w-[36rem] space-y-4 text-[1.0625rem] leading-relaxed text-muted md:text-lg" style="--atraso: 200ms" data-anima data-dado-lista="sobre.paragrafos"><template>
            <p>{{item}}</p>
          </template></div>

          <!-- Informações com ícones que se desenham ao aparecer na tela -->
          <dl class="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-6" data-anima>
            <div class="info-icone" style="--atraso: 0ms" data-dado-if="profissional.abordagem">
              <span class="info-icone__circulo" aria-hidden="true">
                <!-- Broto: desenvolvimento humano -->
                <svg viewBox="0 0 24 24"><path pathLength="1" d="M12 21v-9"/><path pathLength="1" d="M12 13c0-4-3-6.5-7-6.5 0 4 3 6.5 7 6.5Z"/><path pathLength="1" d="M12 11c0-3.5 2.6-5.5 6-5.5 0 3.5-2.6 5.5-6 5.5Z"/><path pathLength="1" d="M7.5 21h9"/></svg>
              </span>
              <dt class="mt-4 text-[0.6875rem] font-medium tracking-[0.14em] text-muted uppercase">Abordagem</dt>
              <dd class="mt-1 text-[0.9375rem] font-medium leading-snug" data-dado="profissional.abordagem"></dd>
            </div>
            <div class="info-icone" style="--atraso: 180ms" data-dado-if="profissional.publico">
              <span class="info-icone__circulo" aria-hidden="true">
                <!-- Duas pessoas: adolescentes e adultos -->
                <svg viewBox="0 0 24 24"><path pathLength="1" d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path pathLength="1" d="M2.5 20c.6-3.6 3.2-6 6.5-6s5.9 2.4 6.5 6"/><path pathLength="1" d="M16.5 11.5a2.75 2.75 0 1 0 0-5.5"/><path pathLength="1" d="M18 14.5c2 .7 3.2 2.7 3.5 5.5"/></svg>
              </span>
              <dt class="mt-4 text-[0.6875rem] font-medium tracking-[0.14em] text-muted uppercase">Atendo</dt>
              <dd class="mt-1 text-[0.9375rem] font-medium leading-snug" data-dado="profissional.publico"></dd>
            </div>
            <div class="info-icone" style="--atraso: 360ms" data-dado-if="auto.formacaoTexto">
              <span class="info-icone__circulo" aria-hidden="true">
                <!-- Capelo: formação -->
                <svg viewBox="0 0 24 24"><path pathLength="1" d="M12 4.5 2 9.5l10 5 10-5-10-5Z"/><path pathLength="1" d="M6 11.5v4.5c1.6 1.6 3.8 2.5 6 2.5s4.4-.9 6-2.5v-4.5"/><path pathLength="1" d="M22 9.5v5"/></svg>
              </span>
              <dt class="mt-4 text-[0.6875rem] font-medium tracking-[0.14em] text-muted uppercase">Formação</dt>
              <dd class="mt-1 text-[0.9375rem] font-medium leading-snug" data-dado="auto.formacaoTexto"></dd>
            </div>
          </dl>

          <ul class="mt-4 space-y-1 text-sm text-muted" role="list" data-dado-lista="profissional.cursos" data-dado-if="profissional.cursos"><template>
            <li>{{item}}</li>
          </template></ul>

          <p class="mt-4 text-sm text-muted" data-dado-if="auto.crp">
            Registro profissional: <span class="font-medium text-ink" data-dado="auto.crp"></span>
          </p>
        </div>

      </div>
    </section>

    <!-- ============================ COMO POSSO AJUDAR ============================ -->
    <section class="pb-20 md:pb-28 lg:pb-32" id="ajuda" aria-labelledby="ajuda-titulo">
      <div class="mx-auto max-w-[82rem] px-4 sm:px-6 md:px-8 lg:px-10">

        <!-- Cabeçalho: título à esquerda, texto à direita -->
        <div class="revela grid gap-6 border-t border-surface-2 pt-14 md:pt-20 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pt-24" data-anima>
          <header class="lg:col-span-7">
            <p class="flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-rosa-forte uppercase">
              <svg class="h-4 w-3.5" viewBox="0 0 40 48" aria-hidden="true" focusable="false"><use href="#psi"/></svg>
              <span data-dado="ajuda.rotulo">Como posso ajudar</span>
            </p>
            <h2 class="mt-4 max-w-[16ch] text-[clamp(2.25rem,1.6rem+2.6vw,3.75rem)] leading-[1.04] tracking-[-0.035em]" id="ajuda-titulo">
              <em data-dado="ajuda.tituloDestaque">Você não precisa</em> <span data-dado="ajuda.titulo">enfrentar tudo sem apoio</span>
            </h2>
          </header>
          <p class="max-w-[30rem] text-[1.0625rem] leading-relaxed text-muted md:text-lg lg:col-span-5 lg:justify-self-end" data-dado="ajuda.texto">
            Cada pessoa chega com uma história única.
          </p>
        </div>

        <!-- Cards dos temas (gerados a partir de ajuda.temas no dados.js) -->
        <ul class="temas mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-4 lg:gap-5" role="list"
            data-dado-lista="ajuda.temas" data-anima><template>
          <li class="tema-card info-icone">
            <span class="info-icone__circulo" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#icone-{{icone}}"/></svg></span>
            <h3 class="mt-8 text-[1.375rem] leading-tight tracking-[-0.02em]">{{titulo}}</h3>
            <p class="mt-3 text-[0.9375rem] leading-relaxed text-muted">{{texto}}</p>
          </li>
        </template></ul>

        <!-- Rodapé da seção -->
        <div class="mt-10 flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-6 md:mt-12">
          <p class="max-w-[34rem] text-[0.9375rem] text-muted" data-dado="ajuda.rodape">Não encontrou o que procura?</p>
          <a class="link-draw shrink-0" href="#contato" data-dado="ajuda.link" data-dado-attr="href:auto.agendarLink">Marcar uma conversa</a>
        </div>

      </div>
    </section>

    <!-- ============================== ATENDIMENTO ============================== -->
    <!-- Card grande em tons de linho/rosé, com luzes por dentro.
         Cards ligados por uma trilha de luz + foto que muda a cada etapa. -->
    <section class="px-2 md:px-4" id="atendimento" aria-labelledby="atendimento-titulo" data-fixar>
      <div class="painel isolate mx-auto max-w-[84rem] overflow-clip rounded-[2rem] md:rounded-[2.75rem]" data-painel>

      <!-- Fundo vivo: luzes rosa (seguem o mouse) + Ψ gigante girando -->
      <div class="painel__fundo" aria-hidden="true">
        <div class="painel__luz painel__luz--1"><span></span></div>
        <div class="painel__luz painel__luz--2"><span></span></div>
        <svg class="painel__psi" viewBox="0 0 40 48" focusable="false"><use href="#psi"/></svg>
      </div>

      <div class="mx-auto max-w-[76rem] px-5 py-16 sm:px-8 md:px-12 md:py-20 lg:px-14 lg:py-14">

        <!-- Etapas: cards conectados pela luz (esquerda) + foto que muda (direita) -->
        <div class="passos grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16" data-passos>

          <!-- Título + etapas com trilha de luz -->
          <div class="relative lg:col-span-6 lg:self-center">
            <header class="revela mb-8 md:mb-10" data-anima>
              <p class="flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-rosa-forte uppercase">
                <svg class="h-4 w-3.5" viewBox="0 0 40 48" aria-hidden="true" focusable="false"><use href="#psi"/></svg>
                <span data-dado="processo.rotulo">Atendimento</span>
              </p>
              <h2 class="mt-4 text-[clamp(2.25rem,1.6rem+2.6vw,3.75rem)] leading-[1.04] tracking-[-0.035em]" id="atendimento-titulo">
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
            <div class="mt-6 pl-16 md:pl-[4.25rem]">
              <a class="btn-flow" href="#contato" data-dado-attr="href:auto.agendarLink">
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
    <section class="py-20 md:py-28 lg:py-32" id="duvidas" aria-labelledby="duvidas-titulo">
      <div class="mx-auto grid max-w-[82rem] gap-12 px-4 sm:px-6 md:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">

        <!-- Coluna fixa: título + cartão de ajuda -->
        <aside class="revela lg:sticky lg:top-28 lg:col-span-4 lg:self-start" data-anima>
          <p class="flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-rosa-forte uppercase">
            <svg class="h-4 w-3.5" viewBox="0 0 40 48" aria-hidden="true" focusable="false"><use href="#psi"/></svg>
            <span data-dado="duvidas.rotulo">Dúvidas</span>
          </p>
          <h2 class="mt-4 text-[clamp(2.25rem,1.6rem+2.6vw,3.75rem)] leading-[1.04] tracking-[-0.035em]" id="duvidas-titulo">
            <em data-dado="duvidas.tituloDestaque">Perguntas</em> <span data-dado="duvidas.titulo">frequentes</span>
          </h2>
          <p class="mt-6 max-w-[24rem] text-[1.0625rem] leading-relaxed text-muted" data-dado="duvidas.texto">
            Algumas dúvidas comuns de quem está pensando em começar a terapia.
          </p>

          <div class="mt-10 hidden max-w-[24rem] rounded-[1.75rem] bg-rosa/12 p-7 lg:block">
            <span class="grid size-11 place-items-center rounded-full bg-rosa/35 text-rosa-forte" aria-hidden="true">
              <svg class="h-5 w-4" viewBox="0 0 40 48" focusable="false"><use href="#psi"/></svg>
            </span>
            <p class="mt-5 text-xl leading-snug tracking-[-0.02em]" data-dado="duvidas.ajudaTitulo">Ficou com alguma dúvida?</p>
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
          <div class="mt-10 rounded-[1.75rem] bg-rosa/12 p-7 lg:hidden">
            <p class="text-xl leading-snug tracking-[-0.02em]" data-dado="duvidas.ajudaTitulo">Ficou com alguma dúvida?</p>
            <p class="mt-2 text-[0.9375rem] text-muted" data-dado="duvidas.ajudaTexto">Me mande uma mensagem.</p>
            <a class="link-draw mt-3" href="#contato" data-dado="duvidas.ajudaLink" data-dado-attr="href:auto.agendarLink">Falar comigo</a>
          </div>
        </div>

      </div>
    </section>

    <!-- =============================== CTA FINAL =============================== -->
    <section class="px-2 md:px-4" id="contato" aria-labelledby="contato-titulo">
      <div class="cta relative isolate overflow-hidden rounded-[2rem] px-6 py-20 text-center text-white md:rounded-[3rem] md:py-28 lg:py-32" data-anima>

        <!-- Dois Ψ que se desenham nas laterais (decorativos) -->
        <svg class="cta__psi cta__psi--1" viewBox="0 0 40 48" aria-hidden="true" focusable="false">
          <path pathLength="1" d="M7 9c0 13 5 20 13 20s13-7 13-20"/><path pathLength="1" d="M20 4v40"/><path pathLength="1" d="M14 44h12M4 9h6M30 9h6M17 4h6"/>
        </svg>
        <svg class="cta__psi cta__psi--2" viewBox="0 0 40 48" aria-hidden="true" focusable="false">
          <path pathLength="1" d="M7 9c0 13 5 20 13 20s13-7 13-20"/><path pathLength="1" d="M20 4v40"/><path pathLength="1" d="M14 44h12M4 9h6M30 9h6M17 4h6"/>
        </svg>

        <p class="cta__entra flex items-center justify-center gap-2 text-xs font-medium tracking-[0.16em] text-white/85 uppercase">
          <svg class="h-4 w-3.5" viewBox="0 0 40 48" aria-hidden="true" focusable="false"><use href="#psi"/></svg>
          <span data-dado="ctaFinal.rotulo">Vamos conversar?</span>
        </p>
        <h2 class="cta__entra mx-auto mt-5 max-w-[15ch] text-[clamp(2.5rem,1.55rem+3.9vw,4.75rem)] leading-[1.02] tracking-[-0.04em]"
            style="--atraso: 100ms" id="contato-titulo">
          <em data-dado="ctaFinal.tituloDestaque">O primeiro passo</em> <span data-dado="ctaFinal.titulo">pode ser uma conversa</span>
        </h2>
        <p class="cta__entra mx-auto mt-6 max-w-[34rem] text-[1.0625rem] leading-relaxed text-white/85 md:text-lg" style="--atraso: 200ms" data-dado="ctaFinal.texto">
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
          <p class="font-serif text-[2rem] leading-none font-medium" data-dado="auto.nome">Ana Paula Ferreira</p>
          <p class="mt-2 text-[0.6875rem] font-medium tracking-[0.16em] text-on-dark-muted uppercase" data-dado="profissional.profissao">Psicóloga</p>
          <p class="mt-1 text-sm text-rosa" data-dado-if="auto.crp" data-dado="auto.crp"></p>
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

  /* Paleta: branco + rosa avermelhado pastel */
  --color-bg: #FFFFFF;
  --color-surface: #F6F1EC;   /* off-white quente: seções alternadas */
  --color-surface-2: #ECE4DD; /* bordas suaves */
  --color-ink: #1F1A17;       /* texto principal (17:1) */
  --color-muted: #5E5550;     /* texto secundário (7,3:1) */
  --color-rosa: #EBA6A3;       /* botões (texto escuro sobre ele: 8,6:1) */
  --color-rosa-forte: #B04D52; /* onda do hover, links e foco (5,2:1) */
  --color-rosa-texto: #C8686B; /* destaque em títulos grandes (3,7:1, AA para texto grande) */
  --color-argila: #C9A493;    /* só decorativo, nunca texto */
  --color-dark: #211C1A;      /* seções escuras */
  --color-on-dark-muted: #BDB3AD; /* texto secundário sobre o escuro (8,2:1) */

  /* Tipografia */
  --font-sans: "DM Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-serif: "Cormorant", "Cormorant Garamond", Georgia, serif;

  --text-display: clamp(2.5rem, 1.55rem + 3.9vw, 4.75rem);
  --text-display--line-height: 1.02;
  --text-display--letter-spacing: -0.04em;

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
    --textura: radial-gradient(circle at center, rgb(176 77 82 / 0.22) 1px, transparent 1.5px);
    --textura-tamanho: 22px 22px;
  }

  [data-textura="linhas"] {
    --textura:
      repeating-linear-gradient(90deg, rgb(31 26 23 / 0.055) 0 1px, transparent 1px 100%);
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
    @apply font-normal text-balance;
  }

  /* Trecho em destaque dos títulos: serifa itálica, como na referência */
  h1 em, h2 em, h3 em {
    @apply font-serif font-normal italic;
    font-size: 1.12em;
    letter-spacing: -0.02em;
    line-height: 0.9;
  }

  ::selection {
    @apply bg-argila text-ink;
  }

  :focus-visible {
    @apply rounded-[4px] outline-2 outline-offset-[3px] outline-rosa-forte;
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
     Pílula rosa pastel com uma bolinha rosa forte + seta à direita.
     No hover: a bolinha se expande e preenche o botão, a seta gira de ↗ para →
     e o texto "rola" para cima, trocando por uma cópia branca. */
  .btn-flow {
    @apply relative isolate inline-flex min-h-12 items-center gap-4 overflow-hidden rounded-full bg-rosa
           py-1.5 pr-1.5 pl-6 text-[0.9375rem] font-medium whitespace-nowrap text-ink no-underline;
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
    background-color: var(--btn-circulo, var(--color-rosa-forte));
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
    border-color: rgb(31 26 23 / 0.08);
    border-radius: 2rem; /* raio real (não 999px): o arredondamento anima de forma gradual */
    background-color: rgb(255 255 255 / 0.82);
    box-shadow: 0 12px 32px -14px rgb(31 26 23 / 0.28);
    -webkit-backdrop-filter: blur(16px) saturate(140%);
    backdrop-filter: blur(16px) saturate(140%);
  }

  @media (min-width: 48rem) {
    .is-floating .header-bar {
      max-width: min(64rem, calc(100% - 2rem));
      margin-top: 0.875rem;
      padding-inline: 1.75rem 0.5rem;
    }
  }

  /* ---- Menu desktop ----
     Entrada em sequência ao carregar + pílula rosa que desliza por trás do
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
    @apply text-rosa-forte;
  }

  .nav-indicador {
    position: absolute;
    top: 50%;
    left: 0;
    z-index: -1;
    height: 2.25rem;
    margin-top: -1.125rem;
    border-radius: 999px;
    background-color: rgb(235 166 163 / 0.22);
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
           transition-[color,padding] duration-300 hover:pl-2 hover:text-rosa-forte;
  }

  /* Numeração discreta antes de cada link: 01, 02… */
  .menu-panel__link::before {
    content: counter(menu, decimal-leading-zero);
    font-family: var(--font-sans);
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.1em;
    color: var(--color-rosa-forte);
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
    box-shadow: 0 24px 48px -20px rgb(31 26 23 / 0.35), 0 2px 6px rgb(31 26 23 / 0.06);
    -webkit-backdrop-filter: blur(16px) saturate(140%);
    backdrop-filter: blur(16px) saturate(140%);
  }

  .modal-card__item {
    @apply flex items-center gap-3 rounded-xl px-3 py-2.5 no-underline transition-colors duration-300 hover:bg-rosa/20;
  }

  .modal-card__icon {
    @apply grid size-9 shrink-0 place-items-center rounded-full bg-rosa/35 text-rosa-forte;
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
    font-weight: 300;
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

  /* Ψ em rosa, "respirando" devagar */
  .faixa__psi {
    width: clamp(0.875rem, 0.8rem + 0.35vw, 1.125rem);
    height: auto;
    flex-shrink: 0;
    color: var(--color-rosa);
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
           bg-dark/70 text-white transition-colors duration-300 hover:bg-white/15 md:right-5;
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
    @apply grid size-14 place-items-center rounded-full bg-rosa/25 text-rosa-forte;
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
    background-color: var(--color-rosa);
    color: var(--color-ink);
    transform: translateY(-4px) scale(1);
    transition-delay: 0ms;
  }

  .info-icone:hover .info-icone__circulo svg {
    transform: rotate(-8deg) scale(1.06);
  }

  /* ---- Cards dos temas (Como posso ajudar) ---- */
  .tema-card {
    @apply relative flex flex-col rounded-[1.75rem] bg-rosa/12 p-7 md:p-8;
    counter-increment: tema;
    transition:
      background-color 0.4s var(--ease-soft),
      transform 0.6s var(--ease-soft),
      opacity 0.7s var(--ease-soft);
  }

  .temas {
    counter-reset: tema;
  }

  /* Numeração discreta no canto: 01, 02, 03… */
  .tema-card::after {
    content: counter(tema, decimal-leading-zero);
    position: absolute;
    top: 1.75rem;
    right: 1.75rem;
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.1em;
    color: var(--color-muted);
  }

  .tema-card:hover {
    background-color: rgb(235 166 163 / 0.24);
    transform: translateY(-4px);
  }

  /* Entrada em sequência: cards sobem de leve e o ícone se desenha */
  .temas > li:nth-of-type(1) { --atraso: 0ms; }
  .temas > li:nth-of-type(2) { --atraso: 120ms; }
  .temas > li:nth-of-type(3) { --atraso: 240ms; }
  .temas > li:nth-of-type(4) { --atraso: 360ms; }
  .temas > li:nth-of-type(5) { --atraso: 480ms; }
  .temas > li:nth-of-type(6) { --atraso: 600ms; }
  .temas > li:nth-of-type(n+7) { --atraso: 720ms; }

  .js .temas[data-anima] .tema-card {
    opacity: 0;
    transform: translateY(calc(var(--dir, 1) * 1.25rem));
    transition-delay: 0ms, var(--atraso), var(--atraso);
  }

  .js .temas[data-anima].is-visible .tema-card {
    opacity: 1;
    transform: none;
  }

  .js .temas[data-anima].is-visible .tema-card:hover {
    transform: translateY(-4px);
    transition-delay: 0ms;
  }

  /* ==== "Atendimento": fundo branco com luzes suaves + cards ligados por luz + foto ==== */

  /* Fundo: luzes rosa flutuando (e seguindo o mouse via --mx/--my) + Ψ gigante */
  /* Card fixo na tela enquanto as etapas avançam (posição definida pelo JS) */
  .painel.is-fixado {
    position: sticky;
    top: var(--fixar-topo, 6rem);
  }

  /* Card grande da seção: linho → rosé, com brilho interno sutil */
  .painel {
    position: relative;
    background:
      radial-gradient(120% 80% at 0% 0%, rgb(255 255 255 / 0.85), transparent 55%),
      linear-gradient(155deg, #FBF5F1 0%, #F7ECE7 50%, #F2E2DC 100%);
    box-shadow:
      inset 0 0 0 1px rgb(255 255 255 / 0.7),
      0 30px 60px -40px rgb(176 77 82 / 0.35);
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
    background: radial-gradient(circle, rgb(235 166 163 / 0.22), rgb(235 166 163 / 0.08) 40%, transparent 66%);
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
    border: 1px solid var(--color-rosa);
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
    box-shadow: 0 10px 28px -24px rgb(31 26 23 / 0.3);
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
    font-size: 1.1875rem;
    line-height: 1.25;
    letter-spacing: -0.02em;
    color: var(--color-ink);
    transition: color 0.4s var(--ease-soft);
  }

  @media (min-width: 48rem) {
    .passo-item__titulo { font-size: 1.3125rem; }
  }

  .passo-item__topo:hover .passo-item__titulo { color: var(--color-rosa-forte); }

  /* Seta (chevron) que gira ao abrir */
  .passo-item__seta {
    position: relative;
    width: 2rem;
    height: 2rem;
    flex-shrink: 0;
    border-radius: 999px;
    background-color: rgb(235 166 163 / 0.18);
    transition: transform 0.5s var(--ease-soft), background-color 0.4s var(--ease-soft);
  }

  .passo-item__seta::before {
    content: "";
    position: absolute;
    top: 45%;
    left: 50%;
    width: 0.45rem;
    height: 0.45rem;
    border-right: 1.5px solid var(--color-rosa-forte);
    border-bottom: 1.5px solid var(--color-rosa-forte);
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
    background-color: #8E9196;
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
    background-color: var(--color-rosa);
    color: var(--color-ink);
    box-shadow: 0 0 22px rgb(235 166 163 / 0.55);
  }

  .passo-item.is-aceso .passo-item__etapa { color: var(--color-rosa-forte); }

  /* Etapa atual: aberta e em destaque */
  .passo-item.is-atual .passo-item__no::after { animation: pulso 2.4s ease-out infinite; }

  .passo-item.is-atual .passo-item__card {
    border-color: rgb(235 166 163 / 0.6);
    background-color: #FFFFFF;
    box-shadow: 0 24px 50px -28px rgb(176 77 82 / 0.38);
  }

  .passo-item.is-atual .passo-item__seta {
    background-color: var(--color-rosa);
    transform: rotate(180deg);
  }

  .js .passo-item.is-atual .passo-item__corpo { grid-template-rows: 1fr; }

  .js .passo-item.is-atual .passo-item__interno > * {
    opacity: 1;
    transform: none;
    transition-delay: 0.15s;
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
    background-color: rgb(31 26 23 / 0.1);
    pointer-events: none;
  }

  .trilha__luz {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: linear-gradient(180deg, rgb(235 166 163 / 0.4), var(--color-rosa) 55%, var(--color-rosa-forte));
    box-shadow: 0 0 12px rgb(235 166 163 / 0.7);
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
    background-color: var(--color-rosa-forte);
    box-shadow:
      0 0 0 4px rgb(235 166 163 / 0.45),
      0 0 18px 6px rgb(235 166 163 / 0.8),
      0 0 40px 12px rgb(235 166 163 / 0.45);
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
    background-color: #8E9196;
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
    background: linear-gradient(to bottom, transparent, rgb(20 16 14 / 0.6));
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
    color: var(--color-rosa);
  }

  /* Informações práticas em "pílulas" de vidro */
  .chip {
    @apply inline-flex items-center gap-2.5 rounded-full border border-white bg-white/85 px-4 py-2.5 text-sm text-ink
           transition-colors duration-300 hover:border-rosa;
    -webkit-backdrop-filter: blur(10px);
    backdrop-filter: blur(10px);
  }

  .chip__rotulo {
    @apply text-[0.6875rem] font-medium tracking-[0.14em] text-rosa-forte uppercase;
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
    font-size: clamp(1.125rem, 1.05rem + 0.35vw, 1.3125rem);
    line-height: 1.35;
    letter-spacing: -0.015em;
    color: var(--color-ink);
    transition: color 0.3s var(--ease-soft);
  }

  .faq-item__botao:hover,
  .faq-item.is-aberto .faq-item__botao {
    color: var(--color-rosa-forte);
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
    border-color: var(--color-rosa);
  }

  .faq-item.is-aberto .faq-item__icone {
    border-color: transparent;
    background-color: var(--color-rosa);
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

  /* Variante clara do botão (sobre fundo rosa forte) */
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
      radial-gradient(90% 120% at 100% 0%, rgb(235 166 163 / 0.55), transparent 60%),
      radial-gradient(80% 100% at 0% 100%, rgb(110 40 46 / 0.55), transparent 60%),
      linear-gradient(135deg, #B85A5E 0%, #A6464C 55%, #8E3A40 100%);
  }

  .cta__psi {
    position: absolute;
    z-index: -1;
    width: clamp(7rem, 4rem + 14vw, 17rem);
    height: auto;
    fill: none;
    stroke: rgb(255 255 255 / 0.28);
    stroke-width: 1.2;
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
    transition: stroke-dashoffset 2.4s var(--ease-soft) 0.2s;
  }

  .js .cta[data-anima].is-visible .cta__psi { stroke-dashoffset: 0; }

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
  .rodape__titulo {
    font-size: 0.6875rem;
    font-weight: 500;
    letter-spacing: 0.16em;
    color: var(--color-rosa);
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

  /* Ícones das redes: círculo que enche de rosa no hover */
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
    background-color: var(--color-rosa);
    color: var(--color-ink);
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
    color: var(--color-rosa-forte);
    text-decoration: underline;
    text-underline-offset: 0.2em;
  }

  /* ---- Selo giratório (Sobre mim): texto circular em volta do Ψ ---- */
  .selo {
    border-radius: 999px;
    filter: drop-shadow(0 14px 24px rgb(31 26 23 / 0.16));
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
    background-color: var(--color-rosa-forte);
    color: #FFFFFF;
    box-shadow: 0 14px 30px -10px rgb(176 77 82 / 0.6);
    transition: transform 0.45s var(--ease-soft), background-color 0.3s ease;
  }

  .wpp-flutuante__icone svg { width: 1.6rem; height: 1.6rem; }

  .wpp-flutuante__icone::after {
    content: "";
    position: absolute;
    inset: 0;
    border: 2px solid var(--color-rosa-forte);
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
    box-shadow: 0 10px 24px -12px rgb(31 26 23 / 0.35);
    opacity: 0;
    transform: translateX(0.75rem);
    transition: opacity 0.35s var(--ease-soft), transform 0.45s var(--ease-soft);
    pointer-events: none;
  }

  .wpp-flutuante:hover .wpp-flutuante__icone,
  .wpp-flutuante:focus-visible .wpp-flutuante__icone {
    transform: scale(1.08) rotate(-8deg);
    background-color: var(--color-rosa-forte);
  }

  .wpp-flutuante:hover .wpp-flutuante__rotulo,
  .wpp-flutuante:focus-visible .wpp-flutuante__rotulo {
    opacity: 1;
    transform: none;
  }

  /* Sem JavaScript: sem hambúrguer, botão de agendar sempre visível */
  .no-js [data-nav-toggle] { display: none; }
  .no-js .header-cta { display: inline-flex; }

  /* Pular para o conteúdo */
  .skip-link {
    @apply absolute top-4 left-4 z-[100] -translate-y-[200%] rounded-full bg-rosa-forte px-5 py-3 font-medium text-white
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
    tituloCor: "cuidar de você",            // trecho na cor rosa
    tituloDepois: ", no seu tempo",         // continuação após o trecho rosa
    subtitulo: "Psicoterapia com escuta acolhedora, ética e sigilosa. Atendimento presencial em Joinville e Itapoá e online para todo o Brasil.",
    linkSecundario: "Como posso ajudar você", // link de texto ao lado do botão (leva para "Como posso ajudar")
    fotoAlt: "Ana Paula Ferreira, psicóloga, de braços cruzados e olhar sereno em retrato de estúdio",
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
    fotoAlt: "Ana Paula Ferreira, psicóloga, sorrindo, com as mãos nos bolsos, em retrato de estúdio",
  },

  // Seção "Como posso ajudar". RASCUNHO dos textos: revise com a Ana Paula.
  // Cada tema: { icone, titulo, texto }.
  // Ícones disponíveis: "ansiedade", "tristeza", "estresse", "luto",
  //                     "autoestima", "relacionamentos", "familia", "adolescencia"
  ajuda: {
    rotulo: "Como posso ajudar",
    tituloDestaque: "Você não precisa",       // em itálico serifado
    titulo: "enfrentar tudo sem apoio",
    texto: "Cada pessoa chega com uma história única. Estes são alguns dos temas que acompanho na terapia, sempre olhando para você e para o contexto em que vive.",
    temas: [
      {
        icone: "ansiedade",
        titulo: "Ansiedade",
        texto: "Quando a preocupação toma conta e fica difícil desacelerar. Vamos entender juntos de onde ela vem e como aparece na sua rotina.",
      },
      {
        icone: "tristeza",
        titulo: "Tristeza e depressão",
        texto: "Desânimo, cansaço e a sensação de que as coisas perderam o sentido. Um espaço para acolher esse momento, sem pressa e sem julgamentos.",
      },
      {
        icone: "estresse",
        titulo: "Estresse e esgotamento",
        texto: "Sobrecarga no trabalho, nos estudos ou em casa. Olhar com cuidado para as exigências do dia a dia e para os limites que você sente.",
      },
      {
        icone: "luto",
        titulo: "Luto e perdas",
        texto: "A morte de alguém querido, um término ou uma mudança difícil. Cada perda tem o seu tempo e pode ser vivida com acompanhamento.",
      },
    ],
    rodape: "Não encontrou o que procura? Também podemos conversar sobre outras questões que você esteja vivendo.",
    link: "Marcar uma conversa",
  },

  // Seção "Atendimento" (passo a passo). RASCUNHO dos textos: revise.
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
        imagem: "whats",
        foco: "50% 45%",
        imagemAlt: "Celular sobre a mesa com notificações de mensagens pedindo informações sobre o atendimento",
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
        resposta: "É só me chamar pelo WhatsApp, no botão “Marcar primeira sessão”. Respondo suas dúvidas e combinamos o melhor dia e horário para você.",
      },
      {
        pergunta: "Este site atende emergências?",
        resposta: "Não. Este não é um serviço de urgência. Em caso de crise, ligue para o CVV (188, gratuito, 24 horas) ou para o SAMU (192), ou procure o pronto-socorro mais próximo.",
      },
    ],
  },

  // CTA final (bloco rosa antes do rodapé)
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
    imagemCompartilhamento: "assets/img/og-image.jpg", // 1200×630, aparece ao compartilhar o link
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
        pilula.style.transform = `translateX(${link.offsetLeft - folga}px)`;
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

    // Links internos (#sobre, #ajuda…): desliza até a seção em vez de saltar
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

    let atual = null;
    const ativar = (indice) => {
      if (indice === atual) return;
      atual = indice;
      itens.forEach((item, i) => {
        item.classList.toggle('is-aceso', i <= indice);
        item.classList.toggle('is-atual', i === indice);
        item.querySelector('.passo-item__topo')?.setAttribute('aria-expanded', String(i === indice));
      });
      fotos.forEach((f, i) => f.classList.toggle('is-ativa', i === indice));
      barras.forEach((b, i) => b.classList.toggle('is-cheio', i <= indice));
      if (legendaNumero) legendaNumero.textContent = String(indice + 1).padStart(2, '0');
      if (legendaTitulo) legendaTitulo.textContent = itens[indice].querySelector('.passo-item__titulo')?.textContent || '';
      acompanharAnimacao();
    };

    // ---- Fixação: o card fica parado na tela enquanto as etapas avançam ----
    // Quando o card cabe na tela, a seção ganha uma "pista" de rolagem extra e
    // o card fica sticky, centralizado. A rolagem dentro dessa pista define a
    // etapa: 1º terço → etapa 1, 2º → etapa 2, último → etapa 3. Se o card não
    // couber (telas baixas/celular), usa a posição do bloco na tela.
    const secao = raiz.closest('[data-fixar]');
    const cartao = secao?.querySelector('[data-painel]');
    let fixado = false;
    let topoFixo = 0;
    let pista = 1;

    const prepararFixacao = () => {
      if (!secao || !cartao) return;
      cartao.classList.remove('is-fixado');
      secao.style.minHeight = '';
      const vh = window.innerHeight;
      const folga = folgaDoHeader();
      // +40px de reserva: a etapa com texto mais longo deixa o card um pouco maior
      const altura = cartao.offsetHeight + 40;
      fixado = altura + folga <= vh;
      if (!fixado) return;
      topoFixo = Math.round(folga + (vh - folga - altura) / 2);
      pista = Math.round(vh * 0.55 * total); // rolagem dedicada às etapas
      cartao.style.setProperty('--fixar-topo', `${topoFixo}px`);
      cartao.classList.add('is-fixado');
      secao.style.minHeight = `${altura + pista}px`;
    };

    let travadoEm = null; // posição da rolagem quando a pessoa clicou num título
    const atualizar = () => {
      const vh = window.innerHeight;
      let progresso;
      if (fixado) {
        progresso = (topoFixo - secao.getBoundingClientRect().top) / pista;
      } else {
        const topo = caixa.getBoundingClientRect().top;
        progresso = (vh * 0.7 - topo) / (vh * 0.8);
        const fimDaPagina = window.scrollY + vh >= document.documentElement.scrollHeight - 4;
        if (fimDaPagina && topo < vh) progresso = 1;
      }
      progresso = Math.min(1, Math.max(0, progresso));
      trilha.style.setProperty('--progresso', progresso.toFixed(4));
      trilha.style.setProperty('--ponta-visivel', progresso > 0 && progresso < 1 ? 1 : 0);

      // Depois de um clique, a rolagem só volta a mandar após ~80px de movimento
      if (travadoEm !== null && Math.abs(window.scrollY - travadoEm) < 80) return;
      travadoEm = null;
      ativar(Math.min(total - 1, Math.floor(progresso * total)));
    };

    itens.forEach((item, i) => {
      item.querySelector('.passo-item__topo')?.addEventListener('click', () => {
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
    window.addEventListener('resize', recalcular);
    window.addEventListener('load', recalcular);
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
    let agendado = false;
    const atualizar = () => {
      agendado = false;
      const limite = hero ? hero.offsetHeight * 0.6 : 400;
      botao.classList.toggle('is-visivel', window.scrollY > limite);
    };
    window.addEventListener('scroll', () => {
      if (!agendado) { agendado = true; requestAnimationFrame(atualizar); }
    }, { passive: true });
    atualizar();
  };

  preencherDados();
  iniciarRolagemSuave();
  iniciarFaq();
  iniciarWhatsappFlutuante();
  iniciarHeader();
  iniciarFaixa();
  iniciarAnimacoes();
  iniciarPassos();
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
arquivo). Também gera a imagem de compartilhamento og-image.jpg (1200x630) a
partir de hero.jpg.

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
# whats: remove a marca d'água no canto inferior direito.
CORTES = {
    "whats": (0.0, 0.0, 1.0, 0.92),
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
hero = ORIGEM / "hero.jpg"
if hero.exists():
    im = abrir(hero)
    alvo_w, alvo_h = 1200, 630
    escala = alvo_w / im.width
    im = im.resize((alvo_w, round(im.height * escala)), Image.LANCZOS)
    topo = round(im.height * 0.08)  # enquadra o rosto, próximo ao topo
    im.crop((0, topo, alvo_w, topo + alvo_h)).save(
        DESTINO / "og-image.jpg", "JPEG", quality=82, optimize=True, progressive=True
    )
    print("ok  og-image.jpg (1200x630)")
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
  <meta name="theme-color" content="#FFFFFF">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,500;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap">
  <link rel="stylesheet" href="css/style.css">
  <script src="js/dados.js" defer></script>
  <script src="js/main.js" defer></script>
</head>

<body>
  <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>

  <header class="mx-auto flex max-w-[48rem] items-center justify-between px-4 pt-8 sm:px-6">
    <a class="flex flex-col leading-none text-ink no-underline" href="./">
      <span class="font-serif text-[1.5rem] font-medium" data-dado="auto.nome">Ana Paula Ferreira</span>
      <span class="mt-1 text-[0.6875rem] font-medium tracking-[0.14em] text-muted uppercase" data-dado="profissional.profissao">Psicóloga</span>
    </a>
    <a class="link-draw" href="./">← Voltar ao site</a>
  </header>

  <!-- RASCUNHO: texto geral, revise antes de publicar. -->
  <main class="mx-auto max-w-[48rem] px-4 pt-16 pb-24 sm:px-6" id="conteudo">
    <p class="text-xs font-medium tracking-[0.16em] text-rosa-forte uppercase">LGPD · Lei nº 13.709/2018</p>
    <h1 class="mt-4 text-[clamp(2.25rem,1.6rem+2.6vw,3.5rem)] leading-[1.05] tracking-[-0.035em]"><em>Política</em> de privacidade</h1>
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
        <p>Ao clicar em “Marcar primeira sessão”, você é direcionado ao WhatsApp ou a outro canal de sua escolha. As informações que você enviar por lá, como nome, telefone e o motivo do contato, são usadas apenas para responder e organizar o atendimento.</p>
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
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,500;1,400&family=DM+Sans:opsz,wght@9..40,400;9..40,500&display=swap">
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
  "background_color": "#FFFFFF",
  "theme_color": "#FFFFFF"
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
# Include your project-specific ignores in this file
# Read about how to use .gitignore: https://help.github.com/articles/ignoring-files
# Useful .gitignore templates: https://github.com/github/gitignore
node_modules
dist
.cache
```
