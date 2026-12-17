# 🌷 Portfólio — Yasmin Inturn

> Desenvolvedora Back-end · Estudante de Sistemas para Internet na UNIVALI · Criadora de conteúdo tech

Portfólio pessoal em **React**, com visual limpo, rosa como cor de destaque e cards em estilo de editor de código.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white&labelColor=2e1f29)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white&labelColor=2e1f29)
![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?logo=greensock&logoColor=white&labelColor=2e1f29)
![Three.js](https://img.shields.io/badge/three.js-r185-000000?logo=threedotjs&logoColor=white&labelColor=2e1f29)

---

## O que tem aqui

| Seção | O que rola |
|---|---|
| **Início** | Apresentação, card `developer.ts`, tecnologias, projetos e comunidade |
| **Sobre** | Experiência, habilidades técnicas, formação e comunidade |
| **Projetos** | Cada projeto com destaques técnicos, tecnologias e repositório |
| **Contato** | E-mail, LinkedIn, GitHub, Instagram e TikTok |

### Detalhes que fazem a diferença

- **Títulos com ciclo de tipografias**: o título de cada página alterna entre 8 fontes, com altura fixa para nada em volta se mexer.
- **Terminal editável**: mudar um valor do `developer.ts` (nome, cargo, cor, tema, idioma) muda o site na hora. Nada é salvo, recarregar volta ao original.
- **Abre na língua de quem visita**: português para navegadores em português e inglês para todos os outros. A escolha no botão PT/EN fica salva.
- **Índice animado no Sobre**: acompanha a rolagem e desliza até a seção que está sendo lida.
- **Link próprio por página**: `#/sobre`, `#/projetos` e `#/contato` podem ser compartilhados, e o botão voltar funciona.
- **Fundo líquido interativo** — na página inicial, simulação de fluido em WebGL (three.js) que reage ao mouse e "passeia" sozinha quando ninguém interage. Pausa quando a aba fica oculta ou sai da viewport.
- **Modo torradeira™** — se o WebGL estiver rodando por software (SwiftShader/llvmpipe), não existir, ou o visitante preferir movimento reduzido, o fundo líquido nem monta. Ninguém merece 100% de CPU.
- **Transições de view fluidas** — fade + deslize entre as páginas via GSAP.
- **Scrollbar sempre presente** — evita que a viewport mude de largura entre views (o que resetava a simulação do fundo e deslocava o layout).
- **Bilíngue** 🇧🇷/🇺🇸 — todo o conteúdo em PT e EN, com preferência salva em `localStorage`.
- **Tema claro/escuro** — paleta inteira em CSS custom properties, troca com um clique e também persiste.
- **Acessibilidade** — `prefers-reduced-motion` respeitado nas animações, navegação com estados de foco, `aria-labels` na navegação.

## 🎨 Design

**Paleta**

| Uso | Claro | Escuro |
|---|---|---|
| Fundo | `#fcfafb` | `#141015` |
| Superfície | `#ffffff` | `#1c171d` |
| Títulos | `#21171d` | `#f7f1f4` |
| Texto | `#4b3e46` | `#cfc3ca` |
| Destaque | `#b03a70` | `#f3a6c8` |

**Tipografia**

- [Figtree](https://fonts.google.com/specimen/Figtree): títulos e texto
- [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono): código

## Rodando local

```bash
npm install
npm run dev      # dev server em http://localhost:5173
npm run build    # build de produção em dist/
npm run preview  # serve o build localmente
```

## 🗂️ Estrutura

```
portfolio-yas/
├── index.html
├── vite.config.js
├── public/
│   └── assets/images/          # banners e fotos
└── src/
    ├── main.jsx                # bootstrap React
    ├── App.jsx                 # views, tema, idioma e transições GSAP
    ├── i18n.js                 # todos os textos em PT e EN
    ├── links.js                # redes, currículos e rotas
    ├── index.css               # design system (custom properties + tema dark)
    └── components/
        ├── Header.jsx          # navegação (barra inferior no celular)
        ├── Footer.jsx
        ├── Icon.jsx            # ícones de interface e de marcas
        ├── ProjectCard.jsx     # card usado em Início e Projetos
        ├── ProjectCover.jsx/.css # capas dos projetos
        ├── LiquidEther.jsx/.css# fundo de fluido WebGL (three.js)
        └── views/              # Home, About, Projects e Contact
```

## Contato

- 💌 [inturnyasmin@gmail.com](mailto:inturnyasmin@gmail.com)
- GitHub: [@yasmini-mp3](https://github.com/yasmin-inturn)
- LinkedIn: [Yasmin Inturn](https://www.linkedin.com/in/yasmin-inturn-894279315/)
- Instagram: [@yas.inturn](https://instagram.com/yas.inturn)
- TikTok: [@yas.int](https://www.tiktok.com/@yas.int)

---

Feito por Yasmin Inturn.
