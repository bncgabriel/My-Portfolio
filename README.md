# Gabriel Benicio | Portfólio

Portfólio de desenvolvedor full stack em forma de área de trabalho: um bento grid de widgets que abrem janelas, um terminal que navega pelo mesmo conteúdo e uma dock com os aplicativos.

Sem build e sem dependências: HTML, CSS e JavaScript puros, fontes servidas localmente.

## Estrutura

```
├── index.html                # área de trabalho (widgets) e barra superior
├── DESIGN.md                 # princípios, tokens, componentes e movimento
└── assets/
    ├── css/
    │   ├── tokens.css        # primitivos e tokens semânticos
    │   └── style.css         # componentes
    ├── js/
    │   ├── content.js        # todo o conteúdo (pt e en): perfil, projetos, experiência, stack
    │   ├── icons.js          # logos das tecnologias (Simple Icons, CC0)
    │   └── main.js           # janelas, dock, terminal, abertura, cursor, parallax, idioma
    ├── fonts/                # Geist e Geist Mono (woff2)
    ├── video/                # tour de navegação (webm, mp4, poster)
    ├── img/
    ├── docs/                 # currículo
    └── certifications/
```

Para atualizar o portfólio, edite só o `assets/js/content.js`: widgets, janelas e terminal leem dele.

## Rodar localmente

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

## Funcionalidades

- Abertura em estilo boot (só na primeira visita da sessão, com botão Pular)
- Widgets que abrem janelas com transição a partir do próprio bloco
- Janelas arrastáveis, com foco, minimizar, tela cheia (botão ou duplo clique na barra) e fechar (Esc); no celular já abrem em tela cheia
- Cada janela tem a cara do seu tema: Sobre como "sobre este dev", Projetos como pastas, cada projeto como repositório com abas, Trajetória como cliente Git (empregos são commits, formação é um ramo, certificações são tags), Stack como diagrama de arquitetura que mostra onde cada tecnologia foi usada, Contato como app de e-mail
- Terminal com `help`, `ls`, `open`, `cat`, `stack`, `experiencia`, `contato`, `cv`, `lang`, histórico e Tab
- Capas dos projetos: projeto com captura ou logo usa a imagem (`shots`/`logo` em `content.js`); projeto sem imagem ganha uma capa desenhada a partir dos próprios dados (`cover: "flow" | "entities" | "phone" | "endpoints"`), feita em `cover()` no `main.js`. Para trocar por uma captura, adicione o arquivo em `assets/img/projects/` e preencha `shots`
- Projetos privados (`private: true`) não mostram link de código; a página do projeto oferece pedir uma demonstração pelo Contato
- `archive` guarda estudos e exercícios; vazio, a lista some da janela Projetos
- Projeto de celular: `visual: { type: "shots", phone: true }` mostra a captura dentro de uma moldura de aparelho
- Endereços por janela: `#arauto`, `#terminal`, `#contato`…
- Tour de boas-vindas na primeira visita: vídeo gravado do próprio site (`assets/video/tour-pt|en`, WebM VP9 com MP4 de reserva, ~1 MB) com quatro passos sincronizados; reabre pelo `?` do topo ou pelo comando `tour`
- Widget Stack: uma faixa por camada de `content.js > stack`, com logos do Simple Icons (`assets/js/icons.js`, CC0) que ganham a cor da marca no hover
- Cursor próprio: seta preta com borda branca e contorno fino, com o rótulo da ação ao lado (abrir, arrastar, abrir link…); papel de parede com parallax
- Português e inglês; respeita `prefers-reduced-motion`
