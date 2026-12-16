/* =========================================================
   Estação de trabalho — comportamento
   Um conteúdo (content.js), blocos reutilizáveis que o
   desenham, e uma área de trabalho em bento grid. Widgets,
   dock e terminal abrem as mesmas janelas.
   ========================================================= */
(() => {
  "use strict";

  const D = window.PORTFOLIO;
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isPhone = () => innerWidth <= 640;
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
    sget: (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    sset: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- idioma ---------- */
  let lang = store.get("lang") === "en" ? "en" : "pt";
  const t = (v) => (v && typeof v === "object" && !Array.isArray(v) ? (v[lang] ?? v.pt) : v);
  const UI = {
    pt: { title: "Gabriel Benicio | Desenvolvedor Full Stack", close: "Fechar", minimize: "Minimizar", maximize: "Tela cheia", restore: "Restaurar tamanho", private: "Código privado", privateNote: "O código deste projeto é privado. Posso mostrar numa conversa ou numa chamada.", askDemo: "Pedir uma demonstração", studies: "Estudos e exercícios", projectsCount: "projetos", back: "Todos os projetos", code: "Ver código", open: "Abrir", details: "Detalhes", experience: "Experiência", education: "Formação", certs: "Certificações", highlights: "Destaques", stackTitle: "Tecnologias", projects: "Projetos", about: "Sobre", contact: "Contato", now: "Agora", since: "desde", contactLead: "Aberto a vagas full stack e a projetos freelance.", copy: "Copiar e-mail", copied: "E-mail copiado", cv: "Currículo", langLabel: "Switch to English", desktop: "Área de trabalho", available: "Disponível para projetos", terminal: "Terminal", openTerminal: "Abrir terminal", current: "atual" },
    en: { title: "Gabriel Benicio | Full Stack Developer", close: "Close", minimize: "Minimize", maximize: "Full screen", restore: "Restore size", private: "Private code", privateNote: "This project's code is private. I can walk you through it in a call.", askDemo: "Ask for a demo", studies: "Studies and exercises", projectsCount: "projects", back: "All projects", code: "View code", open: "Open", details: "Details", experience: "Experience", education: "Education", certs: "Certifications", highlights: "Highlights", stackTitle: "Technologies", projects: "Projects", about: "About", contact: "Contact", now: "Now", since: "since", contactLead: "Open to full stack roles and freelance projects.", copy: "Copy email", copied: "Email copied", cv: "Résumé", langLabel: "Mudar para português", desktop: "Desktop", available: "Open to projects", terminal: "Terminal", openTerminal: "Open terminal", current: "now" }
  };
  const ui = (k) => UI[lang][k];

  /* ---------- relógio de João Pessoa ---------- */
  const jpTime = (opts) => new Intl.DateTimeFormat(lang === "en" ? "en-US" : "pt-BR", { timeZone: "America/Recife", ...opts }).format(new Date());
  function tickClock() {
    const time = jpTime({ hour: "2-digit", minute: "2-digit", hour12: false });
    $("#clock").textContent = isPhone() ? time : `${jpTime({ weekday: "short", day: "numeric", month: "short" })}  ${time}`;
  }
  setInterval(tickClock, 20000);

  /* ---------- ícones e DOM ---------- */
  const ICON = {
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    terminal: '<path d="M5 7l5 5-5 5M12 18h7"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    path: '<circle cx="6" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="11" r="2"/><path d="M6 8v8M8 6c6 0 10 1 10 3"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    min: '<path d="M6 12h12"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    max: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    unmax: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
    pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'
  };
  const svg = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[name]}</svg>`;
  function h(tag, attrs = {}, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "html") el.innerHTML = v; // só ícones e SVG fixos deste arquivo
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v);
    }
    kids.flat().forEach((c) => c != null && c !== false && el.append(c instanceof Node ? c : document.createTextNode(c)));
    return el;
  }
  const project = (id) => D.projects.find((p) => p.id === id);
  const waLink = (text = "") => `https://wa.me/${D.profile.whatsapp.number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
  const ext = (href, label, cls = "button") => h("a", { class: cls, href, target: "_blank", rel: "noopener", "data-cursor": "link" }, label);

  /* ---------- navegação ---------- */
  const nav = (id, source) => openApp(id, source);

  /* ---------- blocos de conteúdo (usados pelas janelas) ---------- */
  const B = {
    header(big) {
      const p = D.profile;
      return h("header", { class: `b-header${big ? " b-header--big" : ""}` },
        h("img", { src: p.photo, alt: "", width: 96, height: 96 }),
        h("div", { class: "b-header__text" },
          h(big ? "h1" : "h2", { class: "b-header__name" }, p.name),
          h("p", { class: "b-header__role" }, t(p.role)),
          h("p", { class: "b-header__meta" },
            h("span", { class: "b-pill b-pill--ok" }, h("span", { class: "dot dot--ok" }), ui("available")),
            h("span", { class: "b-pill" }, h("span", { class: "b-ico", html: svg("pin") }), p.location),
            h("span", { class: "b-pill" }, `${ui("now")}: Egen Tech`))));
    },
    links() {
      const p = D.profile;
      return h("div", { class: "button-row" },
        h("a", { class: "button button--primary", href: `mailto:${p.email}`, "data-cursor": "link" }, p.email),
        h("button", { type: "button", class: "button", "data-cursor": "abrir", onclick: (e) => openApp("doc:cv", e.currentTarget) }, ui("cv")),
        ext(p.github, "GitHub"), ext(p.linkedin, "LinkedIn"));
    },
    bio: () => h("p", { class: "w-text" }, t(D.profile.bio)),
    facts: () => h("dl", { class: "w-facts" }, D.profile.facts.map((f) => h("div", {}, h("dt", {}, t(f.k)), h("dd", {}, t(f.v))))),
    title: (text, id) => h("h2", { class: "b-title", id: id ? `sec-${id}` : null }, text),
    projectsDetailed() {
      return h("ul", { class: "b-projects" }, D.projects.map((p) => h("li", { class: "b-project" },
        h("div", { class: "b-project__head" },
          h("h3", {}, pname(p)),
          h("span", { class: "b-pill" }, h("span", { class: `dot ${/desenv|develop/i.test(t(p.status)) ? "dot--work" : "dot--ok"}` }), t(p.status))),
        h("p", { class: "b-project__summary" }, t(p.summary)),
        t(p.details).length ? h("ul", { class: "w-list" }, t(p.details).slice(0, 3).map((d) => h("li", {}, d))) : null,
        h("ul", { class: "tags" }, p.stack.map((s) => h("li", {}, s))),
        h("div", { class: "button-row" },
          h("button", { type: "button", class: "button", "data-cursor": "abrir", onclick: (e) => openApp(p.id, e.currentTarget) }, ui("details")),
          p.repo ? ext(p.repo, ui("code"), "button button--ghost") : h("span", { class: "b-pill" }, ui("private"))))));
    },
    projectsCompact() {
      return h("ul", {}, D.projects.map((p) => h("li", { class: "w-row" },
        h("div", {}, h("h3", {}, pname(p)), h("p", {}, t(p.summary)), h("ul", { class: "tags", style: "margin-top:8px" }, p.stack.map((s) => h("li", {}, s)))),
        h("button", { type: "button", class: "button", "data-cursor": "abrir", onclick: (e) => nav(p.id, e.currentTarget) }, ui("open")))));
    },
    project(id) {
      const p = project(id);
      const visual = p.visual === "graph" ? h("div", { class: "w-visual tile__graph", html: GRAPH_SVG })
        : p.visual === "shot" ? h("div", { class: "w-visual" }, h("img", { src: "assets/img/clipboard-popup.png", alt: "" })) : null;
      const det = t(p.details);
      return [
        h("button", { type: "button", class: "link", style: "margin-bottom:16px", onclick: (e) => nav("projetos", e.currentTarget) }, `← ${ui("back")}`),
        visual,
        h("p", { class: "w-sub" }, t(p.status)),
        h("h2", { class: "w-title", style: "margin:4px 0 12px" }, p.name),
        h("p", { class: "w-text" }, t(p.summary)),
        det.length ? h("h3", { class: "w-section" }, ui("highlights")) : null,
        det.length ? h("ul", { class: "w-list" }, det.map((d) => h("li", {}, d))) : null,
        h("ul", { class: "tags", style: "margin-bottom:24px" }, p.stack.map((s) => h("li", {}, s))),
        ext(p.repo, ui("code"), "button button--primary")
      ];
    },
    experience() {
      return h("ol", {}, D.experience.map((x) => h("li", { class: "w-time" },
        h("time", {}, lang === "en" ? x.whenEn : x.when),
        h("div", {}, h("h3", {}, t(x.role), x.current ? h("span", { class: "now-badge" }, ui("current")) : null),
          h("p", { class: "org" }, x.org), h("p", {}, t(x.text))))));
    },
    education: () => h("ul", {}, D.education.map((e) => h("li", { class: "w-time" }, h("time", {}, e.when), h("div", {}, h("h3", {}, t(e.name)), h("p", { class: "org" }, e.where))))),
    certs() {
      return h("ul", {}, D.certifications.map((c, i) => h("li", { class: "w-row" },
        h("div", {}, h("h3", {}, c.name), h("p", {}, c.by)),
        c.file ? h("button", { type: "button", class: "button", "data-cursor": "abrir", onclick: (e) => openApp(`doc:cert${i}`, e.currentTarget) }, ui("open")) : null)));
    },
    stack: () => h("div", { class: "w-stack" }, D.stack.map((g) => h("div", {}, h("h3", {}, t(g.group)), h("ul", { class: "tags" }, g.items.map((i) => h("li", {}, t(i.n))))))),
    contact() {
      const p = D.profile;
      const copyBtn = h("button", { type: "button", class: "button button--primary", "data-cursor": "abrir" }, ui("copy"));
      copyBtn.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(p.email); copyBtn.textContent = ui("copied"); } catch (e) { copyBtn.textContent = p.email; }
        setTimeout(() => { copyBtn.textContent = ui("copy"); }, 2000);
      });
      return h("div", { class: "w-contact" },
        h("p", { class: "w-text", style: "margin:0" }, ui("contactLead")),
        h("a", { class: "w-email link", href: `mailto:${p.email}` }, p.email),
        h("a", { class: "w-email link", href: waLink(), target: "_blank", rel: "noopener" }, `WhatsApp ${p.whatsapp.label}`),
        h("div", { class: "button-row" }, copyBtn, ext(waLink(), "WhatsApp"), ext(p.linkedin, "LinkedIn"), ext(p.github, "GitHub"),
          h("button", { type: "button", class: "button", "data-cursor": "abrir", onclick: (e) => openApp("doc:cv", e.currentTarget) }, ui("cv"))));
    },
  };
  const GRAPH_SVG = $(".tile__graph")?.innerHTML || "";

  /* ---------- widget Stack ----------
     Uma faixa por camada (content.js > stack), com o logo de cada
     tecnologia (icons.js). As faixas correm em sentidos alternados. */
  const LANE_KEYS = { interface: "ui", api: "api", dados: "db", infra: "infra", seguranca: "sec", desktop: "app" };
  function fillStackTile() {
    const box = $("#stack-tile"); if (!box) return;
    const icons = window.STACK_ICONS || {};
    const chip = (i) => {
      const key = typeof i.n === "string" ? i.n : i.n.pt, ic = icons[key];
      return h("span", { class: `lane__chip${ic ? "" : " lane__chip--text"}`, style: ic ? `--brand:${ic.hex}` : null },
        ic ? h("span", { class: "lane__ico", html: `<svg viewBox="0 0 24 24"><path d="${ic.d}"/></svg>` }) : null,
        ic?.label || t(i.n));
    };
    const lanes = D.stack.map((g, n) => {
      const run = () => h("span", { class: "lane__run" }, g.items.map(chip));
      return h("span", { class: `lane${n % 2 ? " lane--rev" : ""}`, style: `--dur:${10 + g.items.length * 4}s` },
        h("span", { class: "lane__k" }, LANE_KEYS[g.id] || g.id),
        h("span", { class: "lane__track" }, h("span", { class: "lane__belt" }, run(), run())));
    });
    box.replaceChildren(...lanes);
    const total = D.stack.reduce((a, g) => a + g.items.length, 0);
    $("#stack-count").textContent = `${D.stack.length} ${lang === "en" ? "layers" : "camadas"} · ${total}`;
    $("#stack-sr").textContent = D.stack.map((g) => `${t(g.group)}: ${g.items.map((i) => t(i.n)).join(", ")}`).join(". ");
  }
  /* ---------- capas dos projetos ----------
     Sem foto? A capa é desenhada com informação real do projeto:
     fluxo de pedidos, modelo de dados, rotas da API ou a tela do app. */
  const pname = (p) => t(p.name);
  const findProject = (label) => D.projects.find((p) => [p.name, p.name?.pt, p.name?.en].includes(label) || (typeof p.name === "string" && p.name.startsWith(label)));
  function cover(p, size = "md") {
    const v = p.visual || {}, L = lang === "en";
    const box = (cls, ...kids) => h("span", { class: `cover cover--${size} ${cls}`, "aria-hidden": "true" }, ...kids);
    if (v.type === "logo") return box(`cover--logo cover--${v.bg}`, h("img", { src: v.src, alt: "" }));
    if (v.type === "shots" && v.phone) return box("cover--phoneshot", h("img", { src: v.srcs[0], alt: "" }));
    if (v.type === "shots") return v.warm ? box("cover--warm", h("img", { class: "cover__float", src: v.srcs[0], alt: "" })) : box("cover--shot", h("img", { src: v.srcs[0], alt: "" }));
    if (v.cover === "flow") {
      const steps = L ? ["awaiting payment", "paid", "picking", "shipped", "delivered"] : ["aguardando pagamento", "pago", "em separação", "enviado", "entregue"];
      return box("cover--flow",
        h("span", { class: "cv-store" }, h("span", { class: "cv-logo" }, "R&R"), h("span", { class: "cv-bag" }, L ? "bag" : "sacola")),
        h("span", { class: "cv-steps" }, steps.map((s, i) => h("span", { class: `cv-step${i < 4 ? " is-done" : ""}${i === 3 ? " is-now" : ""}` }, h("i"), s))),
        h("span", { class: "cv-chips" }, h("span", {}, "Pix"), h("span", {}, L ? "card" : "cartão"), h("span", {}, "NF-e"), h("span", {}, L ? "102 E2E tests" : "102 testes E2E")));
    }
    if (v.cover === "entities") {
      const ent = (name, cls = "") => h("span", { class: `cv-ent ${cls}` }, name);
      return box("cover--entities",
        h("span", { class: "cv-er" }, ent(L ? "Customer" : "Cliente"), h("span", { class: "cv-rel" }, "1:N"), ent(L ? "Vehicle" : "Veículo", "is-main"), h("span", { class: "cv-rel" }, "1:N"), ent(L ? "Service order" : "Ordem de serviço"), h("span", { class: "cv-rel" }, "N:N"), ent(L ? "Parts" : "Peças")),
        h("span", { class: "cv-kinds" }, (L ? ["Car", "Motorcycle", "Truck", "Bus"] : ["Carro", "Moto", "Caminhão", "Ônibus"]).map((k) => h("span", {}, k))));
    }
    if (v.cover === "phone") {
      return box("cover--phone", h("span", { class: "cv-phone" },
        h("span", { class: "cv-ph-top" }, "Lastro"),
        h("span", { class: "cv-ph-card" }, h("span", { class: "cv-ph-k" }, L ? "Until payday" : "Até o salário"), h("span", { class: "cv-ph-bar" }, h("i")), h("span", { class: "cv-ph-hint" }, L ? "time to slow down" : "hora de segurar")),
        ...(L ? [["Pix received", "ok"], ["Groceries", "food"], ["Transport", "go"]] : [["Pix recebido", "ok"], ["Mercado", "food"], ["Transporte", "go"]]).map(([label, c], i) =>
          h("span", { class: "cv-ph-row" }, h("i", { class: `c-${c}` }), label, i === 1 ? h("b", {}, L ? "pending" : "provisória") : null))));
    }
    if (v.cover === "endpoints") {
      return box("cover--api", h("span", { class: "cv-api-head" }, "openapi"),
        h("span", { class: "cv-routes" }, v.routes.map(([m, r]) => h("span", { class: "cv-route" }, h("b", { class: `m-${m.toLowerCase()}` }, m), r))));
    }
    return box("cover--code", h("span", { class: "folder__mono" }, pname(p).slice(0, 2)));
  }
  // preenche as capas declaradas no HTML dos widgets
  function fillCovers() {
    $$("[data-cover]").forEach((slot) => { const p = project(slot.dataset.cover); if (p) slot.replaceChildren(cover(p, slot.dataset.size || "md")); });
  }

  /* ---------- aplicativos (janelas) ---------- */
  const APPS = {
    sobre: { title: { pt: "Sobre", en: "About" }, path: "~/sobre", icon: "user", dock: true },
    projetos: { title: { pt: "Projetos", en: "Projects" }, path: "~/projetos", icon: "folder", dock: true },
    trajetoria: { title: { pt: "Trajetória", en: "Journey" }, path: "~/trajetoria", icon: "path", dock: true },
    stack: { title: "Stack", path: "~/stack", icon: "layers", dock: true },
    contato: { title: { pt: "Contato", en: "Contact" }, path: "~/contato", icon: "mail", dock: true },
    terminal: { title: "Terminal", path: "gabriel@portfolio: ~", icon: "terminal", dock: true, dark: true }
  };
  D.projects.forEach((p) => { APPS[p.id] = { title: p.name, path: `~/projetos/${p.id}`, icon: "code", project: true }; });
  const appOf = (id) => APPS[id] || (id.startsWith("doc:") ? { title: ui("cv"), path: "~/docs", icon: "file", doc: true } : null);
  const docTitle = (id) => (id === "doc:cv" ? ui("cv") : D.certifications[+id.replace("doc:cert", "")].name);

  const RENDER = {
    /* Sobre: a tela "sobre este computador", só que de um dev */
    sobre() {
      const p = D.profile, L = lang === "en";
      const spec = [
        [L ? "Role" : "Função", t(p.role)],
        [L ? "Location" : "Local", `${p.location} (UTC−3)`],
        [L ? "Current" : "Atual", `Egen Tech, ${t(D.experience[0].role)}`],
        [L ? "Main stack" : "Stack principal", "Java, Spring Boot, Angular, PostgreSQL"],
        [L ? "Education" : "Formação", `${t(D.education[0].name)}, UNIESP`],
        [L ? "Work" : "Formato", t(p.facts[2].v)],
        [L ? "On GitHub since" : "No GitHub desde", L ? "Aug 2021" : "ago 2021"]
      ];
      return [h("div", { class: "about" },
        h("div", { class: "about__id" },
          h("div", { class: "about__photo" }, h("img", { src: p.photo, alt: "", width: 160, height: 160 }), h("span", { class: "about__status", title: ui("available") })),
          h("h2", { class: "about__name" }, p.name),
          h("p", { class: "about__role" }, t(p.role)),
          h("p", { class: "about__ver" }, "gabriel-os 2026.12")),
        h("div", { class: "about__info" },
          h("dl", { class: "specs" }, spec.map(([k, v]) => h("div", {}, h("dt", {}, k), h("dd", {}, v)))),
          h("p", { class: "about__bio" }, t(p.bio)),
          B.links()))];
    },

    /* Projetos: um navegador de pastas */
    projetos() {
      const L = lang === "en";
      const folder = (p) => h("li", {},
        h("button", { type: "button", class: "folder", "data-cursor": "abrir", onclick: (e) => nav(p.id, e.currentTarget) },
          h("span", { class: "folder__thumb" }, cover(p, "sm")),
          h("span", { class: "folder__name" }, pname(p), p.private ? h("span", { class: "folder__lock", title: ui("private") }, h("span", { class: "b-ico", html: svg("lock") })) : null),
          h("span", { class: "folder__meta" }, h("span", { class: `dot ${/desenv|develop/i.test(t(p.status)) ? "dot--work" : "dot--ok"}` }), t(p.kind)),
          h("span", { class: "folder__text" }, t(p.summary))));
      return [h("div", { class: "finder" },
        h("div", { class: "finder__bar" }, h("span", { class: "b-ico", html: svg("folder") }), h("span", { class: "finder__path" }, "~/projetos"), h("span", { class: "finder__count" }, `${D.projects.length} ${ui("projectsCount")}`)),
        h("ul", { class: "finder__grid" }, D.projects.map(folder)),
        D.archive.length ? h("h3", { class: "finder__section" }, h("span", { class: "b-ico", html: svg("folder") }), ui("studies")) : null,
        !D.archive.length ? null : h("ul", { class: "finder__archive" }, D.archive.map((a) => h("li", {},
          h("a", { href: a.repo, target: "_blank", rel: "noopener", "data-cursor": "link" }, h("span", { class: "b-ico", html: svg("file") }), h("strong", {}, t(a.name)), h("span", {}, t(a.what)), h("time", {}, a.year))))))];
    },

    /* Trajetória: um cliente Git. Empregos são commits na main, formação é um ramo, certificações são tags */
    trajetoria() {
      const L = lang === "en";
      const X = D.experience, E = D.education, C = D.certifications;
      const rows = [
        { lane: 0, kind: "work", x: X[0], refs: ["HEAD → main"] },
        { lane: 0, kind: "work", x: X[1] },
        { lane: 0, kind: "tag", certs: [4], when: "2025" },
        { lane: 1, kind: "edu", e: E[0], refs: [L ? "education" : "formacao"] },
        { lane: 0, kind: "work", x: X[2] },
        { lane: 0, kind: "work", x: X[3] },
        { lane: 0, kind: "tag", certs: [1, 2, 3], when: "2024" },
        { lane: 0, kind: "tag", certs: [0], when: "2023" },
        { lane: 1, kind: "edu", e: E[1] },
        { lane: 0, kind: "init", when: L ? "Aug 2021" : "ago 2021" }
      ];
      const titleOf = (r) => r.kind === "work" ? `${t(r.x.role)} @ ${r.x.org}` : r.kind === "edu" ? t(r.e.name) : r.kind === "tag" ? r.certs.map((i) => C[i].name).join(", ") : (L ? "Initial commit" : "Commit inicial");
      const whenOf = (r) => r.kind === "work" ? (L ? r.x.whenEn : r.x.when) : r.kind === "edu" ? r.e.when : r.when;
      const hash = (s) => { let x = 2166136261; for (const c of s) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return (x >>> 0).toString(16).padStart(8, "0").slice(0, 7); };
      const RH = 56, X0 = 18, X1 = 40;
      const y = (i) => i * RH + RH / 2;
      const iRoot = rows.length - 1, iEdu = rows.findIndex((r) => r.kind === "edu");
      const g = [`<path d="M${X0} ${y(0)} V${y(iRoot)}" class="gl-main"/>`, `<path d="M${X0} ${y(iRoot)} C${X0} ${y(iRoot) - 28} ${X1} ${y(iRoot) - 28} ${X1} ${y(iRoot) - 56} V${y(iEdu)}" class="gl-edu"/>`];
      rows.forEach((r, i) => {
        const cx = r.lane ? X1 : X0, cy = y(i);
        g.push(r.kind === "tag" ? `<rect x="${cx - 6}" y="${cy - 6}" width="12" height="12" rx="2" transform="rotate(45 ${cx} ${cy})" class="gn-tag"/>`
          : `<circle cx="${cx}" cy="${cy}" r="6.5" class="${i === 0 ? "gn-head" : r.lane ? "gn-edu" : "gn"}"/>`);
      });
      const detail = h("div", { class: "git__detail" });
      const list = h("ol", { class: "git__list", role: "listbox", "aria-label": ui("experience") });
      const select = (i, byUser) => {
        const r = rows[i];
        $$(".git__row", list).forEach((el, k) => { el.classList.toggle("is-on", k === i); el.setAttribute("aria-selected", String(k === i)); });
        const head = [h("p", { class: "git__hash" }, `commit ${hash(titleOf(r))}`),
          h("p", { class: "git__author" }, `${L ? "Author" : "Autor"}: Gabriel Benicio <${D.profile.email}>`),
          h("p", { class: "git__author" }, `${L ? "Date" : "Data"}: ${whenOf(r)}`)];
        let body;
        if (r.kind === "work") body = [h("h3", { class: "git__title" }, t(r.x.role), r.x.current ? h("span", { class: "now-badge" }, ui("current")) : null), h("p", { class: "git__org" }, r.x.org), h("p", { class: "git__body" }, t(r.x.text))];
        else if (r.kind === "edu") body = [h("h3", { class: "git__title" }, t(r.e.name)), h("p", { class: "git__org" }, r.e.where), h("p", { class: "git__body" }, L ? `Branch ${rows[3].refs[0]}, ${r.e.when}.` : `Ramo formacao, ${r.e.when}.`)];
        else if (r.kind === "tag") body = [h("h3", { class: "git__title" }, L ? "Certifications" : "Certificações"), h("ul", { class: "git__certs" }, r.certs.map((ci) => h("li", {}, h("span", {}, h("strong", {}, C[ci].name), h("br"), C[ci].by), C[ci].file ? h("button", { type: "button", class: "button", "data-cursor": "abrir", onclick: (e) => openApp(`doc:cert${ci}`, e.currentTarget) }, L ? "View" : "Ver") : null)))];
        else body = [h("h3", { class: "git__title" }, L ? "Initial commit" : "Commit inicial"), h("p", { class: "git__body" }, L ? "First commit on GitHub. Everything above started here." : "Primeiro commit no GitHub. Tudo acima começou aqui.")];
        detail.replaceChildren(...head, ...body);
        if (byUser && detail.offsetTop > list.offsetTop + 40) detail.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
      };
      rows.forEach((r, i) => list.append(h("li", { class: "git__row", role: "option", tabindex: 0, "data-cursor": "abrir", onclick: () => select(i, true), onkeydown: (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(i, true); }
        if (e.key === "ArrowDown") { e.preventDefault(); e.currentTarget.nextElementSibling?.focus(); }
        if (e.key === "ArrowUp") { e.preventDefault(); e.currentTarget.previousElementSibling?.focus(); }
      } },
        h("span", { class: "git__msg" }, (r.refs || []).map((rf) => h("span", { class: `ref ${rf.startsWith("HEAD") ? "ref--head" : "ref--branch"}` }, rf)), r.kind === "tag" ? h("span", { class: "ref ref--tag" }, "tag") : null, titleOf(r)),
        h("span", { class: "git__when" }, whenOf(r)))));
      const graph = h("div", { class: "git__graph", html: `<svg width="56" height="${rows.length * RH}" viewBox="0 0 56 ${rows.length * RH}" aria-hidden="true">${g.join("")}</svg>` });
      setTimeout(() => select(0), 0);
      return [h("div", { class: "git" },
        h("div", { class: "git__toolbar" }, h("span", { class: "b-ico", html: svg("path") }), h("span", {}, "main"), h("span", { class: "git__count" }, `${rows.length} commits`)),
        h("div", { class: "git__split" }, h("div", { class: "git__log" }, graph, list), detail))];
    },

    /* Stack: a arquitetura de um sistema full stack, camada por camada */
    stack() {
      const L = lang === "en";
      const layer = (id) => D.stack.find((s) => s.id === id);
      const detail = h("div", { class: "arch__detail", "aria-live": "polite" }, h("p", { class: "arch__k" }, L ? "Pick a technology to see where I used it." : "Escolha uma tecnologia para ver onde eu a usei."));
      const wrap = h("div", { class: "arch" });
      const show = (item, btn) => {
        $$(".arch__chip", wrap).forEach((b) => b.classList.toggle("is-on", b === btn));
        detail.replaceChildren(h("p", { class: "arch__k" }, L ? "Where I used it" : "Onde usei"), h("h3", { class: "arch__name" }, t(item.n)),
          h("ul", { class: "arch__where" }, item.where.map((w) => {
            const pr = findProject(w);
            return h("li", {}, pr ? h("button", { type: "button", class: "link", "data-cursor": "abrir", onclick: (e) => nav(pr.id, e.currentTarget) }, w) : h("span", {}, w));
          })));
      };
      const band = (id, cls = "") => {
        const s = layer(id);
        return h("section", { class: `arch__layer arch__layer--${id} ${cls}` },
          h("header", {}, h("h3", {}, t(s.group)), h("p", {}, t(s.hint))),
          h("div", { class: "arch__chips" }, s.items.map((it) => h("button", { type: "button", class: "arch__chip", "aria-pressed": "false", "data-cursor": "onde", onclick: (e) => { $$(".arch__chip", wrap).forEach((b) => b.setAttribute("aria-pressed", "false")); e.currentTarget.setAttribute("aria-pressed", "true"); show(it, e.currentTarget); } }, t(it.n)))));
      };
      const link = (txt) => h("div", { class: "arch__link", "aria-hidden": "true" }, h("span", {}, txt));
      wrap.append(
        h("div", { class: "arch__flow" }, band("interface"), link("HTTP / JSON"), band("api"), link("SQL"), band("dados"), link(L ? "containers" : "containers"), band("infra")),
        h("div", { class: "arch__side" }, band("seguranca", "arch__layer--tall"), band("desktop")),
        detail);
      return [h("h2", { class: "w-title arch__title" }, L ? "Full stack, layer by layer" : "Full stack, camada por camada"), wrap];
    },

    /* Contato: um app de e-mail com a mensagem meio pronta */
    contato() {
      const p = D.profile, L = lang === "en";
      const subject = h("input", { class: "mail__input", type: "text", id: "mail-subject", placeholder: L ? "Full stack role at…" : "Vaga full stack na…" });
      const body = h("textarea", { class: "mail__body", id: "mail-body", rows: 7, placeholder: L ? "Tell me about the role or the project…" : "Conte sobre a vaga ou o projeto…" });
      const err = h("p", { class: "mail__err", hidden: true }, L ? "Write a message first." : "Escreva uma mensagem primeiro.");
      body.addEventListener("input", () => { err.hidden = true; });
      const chips = (L ? ["Full stack role", "Freelance project", "Just saying hi"] : ["Vaga full stack", "Projeto freelance", "Só um oi"]).map((c) =>
        h("button", { type: "button", class: "mail__chip", "data-cursor": "usar", onclick: () => { subject.value = c; body.focus(); } }, c));
      const send = h("button", { type: "button", class: "button button--primary", "data-cursor": "enviar" }, L ? "Send via email app" : "Enviar pelo app de e-mail");
      send.addEventListener("click", () => {
        if (!body.value.trim()) { err.hidden = false; body.focus(); return; }
        location.href = `mailto:${p.email}?subject=${encodeURIComponent(subject.value || (L ? "Contact from portfolio" : "Contato pelo portfólio"))}&body=${encodeURIComponent(body.value)}`;
      });
      const wa = h("button", { type: "button", class: "button", "data-cursor": "enviar" }, L ? "Send via WhatsApp" : "Enviar pelo WhatsApp");
      wa.addEventListener("click", () => {
        if (!body.value.trim()) { err.hidden = false; body.focus(); return; }
        // WhatsApp: assunto em negrito na primeira linha, mensagem logo abaixo
        const subj = subject.value.trim() || (L ? "Contact from portfolio" : "Contato pelo portfólio");
        const text = `*${subj}*\n${body.value.trim()}`;
        window.open(waLink(text), "_blank", "noopener");
      });
      const copy = h("button", { type: "button", class: "button", "data-cursor": "copiar" }, ui("copy"));
      copy.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(p.email); copy.textContent = ui("copied"); } catch (e) { copy.textContent = p.email; }
        setTimeout(() => { copy.textContent = ui("copy"); }, 2000);
      });
      const now = h("strong", {}, jpTime({ hour: "2-digit", minute: "2-digit", hour12: false }));
      return [h("div", { class: "mail" },
        h("div", { class: "mail__compose" },
          h("p", { class: "mail__head" }, L ? "New message" : "Nova mensagem"),
          h("div", { class: "mail__field" }, h("span", { class: "mail__label" }, L ? "To" : "Para"), h("span", { class: "mail__to" }, h("img", { src: p.photo, alt: "", width: 22, height: 22 }), p.email)),
          h("label", { class: "mail__field", for: "mail-subject" }, h("span", { class: "mail__label" }, L ? "Subject" : "Assunto"), subject),
          h("div", { class: "mail__chips" }, chips),
          h("label", { class: "sr-only", for: "mail-body" }, L ? "Message" : "Mensagem"),
          body, err,
          h("div", { class: "button-row mail__actions" }, send, wa, copy)),
        h("aside", { class: "mail__side" },
          h("div", { class: "mail__card" }, h("p", { class: "mail__status" }, h("span", { class: "dot dot--ok" }), ui("available")), h("p", {}, ui("contactLead"))),
          h("div", { class: "mail__card" }, h("p", { class: "arch__k" }, L ? "Time in João Pessoa" : "Hora em João Pessoa"), h("p", { class: "mail__time" }, now, " (UTC−3)")),
          h("div", { class: "mail__card mail__links" }, ext(waLink(), "WhatsApp"), ext(p.linkedin, "LinkedIn"), ext(p.github, "GitHub"),
            h("button", { type: "button", class: "button", "data-cursor": "abrir", onclick: (e) => openApp("doc:cv", e.currentTarget) }, ui("cv")))))];
    },

    doc(id) {
      const src = id === "doc:cv" ? D.profile.cv : D.certifications[+id.replace("doc:cert", "")].file;
      return [src.endsWith(".pdf") ? h("iframe", { class: "w-doc", src, title: docTitle(id) }) : h("img", { class: "w-doc-img", src, alt: docTitle(id) })];
    }
  };

  // galeria de capturas reais, com miniaturas
  function gallery(srcs, label, phone) {
    const main = h("img", { class: "gallery__main", src: srcs[0], alt: label, loading: "lazy" });
    const thumbs = srcs.length > 1 ? h("div", { class: "gallery__thumbs" }, srcs.map((src, i) => h("button", { type: "button", class: `gallery__thumb${i ? "" : " is-on"}`, "aria-label": `${label} ${i + 1}`, "data-cursor": "ver", onclick: (e) => {
      main.src = src; $$(".gallery__thumb", thumbs).forEach((b) => b.classList.toggle("is-on", b === e.currentTarget));
      if (!reduced) main.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 220 });
    } }, h("img", { src, alt: "" })))) : null;
    return h("div", { class: `gallery${phone ? " gallery--phone" : ""}` }, main, thumbs);
  }

  /* Projeto: a página de um repositório, com abas */
  B.project = (id) => {
    const p = project(id), L = lang === "en";
    const det = t(p.details);
    const tabs = [["readme", "README"], ...(det.length ? [["destaques", ui("highlights")]] : []), ["stack", "Stack"]];
    const panel = h("div", { class: "repo__panel", role: "tabpanel" });
    const shots = p.visual?.shots || (p.visual?.type === "shots" && !p.visual.warm ? p.visual.srcs : null);
    const visual = shots ? gallery(shots, pname(p), p.visual.phone) : h("div", { class: "repo__cover" }, cover(p, "lg"));
    const cta = p.repo ? h("div", { class: "button-row" }, ext(p.repo, ui("code"), "button button--primary"))
      : h("div", { class: "repo__private" }, h("span", { class: "b-ico", html: svg("lock") }), h("p", {}, ui("privateNote")), h("button", { type: "button", class: "button button--primary", "data-cursor": "abrir", onclick: (e) => openApp("contato", e.currentTarget) }, ui("askDemo")));
    const draw = (k) => {
      $$(".repo__tab", tabBar).forEach((b) => b.setAttribute("aria-selected", String(b.dataset.k === k)));
      if (k === "readme") panel.replaceChildren(visual, h("p", { class: "w-text" }, t(p.summary)), cta);
      if (k === "destaques") panel.replaceChildren(h("ul", { class: "w-list repo__list" }, det.map((d) => h("li", {}, d))));
      if (k === "stack") panel.replaceChildren(h("ul", { class: "repo__stack" }, p.stack.map((s) => {
        const uses = D.stack.flatMap((g) => g.items).find((i) => t(i.n).toLowerCase().startsWith(s.toLowerCase().split(" ")[0]));
        const other = uses ? uses.where.filter((w) => findProject(w) !== p) : [];
        return h("li", {}, h("strong", {}, s), other.length ? h("span", {}, `${L ? "also in" : "também em"} ${other.join(", ")}`) : h("span", {}, L ? "used here" : "usado aqui"));
      })));
    };
    const tabBar = h("div", { class: "repo__tabs", role: "tablist" }, tabs.map(([k, label]) => h("button", { type: "button", class: "repo__tab", role: "tab", "data-k": k, "data-cursor": "ver", onclick: () => draw(k) }, label)));
    setTimeout(() => draw("readme"), 0);
    return [h("div", { class: "repo" },
      h("button", { type: "button", class: "link repo__back", onclick: (e) => nav("projetos", e.currentTarget) }, `← ${ui("back")}`),
      h("div", { class: "repo__head" },
        h("p", { class: "repo__path" }, h("span", { class: "b-ico", html: svg(p.private ? "lock" : "code") }), `${p.owner || "bncgabriel"} / `, h("strong", {}, pname(p))),
        h("span", { class: "repo__badges" }, p.private ? h("span", { class: "b-pill" }, ui("private")) : null, h("span", { class: "b-pill" }, h("span", { class: `dot ${/desenv|develop/i.test(t(p.status)) ? "dot--work" : "dot--ok"}` }), t(p.status)))),
      h("ul", { class: "tags repo__topics" }, p.stack.map((s) => h("li", {}, s))),
      tabBar, panel)];
  };


  /* ---------- gerenciador de janelas ---------- */
  const layer = $("#windows");
  const windows = new Map();
  let zTop = 100, cascade = 0;

  function renderWindow(w) {
    const app = appOf(w.id);
    w.el.querySelector(".window__title").textContent = app.doc ? docTitle(w.id) : t(app.title);
    w.el.querySelector(".window__path").textContent = app.path;
    $$(".window__btn", w.el).forEach((b) => b.setAttribute("aria-label", b.dataset.act === "close" ? ui("close") : b.dataset.act === "max" ? (w.max ? ui("restore") : ui("maximize")) : ui("minimize")));
    const body = w.el.querySelector(".window__body");
    if (w.id === "terminal") { if (!body.firstChild) body.append(Terminal()); return; }
    const kids = app.project ? B.project(w.id) : app.doc ? RENDER.doc(w.id) : RENDER[w.id]();
    body.replaceChildren(...kids.filter(Boolean));
  }

  function focusWin(w) {
    windows.forEach((o) => o.el.classList.remove("is-focused"));
    w.el.style.zIndex = ++zTop;
    w.el.classList.add("is-focused");
    root.classList.toggle("has-max", !!w.max);
    if (!w.id.startsWith("doc:")) history.replaceState(null, "", `${location.pathname}${location.search}#${w.id}`);
    if (w.id === "terminal") setTimeout(() => $(".term__input", w.el)?.focus({ preventScroll: true }), 0);
    renderDock();
  }

  // anima a janela de/para um retângulo (o widget de origem ou o ícone da dock)
  function flip(el, rect, reverse) {
    el.getAnimations().forEach((a) => a.cancel());
    if (reduced || !rect || !rect.width) return Promise.resolve();
    const to = el.getBoundingClientRect();
    const at = `translate(${rect.left - to.left}px, ${rect.top - to.top}px) scale(${rect.width / to.width}, ${rect.height / to.height})`;
    const frames = [{ transform: at, opacity: 0.3, borderRadius: "22px" }, { transform: "none", opacity: 1 }];
    el.style.transformOrigin = "0 0";
    const anim = el.animate(reverse ? frames.reverse() : frames, { duration: reverse ? 320 : 420, easing: "cubic-bezier(.2,.8,.2,1)", fill: reverse ? "forwards" : "none" });
    return anim.finished.catch(() => {});
  }

  function openApp(id, source) {
    const app = appOf(id); if (!app) return;
    const fromRect = source?.getBoundingClientRect?.();
    let w = windows.get(id);
    if (w) {
      if (w.minimized) {
        w.minimized = false; w.el.hidden = false;
        focusWin(w);
        flip(w.el, fromRect || dockRect(id));
      } else focusWin(w);
      return;
    }
    const el = h("section", { class: `window${app.dark ? " window--terminal" : ""}${app.doc ? " window--doc" : ""}${["trajetoria", "stack", "contato", "projetos", "sobre"].includes(id) ? " window--wide" : ""}`, role: "dialog", "aria-label": app.doc ? docTitle(id) : t(app.title) },
      h("header", { class: "window__bar", "data-cursor": "arrastar" },
        h("span", { class: "window__title" }), h("span", { class: "window__path" }),
        h("button", { type: "button", class: "window__btn", "data-act": "min", html: svg("min") }),
        h("button", { type: "button", class: "window__btn window__btn--max", "data-act": "max", "data-cursor": "tela cheia", html: svg("max") }),
        h("button", { type: "button", class: "window__btn", "data-act": "close", html: svg("close") })),
      h("div", { class: "window__body" }));
    w = { id, el, source, minimized: false };
    windows.set(id, w);
    layer.append(el);
    const ww = el.offsetWidth, wh = el.offsetHeight, n = cascade++ % 6;
    el.style.left = `${Math.max(16, (innerWidth - ww) / 2 - 60 + n * 28)}px`;
    el.style.top = `${Math.max(60, Math.min(innerHeight - wh - 100, 84 + n * 28))}px`;
    renderWindow(w);
    focusWin(w);
    flip(el, fromRect);
    el.addEventListener("pointerdown", () => { if (!el.classList.contains("is-focused")) focusWin(w); });
    el.querySelector('[data-act="close"]').addEventListener("click", () => closeApp(id));
    el.querySelector('[data-act="min"]').addEventListener("click", () => minimize(id));
    el.querySelector('[data-act="max"]').addEventListener("click", () => toggleMax(w));
    el.querySelector(".window__bar").addEventListener("dblclick", (e) => { if (!e.target.closest("button")) toggleMax(w); });
    makeDraggable(w);
    if (id !== "terminal") el.querySelector('[data-act="close"]').focus({ preventScroll: true });
  }

  // tela cheia: a janela ocupa o espaço entre a barra superior e a dock, que continua visível
  function toggleMax(w) {
    if (isPhone()) return;
    const from = w.el.getBoundingClientRect();
    w.max = !w.max;
    w.el.classList.toggle("is-max", w.max);
    const btn = w.el.querySelector('[data-act="max"]');
    btn.innerHTML = svg(w.max ? "unmax" : "max");
    btn.setAttribute("aria-label", w.max ? ui("restore") : ui("maximize"));
    btn.dataset.cursor = w.max ? "restaurar" : "tela cheia";
    focusWin(w);
    flip(w.el, from);
  }

  function topWindow() { return [...windows.values()].filter((o) => !o.minimized).sort((a, b) => b.el.style.zIndex - a.el.style.zIndex)[0]; }

  async function closeApp(id) {
    const w = windows.get(id); if (!w) return;
    windows.delete(id);
    const target = w.source?.isConnected && !isPhone() ? w.source.getBoundingClientRect() : null;
    if (location.hash === `#${id}`) history.replaceState(null, "", location.pathname + location.search);
    const next = topWindow();
    if (next) focusWin(next); else { root.classList.remove("has-max"); renderDock(); }
    await flip(w.el, target, true);
    w.el.remove();
  }

  async function minimize(id) {
    const w = windows.get(id); if (!w || w.minimized) return;
    w.minimized = true;
    w.el.classList.remove("is-focused");
    const target = dockRect(id);
    const next = topWindow();
    if (next) focusWin(next); else { root.classList.remove("has-max"); renderDock(); history.replaceState(null, "", location.pathname + location.search); }
    await flip(w.el, target, true);
    if (w.minimized) { w.el.hidden = true; w.el.getAnimations().forEach((a) => a.cancel()); }
  }

  function makeDraggable(w) {
    const bar = w.el.querySelector(".window__bar");
    let sx, sy, ox, oy, dragging = false;
    bar.addEventListener("pointerdown", (e) => {
      if (isPhone() || w.max || e.target.closest("button")) return;
      dragging = true; w.el.classList.add("is-dragging");
      sx = e.clientX; sy = e.clientY; ox = w.el.offsetLeft; oy = w.el.offsetTop;
      bar.setPointerCapture(e.pointerId);
    });
    bar.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      w.el.style.left = `${Math.min(innerWidth - 80, Math.max(80 - w.el.offsetWidth, ox + e.clientX - sx))}px`;
      w.el.style.top = `${Math.min(innerHeight - 60, Math.max(48, oy + e.clientY - sy))}px`;
    });
    const end = () => { dragging = false; w.el.classList.remove("is-dragging"); };
    bar.addEventListener("pointerup", end); bar.addEventListener("pointercancel", end);
  }

  addEventListener("keydown", (e) => { if (e.key === "Escape") { const top = topWindow(); if (top) closeApp(top.id); } });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-open]"); if (!b) return;
    const id = b.dataset.open === "doc" ? `doc:${b.dataset.doc}` : b.dataset.open;
    if (id.startsWith("doc:") || id === "terminal") openApp(id, b.closest(".tile") || b); else nav(id, b.closest(".tile") || b);
  });
  $("[data-app-home]").addEventListener("click", (e) => { e.preventDefault(); [...windows.keys()].forEach((id) => minimize(id)); });

  /* ---------- dock ---------- */
  const dock = $("#dock");
  const dockRect = (id) => (dock.querySelector(`[data-app="${CSS.escape(id)}"]`) || dock.querySelector('[data-app="projetos"]'))?.getBoundingClientRect();
  function renderDock() {
    const main = Object.entries(APPS).filter(([, a]) => a.dock).map(([id]) => id);
    const extra = [...windows.keys()].filter((id) => !APPS[id]?.dock);
    const item = (id) => {
      const a = appOf(id), label = a.doc ? docTitle(id) : t(a.title), w = windows.get(id);
      return h("button", { type: "button", class: `dock__item${a.dark ? " dock__item--dark" : ""}${w ? " is-open" : ""}${w?.minimized ? " is-min" : ""}`, "data-app": id, "aria-label": label, "data-cursor": "abrir", onclick: (e) => {
        const cur = windows.get(id);
        if (cur && !cur.minimized && cur.el.classList.contains("is-focused")) minimize(id);
        else openApp(id, e.currentTarget);
      } }, h("span", { html: svg(a.icon), style: "display:contents" }), h("span", { class: "dock__tip" }, label));
    };
    dock.replaceChildren(...main.map(item), ...(extra.length ? [h("span", { class: "dock__sep" }), ...extra.map(item)] : []));
  }
  dock.addEventListener("pointermove", (e) => {
    if (reduced || isPhone()) return;
    $$(".dock__item", dock).forEach((b) => {
      const r = b.getBoundingClientRect(); const d = Math.abs(e.clientX - (r.left + r.width / 2));
      b.style.setProperty("--mag", (1 + 0.2 * Math.max(0, 1 - d / 100)).toFixed(3));
    });
  });
  dock.addEventListener("pointerleave", () => $$(".dock__item", dock).forEach((b) => b.style.removeProperty("--mag")));

  /* ---------- terminal ---------- */
  const COMMANDS = ["help", "whoami", "sobre", "projetos", "ls", "open", "cat", "stack", "experiencia", "contato", "cv", "date", "lang", "tour", "github", "linkedin", "sudo", "echo", "clear", "exit"];
  const ALIAS = { ajuda: "help", about: "sobre", projects: "projetos", abrir: "open", experience: "experiencia", xp: "experiencia", contact: "contato", limpar: "clear", sair: "exit" };
  const OPEN_TARGETS = ["sobre", "projetos", "trajetoria", "stack", "contato", ...D.projects.map((p) => p.id)];
  function Terminal() {
    const out = h("div", { class: "term__out", "aria-live": "polite" });
    const input = h("input", { class: "term__input", type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "Comando" });
    const form = h("form", { class: "term__form" }, h("span", { class: "term__prompt" }, "gabriel@portfolio:~$"), input);
    const term = h("div", { class: "term", onclick: (e) => { if (!e.target.closest("a, button")) input.focus({ preventScroll: true }); } }, out, form);
    const hist = []; let hi = 0;
    const line = (...parts) => { out.append(h("div", { class: "term__line" }, ...parts)); term.scrollTop = term.scrollHeight; };
    const span = (cls, txt) => h("span", { class: cls }, txt);
    const go = (id) => h("button", { type: "button", class: "term__link", onclick: () => nav(id) }, id);
    const run = (raw) => {
      const [c0, ...args] = raw.trim().split(/\s+/);
      const cmd = ALIAS[c0?.toLowerCase()] || c0?.toLowerCase();
      if (!cmd) return;
      const L = lang === "en";
      switch (cmd) {
        case "help":
          [["whoami", L ? "who I am" : "quem sou eu"], ["sobre", L ? "short bio" : "bio curta"], ["projetos", L ? "list projects" : "lista os projetos"], ["open <nome>", L ? "open a section or project" : "abre uma seção ou projeto"], ["cat <projeto>", L ? "project summary" : "resumo de um projeto"], ["stack", L ? "technologies" : "tecnologias"], ["experiencia", L ? "work history" : "onde trabalhei"], ["contato", L ? "how to reach me" : "como falar comigo"], ["cv", L ? "open résumé" : "abre o currículo"], ["tour", L ? "how to navigate (video)" : "como navegar (vídeo)"], ["lang pt|en", L ? "switch language" : "troca o idioma"], ["clear", L ? "clear screen" : "limpa a tela"]]
            .forEach(([a, b]) => line(span("term__accent", a.padEnd(16)), span("term__muted", b)));
          break;
        case "whoami": line(`${D.profile.name}, ${t(D.profile.role).toLowerCase()}`); line(span("term__muted", D.profile.location)); break;
        case "sobre": line(t(D.profile.bio)); break;
        case "projetos": case "ls":
          D.projects.forEach((p) => line(go(p.id), " ".repeat(12 - p.id.length), span("term__muted", t(p.summary).slice(0, 56) + "…")));
          line(span("term__muted", L ? "tip: open arauto" : "dica: open arauto")); break;
        case "open": {
          const id = (args[0] || "").toLowerCase().replace(/^~?\/?(projetos\/)?/, "");
          if (OPEN_TARGETS.includes(id)) { line(span("term__ok", L ? `opening ${id}…` : `abrindo ${id}…`)); nav(id); }
          else line(span("term__muted", L ? `usage: open <${OPEN_TARGETS.join("|")}>` : `uso: open <${OPEN_TARGETS.join("|")}>`));
          break;
        }
        case "cat": {
          const p = project((args[0] || "").toLowerCase());
          if (p) { line(span("term__accent", pname(p)), "  ", span("term__muted", t(p.status))); line(t(p.summary)); line(span("term__muted", p.stack.join(", "))); }
          else line(span("term__muted", L ? "usage: cat <project>" : "uso: cat <projeto>"));
          break;
        }
        case "stack": D.stack.forEach((g) => line(span("term__accent", t(g.group).padEnd(12)), g.items.map((i) => t(i.n)).join(", "))); break;
        case "experiencia": D.experience.forEach((x) => line(span("term__muted", (L ? x.whenEn : x.when).padEnd(10)), span(x.current ? "term__ok" : "", `${t(x.role)}, ${x.org}`))); break;
        case "contato": line(h("a", { href: `mailto:${D.profile.email}` }, D.profile.email)); line(h("a", { href: waLink(), target: "_blank", rel: "noopener" }, `whatsapp ${D.profile.whatsapp.label}`)); line(h("a", { href: D.profile.linkedin, target: "_blank", rel: "noopener" }, "linkedin")); line(h("a", { href: D.profile.github, target: "_blank", rel: "noopener" }, "github")); break;
        case "github": line(h("a", { href: D.profile.github, target: "_blank", rel: "noopener" }, D.profile.github)); break;
        case "linkedin": line(h("a", { href: D.profile.linkedin, target: "_blank", rel: "noopener" }, D.profile.linkedin)); break;
        case "tour": line(span("term__ok", L ? "opening the tour…" : "abrindo o tour…")); setTimeout(openTour, 250); break;
        case "cv": line(span("term__ok", L ? "opening résumé…" : "abrindo currículo…")); openApp("doc:cv"); break;
        case "date": line(`${jpTime({ dateStyle: "full", timeStyle: "short" })} (João Pessoa)`); break;
          break;
        case "lang":
          if (args[0] === "pt" || args[0] === "en") { lang = args[0]; store.set("lang", lang); line(span("term__ok", lang === "en" ? "language: english" : "idioma: português")); setTimeout(applyLanguage, 0); }
          else line(span("term__muted", "lang pt | lang en"));
          break;
        case "sudo":
          line(span("term__muted", L ? "[sudo] password for recruiter: ********" : "[sudo] senha para recrutador: ********"));
          line(span("term__ok", L ? "Permission granted. Opening contact…" : "Permissão concedida. Abrindo contato…"));
          setTimeout(() => nav("contato"), 500); break;
        case "echo": line(args.join(" ")); break;
        case "clear": out.replaceChildren(); break;
        case "exit": closeApp("terminal"); break;
        default: line(span("term__muted", L ? `command not found: ${c0}. Type help.` : `comando não encontrado: ${c0}. Digite help.`));
      }
    };
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = input.value; input.value = "";
      line(span("term__prompt", "gabriel@portfolio:~$ "), v);
      if (v.trim()) { hist.push(v); hi = hist.length; }
      run(v);
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { e.stopPropagation(); return; }
      if (e.key === "ArrowUp" && hi > 0) { input.value = hist[--hi]; e.preventDefault(); }
      else if (e.key === "ArrowDown") { hi = Math.min(hist.length, hi + 1); input.value = hist[hi] || ""; e.preventDefault(); }
      else if (e.key === "Tab") {
        e.preventDefault();
        const parts = input.value.split(" ");
        const pool = parts.length > 1 ? (["open", "abrir"].includes(parts[0]) ? OPEN_TARGETS : parts[0] === "cat" ? D.projects.map((p) => p.id) : []) : COMMANDS;
        const hit = pool.filter((c) => c.startsWith(parts.at(-1)));
        if (hit.length === 1) { parts[parts.length - 1] = hit[0]; input.value = parts.join(" ") + (parts.length === 1 ? " " : ""); }
        else if (hit.length > 1) line(span("term__muted", hit.join("  ")));
      }
    });
    line(span("term__muted", lang === "en" ? "Welcome. Type help to see the commands, or try: open arauto" : "Bem-vindo. Digite help para ver os comandos, ou tente: open arauto"));
    return term;
  }

  /* ---------- idioma: aplicar ---------- */
  function applyLanguage() {
    root.lang = lang === "en" ? "en" : "pt-BR";
    document.title = ui("title");
    $$("[data-i18n]").forEach((el) => { const v = el.dataset[lang]; if (v !== undefined) el.textContent = v; });
    const btn = $("#lang"); btn.textContent = lang === "en" ? "PT" : "EN"; btn.setAttribute("aria-label", ui("langLabel"));
    $("#desktop").setAttribute("aria-label", ui("desktop"));
    windows.forEach((w) => { if (w.id !== "terminal") renderWindow(w); else renderWindow(w); });
    if (typeof fillCovers === "function") fillCovers();
    fillStackTile();
    renderDock();
    tickClock();
  }
  $("#lang").addEventListener("click", () => { lang = lang === "en" ? "pt" : "en"; store.set("lang", lang); applyLanguage(); });

  /* ---------- prévia do terminal no widget ---------- */
  function miniTerm() {
    const el = $("#mini-term"); if (!el) return;
    const script = [["$ ", "whoami"], ["", `${D.profile.name.toLowerCase()}\n${lang === "en" ? "full stack developer" : "desenvolvedor full stack"}\n`], ["$ ", "ls projetos"], ["", D.projects.map((p) => p.id).join("  ").replace(/(\S+  \S+  \S+  \S+)  /, "$1\n") + "\n"], ["$ ", ""]];
    let i = 0, j = 0, text = "";
    const paint = () => { el.textContent = text; el.append(h("span", { class: "caret" })); };
    if (reduced) { text = "$ whoami\n" + script[1][1] + "$ ls projetos\n" + script[3][1] + "$ "; paint(); return; }
    const step = () => {
      if (i >= script.length) { paint(); return; }
      const [prefix, body] = script[i];
      if (j === 0) text += prefix;
      if (prefix && j < body.length) { text += body[j++]; paint(); setTimeout(step, 70); return; }
      if (!prefix) text += body;
      if (prefix && body) text += "\n";
      i++; j = 0; paint(); setTimeout(step, prefix ? 350 : 500);
    };
    step();
  }

  /* ---------- papel de parede: parallax ---------- */
  const layers = $$(".wallpaper .layer").map((el) => ({ el, d: +el.dataset.depth }));
  let px = 0.5, py = 0.5, cx = 0.5, cy = 0.5;
  addEventListener("pointermove", (e) => { px = e.clientX / innerWidth; py = e.clientY / innerHeight; }, { passive: true });
  function parallax() {
    cx += (px - cx) * 0.06; cy += (py - cy) * 0.06;
    const s = scrollY;
    layers.forEach(({ el, d }) => { el.style.transform = `translate3d(${(0.5 - cx) * d * 40}px, ${(0.5 - cy) * d * 20 - s * d * 0.12}px, 0)`; });
    requestAnimationFrame(parallax);
  }

  /* ---------- cursor: seta + o que o elemento faz ---------- */
  const LABELS = {
    pt: { abrir: "abrir", arrastar: "arrastar", link: "abrir link", digitar: "abrir terminal", idioma: "idioma", "início": "início", ir: "ir", fechar: "fechar", minimizar: "minimizar", copiar: "copiar", "tela cheia": "tela cheia", restaurar: "restaurar", ver: "ver", usar: "usar", enviar: "enviar", tour: "como navegar", pular: "pular para", onde: "ver onde usei" },
    en: { abrir: "open", arrastar: "drag", link: "open link", digitar: "open terminal", idioma: "language", "início": "home", ir: "go", fechar: "close", minimizar: "minimize", copiar: "copy", "tela cheia": "full screen", restaurar: "restore", ver: "view", usar: "use", enviar: "send", tour: "how to navigate", pular: "jump to", onde: "see where I used it" }
  };
  function initCursor() {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const cur = $("#cursor"), label = $("#cursor-label");
    root.classList.add("has-cursor");
    let x = -100, y = -100, queued = false;
    const place = () => { cur.style.transform = `translate3d(${x}px, ${y}px, 0)`; queued = false; };
    addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX; y = e.clientY; cur.classList.remove("is-out");
      if (!queued) { queued = true; requestAnimationFrame(place); }
    }, { passive: true });
    addEventListener("pointerdown", () => cur.classList.add("is-down"));
    addEventListener("pointerup", () => cur.classList.remove("is-down"));
    root.addEventListener("pointerleave", () => cur.classList.add("is-out"));
    const CURSOR_HINTS = new Set(["arrastar", "idioma", "início", "tour", "usar", "onde"]);
    const actionOf = (el) => {
      if (el.dataset.cursor) return el.dataset.cursor;
      if (el.classList.contains("window__btn")) return el.dataset.act === "close" ? "fechar" : el.dataset.act === "max" ? el.dataset.cursor : "minimizar";
      if (el.tagName === "A") return el.target === "_blank" ? "link" : "abrir";
      return "abrir";
    };
    document.addEventListener("pointerover", (e) => {
      // no terminal (fundo escuro) a seta própria continua: o I-beam do sistema some ali
      const text = !e.target.closest(".term") && e.target.closest("input, textarea, select, iframe");
      cur.classList.toggle("is-text", !!text);
      const target = !text && e.target.closest("[data-cursor], a, button");
      // o rótulo só aparece quando a ação não se explica sozinha
      const a = target && actionOf(target);
      const show = !!a && CURSOR_HINTS.has(a);
      cur.classList.toggle("is-hover", show);
      if (show) label.textContent = LABELS[lang][a] || a;
    });
  }

  /* ---------- tour: vídeo de como navegar ----------
     Gravado do próprio site (assets/video/tour-pt|en). Os passos
     acompanham o vídeo; clicar num passo pula para aquele trecho. */
  const TOUR_END = 31.3, TOUR_SPEED = 1.3;
  const TOUR_STEPS = [
    { t: 0, pt: ["Clique num widget", "Cada bloco abre uma janela. Passe o mouse na Stack para ver as tecnologias em cor."], en: ["Click a widget", "Every block opens a window. Hover the Stack to see the technologies in colour."] },
    { t: 7.7, pt: ["Arraste, amplie, feche", "Arraste pela barra, use tela cheia no botão ou com duplo clique e feche com Esc."], en: ["Drag, expand, close", "Drag by the title bar, go full screen with the button or a double click, close with Esc."] },
    { t: 15.7, pt: ["Use a dock", "Sobre, Projetos, Trajetória, Stack, Contato e Terminal ficam sempre à mão, embaixo."], en: ["Use the dock", "About, Projects, Journey, Stack, Contact and Terminal are always at hand, at the bottom."] },
    { t: 22.5, pt: ["Ou digite no terminal", "help lista os comandos; open stack abre a mesma janela."], en: ["Or type in the terminal", "help lists the commands; open stack opens the same window."] }
  ];
  const tourEl = $("#tour");
  let tourReturn = null;
  function openTour() {
    if (!tourEl.hidden) return;
    const L = lang === "en", k = L ? "en" : "pt";
    tourReturn = document.activeElement;
    const video = h("video", { class: "tour__video", muted: true, playsinline: true, preload: "metadata", poster: `assets/video/tour-${k}.jpg`, "aria-label": L ? "Screen recording: navigating the portfolio" : "Gravação de tela: navegando pelo portfólio" },
      h("source", { src: `assets/video/tour-${k}.webm`, type: "video/webm" }),
      h("source", { src: `assets/video/tour-${k}.mp4`, type: "video/mp4" }));
    video.muted = true;
    video.defaultPlaybackRate = video.playbackRate = TOUR_SPEED;
    if (reduced) video.controls = true; else video.autoplay = true;
    const steps = TOUR_STEPS.map((s, i) => h("li", {},
      h("button", { type: "button", class: "tour__step", "data-cursor": "pular", onclick: () => play(s.t) },
        h("span", { class: "tour__n" }, String(i + 1)),
        h("span", {}, h("strong", {}, s[k][0]), h("span", { class: "tour__desc" }, s[k][1])),
        h("span", { class: "tour__bar", "aria-hidden": "true" }, h("i")))));
    const close = () => closeTour();
    // ao final: uma pergunta sobre o vídeo parado, até a pessoa escolher, voltar a um passo ou fechar
    const go = (id) => () => { closeTour(); if (id) setTimeout(() => (id === "terminal" ? openApp : nav)(id, $(`[data-open="${id}"]`)), 260); };
    const ask = h("div", { class: "tour__ask", role: "group", "aria-labelledby": "tour-ask" },
      h("p", { class: "tour__ask-q", id: "tour-ask" }, L ? "Where do you want to start?" : "Por onde você quer começar?"),
      h("div", { class: "tour__ask-opts" },
        [["projetos", "folder", L ? "Projects" : "Projetos"], ["terminal", "terminal", "Terminal"], ["contato", "mail", L ? "Talk to me" : "Falar comigo"]].map(([id, ic, label]) =>
          h("button", { type: "button", class: "tour__opt", "data-cursor": "abrir", onclick: go(id) }, h("span", { class: "b-ico", html: svg(ic) }), label)),
        h("button", { type: "button", class: "tour__opt tour__opt--ghost", "data-cursor": "fechar", onclick: go(null) }, L ? "Explore on my own" : "Explorar sozinho")),
      h("button", { type: "button", class: "tour__replay link", "data-cursor": "ver", onclick: () => play(0) }, L ? "Watch again" : "Assistir de novo"));
    const media = h("div", { class: "tour__media" }, video, ask);
    function play(t) {
      media.classList.remove("is-ended");
      video.currentTime = t + 0.05;
      video.play().catch(() => {});
    }
    video.addEventListener("ended", () => {
      media.classList.add("is-ended");
      setTimeout(() => { if (media.classList.contains("is-ended")) $(".tour__opt", ask)?.focus({ preventScroll: true }); }, 280);
    });
    tourEl.replaceChildren(h("div", { class: "tour__panel", role: "dialog", "aria-modal": "true", "aria-labelledby": "tour-title" },
      media,
      h("div", { class: "tour__side" },
        h("p", { class: "tour__kicker" }, L ? "First time here?" : "Primeira vez aqui?"),
        h("h2", { class: "tour__title", id: "tour-title" }, L ? "How to get around" : "Como navegar"),
        h("ol", { class: "tour__steps" }, steps),
        h("div", { class: "tour__actions" },
          h("button", { type: "button", class: "button button--primary", "data-cursor": "abrir", onclick: close }, L ? "Explore the portfolio" : "Explorar o portfólio")),
        h("p", { class: "tour__hint" }, L ? "Watch again anytime with the ? at the top or the tour command." : "Reveja quando quiser no ? do topo ou com o comando tour.")),
      h("button", { type: "button", class: "tour__close", "aria-label": ui("close"), "data-cursor": "fechar", html: svg("close"), onclick: close })));
    // passo atual e progresso dentro dele
    const items = $$(".tour__step", tourEl);
    const sync = () => {
      const ct = video.currentTime;
      TOUR_STEPS.forEach((s, i) => {
        const end = TOUR_STEPS[i + 1]?.t ?? TOUR_END;
        const on = ct >= s.t && ct < end;
        items[i].classList.toggle("is-on", on);
        items[i].style.setProperty("--p", on ? Math.min(1, (ct - s.t) / (end - s.t)).toFixed(3) : ct >= end ? 1 : 0);
      });
      if (!tourEl.hidden) requestAnimationFrame(sync);
    };
    tourEl.hidden = false;
    $$("body > :not(#tour):not(#cursor):not(script)").forEach((el) => { el.inert = true; });
    root.classList.add("has-tour");
    requestAnimationFrame(() => { tourEl.classList.add("is-open"); sync(); });
    $(".tour__actions .button", tourEl).focus({ preventScroll: true });
    if (!reduced) video.play().catch(() => {});
  }
  function closeTour() {
    if (tourEl.hidden) return;
    store.set("tour-seen", "1");
    tourEl.classList.remove("is-open");
    $$("body > [inert]").forEach((el) => { el.inert = false; });
    root.classList.remove("has-tour");
    const v = $("video", tourEl); v?.pause();
    setTimeout(() => { tourEl.hidden = true; tourEl.replaceChildren(); }, reduced ? 0 : 220);
    tourReturn?.focus?.({ preventScroll: true });
  }
  tourEl.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); closeTour(); } });
  tourEl.addEventListener("click", (e) => { if (e.target === tourEl) closeTour(); });
  $("#tour-open").addEventListener("click", openTour);

  /* ---------- abertura ---------- */
  function boot(done) {
    const el = $("#boot");
    if (reduced || store.sget("booted")) { el.remove(); done(); return; }
    root.classList.add("is-booting");
    const L = lang === "en";
    const steps = L
      ? ["Loading Java, Spring Boot, Node.js and Python", "Connecting to PostgreSQL", "Building Angular and React", "Mounting /projects (Arauto, Clipboard Popup, DivideAi)", "Starting desktop"]
      : ["Carregando Java, Spring Boot, Node.js e Python", "Conectando ao PostgreSQL", "Compilando Angular e React", "Montando /projetos (Arauto, Clipboard Popup, DivideAi)", "Iniciando área de trabalho"];
    const log = $("#boot-log"), bar = $("#boot-bar");
    let i = 0, finished = false;
    const finish = () => {
      if (finished) return; finished = true;
      store.sset("booted", "1"); el.classList.add("is-done");
      root.classList.remove("is-booting");
      setTimeout(() => el.remove(), 600); done();
    };
    const next = () => {
      if (finished) return;
      if (i >= steps.length) { setTimeout(finish, 250); return; }
      log.append(h("li", {}, h("b", {}, "[ ok ] "), steps[i++]));
      bar.style.width = `${(i / steps.length) * 100}%`;
      setTimeout(next, 260);
    };
    $("#boot-skip").addEventListener("click", finish);
    setTimeout(next, 200);
  }

  /* ---------- início ---------- */
  renderDock();
  applyLanguage();
  fillCovers();
  initCursor();
  requestAnimationFrame(parallax);
  boot(() => {
    miniTerm();
    if (!store.get("tour-seen") && !location.hash) setTimeout(openTour, 700);
    const id = decodeURIComponent(location.hash.slice(1));
    if (appOf(id) && !id.startsWith("doc:")) setTimeout(() => nav(id, $(`[data-open="${CSS.escape(id)}"]`)), 300);
  });
})();
