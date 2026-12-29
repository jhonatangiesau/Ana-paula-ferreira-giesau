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
