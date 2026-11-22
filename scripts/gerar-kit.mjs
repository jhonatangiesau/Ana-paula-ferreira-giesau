/* ==========================================================================
   Gera o Apêndice do KIT-SITE-PROFISSIONAL.md com o código-fonte atual.
   Uso: npm run kit
   Tudo antes do marcador <!-- CODIGO-FONTE --> é mantido; o que vem depois
   é substituído pelos arquivos abaixo, sempre na versão mais recente.
   ========================================================================== */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const kit = join(raiz, 'KIT-SITE-PROFISSIONAL.md');
const MARCADOR = '<!-- CODIGO-FONTE -->';

const arquivos = [
  ['package.json', 'json', 'Dependências e comandos. Depois de copiar: `npm install`.'],
  ['.node-version', 'text', 'Versão do Node usada pela Cloudflare Pages.'],
  ['index.html', 'html', 'Página principal: todas as seções, ícones (SVG) e ligações com os dados.'],
  ['src/input.css', 'css', 'Fonte do CSS (Tailwind v4): tokens, componentes e animações. Gera `css/style.css`.'],
  ['js/dados.js', 'js', 'Conteúdo editável + valores derivados (`SITE.auto`) e schema.org. Reescreva os dados para cada cliente.'],
  ['js/main.js', 'js', 'Preenchimento dos dados, header/menus, faixa, animações ao rolar, rolagem suave (Lenis), etapas, FAQ, WhatsApp flutuante.'],
  ['scripts/build.mjs', 'js', 'Build: grava os dados no HTML final, gera `dist/`, sitemap e robots.'],
  ['scripts/imagens.py', 'python', 'Otimiza fotos de `fotos-cliente/` (AVIF/WebP) e gera a imagem de compartilhamento.'],
  ['privacidade.html', 'html', 'Política de privacidade (LGPD) — rascunho a adaptar.'],
  ['404.html', 'html', 'Página de erro.'],
  ['_headers', 'text', 'Cabeçalhos de cache e segurança (Cloudflare Pages).'],
  ['site.webmanifest', 'json', 'Manifesto (ícones e cores).'],
  ['robots.txt', 'text', 'Robots padrão (o build gera um com sitemap quando há domínio).'],
  ['.gitignore', 'text', 'Arquivos ignorados pelo Git.'],
];

// Cerca de código com crases suficientes para não conflitar com o conteúdo
const cerca = (texto) => {
  const maior = Math.max(2, ...(texto.match(/`+/g) || []).map((m) => m.length));
  return '`'.repeat(maior + 1);
};

const base = readFileSync(kit, 'utf8');
const corte = base.indexOf(MARCADOR);
if (corte < 0) throw new Error(`Marcador ${MARCADOR} não encontrado em KIT-SITE-PROFISSIONAL.md`);

let apendice = `${MARCADOR}\n\n## APÊNDICE · CÓDIGO-FONTE COMPLETO DO SITE DE REFERÊNCIA\n\n`
  + `> Gerado em ${new Date().toISOString().slice(0, 10)} a partir do projeto original.\n`
  + '> **Não incluídos** (binários ou de terceiros): fotos em `assets/img/` e `fotos-cliente/`,\n'
  + '> ícones (`favicon.ico`, `icon*.png`, `apple-touch-icon.png`, `icon.svg`), `css/style.css`\n'
  + '> (gerado pelo Tailwind) e `js/vendor/lenis.min.js` (copie de `node_modules/lenis/dist/` após `npm install`).\n\n'
  + '### Estrutura de pastas\n\n```\n'
  + 'index.html · privacidade.html · 404.html · _headers · robots.txt · site.webmanifest · .node-version\n'
  + 'package.json · README.md\n'
  + 'src/input.css            ← estilos (Tailwind v4)\n'
  + 'css/style.css            ← gerado (npm run build:css)\n'
  + 'js/dados.js              ← conteúdo\n'
  + 'js/main.js               ← comportamento\n'
  + 'js/vendor/lenis.min.js   ← rolagem suave\n'
  + 'scripts/build.mjs · scripts/imagens.py · scripts/gerar-kit.mjs\n'
  + 'assets/img/              ← fotos otimizadas\n'
  + 'fotos-cliente/           ← fotos originais (não publicadas)\n'
  + '```\n';

for (const [caminho, linguagem, descricao] of arquivos) {
  const completo = join(raiz, caminho);
  if (!existsSync(completo)) continue;
  let conteudo = readFileSync(completo, 'utf8').replace(/\s+$/, '');
  // Não leva dados pessoais do cliente atual para o kit: zera contato/registro
  if (caminho === 'js/dados.js') {
    conteudo = conteudo.replace(
      /^(\s+(?:whatsapp|email|instagram|linkAgenda|crpNumero|crpRegiao|nomeDivulgacao|dominio|endereco|cep|bairro):\s*)"[^"]*"/gm,
      '$1""',
    );
  }
  const c = cerca(conteudo);
  apendice += `\n### \`${caminho}\`\n\n${descricao}\n\n${c}${linguagem}\n${conteudo}\n${c}\n`;
}

writeFileSync(kit, base.slice(0, corte) + apendice);
const kb = (Buffer.byteLength(base.slice(0, corte) + apendice) / 1024).toFixed(0);
console.log(`✔ KIT-SITE-PROFISSIONAL.md atualizado (${kb} KB)`);
