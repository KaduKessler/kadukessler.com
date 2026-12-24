<div align="center">

<a href="https://kadukessler.com"><img src=".github/images/banner-pt.webp" alt="Kadu Kessler, desenvolvedor full-stack: sistemas web, integrações e automações para empresas" width="840"></a>

<h1>Meu portfólio</h1>

O que cada projeto resolve, o que eu fiz e como funciona por dentro.

<b><a href="https://kadukessler.com">Ver o site</a></b> &nbsp;·&nbsp; <a href="https://kadukessler.com/projects">Projetos</a> &nbsp;·&nbsp; <a href="https://linkedin.com/in/kadukessler">LinkedIn</a> &nbsp;·&nbsp; <a href="README.en.md">Read in English</a>

[![Deploy](https://github.com/KaduKessler/kadukessler.com/actions/workflows/deploy.yml/badge.svg)](https://github.com/KaduKessler/kadukessler.com/actions/workflows/deploy.yml) [![Lint](https://github.com/KaduKessler/kadukessler.com/actions/workflows/biome-lint.yml/badge.svg)](https://github.com/KaduKessler/kadukessler.com/actions/workflows/biome-lint.yml)

</div>

## Alguns projetos

<table>
  <tr>
    <td width="33%" valign="top">
      <a href="https://kadukessler.com/projects/saldin"><img src=".github/images/saldin-pt.webp" alt="" width="270"></a>
      <br><b><a href="https://kadukessler.com/projects/saldin">Saldin</a></b><br>Você conta o gasto. Ele registra.
    </td>
    <td width="33%" valign="top">
      <a href="https://kadukessler.com/projects/pdv-fiscal"><img src=".github/images/pdv-fiscal-pt.webp" alt="" width="270"></a>
      <br><b><a href="https://kadukessler.com/projects/pdv-fiscal">Parió PDV</a></b><br>Do pedido à nota fiscal.
    </td>
    <td width="33%" valign="top">
      <a href="https://kadukessler.com/projects/nutri-adelaine"><img src=".github/images/nutri-adelaine-pt.webp" alt="" width="270"></a>
      <br><b><a href="https://kadukessler.com/projects/nutri-adelaine">Adelaine Nutrição</a></b><br>Da primeira dúvida à consulta.
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <a href="https://kadukessler.com/projects/imediato"><img src=".github/images/imediato-pt.webp" alt="" width="270"></a>
      <br><b><a href="https://kadukessler.com/projects/imediato">imediato</a></b><br>O servidor está bem? A resposta cabe no celular.
    </td>
    <td width="33%" valign="top">
      <a href="https://kadukessler.com/projects/eloo-pericias-site"><img src=".github/images/eloo-pericias-site-pt.webp" alt="" width="270"></a>
      <br><b><a href="https://kadukessler.com/projects/eloo-pericias-site">Eloo Perícias</a></b><br>Credenciais à vista, contato a um toque.
    </td>
    <td width="33%" valign="top">
      <a href="https://kadukessler.com/projects/transcritor"><img src=".github/images/transcritor-pt.webp" alt="" width="270"></a>
      <br><b><a href="https://kadukessler.com/projects/transcritor">Transcritor</a></b><br>Vários áudios viram texto sem sair do computador.
    </td>
  </tr>
</table>

<p align="center"><a href="https://kadukessler.com/projects"><b>Ver todos os projetos</b></a></p>

## O que tem no site

- **Uma simulação por projeto**, para usar a função principal ali mesmo.
- **Português e inglês**, cada um com endereço, textos e imagem de compartilhamento próprios.
- **Tema claro e escuro**, uso pelo teclado e respeito a quem prefere menos movimento.

## Como foi resolvido

**O cartão vira a página.** A imagem e o título do cartão clicado seguem até o topo da página e, na volta, retornam ao mesmo lugar da lista. A base é a View Transitions API do navegador. Durante uma transição, a página não recebe cliques. Por isso, um clique no meio do caminho encerra a animação e segue para o elemento que estava sob o cursor. O código está em [`navigation.tsx`](src/components/portfolio/navigation.tsx).

**A página chega pronta.** No build, um navegador abre cada rota nos dois idiomas e salva o HTML. Quem visita lê o conteúdo antes de o JavaScript carregar, e buscadores e prévias de link também o encontram. Depois, o React assume a mesma página. Está em [`prerender.mjs`](scripts/prerender.mjs).

**As imagens de compartilhamento saem do próprio site.** Elas e as deste README não foram montadas à mão. Um script abre as páginas do build e fotografa uma versão com texto maior, em português e inglês. Está em [`generate-og.mjs`](scripts/generate-og.mjs).

## Tecnologias

| Parte | Com o quê |
| :-- | :-- |
| Interface | React 19, TypeScript, Tailwind CSS 4, Motion |
| Conteúdo | MDX com Velite, i18next |
| Build | Vite 8, HTML por rota com Puppeteer |
| Qualidade | Biome e verificação de todas as rotas em um navegador |
| Publicação | GitHub Actions, servidor próprio em Node.js |

## Rodar no seu computador

Precisa de Node.js 22.12 ou mais novo e [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

O site abre em `http://localhost:5173`.

<details>
<summary><b>Outros comandos</b></summary>

<br>

| Comando | O que faz |
| :-- | :-- |
| `pnpm build` | Gera o site completo em `dist/` |
| `node scripts/verify-prerender.mjs` | Confere as rotas do `dist/`: textos, idioma, links e erros |
| `pnpm lint` | Verifica o código |
| `pnpm format` | Formata o código |
| `pnpm og` | Refaz as imagens de compartilhamento e as deste README a partir do `dist/` |

</details>

<details>
<summary><b>Como o código está organizado</b></summary>

<br>

```text
projects/               dados e detalhes técnicos de cada projeto (MDX)
src/
├── components/
│   ├── pages/          páginas do site
│   ├── sections/       seções da home e cenas dos cartões
│   ├── portfolio/
│   │   ├── cases/      texto de cada página de projeto, em PT e EN
│   │   └── demos/      simulações interativas
│   └── ui/             componentes comuns
└── lib/                idiomas, dados dos projetos e utilitários
scripts/                HTML por rota, servidor, imagens e verificações
```

</details>

<details>
<summary><b>Como uma mudança chega ao ar</b></summary>

<br>

Todo push na `main` passa por esta sequência. Se uma etapa falha, as seguintes não rodam.

```mermaid
flowchart LR
    A[Push na main] --> B[Lint]
    B --> C[Build e HTML por rota]
    C --> D[Envio ao servidor]
    D --> E[Reinício e verificação]
```

</details>

---

<div align="center">
  <sub>Feito por <a href="https://kadukessler.com">Kadu Kessler</a> em Santa Maria, RS</sub>
</div>
