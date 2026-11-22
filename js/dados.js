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
    nomeDivulgacao: "Ana Paula",            // ex.: "Ana Paula Ferreira". Vazio = usa o nome completo
    profissao: "Psicóloga",
    crpNumero: "12/12345",                 // ex.: "12/12345"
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
    whatsapp: "47996956389",                  // só números, com DDI e DDD. Ex.: "5547999998888"
    whatsappMensagem: "Olá! Vim pelo site e gostaria de agendar uma conversa.",
    email: "",
    instagram: "aninha_nina",                 // só o usuário, sem @. Ex.: "anapaulaferreira.psi"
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
