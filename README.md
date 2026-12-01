# Site Cris Nardes

Site de campanha de Cris Nardes (candidata a Deputada Distrital). É um site estático: React + Vite + Tailwind CSS, sem servidor nem banco de dados.

## Rodar no computador

Precisa de [Node.js](https://nodejs.org) 20 ou mais novo.

```bash
npm install
```

```bash
npm run dev
```

O site abre em http://localhost:5173/ e recarrega sozinho a cada alteração no código.

As versões travadas no `package-lock.json` são exatamente as que estavam em produção quando o site saiu do Replit (React 19.1.0 etc.). Com elas, o build gera o mesmo CSS e o mesmo JavaScript da versão publicada, fora as mudanças de imagem. Atualize dependências de forma deliberada, testando as telas depois. O aviso `Error when using sourcemap for reporting an error` em `tooltip.tsx` durante o build vem dessa versão do Vite e não afeta o resultado.

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Sobe o site em modo desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Serve o conteúdo de `dist/` para conferir o build |
| `npm run typecheck` | Checa os tipos TypeScript |

Para usar outra porta: `PORT=3000 npm run dev`. Para abrir no celular pela rede local: `npm run dev -- --host`.

## Estrutura

```
index.html            página base (meta tags, fontes, redirecionamento dos domínios)
src/
  main.tsx            ponto de entrada
  App.tsx             rotas e montagem da home
  index.css           tema (cores, fontes) e Tailwind
  components/         seções da home (Hero, Noticias, Coragem, Historia, Platform, Vaquinha…)
  components/ui/      componentes base do shadcn/ui
  pages/              páginas internas (/noticias, /propostas, /figurinhas)
  data/proposals.ts   conteúdo das propostas
  lib/                textos das notícias e pacote de figurinhas
  assets/             imagens importadas pelo código
public/               arquivos servidos como estão (hero, figurinhas, favicon, Open Graph)
materiais-originais/
  originais-em-png/   versões em alta resolução das imagens que o site serve em WebP.
                      Não entram no build — servem para reeditar as artes.
```

## Imagens

As imagens grandes do site (hero, logo, seção Coragem, vaquinha) são servidas em WebP. Para alterar uma delas, edite o PNG original em `materiais-originais/originais-em-png/` e gere o WebP de novo:

```bash
cwebp -q 88 -m 6 -sharp_yuv -af original.png -o destino.webp
```

Larguras usadas quando o original é maior que o necessário: hero desktop 3840 px, foto da seção Coragem 2400 px, logo 2048 px. Se trocar a imagem do hero, atualize também os `<link rel="preload">` no `index.html`.

Rotas: `/`, `/noticias`, `/noticias/:slug`, `/propostas`, `/figurinhas`.

## Publicar

`npm run build` gera um site estático em `dist/`, que pode ser hospedado em qualquer serviço de arquivos estáticos (Cloudflare Pages, Netlify, Vercel…). Como as rotas são resolvidas no navegador, o servidor precisa devolver `index.html` para qualquer caminho que não seja um arquivo.

## Notas de desenvolvimento

Aprendizados registrados durante a criação do site:

- **Artes da campanha**: ao editar texto embutido numa imagem, trabalhe nas dimensões nativas do arquivo, não numa prévia reduzida. Se o navegador puder ter a versão antiga em cache, salve com um nome de arquivo novo.
- **Banners responsivos**: mantenha a arte na proporção original e posicione textos e botões em relação à própria arte (não a um contêiner da página), conferindo em telas estreitas e largas.
- **Compartilhar figurinhas (Web Share)**: carregue os arquivos antes do clique e chame `navigator.share` direto no clique; buscar os arquivos depois do clique faz o navegador bloquear o compartilhamento. Na home, esse carregamento (~11 MB) começa no primeiro scroll da página, para não pesar em quem sai sem rolar; se o clique vier antes de terminar, o botão leva para `/figurinhas`.
