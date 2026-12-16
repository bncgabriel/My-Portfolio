/* =========================================================
   Conteúdo do portfólio: fonte única para widgets, janelas
   e terminal. Cada texto tem versão pt e en.
   ========================================================= */
window.PORTFOLIO = {
  profile: {
    name: "Gabriel Benicio",
    role: { pt: "Desenvolvedor full stack", en: "Full stack developer" },
    location: "João Pessoa, PB",
    email: "bncgabriel.dev@gmail.com",
    whatsapp: { number: "5583996629399", label: "(83) 99662-9399" },
    github: "https://github.com/bncgabriel",
    linkedin: "https://linkedin.com/in/gabriel-benicioo",
    cv: "assets/docs/CV_Gabriel_Benicio.pdf",
    photo: "assets/img/profile-400.jpg",
    bio: {
      pt: "Sou desenvolvedor full stack na Egen Tech, onde trabalho em equipe em três sistemas de gestão de obras públicas. Antes, fui responsável técnico pelo sistema de pagamentos via Pix da CBTU. Trabalho do banco de dados à interface: APIs em Java, Python e Node, telas em Angular e React, e ferramentas desktop em Rust.",
      en: "I'm a full stack developer at Egen Tech, where I work in a team on three public works management systems. Before that, I was the technical lead for CBTU's Pix payment system. I work from the database to the interface: APIs in Java, Python and Node, screens in Angular and React, and desktop tools in Rust."
    },
    facts: [
      { k: { pt: "Agora", en: "Now" }, v: { pt: "Egen Tech, Dev Júnior I", en: "Egen Tech, Junior Dev I" } },
      { k: { pt: "Base", en: "Based in" }, v: { pt: "João Pessoa, PB", en: "João Pessoa, Brazil" } },
      { k: { pt: "Formato", en: "Work" }, v: { pt: "CLT, PJ ou freela", en: "Full-time or freelance" } }
    ]
  },

  // visual: logo (imagem sobre fundo escuro ou claro), shots (capturas reais) ou cover (capa desenhada com dados reais do projeto)
  projects: [
    {
      id: "rr", name: "R&R", private: true, featured: true,
      kind: { pt: "Full stack", en: "Full stack" },
      status: { pt: "Em desenvolvimento", en: "In development" },
      visual: { type: "shots", srcs: ["assets/img/projects/rr-loja.jpg", "assets/img/projects/rr-painel.jpg", "assets/img/projects/rr-destaques.jpg"] },
      summary: {
        pt: "E-commerce de moda com o ciclo de venda completo: vitrine com filtros, sacola, checkout com Pix ou cartão, acompanhamento do pedido, cancelamento com estorno e um painel de gestão da loja.",
        en: "Fashion e-commerce with the full sales cycle: filtered storefront, bag, checkout with Pix or card, order tracking, cancellation with refund and a store management dashboard."
      },
      details: {
        pt: ["Painel com dashboard, financeiro, pedidos, produtos, clientes, estoque, compras, fornecedores, notas fiscais e alertas", "Checkout numa transação só: trava o estoque sem deadlock, recalcula os totais no servidor e é idempotente", "Livro de estoque imutável, custo médio ponderado e reservas que expiram com um worker em segundo plano", "Uma sessão por usuário, senhas com PBKDF2 e limite de tentativas guardado no Postgres", "102 cenários de teste ponta a ponta, incluindo 8 compras simultâneas disputando 3 unidades"],
        en: ["Dashboard, finance, orders, products, customers, stock, purchasing, suppliers, invoices and alerts", "Checkout in a single transaction: locks stock without deadlocks, recomputes totals on the server and is idempotent", "Immutable stock ledger, weighted average cost and reservations that expire through a background worker", "One session per user, PBKDF2 passwords and rate limits stored in Postgres", "102 end-to-end test scenarios, including 8 concurrent purchases fighting for 3 units"]
      },
      stack: ["React 19", "TanStack Start", "TypeScript", "PostgreSQL", "Zod", "Tailwind CSS", "Docker"]
    },
    {
      id: "arauto", name: "Arauto", featured: true,
      kind: { pt: "Desktop", en: "Desktop" },
      status: { pt: "Em desenvolvimento", en: "In development" },
      visual: { type: "logo", src: "assets/img/arauto-logo.svg", bg: "dark", shots: ["assets/img/projects/arauto-historico.jpg", "assets/img/projects/arauto-inicio.jpg"] },
      summary: {
        pt: "Cliente Git desktop para Linux e Windows, com grafo de commits e integração com GitHub e GitLab, na nuvem ou self-hosted.",
        en: "Desktop Git client for Linux and Windows, with a commit graph and GitHub and GitLab integration, cloud or self-hosted."
      },
      details: {
        pt: ["Paridade total entre pull requests do GitHub e merge requests do GitLab", "Núcleo em Rust dividido em crates, leitura do repositório com gitoxide", "Escritas pelo git do sistema: hooks, SSH, LFS e assinatura funcionam como no terminal", "Interface em Angular dentro do Tauri 2, grafo desenhado em canvas"],
        en: ["Full parity between GitHub pull requests and GitLab merge requests", "Rust core split into crates, repository reads with gitoxide", "Writes go through system git: hooks, SSH, LFS and signing work as in the terminal", "Angular UI inside Tauri 2, graph drawn on canvas"]
      },
      stack: ["Rust", "Tauri 2", "Angular", "gitoxide", "SQLite"],
      repo: "https://github.com/bncgabriel/Arauto"
    },
    {
      id: "divideai", name: "DivideAi", featured: true,
      kind: { pt: "Full stack", en: "Full stack" },
      status: { pt: "Full stack", en: "Full stack" },
      visual: { type: "shots", srcs: ["assets/img/projects/divideai-dashboard.jpg", "assets/img/projects/divideai-group.jpg", "assets/img/projects/divideai-expense.jpg", "assets/img/projects/divideai-login.jpg"] },
      summary: {
        pt: "Divisão de despesas em grupo, inspirada no Splitwise, que calcula o menor número de transferências para quitar todo mundo.",
        en: "Group expense splitting inspired by Splitwise that works out the fewest transfers to settle everyone up."
      },
      details: {
        pt: ["Login com JWT e convite para grupos por link ou código", "Painel com saldo, grupos, próximos acertos e atividade recente", "Divisão personalizada entre os membros escolhidos e relatório em PDF", "Front em React, API em Spring Boot, tudo em Docker Compose com Nginx"],
        en: ["JWT login and group invites by link or code", "Dashboard with balance, groups, upcoming settlements and recent activity", "Custom splits between chosen members and PDF report", "React front end, Spring Boot API, all in Docker Compose behind Nginx"]
      },
      stack: ["React", "Spring Boot", "PostgreSQL", "JWT", "Docker"],
      repo: "https://github.com/bncgabriel/DivideAi"
    },
    {
      id: "clipboard", name: "Clipboard History Popup", featured: true,
      kind: { pt: "Linux", en: "Linux" },
      status: { pt: "Em revisão no extensions.gnome.org", en: "In review at extensions.gnome.org" },
      visual: { type: "shots", srcs: ["assets/img/clipboard-popup.png"], warm: true },
      summary: {
        pt: "Extensão do GNOME Shell que abre o histórico da área de transferência ao lado do cursor de texto e cola direto no campo.",
        en: "GNOME Shell extension that opens your clipboard history next to the text cursor and pastes straight into the field."
      },
      details: {
        pt: ["Itens fixados sobrevivem ao reinício; o resto fica só na sessão", "Prévia de imagens e operação completa pelo teclado", "Ignora o que gerenciadores de senha marcam como secreto; nada sai do computador"],
        en: ["Pinned items survive a reboot; the rest lives only in the session", "Image previews and full keyboard control", "Skips what password managers mark as secret; nothing leaves your computer"]
      },
      stack: ["JavaScript (GJS)", "GNOME Shell", "Linux"],
      repo: "https://github.com/bncgabriel/clipboard-history-popup"
    },
    {
      id: "oficina", name: "Mecano Software", owner: "Hydra-SoftwareHouse", private: true, featured: true,
      kind: { pt: "Full stack", en: "Full stack" },
      status: { pt: "Em desenvolvimento, em dupla", en: "In development, pair project" },
      visual: { type: "shots", srcs: ["assets/img/projects/mecano-dashboard.jpg"] },
      summary: {
        pt: "Sistema de gestão para oficinas mecânicas, da Hydra SoftwareHouse: clientes, veículos, ordens de serviço, estoque, orçamentos, prazos e financeiro.",
        en: "Management system for auto repair shops, by Hydra SoftwareHouse: customers, vehicles, service orders, inventory, quotes, deadlines and finances."
      },
      details: {
        pt: ["Monorepo com API em Spring Boot e front em Next.js, orquestrados com PostgreSQL no Docker Compose", "Herança JPA (JOINED) para carros, motos, caminhões e ônibus", "Ordens de serviço com itens do estoque e troca de status", "Painel com clientes, estoque, financeiro (lançamentos e resumo de caixa), funcionários, orçamentos, prazos e serviços", "Login, cadastro e documentação OpenAPI pelo Springdoc"],
        en: ["Monorepo with a Spring Boot API and a Next.js front end, orchestrated with PostgreSQL in Docker Compose", "JPA inheritance (JOINED) for cars, motorcycles, trucks and buses", "Service orders with inventory items and status changes", "Dashboard with customers, inventory, finances (entries and cash summary), staff, quotes, deadlines and services", "Sign-in, sign-up and OpenAPI docs via Springdoc"]
      },
      stack: ["Java", "Spring Boot", "JPA", "PostgreSQL", "Next.js", "TypeScript", "Docker"]
    },
    {
      id: "lastro", name: "Lastro", private: true, featured: true,
      kind: { pt: "Mobile", en: "Mobile" },
      status: { pt: "Uso pessoal", en: "Personal use" },
      visual: { type: "shots", srcs: ["assets/img/projects/lastro-inicio.jpg"], phone: true },
      summary: {
        pt: "App Android de finanças pessoais que captura as transações sozinho, categoriza, prevê o saldo e avisa quando parar de gastar até o próximo salário.",
        en: "Personal finance Android app that captures transactions on its own, categorizes them, forecasts the balance and warns when to stop spending until the next paycheck."
      },
      details: {
        pt: ["Captura em tempo real pelas notificações dos bancos, conciliada com o Open Finance (MeuPluggy)", "Relay em Cloudflare Workers com D1 e push pelo Firebase, sem nenhum dado financeiro no push", "Banco local criptografado (Room e SQLCipher), biometria e widgets", "Roda inteiro em planos gratuitos"],
        en: ["Real-time capture from bank notifications, reconciled with Open Finance (MeuPluggy)", "Relay on Cloudflare Workers with D1 and Firebase push, with no financial data in the push", "Encrypted local database (Room and SQLCipher), biometrics and widgets", "Runs entirely on free plans"]
      },
      stack: ["Kotlin", "Jetpack Compose", "Room", "Cloudflare Workers", "TypeScript"]
    },
    {
      id: "smartlog", name: "SmartLog API",
      kind: { pt: "Back-end", en: "Back end" },
      status: { pt: "Back-end", en: "Back end" },
      visual: { type: "shots", srcs: ["assets/img/projects/smartlog-swagger.jpg"] },
      summary: { pt: "API de gestão logística: empresas, motoristas, veículos, operações, cargas e descargas.", en: "Logistics management API: companies, drivers, vehicles, operations, loading and unloading." },
      details: { pt: ["Camadas de rotas, serviços e repositórios com injeção de dependências", "Erros de domínio tratados em um só lugar", "PostgreSQL via Docker Compose"], en: ["Routes, services and repositories layers with dependency injection", "Domain errors handled in one place", "PostgreSQL via Docker Compose"] },
      stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Docker"],
      repo: "https://github.com/bncgabriel/SmartLog-API"
    }
  ],

  // estudos e exercícios: mostram o caminho, sem disputar com os projetos
  archive: [],

  experience: [
    { when: "set 2026", whenEn: "Sep 2026", role: { pt: "Desenvolvedor Júnior I", en: "Junior Developer I" }, org: "Egen Tech", current: true,
      text: { pt: "Desenvolvimento em equipe de três sistemas de gestão de obras públicas.", en: "Team development of three public works management systems." } },
    { when: "set 2025", whenEn: "Sep 2025", role: { pt: "Estagiário de Engenharia de Software", en: "Software Engineering Intern" }, org: "CBTU",
      text: { pt: "Responsável técnico pelo sistema de pagamentos via Pix em produção: conciliação diária, idempotência contra pagamento duplicado, RBAC com auditoria, criptografia alinhada à LGPD e deploy com Docker automatizado.", en: "Technical lead for the Pix payment system in production: daily reconciliation, idempotency against duplicate payments, RBAC with auditing, LGPD-aligned encryption and automated Docker deploys." } },
    { when: "fev 2025", whenEn: "Feb 2025", role: { pt: "Estagiário de Infraestrutura e Redes", en: "Infrastructure and Networking Intern" }, org: "Vox Tecnologia",
      text: { pt: "Servidores Linux, automação com Shell Script e SSH, máquinas virtuais e containers.", en: "Linux servers, Shell Script and SSH automation, virtual machines and containers." } },
    { when: "abr 2024", whenEn: "Apr 2024", role: { pt: "Monitor de Banco de Dados e Presidente da Comissão de Projetos", en: "Database Teaching Assistant and Projects Committee Chair" }, org: "LATIM, UNIESP",
      text: { pt: "Aulas práticas de SQL e PostgreSQL e liderança técnica de equipes em projetos acadêmicos.", en: "Hands-on SQL and PostgreSQL classes and technical lead of student project teams." } }
  ],

  education: [
    { name: { pt: "Bacharelado em Sistemas de Informação", en: "BSc in Information Systems" }, where: "UNIESP", when: "2025 – 2026" },
    { name: { pt: "Tecnólogo em Sistemas para Internet", en: "Associate Degree in Internet Systems" }, where: "UNIESP", when: "2021 – 2024" }
  ],

  certifications: [
    { name: "Scrum Fundamentals Certified", by: "VMEdu, 2023", file: "assets/certifications/Scrum_Fundamentals_Certified.pdf" },
    { name: "DevOps & Agile Culture", by: "FIAP, 2024", file: "assets/certifications/DevOps_Agile_Culture.png" },
    { name: "User Experience", by: "FIAP, 2024", file: "assets/certifications/User_Experience.png" },
    { name: "Ambiente de Teste de Software", by: "SIN Comunicação, 2024", file: "assets/certifications/Ambiente_de_Teste_de_Software.png" },
    { name: "Spring Professional Learning Path", by: "Spring Academy, 2025" }
  ],

  // camadas de um sistema full stack; "where" diz onde cada tecnologia foi usada
  stack: [
    { id: "interface", group: { pt: "Interface", en: "Interface" }, hint: { pt: "o que a pessoa vê", en: "what people see" },
      items: [{ n: "Angular", where: ["Arauto"] }, { n: "React", where: ["R&R", "DivideAi"] }, { n: "Next.js", where: ["Mecano Software", "CBTU"] }, { n: "TypeScript", where: ["R&R", "Arauto", "Lastro", "CBTU"] }] },
    { id: "api", group: "API", hint: { pt: "regras de negócio", en: "business rules" },
      items: [{ n: "Java e Spring Boot", where: ["DivideAi", "Mecano Software"] }, { n: "Python e FastAPI", where: ["SmartLog API"] }, { n: "Node.js", where: ["R&R", "CBTU"] }] },
    { id: "dados", group: { pt: "Dados", en: "Data" }, hint: { pt: "onde tudo fica guardado", en: "where everything is stored" },
      items: [{ n: "PostgreSQL", where: ["R&R", "CBTU", "DivideAi", "Mecano Software", "SmartLog API", "LATIM"] }, { n: "JPA", where: ["DivideAi", "Mecano Software"] }, { n: "SQLAlchemy", where: ["SmartLog API"] }] },
    { id: "infra", group: "Infra", hint: { pt: "onde roda", en: "where it runs" },
      items: [{ n: "Docker", where: ["R&R", "Mecano Software", "CBTU", "Vox", "DivideAi", "SmartLog API"] }, { n: "Linux", where: ["Vox", "Clipboard History Popup"] }, { n: "Nginx", where: ["DivideAi"] }, { n: "Shell Script", where: ["Vox"] }, { n: "Cloudflare", where: ["R&R", "Lastro"] }] },
    { id: "seguranca", group: { pt: "Segurança", en: "Security" }, hint: { pt: "atravessa todas as camadas", en: "spans every layer" },
      items: [{ n: "RBAC", where: ["CBTU", "R&R"] }, { n: { pt: "Auditoria", en: "Auditing" }, where: ["CBTU", "R&R"] }, { n: "LGPD", where: ["CBTU"] }, { n: { pt: "Idempotência", en: "Idempotency" }, where: ["CBTU", "R&R"] }] },
    { id: "desktop", group: { pt: "Desktop e mobile", en: "Desktop and mobile" }, hint: { pt: "apps fora do navegador", en: "apps outside the browser" },
      items: [{ n: "Rust", where: ["Arauto"] }, { n: "Tauri", where: ["Arauto"] }, { n: "GNOME Shell", where: ["Clipboard History Popup"] }, { n: "Kotlin", where: ["Lastro"] }] }
  ]
};
