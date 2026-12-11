/* ==========================================================================
   EDA · Gabaritos comentados — comportamento do site
   Sem dependências externas.
   ========================================================================== */

(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const STORAGE = {
    theme: "eda:theme",
    reviewed: "eda:reviewed:v1",
  };

  const storage = {
    get(key, fallback) {
      try {
        const raw = window.localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch {
        /* modo privado / armazenamento indisponível */
      }
    },
  };

  /* ----------------------------------------------------------------------
     Tema claro / escuro
     ---------------------------------------------------------------------- */
  const root = document.documentElement;
  const themeButton = $("[data-theme-toggle]");

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    if (themeButton) {
      const isDark = theme === "dark";
      themeButton.setAttribute("aria-label", isDark ? "Ativar tema claro" : "Ativar tema escuro");
      themeButton.setAttribute("title", isDark ? "Tema claro" : "Tema escuro");
      themeButton.setAttribute("aria-pressed", String(isDark));
    }
  };

  const initialTheme = root.dataset.theme === "light" ? "light" : "dark";
  applyTheme(initialTheme);

  themeButton?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    storage.set(STORAGE.theme, next);
  });

  /* ----------------------------------------------------------------------
     Menu mobile
     ---------------------------------------------------------------------- */
  const menuButton = $("[data-menu-toggle]");
  const nav = $("[data-nav]");

  const closeMenu = () => {
    nav?.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
  };

  menuButton?.addEventListener("click", () => {
    const open = nav?.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(Boolean(open)));
  });

  nav?.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  document.addEventListener("click", (event) => {
    if (!nav?.classList.contains("is-open")) return;
    if (nav.contains(event.target) || menuButton?.contains(event.target)) return;
    closeMenu();
  });

  /* ----------------------------------------------------------------------
     Navegação ativa
     ---------------------------------------------------------------------- */
  const currentFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  $$("[data-nav] a").forEach((link) => {
    const href = (link.getAttribute("href") || "").split("#")[0].toLowerCase();
    if (href === currentFile || (currentFile === "" && href === "index.html")) {
      link.setAttribute("aria-current", "page");
    }
  });

  /* ----------------------------------------------------------------------
     Progresso de estudo
     ---------------------------------------------------------------------- */
  let reviewed = storage.get(STORAGE.reviewed, {});
  if (!reviewed || typeof reviewed !== "object" || Array.isArray(reviewed)) reviewed = {};

  const questions = $$("[data-question]");
  const totalQuestions = questions.length;

  const isReviewed = (id) => Boolean(reviewed[id]);

  const saveReviewed = () => storage.set(STORAGE.reviewed, reviewed);

  const updateProgress = () => {
    if (!totalQuestions) return;
    const done = questions.filter((question) => isReviewed(question.dataset.question)).length;
    const percent = totalQuestions ? Math.round((done / totalQuestions) * 100) : 0;

    $$("[data-progress-text]").forEach((element) => {
      element.textContent = `${done} de ${totalQuestions} revisadas`;
    });

    $$("[data-progress-bar]").forEach((element) => {
      element.style.width = `${percent}%`;
      element.parentElement?.setAttribute("aria-valuenow", String(percent));
    });

    $$("[data-progress-percent]").forEach((element) => {
      element.textContent = `${percent}%`;
    });
  };

  const setReviewed = (question, value) => {
    const id = question.dataset.question;
    if (!id) return;
    if (value) reviewed[id] = true;
    else delete reviewed[id];
    saveReviewed();
    question.classList.toggle("is-reviewed", value);
    const button = $(".review-btn", question);
    if (button) {
      button.setAttribute("aria-pressed", String(value));
      button.classList.toggle("is-active", value);
      const label = $(".review-label", button);
      if (label) label.textContent = value ? "Revisada" : "Revisar";
    }
    updateProgress();
    updateCardProgress();
    if (activeFilter === "pending" || activeFilter === "done") applyFilters();
  };

  questions.forEach((question) => {
    const id = question.dataset.question;
    const correct = (question.dataset.correct || "").toLowerCase();
    if (correct) {
      const correctOption = $(`.option[data-letter="${correct}"]`, question);
      correctOption?.classList.add("is-correct");
      correctOption?.setAttribute("aria-label", "Alternativa correta");
    }

    question.classList.toggle("is-reviewed", isReviewed(id));

    const button = $(".review-btn", question);
    if (button) {
      const label = $(".review-label", button);
      const pressed = isReviewed(id);
      button.setAttribute("aria-pressed", String(pressed));
      button.classList.toggle("is-active", pressed);
      if (label) label.textContent = pressed ? "Revisada" : "Revisar";
      button.addEventListener("click", () => setReviewed(question, !isReviewed(id)));
    }

    const details = $("details.answer", question);
    const syncReveal = () => question.classList.toggle("is-revealed", Boolean(details?.open));
    details?.addEventListener("toggle", syncReveal);
    syncReveal();
  });

  updateProgress();

  /* Cards da página inicial */
  function updateCardProgress() {
    const cards = $$("[data-exam]");
    if (!cards.length) return;

    cards.forEach((card) => {
      const prefix = card.dataset.exam;
      const total = Number(card.dataset.total || 0);
      const done = Object.keys(reviewed).filter((key) => key.startsWith(prefix) && reviewed[key]).length;
      const counted = Math.min(done, total);
      const percent = total ? Math.round((counted / total) * 100) : 0;

      const text = $("[data-exam-progress-text]", card);
      const bar = $("[data-exam-progress-bar]", card);
      if (text) text.textContent = `${counted} de ${total} revisadas`;
      if (bar) {
        bar.style.width = `${percent}%`;
        bar.parentElement?.setAttribute("aria-valuenow", String(percent));
      }
    });
  }

  updateCardProgress();

  /* Zerar progresso da página */
  const resetButton = $("[data-reset-progress]");
  resetButton?.addEventListener("click", () => {
    if (!totalQuestions) return;
    const ok = window.confirm("Zerar o progresso de estudo desta prova? Esta ação não pode ser desfeita.");
    if (!ok) return;
    questions.forEach((question) => {
      delete reviewed[question.dataset.question];
    });
    saveReviewed();
    questions.forEach((question) => {
      question.classList.remove("is-reviewed");
      const button = $(".review-btn", question);
      if (button) {
        button.setAttribute("aria-pressed", "false");
        button.classList.remove("is-active");
        const label = $(".review-label", button);
        if (label) label.textContent = "Revisar";
      }
    });
    updateProgress();
    updateCardProgress();
    applyFilters();
  });

  /* ----------------------------------------------------------------------
     Filtros e busca nas questões
     ---------------------------------------------------------------------- */
  let activeFilter = "all";
  let activeQuery = "";

  const normalize = (value) =>
    String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();

  const searchIndex = new Map();
  questions.forEach((question) => {
    const stem = $(".question-stem", question)?.textContent || "";
    const options = $$(".option", question)
      .map((option) => option.textContent)
      .join(" ");
    searchIndex.set(question, normalize(`${stem} ${options}`));
  });

  const filterStatus = $("[data-filter-status]");
  const emptyState = $("[data-empty-state]");
  const questionSections = $$("[data-question-section]");

  function applyFilters() {
    const query = normalize(activeQuery);
    let visibleTotal = 0;

    questions.forEach((question) => {
      const type = question.dataset.type || "";
      const reviewedState = isReviewed(question.dataset.question);
      let visible = true;

      if (activeFilter === "objetiva" || activeFilter === "discursiva") {
        visible = type === activeFilter;
      } else if (activeFilter === "pending") {
        visible = !reviewedState;
      } else if (activeFilter === "done") {
        visible = reviewedState;
      }

      if (visible && query) {
        visible = (searchIndex.get(question) || "").includes(query);
      }

      question.hidden = !visible;
      if (visible) visibleTotal += 1;
    });

    questionSections.forEach((section) => {
      const sectionQuestions = $$("[data-question]", section);
      const hasVisible = sectionQuestions.some((question) => !question.hidden);
      section.hidden = !hasVisible;
    });

    if (emptyState) emptyState.hidden = visibleTotal !== 0;

    if (filterStatus) {
      const filtering = activeFilter !== "all" || Boolean(query);
      filterStatus.textContent = filtering
        ? `Mostrando ${visibleTotal} de ${totalQuestions} questões.`
        : `${totalQuestions} questões com gabarito e explicação.`;
    }

    $$("[data-filter]").forEach((chip) => {
      const isActive = chip.dataset.filter === activeFilter;
      chip.classList.toggle("is-active", isActive);
      chip.setAttribute("aria-pressed", String(isActive));
    });
  }

  $$("[data-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      activeFilter = chip.dataset.filter || "all";
      applyFilters();
    });
  });

  $$("[data-search]").forEach((input) => {
    let timer;
    input.addEventListener("input", () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        activeQuery = input.value;
        applyFilters();
      }, 90);
    });
  });

  if (totalQuestions) applyFilters();

  /* ----------------------------------------------------------------------
     Copiar blocos de código
     ---------------------------------------------------------------------- */
  $$("pre.code").forEach((pre) => {
    const code = $("code", pre);
    if (!code) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy-code";
    button.textContent = "Copiar";
    button.setAttribute("aria-label", "Copiar código");
    pre.appendChild(button);

    button.addEventListener("click", async () => {
      const text = code.textContent || "";
      try {
        await navigator.clipboard.writeText(text);
        button.textContent = "Copiado!";
        button.classList.add("is-copied");
      } catch {
        const area = document.createElement("textarea");
        area.value = text;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        try {
          document.execCommand("copy");
          button.textContent = "Copiado!";
          button.classList.add("is-copied");
        } catch {
          button.textContent = "Erro";
        }
        area.remove();
      }
      window.setTimeout(() => {
        button.textContent = "Copiar";
        button.classList.remove("is-copied");
      }, 1800);
    });
  });

  /* ----------------------------------------------------------------------
     Índice lateral da página de conteúdo
     ---------------------------------------------------------------------- */
  const toc = $("[data-toc]");
  const tocToggle = $("[data-toc-toggle]");
  const contentSections = $$("[data-content-section]");

  if (toc && contentSections.length) {
    tocToggle?.addEventListener("click", () => {
      const open = toc.classList.toggle("is-open");
      tocToggle.setAttribute("aria-expanded", String(open));
    });

    toc.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        toc.classList.remove("is-open");
        tocToggle?.setAttribute("aria-expanded", "false");
      }
    });

    const tocLinks = $$("a[href^='#']", toc);
    const linkFor = (id) => tocLinks.find((link) => link.getAttribute("href") === `#${id}`);

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (!visible.length) return;
          const id = visible[0].target.id;
          tocLinks.forEach((link) => link.classList.toggle("is-active", link === linkFor(id)));
        },
        { rootMargin: "-18% 0px -68% 0px", threshold: [0, 0.25, 0.6, 1] }
      );
      contentSections.forEach((section) => observer.observe(section));
    }
  }

  /* ----------------------------------------------------------------------
     Botão voltar ao topo
     ---------------------------------------------------------------------- */
  const toTop = document.createElement("button");
  toTop.type = "button";
  toTop.className = "to-top";
  toTop.setAttribute("aria-label", "Voltar ao topo");
  toTop.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>';
  document.body.appendChild(toTop);

  const syncToTop = () => toTop.classList.toggle("is-visible", window.scrollY > 640);
  window.addEventListener("scroll", syncToTop, { passive: true });
  syncToTop();
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ----------------------------------------------------------------------
     Ano no rodapé
     ---------------------------------------------------------------------- */
  $$("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
})();
