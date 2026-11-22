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
