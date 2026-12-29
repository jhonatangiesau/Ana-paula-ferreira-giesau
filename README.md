# Site · Ana Paula Ferreira, Psicóloga

Site estático (HTML + Tailwind CSS v4 + JavaScript puro), pensado para a Cloudflare Pages.

## Editar o conteúdo

**Quase tudo fica em `js/dados.js`**: nome, CRP, contatos, textos das seções, abordagem,
etapas do atendimento, perguntas frequentes etc. Edite, salve e recarregue a página
(use **Ctrl+F5** para não pegar a versão antiga do cache).

Campo vazio (`""`) esconde o bloco correspondente no site (ex.: sem Instagram, o ícone some).

| Quero mudar…                         | Onde                                  |
|--------------------------------------|---------------------------------------|
| Textos, contatos, CRP, abordagem, FAQ    | `js/dados.js`                          |
| Cores, fontes, animações             | `src/input.css` (depois `npm run build:css`) |
| Estrutura das seções                 | `index.html`                           |
| Fotos                                | `fotos-cliente/` + `npm run imagens`   |

> Não edite `css/style.css`: ele é gerado a partir de `src/input.css`.

## Comandos

```bash
npm install          # primeira vez
npm run dev          # gera o CSS e fica observando mudanças
npm run build        # CSS minificado + grava os dados no HTML → pasta dist/
npm run imagens      # otimiza as fotos de fotos-cliente/ (requer Python + Pillow)
npm run kit          # atualiza o KIT-SITE-PROFISSIONAL.md com o código atual
```

O `npm run build` avisa o que falta antes de publicar (domínio, CRP, WhatsApp).

## Antes de publicar (checklist)

- [ ] `crpNumero` e `crpRegiao` preenchidos (obrigatório pelo CFP)
- [ ] `whatsapp`, `email`, `instagram` preenchidos
- [ ] `site.dominio` preenchido (ex.: `https://anapaulaferreira.com.br`), para SEO, sitemap e prévia de link
- [ ] Textos revisados pela Ana Paula (bio, abordagem, etapas, FAQ, política de privacidade)
- [ ] `npm run build` sem avisos

## Publicar na Cloudflare Pages

### Opção A: pelo GitHub (recomendada: publica sozinho a cada alteração)

1. Crie um repositório no GitHub e envie esta pasta (o `.gitignore` já ignora `node_modules` e `dist`).
2. No painel da Cloudflare: **Workers & Pages → Create → Pages → Connect to Git** e escolha o repositório.
3. Configuração do build:
   - **Framework preset:** `None`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - (a versão do Node já vem do arquivo `.node-version`)
4. **Save and Deploy.** Em ~1 minuto o site fica no ar em `seu-projeto.pages.dev`.
5. A cada `git push`, a Cloudflare publica a nova versão automaticamente.

### Opção B: upload direto (sem GitHub)

1. Rode `npm run build` no computador.
2. Cloudflare: **Workers & Pages → Create → Pages → Upload assets**.
3. Arraste a pasta **`dist`** e clique em **Deploy**.
4. Para atualizar, gere de novo e faça um novo upload no mesmo projeto.

### Domínio próprio

1. No projeto da Pages: **Custom domains → Set up a custom domain**.
2. Digite o domínio (ex.: `anapaulaferreira.com.br`) e siga as instruções de DNS
   (se o domínio já estiver na Cloudflare, é automático).
3. Coloque o mesmo endereço em `site.dominio` no `js/dados.js` e publique de novo.
4. Opcional: cadastre o site no Google Search Console e envie `https://SEU-DOMINIO/sitemap.xml`.

## Reaproveitar para outros clientes

O arquivo **`KIT-SITE-PROFISSIONAL.md`** é um prompt completo: cole-o numa conversa nova com o Claude
e ele fará perguntas sobre a profissão do cliente antes de montar um site com esta mesma base
(código completo, animações e sistema de dados embutidos). Depois de mudar este site, rode `npm run kit`.

## Estrutura

```
index.html            página principal
privacidade.html      política de privacidade (LGPD)
404.html              página de erro
js/dados.js           ← conteúdo editável
js/main.js            interações e preenchimento dos dados
js/vendor/lenis.min.js rolagem suave (Lenis 1.3; para atualizar: npm i -D lenis e copie node_modules/lenis/dist/lenis.min.js)
src/input.css         ← estilos (Tailwind)
css/style.css         gerado (não editar)
assets/img/           fotos otimizadas (AVIF/WebP) e imagem de compartilhamento
fotos-cliente/        fotos originais (não vão para o site)
scripts/build.mjs     build: grava os dados no HTML e gera dist/
scripts/imagens.py    otimização das fotos
scripts/textura.py  gera a textura de fundo das seções escuras
scripts/fundo-marca.py  troca o fundo cinza dos retratos pela cor da marca
_headers              cabeçalhos de cache e segurança (Cloudflare)
```
