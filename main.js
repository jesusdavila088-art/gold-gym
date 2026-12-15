/* =========================================================================
   GOLD GYM · main.js
   Renderiza el contenido de window.GYM_DATA (js/data.js) y gestiona la
   interacción: menú móvil, header, carrusel, scroll-spy y animaciones.
   JavaScript vanilla, sin dependencias.
   ========================================================================= */
(function () {
  "use strict";

  const D = window.GYM_DATA;
  if (!D) {
    console.error("[GOLD GYM] No se encontró GYM_DATA. ¿Se cargó js/data.js antes que main.js?");
    document.documentElement.classList.add("no-js");
    return;
  }

  /* ------------------------------------------------------------ HELPERS */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ESC[c]);
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), D);
  const EXT = 'target="_blank" rel="noopener noreferrer"';

  /** Enlace de WhatsApp con mensaje prellenado */
  const wa = (message) =>
    `https://wa.me/${D.contact.whatsappNumber}?text=${encodeURIComponent(message || D.contact.defaultMessage)}`;

  const mapsUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  const icon = (id, cls = "icon") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const logo = (cls = "") => `<svg class="${cls}" aria-hidden="true"><use href="#logo-gg"/></svg>`;
  const slot = (name) => $(`[data-render="${name}"]`);
  const isActive = (item) => item && item.active !== false;

  /** Una promo vence al terminar el día indicado en validUntil */
  const notExpired = (item) => {
    if (!item.validUntil) return true;
    const end = new Date(`${item.validUntil}T23:59:59`);
    return isNaN(end) || end >= new Date();
  };

  const formatDate = (iso) => {
    const d = new Date(`${iso}T12:00:00`);
    return isNaN(d) ? iso : d.toLocaleDateString("es-VE", { day: "numeric", month: "long" });
  };

  /* ------------------------------------------------------------ RENDER */
  function renderTexts() {
    $$("[data-text]").forEach((node) => {
      const value = get(node.dataset.text);
      if (value != null && value !== "") node.textContent = value;
      else node.hidden = true;
    });
  }

  function renderNav() {
    const el = slot("nav");
    if (!el) return;
    el.innerHTML = D.nav.map((i) => `<li><a href="${esc(i.href)}">${esc(i.label)}</a></li>`).join("");
  }

  function renderHero() {
    const { hero } = D;
    const title = slot("hero-title");
    if (title) {
      const last = hero.title.length - 1;
      title.innerHTML = hero.title
        .map((line, i) => `<span class="line${i === last ? " gold" : ""}">${esc(line)}</span>`)
        .join("");
    }

    const ctas = slot("hero-ctas");
    if (ctas) {
      ctas.innerHTML = `
        <a class="btn btn-gold" href="${wa(hero.ctaPrimary.message)}" ${EXT}>
          ${icon("chat")}<span>${esc(hero.ctaPrimary.label)}</span>
        </a>
        <a class="btn btn-outline" href="${esc(hero.ctaSecondary.href)}">${esc(hero.ctaSecondary.label)}</a>`;
    }

    const stats = slot("hero-stats");
    if (stats) {
      stats.innerHTML = (hero.stats || [])
        .map((s) => `<li><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></li>`)
        .join("");
      stats.hidden = !hero.stats || !hero.stats.length;
    }
  }

  function renderPromos() {
    const panel = slot("promos");
    const ribbon = slot("promo-ribbon");
    const items = (D.promos.items || []).filter(isActive).filter(notExpired);
    const show = D.promos.enabled && items.length > 0;

    if (panel) panel.hidden = !show;
    if (ribbon) ribbon.hidden = !show;
    document.documentElement.classList.toggle("has-promo-bar", show && !!ribbon);
    if (!show) return;

    panel.innerHTML = `
      <div class="promo-head">
        <span class="pulse" aria-hidden="true"></span>
        <h2 id="promo-title">${esc(D.promos.title)}</h2>
      </div>
      <ul class="promo-list">
        ${items
          .map(
            (p) => `
          <li class="promo-item">
            ${p.tag ? `<span class="promo-tag">${esc(p.tag)}</span>` : ""}
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.text)}</p>
            <div class="promo-meta">
              <span class="promo-until">${p.validUntil ? `Válido hasta el ${esc(formatDate(p.validUntil))}` : "Por tiempo limitado"}</span>
              <a class="promo-link" href="${wa(p.message)}" ${EXT}>Aprovechar ${icon("right")}</a>
            </div>
          </li>`
          )
          .join("")}
      </ul>`;

    // Cinta: se duplica el contenido para un bucle infinito sin saltos
    const prefix = D.promos.ribbonPrefix ? `${D.promos.ribbonPrefix}: ` : "";
    const chunk = items.map((p) => `<span>${esc(prefix + p.title)}</span>`).join("");
    const repeat = Math.max(2, Math.ceil(8 / items.length));
    const half = Array(repeat).fill(chunk).join("");
    ribbon.innerHTML = `<div class="ribbon-track">${half}${half}</div>`;
  }

  function renderChampions() {
    const track = slot("champions");
    if (!track) return;
    const items = (D.champions || []).filter(isActive);

    track.innerHTML = items
      .map((c, i) => {
        const isEvent = c.type === "evento";
        const media = c.image
          ? `<img src="${esc(c.image)}" alt="${esc(c.name)}" loading="lazy" draggable="false">`
          : logo();
        return `
        <li class="carousel-slide" role="group" aria-roledescription="diapositiva" aria-label="${i + 1} de ${items.length}">
          <article class="champ-card">
            <div class="champ-media${c.image ? "" : " champ-media--placeholder"}${isEvent ? " is-event" : ""}">
              <span class="champ-badge${isEvent ? " is-event" : ""}">
                ${icon(isEvent ? "calendar" : "trophy")}${isEvent ? "Evento" : "Campeón"}
              </span>
              ${media}
            </div>
            <div class="champ-body">
              <span class="champ-kicker">${esc(c.title)}${c.category ? ` · ${esc(c.category)}` : ""}</span>
              <h3>${esc(c.name)}</h3>
              ${c.description ? `<p>${esc(c.description)}</p>` : ""}
              <div class="champ-footer">
                <span>${esc(c.date || "")}</span>
                ${c.link ? `<a href="${esc(c.link)}" ${EXT}>Ver más</a>` : ""}
              </div>
            </div>
          </article>
        </li>`;
      })
      .join("");
  }

  function renderAbout() {
    const el = slot("about");
    if (el) {
      const a = D.about;
      el.innerHTML = `
        <p class="eyebrow">${esc(a.eyebrow)}</p>
        <h2 id="nosotros-title">${esc(a.title)}</h2>
        ${a.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
        <ul class="highlights">
          ${a.highlights.map((h) => `<li>${icon("check")}${esc(h)}</li>`).join("")}
        </ul>`;
    }

    const info = slot("company-info");
    if (info) {
      info.innerHTML = `
        <h3>${esc(D.brand.name)}</h3>
        <ul class="info-list">
          <li>${icon("id")}<div><small>RIF</small><strong>${esc(D.brand.rif)}</strong></div></li>
          <li>${icon("pin")}<div><small>Código postal</small><strong>${esc(D.brand.postalCode)}</strong></div></li>
          <li>
            <a href="${esc(D.contact.instagramUrl)}" ${EXT} style="display:flex;align-items:center;gap:14px">
              ${icon("instagram")}<div><small>Instagram</small><strong>${esc(D.contact.instagramHandle)}</strong></div>
            </a>
          </li>
          <li>
            <a href="${wa()}" ${EXT} style="display:flex;align-items:center;gap:14px">
              ${icon("chat")}<div><small>WhatsApp</small><strong>Escríbenos</strong></div>
            </a>
          </li>
        </ul>`;
    }
  }

  function renderLocations() {
    const el = slot("locations");
    if (!el) return;
    el.innerHTML = D.locations
      .filter(isActive)
      .map((l) => {
        const mapHref = l.mapUrl || (l.mapsQuery ? mapsUrl(l.mapsQuery) : "");
        return `
        <article class="location-card reveal" id="sede-${esc(l.id)}">
          <span class="location-label">${esc(l.label)}</span>
          <h3>${esc(l.name)}</h3>
          <ul class="location-meta">
            <li>${icon("pin")}<span>${esc(l.address)}</span></li>
            <li>${icon("id")}<span>Código postal ${esc(D.brand.postalCode)}</span></li>
          </ul>
          <div class="location-actions">
            <a class="btn btn-gold btn-sm" href="${wa(l.message)}" ${EXT}>${icon("chat")}<span>WhatsApp sede</span></a>
            ${mapHref ? `<a class="btn btn-outline btn-sm" href="${esc(mapHref)}" ${EXT}>${icon("pin")}<span>Ver en mapa</span></a>` : ""}
          </div>
        </article>`;
      })
      .join("");
  }

  function renderSchedule() {
    const el = slot("schedule");
    if (!el) return;
    const s = D.schedule;
    el.innerHTML = `
      <h2 class="card-title" id="horarios-title">${icon("clock")}${esc(D.sections.schedule.title)}</h2>
      <ul class="schedule-list">
        ${s.rows.map((r) => `<li><span>${esc(r.days)}</span><strong>${esc(r.hours)}</strong></li>`).join("")}
      </ul>
      ${s.note ? `<p class="schedule-note">${esc(s.note)}</p>` : ""}`;
  }

  function renderContact() {
    const el = slot("contact");
    if (!el) return;
    const c = D.sections.contact;
    el.innerHTML = `
      <p class="eyebrow">${esc(c.eyebrow)}</p>
      <h2 id="contacto-title">${esc(c.title)}</h2>
      <p>${esc(c.text)}</p>
      <div class="contact-actions">
        <a class="btn btn-gold btn-block" href="${wa()}" ${EXT}>${icon("chat")}<span>Escribir por WhatsApp</span></a>
        <a class="btn btn-blue btn-block" href="${esc(D.contact.instagramUrl)}" ${EXT}>${icon("instagram")}<span>${esc(D.contact.instagramHandle)}</span></a>
      </div>
      <div class="contact-sedes">
        ${D.locations
          .filter(isActive)
          .map((l) => `<a class="chip-link" href="${wa(l.message)}" ${EXT}>${icon("pin")}${esc(l.name)}</a>`)
          .join("")}
      </div>`;
  }

  function renderPlans() {
    const el = slot("plans");
    if (!el) return;
    const { currency, items } = D.plans;
    el.innerHTML = items
      .filter(isActive)
      .map((p) => {
        const hasPrice = typeof p.price === "number";
        return `
        <article class="plan-card reveal${p.featured ? " is-featured" : ""}" id="plan-${esc(p.id)}">
          ${p.featured && p.badge ? `<span class="plan-badge">${esc(p.badge)}</span>` : ""}
          <h3>${esc(p.name)}</h3>
          <div class="plan-price">
            ${hasPrice
              ? `<strong>${esc(currency)}${esc(p.price)}</strong><span>${esc(p.period)}</span>`
              : `<strong class="is-ask">Consultar</strong><span>${esc(p.period)}</span>`}
          </div>
          <ul class="plan-features">
            ${p.features.map((f) => `<li>${icon("check")}<span>${esc(f)}</span></li>`).join("")}
          </ul>
          <a class="btn ${p.featured ? "btn-gold" : "btn-outline"} btn-block"
             href="${wa(p.message || `¡Hola! Me interesa el plan ${p.name}.`)}" ${EXT}>
            ${icon("chat")}<span>${esc(p.cta || "Quiero este plan")}</span>
          </a>
        </article>`;
      })
      .join("");
  }

  function renderBodyTypes() {
    const root = slot("body-types");
    const data = D.bodyTypes;
    if (!root || !data || !data.items) return;

    const tabs = data.items
      .map(
        (item, i) => `
        <button class="bodytype-tab${i === 0 ? " is-active" : ""}" type="button" role="tab"
          id="bodytype-tab-${esc(item.id)}" aria-controls="bodytype-panel-${esc(item.id)}"
          aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(item.name)}</button>`
      )
      .join("");

    const panels = data.items
      .map(
        (item, i) => `
        <article class="bodytype-panel" role="tabpanel"
          id="bodytype-panel-${esc(item.id)}" aria-labelledby="bodytype-tab-${esc(item.id)}"${i === 0 ? "" : " hidden"}>
          <p class="bodytype-tagline">${esc(item.tagline)}</p>
          <div class="bodytype-cols">
            <div class="bodytype-col bodytype-col--training">
              <h3>Entrenamiento</h3>
              <ul>${item.training.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
            </div>
            <div class="bodytype-col bodytype-col--nutrition">
              <h3>Alimentación</h3>
              <ul>${item.nutrition.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
            </div>
          </div>
        </article>`
      )
      .join("");

    root.innerHTML = `
      <div class="bodytypes-tabs" role="tablist" aria-label="Tipos de cuerpo">${tabs}</div>
      <div class="bodytypes-panels">${panels}</div>
      ${data.note ? `<p class="bodytypes-note">${esc(data.note)}</p>` : ""}`;

    const tabEls = $$('[role="tab"]', root);
    const panelEls = $$('[role="tabpanel"]', root);

    const activate = (index) => {
      tabEls.forEach((tab, i) => {
        const active = i === index;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      panelEls.forEach((panel, i) => {
        panel.hidden = i !== index;
      });
    };

    tabEls.forEach((tab, i) => tab.addEventListener("click", () => activate(i)));
    root.addEventListener("keydown", (e) => {
      const current = tabEls.findIndex((tab) => tab.getAttribute("aria-selected") === "true");
      let next = null;
      if (e.key === "ArrowRight") next = (current + 1) % tabEls.length;
      else if (e.key === "ArrowLeft") next = (current - 1 + tabEls.length) % tabEls.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabEls.length - 1;
      if (next === null) return;
      e.preventDefault();
      activate(next);
      tabEls[next].focus();
    });
  }

  function renderPlaceholders() {
    Object.entries(D.placeholders || {}).forEach(([id, ph]) => {
      const target = $(`[data-slot="${id}"]`);
      if (!target) return;
      target.innerHTML = `
        <div>
          <p class="eyebrow">${esc(ph.eyebrow)}</p>
          <h2>${esc(ph.title)}</h2>
          <p>${esc(ph.description)}</p>
          ${ph.chips && ph.chips.length
            ? `<ul class="placeholder-chips">${ph.chips.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`
            : ""}
        </div>
        <span class="soon-badge">Próximamente</span>`;
      target.classList.add("reveal");
    });
  }

  function renderFooter() {
    const el = slot("footer");
    if (!el) return;
    const year = new Date().getFullYear();
    el.innerHTML = `
      <div class="footer-brand">
        <a class="brand" href="#inicio" aria-label="GOLD GYM, ir al inicio">
          ${logo("brand-logo")}<span class="brand-name">GOLD <span>GYM</span></span>
        </a>
        <p>${esc(D.brand.tagline)}. ${esc(D.brand.city)}.</p>
      </div>
      <div>
        <h4>Navegación</h4>
        <ul>${D.nav.map((i) => `<li><a href="${esc(i.href)}">${esc(i.label)}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h4>Sedes</h4>
        <ul>
          ${D.locations.filter(isActive).map((l) => `<li><a href="#sede-${esc(l.id)}">${esc(l.name)}</a></li>`).join("")}
        </ul>
      </div>
      <div class="footer-contact">
        <h4>Redes y contacto</h4>
        <ul>
          <li>
            <a href="${esc(D.contact.instagramUrl)}" ${EXT}>
              ${icon("instagram")}<span>${esc(D.contact.instagramHandle)}</span>
            </a>
          </li>
          <li>
            <a href="${esc(D.contact.whatsappUrl)}" ${EXT}>
              ${icon("chat")}<span>WhatsApp</span>
            </a>
          </li>
        </ul>
      </div>
      <div class="footer-bottom">
        <span>© ${year} ${esc(D.brand.name)} · RIF ${esc(D.brand.rif)}</span>
        <span>Código postal ${esc(D.brand.postalCode)}</span>
      </div>`;
  }

  /** Enlaces estáticos con data-wa="default" o data-wa="mensaje" */
  function bindStaticWhatsApp() {
    $$("[data-wa]").forEach((a) => {
      const key = a.dataset.wa;
      a.href = wa(key === "default" ? D.contact.defaultMessage : key);
    });
  }

  /* ------------------------------------------------------------ CAROUSEL */
  function initCarousel(root) {
    const viewport = $(".carousel-viewport", root);
    const track = $(".carousel-track", root);
    const slides = $$(".carousel-slide", track);
    const prevBtn = $("[data-prev]", root);
    const nextBtn = $("[data-next]", root);
    const dotsWrap = $(".carousel-dots", root);
    const controls = $(".carousel-controls", root);
    const status = $("[data-carousel-status]", root);

    if (!slides.length) {
      root.closest("section").hidden = true;
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const autoplayMs = (D.carousel && D.carousel.autoplayMs) || 0;
    let index = 0;
    let perView = 1;
    let maxIndex = 0;
    let timer = null;

    const computePerView = () => {
      const w = viewport.clientWidth;
      return w >= 980 ? 3 : w >= 620 ? 2 : 1;
    };
    const offsetFor = (i) => (slides[i] ? slides[i].offsetLeft - slides[0].offsetLeft : 0);

    function buildDots() {
      dotsWrap.innerHTML = "";
      for (let i = 0; i <= maxIndex; i++) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "carousel-dot";
        b.setAttribute("aria-label", `Ir a la diapositiva ${i + 1}`);
        b.addEventListener("click", () => {
          goTo(i);
          restart();
        });
        dotsWrap.appendChild(b);
      }
    }

    function update(animate = true) {
      track.style.transition = animate ? "" : "none";
      track.style.transform = `translate3d(${-offsetFor(index)}px, 0, 0)`;
      $$(".carousel-dot", dotsWrap).forEach((d, i) => d.setAttribute("aria-current", String(i === index)));
      slides.forEach((s, i) => {
        const visible = i >= index && i < index + perView;
        s.setAttribute("aria-hidden", String(!visible));
        s.inert = !visible;
      });
      if (status) status.textContent = `Mostrando ${index + 1} de ${maxIndex + 1}`;
    }

    function layout() {
      perView = computePerView();
      root.style.setProperty("--per-view", perView);
      maxIndex = Math.max(0, slides.length - perView);
      index = Math.min(index, maxIndex);
      controls.hidden = maxIndex === 0;
      buildDots();
      update(false);
    }

    function goTo(i) {
      const total = maxIndex + 1;
      index = ((i % total) + total) % total; // bucle infinito
      update(true);
    }

    function stop() {
      clearInterval(timer);
      timer = null;
    }
    function start() {
      if (reduceMotion || autoplayMs <= 0 || maxIndex === 0 || document.hidden) return;
      stop();
      timer = setInterval(() => goTo(index + 1), autoplayMs);
    }
    function restart() {
      stop();
      start();
    }

    prevBtn.addEventListener("click", () => { goTo(index - 1); restart(); });
    nextBtn.addEventListener("click", () => { goTo(index + 1); restart(); });

    viewport.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1); restart(); }
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1); restart(); }
    });

    /* Soporte táctil y arrastre con mouse (Pointer Events) */
    let dragging = false, axis = null, startX = 0, startY = 0, dx = 0, base = 0;

    viewport.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true;
      axis = null;
      dx = 0;
      startX = e.clientX;
      startY = e.clientY;
      base = -offsetFor(index);
      stop();
    });

    viewport.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const mx = e.clientX - startX;
      const my = e.clientY - startY;
      if (!axis) {
        if (Math.abs(mx) < 6 && Math.abs(my) < 6) return;
        axis = Math.abs(mx) > Math.abs(my) ? "x" : "y";
        if (axis === "x") viewport.setPointerCapture(e.pointerId);
      }
      if (axis !== "x") return;
      // Resistencia en los bordes
      const atEdge = (index === 0 && mx > 0) || (index === maxIndex && mx < 0);
      dx = atEdge ? mx * 0.35 : mx;
      track.style.transition = "none";
      track.style.transform = `translate3d(${base + dx}px, 0, 0)`;
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      if (axis === "x") {
        const threshold = Math.min(80, viewport.clientWidth * 0.15);
        if (dx < -threshold) goTo(Math.min(index + 1, maxIndex));
        else if (dx > threshold) goTo(Math.max(index - 1, 0));
        else update(true);
      }
      start();
    };
    viewport.addEventListener("pointerup", endDrag);
    viewport.addEventListener("pointercancel", endDrag);

    // Evita abrir enlaces si el gesto fue un arrastre
    viewport.addEventListener("click", (e) => {
      if (Math.abs(dx) > 6) { e.preventDefault(); e.stopPropagation(); }
    }, true);

    // Pausa de autoplay
    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);
    root.addEventListener("focusin", stop);
    root.addEventListener("focusout", start);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

    // Recalcular al cambiar tamaño
    let raf = 0;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(layout);
    };
    if ("ResizeObserver" in window) new ResizeObserver(onResize).observe(viewport);
    else window.addEventListener("resize", onResize);

    layout();
    start();
  }

  /* ------------------------------------------------------------ UI */
  function initHeader() {
    const header = $("[data-header]");
    const toggle = $("[data-nav-toggle]");
    const nav = $("#main-nav");

    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const setOpen = (open) => {
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    };
    toggle.addEventListener("click", () => setOpen(!document.body.classList.contains("nav-open")));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 861px)").addEventListener("change", (e) => { if (e.matches) setOpen(false); });
  }

  /** Resalta el enlace de la sección visible */
  function initScrollSpy() {
    if (!("IntersectionObserver" in window)) return;
    const links = $$(".nav-list a");
    const map = new Map();
    links.forEach((a) => {
      const sec = document.querySelector(a.getAttribute("href"));
      if (sec) map.set(sec, a);
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          links.forEach((l) => l.classList.remove("is-active"));
          map.get(en.target).classList.add("is-active");
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    map.forEach((_, sec) => io.observe(sec));
  }

  function initReveal() {
    const items = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------ INIT */
  function init() {
    renderTexts();
    renderNav();
    renderHero();
    renderPromos();
    renderChampions();
    renderAbout();
    renderLocations();
    renderSchedule();
    renderContact();
    renderPlans();
    renderBodyTypes();
    renderPlaceholders();
    renderFooter();
    bindStaticWhatsApp();

    initHeader();
    $$("[data-carousel]").forEach(initCarousel);
    initScrollSpy();
    initReveal();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
