# 🌷 Portfólio — Yasmin Inturn

> Desenvolvedora Back-end · Estudante de Sistemas para Internet na UNIVALI · Criadora de conteúdo tech

Portfólio pessoal em **React** com estética cute-pixel: rosa, arredondado e com um quê retrô — mas por baixo do glacê tem fundo de fluido em WebGL, transições coreografadas com GSAP e um bocado de cuidado com performance e acessibilidade.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white&labelColor=2e1f29)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white&labelColor=2e1f29)
![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?logo=greensock&logoColor=white&labelColor=2e1f29)
![Three.js](https://img.shields.io/badge/three.js-r185-000000?logo=threedotjs&logoColor=white&labelColor=2e1f29)

---

## ✨ O que tem aqui

| Seção | O que rola |
|---|---|
| **Início** | Hero com nome animado, card de código `developer.ts`, marquee da stack e strips de redes/comunidade |
| **Sobre** | Trajetória, função atual, formação, voluntariado e expertise técnica em grupos |
| **Contato** | Cards clicáveis — e-mail, GitHub, LinkedIn, Instagram e TikTok |

### 🎬 Detalhes que fazem a diferença

- **Nome com ciclo de tipografias** — o título do hero alterna automaticamente entre 7 fontes (arredondada, serifada, itálica, mono, grotesk, manuscrita e pixel) com micro-transição de blur, sem nunca mudar o texto. Cada fonte tem tamanho calibrado para não causar *layout shift*.
- **Fundo líquido interativo** — simulação de fluido em WebGL (three.js) que reage ao mouse e "passeia" sozinha quando ninguém interage. Pausa quando a aba fica oculta ou sai da viewport.
- **Modo torradeira™** — se o WebGL estiver rodando por software (SwiftShader/llvmpipe), não existir, ou o visitante preferir movimento reduzido, o fundo líquido nem monta. Ninguém merece 100% de CPU.
- **Transições de view fluidas** — fade + deslize entre as abas via GSAP, à prova de cliques impacientes no meio da animação.
- **Scrollbar sempre presente** — evita que a viewport mude de largura entre views (o que resetava a simulação do fundo e deslocava o layout).
- **Bilíngue** 🇧🇷/🇺🇸 — todo o conteúdo em PT e EN, com preferência salva em `localStorage`.
- **Tema claro/escuro** — paleta inteira em CSS custom properties, troca com um clique e também persiste.
- **Acessibilidade** — `prefers-reduced-motion` respeitado nas animações, navegação com estados de foco, `aria-labels` na navegação.

## 🎨 Design

**Paleta (modo claro)**

| Cor | Hex | Uso |
|---|---|---|
| Rosa bebê | `#fdf1f7` | Fundo |
| Rosa accent | `#f3a6c8` | Destaques |
| Rosa escuro | `#d97aa6` | Botões e links |
| Framboesa | `#b04f80` | Títulos |
| Cacau rosado | `#2e1f29` | Card de código |

**Tipografia**

- [Baloo 2](https://fonts.google.com/specimen/Baloo+2) — corpo e títulos (arredondada, simpática)
- [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) — labels e botões (pixel, retrô)
- Playfair Display, Space Grotesk, JetBrains Mono e Caveat — participações especiais no ciclo do nome ✨

## 🚀 Rodando local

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
    ├── index.css               # design system (custom properties + tema dark)
    └── components/
        ├── PillNav.jsx/.css    # navegação em pílulas com hover animado
        ├── LiquidEther.jsx/.css# fundo de fluido WebGL (three.js)
        └── views/
            ├── Home.jsx        # hero, ciclo de fontes, marquee, strips
            ├── About.jsx       # sobre, experiência, skills
            └── Contact.jsx     # cards de contato
```

## 📬 Contato

- 💌 [inturnyasmin@gmail.com](mailto:inturnyasmin@gmail.com)
- 🐙 GitHub: [@yasmini-mp3](https://github.com/yasmin-inturn)
- 💼 LinkedIn: [Yasmin Inturn](https://www.linkedin.com/in/yasmin-inturn-894279315/)
- 📸 Instagram: [@yas.inturn](https://instagram.com/yas.inturn)
- 🎵 TikTok: [@yas.int](https://www.tiktok.com/@yas.int)

---

Feito com 🩷 (e AdvPL no coração) por Yasmin.
