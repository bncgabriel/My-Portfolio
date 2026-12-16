# DESIGN.md — Estação de trabalho

## Conceito
O portfólio é a área de trabalho de um desenvolvedor. Tudo o que existe é um aplicativo: os widgets da área de trabalho, os ícones da dock, os comandos do terminal e o endereço da página abrem as mesmas janelas, que leem o mesmo conteúdo.

## Princípios
1. **Um conteúdo, três entradas:** widget, dock e terminal levam à mesma janela. Nada é duplicado (`content.js`).
2. **Sério por padrão, lúdico no detalhe:** cores contidas e tipografia limpa; a diversão está no terminal, na dock e nas janelas que nascem do bloco clicado.
3. **Azul é ação:** `--accent` só aparece no que é clicável. Verde é "disponível", âmbar é "em desenvolvimento".
4. **Movimento explica de onde as coisas vêm:** a janela cresce a partir do widget e volta para ele (ou para a dock). Tudo desliga com movimento reduzido.

## Tokens (assets/css/tokens.css)
- **Primitivos:** `--ink-*` (papel de parede e terminal), `--gray-*` (superfícies claras), `--mist-*`, `--cobalt-*`, `--green-*`, `--amber-500`.
- **Semânticos:** `--surface-tile`, `--surface-window`, `--surface-chrome`, `--surface-terminal`, `--text`, `--text-muted`, `--text-on-dark`, `--text-on-dark-muted`, `--accent`, `--accent-on-dark`, `--status-ok`, `--status-work`, `--border`, `--border-on-dark`.
- **Contraste:** texto sobre widget 17,6:1; texto secundário 6,3:1; azul de ação 5,4:1; texto sobre o fundo escuro 15,4:1.
- **Tipo:** Geist (interface e títulos), Geist Mono (rótulos, terminal, relógio).
- **Forma:** controles 10px, janelas 14px, widgets 20px, pílulas 999px.
- **Movimento:** `--motion-fast` 140 ms, `--motion-base` 260 ms, janela 420 ms, `--ease-out`, `--ease-spring`.

## Layout
Um só layout: o bento grid. Widget, dock e terminal levam à mesma janela (`nav()` no `main.js`), então `open stack` no terminal e o clique no widget Stack dão no mesmo lugar.

## Janelas temáticas
Cada janela usa a metáfora do próprio assunto, sem sair do sistema visual: Sobre (tela "sobre este computador"), Projetos (gerenciador de pastas), Projeto (repositório com abas README, Destaques e Stack), Trajetória (cliente Git: commits na `main`, ramo `formacao`, certificações como tags), Stack (camadas de um sistema full stack; cada tecnologia mostra onde foi usada, a partir de `stack[].items[].where` no `content.js`), Contato (app de e-mail que monta um `mailto:`).

Capas de projeto: logo sobre fundo próprio, captura real, ou uma ilustração tirada do produto (fluxo de pedidos do R&R, modelo de dados da Oficina, tela do Caixa, rotas reais das APIs). Nada de imagem genérica: se não há captura, a capa mostra algo verdadeiro do projeto.

Toda janela pode ir para tela cheia; a dock sai de cena enquanto ela estiver em foco.

## Componentes
- **Átomos:** `.button`, `.button--primary`, `.link`, `.dot--ok`, `.dot--work`, `.chips`/`.tags`
- **Moléculas:** `.tile` (widget), `.window__bar`, `.w-row`, `.w-time`, `.dock__item`
- **Organismos:** barra superior, área de trabalho (bento), janela, terminal, dock

## Movimento
| Momento | Gatilho | Sem movimento |
|---|---|---|
| Boot | 1ª visita da sessão, ~1,6 s | não aparece |
| Widgets entram em sequência | fim do boot | aparecem direto |
| Janela nasce do widget e volta para ele | abrir, fechar, minimizar | troca direta |
| Dock aumenta perto do cursor | mouse | tamanho fixo |
| Rótulo da ação ao lado da seta | mouse (só ponteiro fino) | igual |
| Parallax do papel de parede | mouse e rolagem | parado |

## Widget Stack
Uma faixa por camada (ui, api, db, infra, sec, app), correndo em sentidos alternados, com os logos em cinza; no hover as faixas param e os logos ganham a cor da marca. Itens sem logo (RBAC, LGPD…) aparecem em fonte mono. Com movimento reduzido as faixas ficam paradas.

## Tour
Na primeira visita (`localStorage.tour-seen`), um painel mostra a gravação do próprio site e quatro passos que acompanham o vídeo: widget, janela, dock, terminal. Clicar num passo pula para o trecho. O resto da página fica `inert` enquanto o tour está aberto; Esc, o X, o botão ou um clique fora fecham. Se a interface mudar muito, regrave o vídeo para ele não mostrar uma versão antiga.
