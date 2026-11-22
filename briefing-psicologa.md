# BRIEFING: SITE PARA PSICÓLOGA(O) AUTÔNOMA(O)

> Preencha os campos entre [colchetes] e cole este arquivo inteiro no início de uma conversa nova com o Claude.

---

## 0. REGRAS DE TRABALHO (Claude, leia com atenção)

1. Desenvolva **UMA fase por vez**, na ordem exata da seção 5.
2. Ao terminar cada fase, **pare e pergunte: "Posso seguir para a Fase X?"**. Não avance sem meu "OK" explícito.
3. Se eu pedir ajustes, corrija e peça o OK de novo antes de avançar.
4. Se faltar alguma informação (texto, foto, link), **pergunte** em vez de inventar. Nunca invente depoimentos, números, formações ou registros profissionais.
5. Entregue sempre os arquivos completos da fase (não trechos soltos), prontos para colar no projeto.
6. Ao final de cada fase, diga em 2 linhas o que foi feito e o que eu devo conferir no celular.

---

## 1. DADOS DA PROFISSIONAL

- Nome completo: [ ]
- Nome de divulgação (ex.: Dra. Ana Souza): [ ]
- Registro: CRP [ nº / região ] (obrigatório no rodapé)
- Abordagem (TCC, psicanálise, humanista etc.): [ ]
- Público atendido (adultos, adolescentes, casais): [ ]
- Temas de atuação (ansiedade, depressão, autoestima, luto, relacionamentos...): [ ]
- Modalidade: [online / presencial / ambos]
- Cidade/bairro (se presencial): [ ]
- Duração e frequência das sessões: [ ]
- Mostrar valores no site? [sim / não] → se sim: [ ]
- Convênios/reembolso: [ ]
- Formação e cursos: [ ]
- Mini bio (3 a 5 linhas, primeira pessoa): [ ]
- WhatsApp (com DDD): [ ]
- E-mail: [ ]
- Instagram: [ ]
- Link de agenda (opcional): [ ]
- Domínio desejado: [ ]

## 2. IDENTIDADE VISUAL

- Sensação desejada: [acolhedor, sereno, leve, sofisticado...]
- Paleta (hex): primária [ ] · secundária [ ] · fundo [ ] · texto [ ]
  (se não tiver, sugerir 2 opções em tons calmos e naturais, e esperar minha escolha)
- Fontes (Google Fonts): títulos [ ] · texto [ ]
- Logo: [anexado / não tenho]
- Fotos: [anexadas / não tenho → usar placeholders neutros]
- Referências de sites que gosto: [link 1] [link 2]
- O que NÃO quero: [ex.: cores fortes, aparência clínica/fria, excesso de ícones]

## 3. REQUISITOS TÉCNICOS (fixos)

- Site estático: HTML semântico + CSS puro (variáveis) + JavaScript vanilla. Sem frameworks.
- **Mobile-first**, breakpoints 480 / 768 / 1100px. Testar mentalmente em 360px de largura.
- Animações sutis e elegantes: revelar seções ao rolar (IntersectionObserver), transições suaves, hover states. Nada que cause tontura ou distração. Respeitar `prefers-reduced-motion`.
- Performance: imagens WebP/AVIF com `loading="lazy"`, `width`/`height` definidos, fontes com `display=swap`, CSS e JS enxutos. Meta: Lighthouse 95+.
- SEO: title, meta description, Open Graph, favicon, `lang="pt-BR"`, schema.org `Psychologist` / `LocalBusiness`.
- Acessibilidade: contraste AA, foco visível, `alt` em todas as imagens, navegação por teclado.
- Botão flutuante de WhatsApp com mensagem pré-preenchida.
- Estrutura de pastas: `index.html`, `css/style.css`, `js/main.js`, `assets/img/`.
- Compatível com hospedagem estática (Cloudflare Pages).

## 4. CUIDADOS ÉTICOS (Código de Ética do Psicólogo / CFP)

- **Sem depoimentos de pacientes**, sem "antes e depois" e sem promessa de cura ou de resultados.
- **Sem linguagem sensacionalista** nem comparação com outros profissionais.
- Informar CRP de forma visível.
- Tom acolhedor e informativo, nunca apelativo.
- Incluir aviso: "O conteúdo deste site é informativo e não substitui atendimento psicológico."
- Incluir página/seção de Política de Privacidade (LGPD) simples.
- Incluir aviso de que o site não é serviço de urgência, com orientação a buscar o CVV (188) ou o SAMU (192) em caso de crise.

---

## 5. FASES (cada fase = uma section; esperar meu OK entre elas)

**Fase 0: Fundação**
Estrutura de pastas, `<head>` completo (SEO, fontes, meta), variáveis CSS (cores, tipografia, espaçamentos), reset, utilitários e container. Mostrar a paleta e a escala tipográfica escolhidas.

**Fase 1: Header / Navegação**
Logo/nome, menu com âncoras, botão "Agendar conversa", menu hambúrguer no mobile, header que reage ao scroll.

**Fase 2: Hero (primeira dobra)**
Título acolhedor, subtítulo curto, botão principal (WhatsApp), foto ou ilustração, indicação de modalidade (online/presencial).

**Fase 3: Como posso ajudar**
Cards com os temas de atuação. Texto curto e empático, sem promessas.

**Fase 4: Sobre mim**
Foto, mini bio, abordagem, formação e CRP. Tom humano e próximo.

**Fase 5: Como funciona o atendimento**
Passo a passo: primeiro contato → primeira sessão → continuidade. Duração, frequência, modalidade e valores (se aplicável).

**Fase 6: Perguntas frequentes (FAQ)**
Acordeão acessível: primeira sessão, sigilo, online funciona?, cancelamentos, reembolso, duração do processo.

**Fase 7: Contato / Agendamento**
Botão WhatsApp, e-mail, Instagram, endereço/mapa (se presencial), horários de atendimento.

**Fase 8: Rodapé**
Nome, CRP, links, redes, aviso informativo, aviso de urgência (CVV 188), link da política de privacidade, copyright.

**Fase 9: Animações e microinterações**
Revelação ao rolar, hover, transições, botão flutuante de WhatsApp. Revisar `prefers-reduced-motion`.

**Fase 10: Otimização e revisão final**
Checklist: imagens, performance, SEO, acessibilidade, links, responsividade 360/390/768/1280px. Entregar também o passo a passo de deploy na Cloudflare Pages.

---

**Comece agora pela Fase 0 e, ao terminar, pergunte se pode seguir para a Fase 1.**
