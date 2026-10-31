/* Renderiza el currículum a partir de window.CV (assets/js/data.js). */
(function () {
  "use strict";

  const CV = window.CV;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // El orden de aquí es el de los filtros de la galería
  const CATEGORIAS = {
    contabilidad: "Contabilidad",
    planillas: "Planillas Excel",
    "3d": "Diseño 3D",
    logos: "Logos y marca",
    web: "Web y apps",
    iot: "IoT",
    presentaciones: "Presentaciones",
  };

  /* ── Íconos (Lucide y Simple Icons) ─────────────────────────── */
  const stroke = (inner) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const solid = (d) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
  const ICON = {
    mail: stroke('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>'),
    phone: stroke('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>'),
    pin: stroke('<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>'),
    download: stroke('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>'),
    arrow: stroke('<path d="M7 7h10v10"/><path d="M7 17 17 7"/>'),
    play: stroke('<polygon points="6 3 20 12 6 21 6 3"/>'),
    close: stroke('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'),
    prev: stroke('<path d="m15 18-6-6 6-6"/>'),
    next: stroke('<path d="m9 18 6-6-6-6"/>'),
    copy: stroke('<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>'),
    check: stroke('<path d="M20 6 9 17l-5-5"/>'),
    radio: stroke('<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/>'),
    briefcase: stroke('<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>'),
    cap: stroke('<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>'),
    github: solid("M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"),
    kick: solid("M1.333 0h8v5.333H12V2.667h2.667V0h8v8H20v2.667h-2.667v2.666H20V16h2.667v8h-8v-2.667H12v-2.666H9.333V24h-8Z"),
    discord: solid("M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"),
    whatsapp: solid("M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"),
  };

  /* ── Utilidades DOM ─────────────────────────────────────────── */
  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      if (value == null || value === false) continue;
      if (key === "class") node.className = value;
      else if (key === "html") node.innerHTML = value; // solo para íconos estáticos
      else if (key === "muted") {
        node.muted = true; // el atributo no basta en videos creados por JS
        node.setAttribute("muted", "");
      }
      else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value === true ? "" : value);
    }
    for (const child of children.flat()) {
      if (child == null || child === false) continue;
      node.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }
    return node;
  }

  const icon = (name, cls = "icon") => el("span", { class: cls, html: ICON[name] });

  // Convierte **texto** en <strong>, sin interpretar HTML.
  function rich(text) {
    const frag = document.createDocumentFragment();
    String(text)
      .split("**")
      .forEach((part, i) => {
        if (!part) return;
        frag.append(i % 2 ? el("strong", null, part) : document.createTextNode(part));
      });
    return frag;
  }

  const externo = (url) => /^https?:\/\//.test(url);
  const linkAttrs = (url) => (externo(url) ? { href: url, target: "_blank", rel: "noopener" } : { href: url });

  // Imagen para tarjetas: usa la miniatura de herramientas/miniaturas.py si existe y deja que el
  // navegador elija la original en pantallas grandes. El visor siempre muestra la original.
  function imgLiviana(src, sizes) {
    const m = (window.MINIATURAS || {})[src];
    return m ? { src: m.mini, srcset: `${m.mini} ${m.anchoMini}w, ${src} ${m.ancho}w`, sizes } : { src };
  }
  const TAMANOS = {
    normal: "(min-width: 1000px) 380px, (min-width: 640px) 50vw, 100vw",
    ancho: "(min-width: 1000px) 780px, 100vw",
  };

  function sectionHead(num, id, kicker, title, intro) {
    return el(
      "div",
      { class: "section__head reveal" },
      el("p", { class: "kicker" }, el("span", null, num), kicker),
      el("h2", { id }, title),
      intro ? el("p", { class: "section__intro" }, rich(intro)) : null
    );
  }

  function chips(items, cls = "chip") {
    return el("ul", { class: "chips", role: "list" }, items.map((t) => el("li", { class: cls }, t)));
  }

  function linkButtons(enlaces, cls = "btn btn--ghost btn--small") {
    return (enlaces || []).map((l) =>
      el("a", { class: cls, ...linkAttrs(l.url) }, l.texto, externo(l.url) ? icon("arrow", "icon icon--sm") : null)
    );
  }

  const c = CV.contacto;
  const telHref = "tel:" + c.telefono.replace(/[^\d+]/g, "");
  const waHref = `https://wa.me/${c.whatsapp}`;
  const redes = [
    { nombre: "GitHub", url: c.github, icono: "github" },
    { nombre: "Kick", url: c.kick, icono: "kick" },
    { nombre: "Discord", url: c.discord, icono: "discord" },
    { nombre: "WhatsApp", url: waHref, icono: "whatsapp" },
    { nombre: "Correo", url: `mailto:${c.correo}`, icono: "mail" },
  ];

  /* ── Inicio ─────────────────────────────────────────────────── */
  function renderHero() {
    const hero = document.getElementById("inicio");
    const portada = CV.trabajos.find((t) => t.media[0].tipo === "video");
    const dorn = CV.proyectos.find((p) => p.destacado);

    // En celulares se usa el video liviano; con «ahorro de datos» activado no se reproduce solo
    const pantallaChica = window.matchMedia("(max-width: 700px)").matches;
    const ahorroDatos = Boolean(navigator.connection && navigator.connection.saveData);
    const animar = !reduceMotion && !ahorroDatos;
    const video = portada
      ? el("video", {
          class: "showcase__video",
          src: pantallaChica && portada.media[0].srcMovil ? portada.media[0].srcMovil : portada.media[0].src,
          poster: portada.media[0].poster,
          muted: true,
          loop: true,
          playsinline: true,
          autoplay: animar,
          preload: animar ? "auto" : "none",
          "aria-label": portada.media[0].alt,
        })
      : null;

    hero.append(
      el("div", { class: "hero__bg", "aria-hidden": "true" }),
      el(
        "div",
        { class: "wrap hero__grid" },
        el(
          "div",
          { class: "hero__copy" },
          el("p", { class: "eyebrow" }, el("span", { class: "eyebrow__dot", "aria-hidden": "true" }), `${CV.disponibilidad} · ${CV.ubicacion.split(",")[0]}, Chile`),
          el("h1", { class: "hero__name" }, el("span", null, CV.nombre), el("span", { class: "accent" }, CV.apellidos)),
          el(
            "p",
            { class: "hero__roles" },
            CV.roles.flatMap((r, i) => (i ? [el("i", { "aria-hidden": "true" }, "·"), r] : [r]))
          ),
          el("p", { class: "hero__lead" }, rich(CV.presentacion)),
          CV.objetivo ? el("p", { class: "hero__goal" }, el("strong", null, "Busco"), rich(CV.objetivo)) : null,
          el(
            "div",
            { class: "hero__cta" },
            el("a", { class: "btn btn--primary", href: "#trabajos" }, "Ver mis trabajos"),
            el("a", { class: "btn btn--ghost", href: CV.pdf, download: true }, icon("download"), "Descargar CV")
          ),
          el(
            "p",
            { class: "hero__cvnote" },
            "CV de 1 página, listo para postular: ",
            el("a", { href: "cv.html" }, "verlo en línea"),
            CV.pdfDiseno ? [" · ", el("a", { href: CV.pdfDiseno, download: true }, "versión con diseño")] : null
          ),
          el(
            "ul",
            { class: "social", role: "list" },
            redes.map((r) => el("li", null, el("a", { class: "social__link", ...linkAttrs(r.url), "aria-label": r.nombre, title: r.nombre }, icon(r.icono))))
          )
        ),
        el(
          "div",
          { class: "hero__visual" },
          portada
            ? el(
                "button",
                {
                  class: "showcase",
                  type: "button",
                  // El nombre accesible incluye el texto visible (etiqueta + título)
                  "aria-label": `${CATEGORIAS[portada.categorias[0]]} ${portada.titulo}, ver en grande`,
                  onclick: () => Viewer.openItem(CV.trabajos.indexOf(portada)),
                },
                video,
                el("span", { class: "showcase__caption" }, el("span", { class: "tag" }, CATEGORIAS[portada.categorias[0]]), portada.titulo)
              )
            : null,
          dorn
            ? el(
                "a",
                { class: "float-card float-card--dorn", href: "#proyectos" },
                el("img", { src: dorn.logo, alt: "", width: 44, height: 44 }),
                el("span", null, el("strong", null, dorn.nombre), el("small", null, dorn.bajada))
              )
            : null,
          el(
            "a",
            { class: "float-card float-card--live", id: "hero-live", href: "#en-vivo", hidden: true },
            el("span", { class: "live-dot", "aria-hidden": "true" }),
            el("span", null, el("strong", null, "En vivo ahora"), el("small", { id: "hero-live-title" }, "en Kick"))
          )
        )
      ),
      el(
        "div",
        { class: "wrap" },
        el(
          "ul",
          { class: "stats reveal", role: "list" },
          CV.cifras.map((s) => el("li", { class: "stat" }, el("strong", null, s.valor), el("span", null, s.texto)))
        )
      )
    );

    // Encabezado que solo aparece al imprimir / en el PDF
    hero.append(
      el(
        "div",
        { class: "print-only print-contact" },
        el("span", null, c.correo),
        el("span", null, c.telefono),
        el("span", null, c.github.replace(/^https?:\/\//, "")),
        el("span", null, c.kick.replace(/^https?:\/\//, "")),
        el("span", null, CV.ubicacion),
        CV.sitio ? el("a", { href: CV.sitio }, `Portafolio y directos: ${CV.sitio.replace(/^https?:\/\//, "").replace(/\/$/, "")}`) : null
      )
    );
  }

  /* ── Logos ──────────────────────────────────────────────────── */
  function renderMarcas() {
    const wrap = document.getElementById("marcas");
    const logos = CV.trabajos.filter((t) => t.categorias.includes("logos"));
    if (!logos.length) return wrap.remove();
    wrap.append(
      el(
        "div",
        { class: "wrap marcas__inner reveal" },
        el("p", { class: "marcas__label" }, "Logos y marcas que he diseñado"),
        el(
          "ul",
          { class: "marcas__list", role: "list" },
          logos.map((t) =>
            el(
              "li",
              null,
              el(
                "button",
                { class: "marca", type: "button", style: `--fondo:${t.fondo || "#111"}`, "aria-label": `Ver ${t.titulo}`, onclick: () => Viewer.openItem(CV.trabajos.indexOf(t)) },
                el("img", { ...imgLiviana(t.media[0].src, "132px"), alt: t.media[0].alt, loading: "lazy" })
              )
            )
          )
        )
      )
    );
  }

  /* ── Sobre mí ───────────────────────────────────────────────── */
  function renderSobreMi() {
    const s = document.getElementById("sobre-mi");
    const datos = [
      ["pin", "Ubicación", CV.ubicacion],
      ["briefcase", "Disponibilidad", CV.disponibilidad],
      ["mail", "Correo", el("a", { href: `mailto:${c.correo}` }, c.correo)],
      ["phone", "Teléfono", el("a", { href: telHref }, c.telefono)],
    ];
    s.append(
      el(
        "div",
        { class: "wrap" },
        sectionHead("01", "t-sobre-mi", "Sobre mí", "Rigor contable, cabeza de programador y manos de taller."),
        el(
          "div",
          { class: "about" },
          el("div", { class: "about__text reveal" }, CV.perfil.map((p) => el("p", null, rich(p)))),
          el(
            "div",
            { class: "card about__card reveal" },
            el(
              "dl",
              { class: "facts" },
              datos.map(([ic, k, v]) => el("div", { class: "fact" }, el("dt", null, icon(ic), k), el("dd", null, v)))
            ),
            el("h3", { class: "card__title" }, "Cómo soy"),
            chips(CV.cualidades),
            el("h3", { class: "card__title" }, "Idiomas"),
            el("p", { class: "lang" }, CV.idiomas.map((i) => el("span", null, el("strong", null, i.nombre), ` · ${i.nivel}`)))
          )
        )
      )
    );
  }

  /* ── Trabajos (galería) ─────────────────────────────────────── */
  function renderTrabajos() {
    const s = document.getElementById("trabajos");
    const usadas = Object.keys(CATEGORIAS).filter((k) => CV.trabajos.some((t) => t.categorias.includes(k)));
    const grid = el("div", { class: "works", id: "works-grid" });

    CV.trabajos.forEach((t, i) => {
      const m = t.media[0];
      const thumb =
        m.tipo === "video"
          ? el("video", { class: "work__media", src: m.src, poster: m.poster, muted: true, loop: true, playsinline: true, preload: "none", "aria-hidden": "true" })
          : el("img", {
              class: "work__media",
              ...imgLiviana(m.src, TAMANOS[t.tamano === "ancho" ? "ancho" : "normal"]),
              alt: m.alt || t.titulo,
              loading: "lazy",
              decoding: "async",
            });

      const card = el(
        "button",
        {
          class: `work work--${t.tamano || "normal"} reveal${t.ajuste === "contain" ? " work--contain" : ""}${t.posicion === "top" ? " work--top" : ""}`,
          type: "button",
          style: t.fondo ? `--fondo:${t.fondo}` : null,
          "data-cats": t.categorias.join(" "),
          "data-index": i,
          "aria-label": `Abrir ${t.titulo}`,
          onclick: () => Viewer.openItem(i),
        },
        thumb,
        m.tipo === "video" ? el("span", { class: "work__play" }, icon("play")) : null,
        t.media.length > 1 ? el("span", { class: "work__count" }, `${t.media.length} imágenes`) : null,
        el(
          "span",
          { class: "work__info" },
          el("span", { class: "work__tags" }, t.categorias.map((k) => el("span", { class: "tag" }, CATEGORIAS[k]))),
          el("span", { class: "work__title" }, t.titulo),
          // Solo se ve en el PDF / al imprimir
          el("span", { class: "work__desc" }, rich(t.descripcion || ""))
        )
      );

      if (m.tipo === "video" && !reduceMotion) {
        card.addEventListener("mouseenter", () => thumb.play().catch(() => {}));
        card.addEventListener("mouseleave", () => thumb.pause());
      }
      grid.append(card);
    });

    const filtros = el(
      "div",
      { class: "filters reveal", role: "group", "aria-label": "Filtrar trabajos" },
      [["todo", "Todo"], ...usadas.map((k) => [k, CATEGORIAS[k]])].map(([k, label], i) => {
        const n = k === "todo" ? CV.trabajos.length : CV.trabajos.filter((t) => t.categorias.includes(k)).length;
        return el(
          "button",
          { class: "filter", type: "button", "data-filtro": k, "aria-pressed": i === 0 ? "true" : "false", onclick: () => filtrar(k) },
          label,
          el("span", { class: "filter__n" }, n)
        );
      })
    );

    function filtrar(k) {
      filtros.querySelectorAll(".filter").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filtro === k)));
      grid.querySelectorAll(".work").forEach((card) => {
        card.hidden = !(k === "todo" || card.dataset.cats.split(" ").includes(k));
      });
    }

    s.append(
      el(
        "div",
        { class: "wrap" },
        sectionHead("02", "t-trabajos", "Trabajos", "Cosas que he hecho", "Logos, modelos 3D, sitios web, sistemas IoT y trabajos de contabilidad. Haz clic en cualquiera para verlo en grande."),
        filtros,
        grid
      )
    );
  }

  /* ── En vivo (Kick) ─────────────────────────────────────────── */
  function renderEnVivo() {
    const s = document.getElementById("en-vivo");
    const ev = CV.enVivo;
    const canalUrl = `https://kick.com/${ev.canal}`;

    s.append(
      el(
        "div",
        { class: "wrap" },
        sectionHead("03", "t-en-vivo", "En vivo", "Mírame crear en directo", ev.descripcion),
        el(
          "div",
          { class: "live reveal" },
          el(
            "div",
            { class: "live__screen", id: "live-screen" },
            el("img", { class: "live__banner", id: "live-banner", src: "assets/img/logos/joakovrd-banner.webp", alt: "" }),
            el(
              "div",
              { class: "live__overlay" },
              el("img", { class: "live__avatar", id: "live-avatar", src: "assets/img/logos/jv.svg", alt: "", width: 72, height: 72 }),
              el("p", { class: "live__headline", id: "live-headline" }, "Revisando si estoy en vivo…"),
              el("p", { class: "live__sub", id: "live-sub" }, `kick.com/${ev.canal}`),
              el(
                "div",
                { class: "live__buttons" },
                el("button", { class: "btn btn--primary", type: "button", id: "live-open" }, icon("play"), "Abrir el reproductor"),
                el("a", { class: "btn btn--ghost live__kick", ...linkAttrs(canalUrl) }, icon("kick"), "Ir a Kick")
              )
            )
          ),
          el(
            "div",
            { class: "live__side" },
            el(
              "div",
              { class: "live__status", id: "live-status", "data-estado": "cargando", role: "status" },
              el("span", { class: "live-dot", "aria-hidden": "true" }),
              el("span", { id: "live-status-text" }, "Revisando el canal…")
            ),
            el("h3", { class: "card__title" }, "Qué hago en directo"),
            chips(ev.temas),
            el(
              "div",
              { class: "live__actions" },
              el("a", { class: "btn btn--kick", ...linkAttrs(canalUrl) }, icon("kick"), "Seguir en Kick"),
              c.discord ? el("a", { class: "btn btn--ghost", ...linkAttrs(c.discord) }, icon("discord"), "Unirme al Discord") : null
            ),
            el("h3", { class: "card__title" }, "Grabaciones"),
            el("div", { class: "vods", id: "live-vods" }, vodsVacio(canalUrl))
          )
        )
      )
    );

    document.getElementById("live-open").addEventListener("click", () => cargarReproductor(false));
    if (ev.clips && ev.clips.length) pintarVods(ev.clips.map(normalizarClip));
    Kick.revisar();
    setInterval(() => document.visibilityState === "visible" && Kick.revisar(), 120000);
  }

  function vodsVacio(canalUrl) {
    return el(
      "p",
      { class: "vods__empty" },
      "Aquí aparecerán las grabaciones de mis directos. Mientras, ",
      el("a", linkAttrs(canalUrl), "sígueme en Kick"),
      " para enterarte cuando empiece."
    );
  }

  function normalizarClip(clip) {
    return { titulo: clip.titulo, url: clip.url, miniatura: clip.miniatura, fecha: clip.fecha };
  }

  function pintarVods(lista) {
    const box = document.getElementById("live-vods");
    if (!lista.length) return;
    box.replaceChildren(
      el(
        "ul",
        { class: "vods__list", role: "list" },
        lista.slice(0, 4).map((v) =>
          el(
            "li",
            null,
            el(
              "a",
              { class: "vod", ...linkAttrs(v.url) },
              v.miniatura ? el("img", { src: v.miniatura, alt: "", loading: "lazy" }) : el("span", { class: "vod__ph" }, icon("play")),
              el("span", null, el("strong", null, v.titulo || "Directo"), v.fecha ? el("small", null, formatearFecha(v.fecha)) : null)
            )
          )
        )
      )
    );
  }

  function formatearFecha(f) {
    const d = new Date(f);
    return isNaN(d) ? f : d.toLocaleDateString("es-CL", { day: "numeric", month: "short", year: "numeric" });
  }

  function cargarReproductor(enVivo) {
    const screen = document.getElementById("live-screen");
    if (screen.querySelector("iframe")) return;
    const params = new URLSearchParams({ muted: "true", autoplay: enVivo ? "true" : "false" });
    screen.classList.add("has-player");
    screen.append(
      el("iframe", {
        class: "live__player",
        src: `https://player.kick.com/${CV.enVivo.canal}?${params}`,
        title: `Directo de ${CV.alias} en Kick`,
        allow: "autoplay; fullscreen; picture-in-picture",
        allowfullscreen: true,
        loading: "lazy",
      })
    );
  }

  const Kick = {
    async revisar() {
      const canal = CV.enVivo.canal;
      try {
        const res = await fetch(`https://kick.com/api/v2/channels/${encodeURIComponent(canal)}`, { headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(res.status);
        const data = await res.json();
        const ls = data.livestream;
        if (ls && ls.is_live) this.enVivo(ls);
        else this.offline(data);
        this.videos(canal);
      } catch (_) {
        this.desconocido();
      }
    },
    estado(estado, texto) {
      const pill = document.getElementById("live-pill");
      pill.dataset.estado = estado;
      pill.querySelector(".live-pill__text").textContent = estado === "vivo" ? "En vivo" : "Kick";
      const st = document.getElementById("live-status");
      st.dataset.estado = estado;
      document.getElementById("live-status-text").textContent = texto;
      document.getElementById("hero-live").hidden = estado !== "vivo";
      document.body.classList.toggle("is-live", estado === "vivo");
    },
    enVivo(ls) {
      const viewers = Number(ls.viewer_count) || 0;
      const categoria = ls.categories && ls.categories[0] && ls.categories[0].name;
      this.estado("vivo", `En vivo ahora${viewers ? ` · ${viewers} ${viewers === 1 ? "persona mirando" : "personas mirando"}` : ""}`);
      document.getElementById("live-headline").textContent = ls.session_title || "¡Estoy en vivo!";
      document.getElementById("live-sub").textContent = categoria ? `Transmitiendo ${categoria}` : "Entra y conversemos en el chat";
      document.getElementById("hero-live-title").textContent = ls.session_title || "en Kick";
      if (ls.thumbnail && ls.thumbnail.url) document.getElementById("live-banner").src = ls.thumbnail.url;
      cargarReproductor(true);
    },
    offline(data) {
      this.estado("offline", "Ahora no estoy en vivo");
      document.getElementById("live-headline").textContent = "Ahora no estoy en vivo";
      document.getElementById("live-sub").textContent = "Abre el reproductor o sígueme para saber cuándo vuelvo.";
      // El banner "fuera de línea" del canal ya trae su propio diseño: se muestra limpio.
      const banner = data.offline_banner_image && data.offline_banner_image.src;
      if (banner) {
        const img = document.getElementById("live-banner");
        img.onload = () => document.getElementById("live-screen").classList.add("has-banner");
        img.src = banner;
      }
      const avatar = data.user && data.user.profile_pic;
      if (avatar) document.getElementById("live-avatar").src = avatar;
    },
    desconocido() {
      this.estado("desconocido", "Mira en Kick si estoy transmitiendo");
      document.getElementById("live-headline").textContent = "¿Estaré en vivo?";
      document.getElementById("live-sub").textContent = "Abre el reproductor para comprobarlo.";
    },
    async videos(canal) {
      if (this._videos) return;
      this._videos = true;
      try {
        const res = await fetch(`https://kick.com/api/v2/channels/${encodeURIComponent(canal)}/videos`, { headers: { Accept: "application/json" } });
        if (!res.ok) return;
        const lista = await res.json();
        if (!Array.isArray(lista) || !lista.length) return;
        const vods = lista.map((v) => {
          const uuid = (v.video && v.video.uuid) || v.uuid;
          return {
            titulo: v.session_title || v.title,
            url: uuid ? `https://kick.com/${canal}/videos/${uuid}` : `https://kick.com/${canal}/videos`,
            miniatura: v.thumbnail && (v.thumbnail.src || v.thumbnail.url),
            fecha: v.start_time || v.created_at,
          };
        });
        pintarVods([...(CV.enVivo.clips || []).map(normalizarClip), ...vods]);
      } catch (_) {
        /* sin grabaciones: se queda el mensaje por defecto */
      }
    },
  };

  /* ── Proyectos ──────────────────────────────────────────────── */
  function renderProyectos() {
    const s = document.getElementById("proyectos");
    const destacado = CV.proyectos.find((p) => p.destacado);
    const resto = CV.proyectos.filter((p) => p !== destacado);

    const feature = destacado
      ? el(
          "article",
          { class: "feature card reveal" },
          el(
            "div",
            { class: "feature__media" },
            el("img", {
              ...imgLiviana(destacado.imagen, "(min-width: 1000px) 580px, 100vw"),
              alt: `Captura de ${destacado.nombre}`,
              loading: "lazy",
            })
          ),
          el(
            "div",
            { class: "feature__body" },
            el("p", { class: "kicker kicker--plain" }, "Proyecto destacado"),
            el(
              "div",
              { class: "feature__head" },
              destacado.logo ? el("img", { class: "feature__logo", src: destacado.logo, alt: "", width: 56, height: 56 }) : null,
              el("h3", { class: "feature__title" }, destacado.nombre, el("span", null, destacado.bajada))
            ),
            el("p", null, rich(destacado.descripcion)),
            el("ul", { class: "bullets" }, destacado.puntos.map((p) => el("li", null, rich(p)))),
            el(
              "ul",
              { class: "metrics", role: "list" },
              destacado.metricas.map((m) => el("li", null, el("strong", null, m.valor), el("span", null, m.texto)))
            ),
            chips(destacado.tecnologias, "chip chip--tech"),
            el("div", { class: "links" }, linkButtons(destacado.enlaces, "btn btn--ghost btn--small"))
          )
        )
      : null;

    const grid = el(
      "div",
      { class: "projects" },
      resto.map((p) =>
        el(
          "article",
          { class: `project card reveal${p.enPdf === false ? " no-pdf" : ""}` },
          el(
            "div",
            { class: "project__head" },
            p.logo
              ? el("img", { class: "project__logo", src: p.logo, alt: "", width: 40, height: 40 })
              : el("span", { class: "project__logo project__logo--letter", "aria-hidden": "true" }, p.nombre[0]),
            el("div", null, el("h3", null, p.nombre), el("p", { class: "project__sub" }, p.bajada))
          ),
          el("p", { class: "project__desc" }, rich(p.descripcion)),
          chips(p.tecnologias, "chip chip--tech"),
          el("div", { class: "links" }, linkButtons(p.enlaces, "link-arrow"))
        )
      )
    );

    s.append(
      el(
        "div",
        { class: "wrap" },
        sectionHead("04", "t-proyectos", "Proyectos", "Proyectos con código real", "Todo está publicado en GitHub: puedes revisar el código, probar las demos y ver cómo trabajo."),
        feature,
        grid
      )
    );
  }

  /* ── Experiencia y formación ────────────────────────────────── */
  function renderExperiencia() {
    const s = document.getElementById("experiencia");
    const item = (titulo, lugar, fecha, etiqueta, cuerpo) =>
      el(
        "li",
        { class: "tl__item reveal" },
        el("div", { class: "tl__head" }, el("h4", null, titulo), etiqueta ? el("span", { class: "badge" }, etiqueta) : null),
        el("p", { class: "tl__place" }, fecha ? `${lugar} · ${fecha}` : lugar),
        cuerpo
      );

    s.append(
      el(
        "div",
        { class: "wrap" },
        sectionHead("05", "t-experiencia", "Trayectoria", "Experiencia y formación"),
        el(
          "div",
          { class: "career" },
          el(
            "div",
            { class: "career__col" },
            el("h3", { class: "career__title" }, icon("briefcase"), "Experiencia"),
            el(
              "ol",
              { class: "tl" },
              CV.experiencia.map((e) => item(e.cargo, e.lugar, e.fecha, e.etiqueta, el("ul", { class: "bullets" }, e.puntos.map((p) => el("li", null, rich(p))))))
            )
          ),
          el(
            "div",
            { class: "career__col" },
            el("h3", { class: "career__title" }, icon("cap"), "Formación"),
            el(
              "ol",
              { class: "tl" },
              CV.formacion.map((f) => item(f.titulo, f.lugar, f.fecha, f.etiqueta, el("p", { class: "tl__desc" }, rich(f.descripcion))))
            )
          )
        )
      )
    );
  }

  /* ── Habilidades ────────────────────────────────────────────── */
  function renderHabilidades() {
    const s = document.getElementById("habilidades");
    s.append(
      el(
        "div",
        { class: "wrap" },
        sectionHead("06", "t-habilidades", "Habilidades", "Herramientas que uso"),
        el(
          "div",
          { class: "skills" },
          CV.habilidades.map((g) =>
            el(
              "div",
              { class: `card skill reveal${g.niveles ? " skill--levels" : ""}` },
              el("h3", { class: "card__title" }, g.grupo),
              g.niveles
                ? el(
                    "ul",
                    { class: "levels", role: "list" },
                    g.niveles.map((n) =>
                      el(
                        "li",
                        { class: "level" },
                        el("span", { class: "level__name" }, n.nombre),
                        el("span", { class: "level__label" }, n.nivel),
                        el("span", { class: "level__bar", style: `--valor:${n.valor}%`, role: "img", "aria-label": `${n.nombre}: ${n.nivel}` })
                      )
                    )
                  )
                : chips(g.items)
            )
          )
        )
      )
    );
  }

  /* ── Contacto ───────────────────────────────────────────────── */
  function renderContacto() {
    const s = document.getElementById("contacto");
    const copiar = el("button", { class: "copy", type: "button", "aria-label": "Copiar correo" }, icon("copy"), el("span", null, "Copiar"));
    copiar.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(c.correo);
        copiar.replaceChildren(icon("check"), el("span", null, "¡Copiado!"));
        setTimeout(() => copiar.replaceChildren(icon("copy"), el("span", null, "Copiar")), 2000);
      } catch (_) {
        window.location.href = `mailto:${c.correo}`;
      }
    });

    const metodos = [
      { icono: "whatsapp", titulo: "WhatsApp", detalle: c.telefono, url: waHref },
      { icono: "phone", titulo: "Teléfono", detalle: c.telefono, url: telHref },
      { icono: "github", titulo: "GitHub", detalle: c.github.replace(/^https?:\/\/(www\.)?/, ""), url: c.github },
      { icono: "kick", titulo: "Kick", detalle: c.kick.replace(/^https?:\/\/(www\.)?/, ""), url: c.kick },
      { icono: "discord", titulo: "Discord", detalle: "Comunidad", url: c.discord },
    ].filter((m) => m.url);

    s.append(
      el(
        "div",
        { class: "wrap" },
        el(
          "div",
          { class: "contact card reveal" },
          el(
            "div",
            { class: "contact__main" },
            el("p", { class: "kicker" }, el("span", null, "07"), "Contacto"),
            el("h2", { id: "t-contacto" }, "¿Trabajamos juntos?"),
            el("p", { class: "section__intro" }, "Cuéntame qué necesitas, qué tienes preparado y para cuándo. Respondo rápido."),
            el(
              "div",
              { class: "mailbox" },
              el("a", { class: "mailbox__link", href: `mailto:${c.correo}` }, icon("mail"), c.correo),
              copiar
            ),
            el("p", { class: "contact__where" }, icon("pin", "icon icon--sm"), CV.ubicacion, " · ", CV.disponibilidad)
          ),
          el(
            "ul",
            { class: "contact__list", role: "list" },
            metodos.map((m) =>
              el(
                "li",
                null,
                el(
                  "a",
                  { class: "method", ...linkAttrs(m.url) },
                  icon(m.icono),
                  el("span", null, el("strong", null, m.titulo), el("small", null, m.detalle)),
                  icon("arrow", "icon icon--sm method__arrow")
                )
              )
            )
          )
        )
      )
    );
  }

  function renderFooter() {
    document.getElementById("footer").append(
      el(
        "div",
        { class: "wrap footer__inner" },
        el("p", null, `© ${new Date().getFullYear()} ${CV.nombre} ${CV.apellidos} · ${CV.alias}`),
        el("p", { class: "footer__note" }, "Hecho a mano con HTML, CSS y JavaScript."),
        el("a", { class: "footer__top", href: "#inicio" }, "Volver arriba ↑")
      )
    );
  }

  /* ── Visor de trabajos ──────────────────────────────────────── */
  const Viewer = {
    dialog: null,
    pasos: [],
    actual: 0,
    init() {
      this.dialog = document.getElementById("viewer");
      this.dialog.querySelector(".viewer__close").innerHTML = ICON.close;
      this.dialog.querySelector(".viewer__nav--prev").innerHTML = ICON.prev;
      this.dialog.querySelector(".viewer__nav--next").innerHTML = ICON.next;
      this.dialog.addEventListener("click", (e) => {
        const accion = e.target.closest("[data-accion]");
        if (accion) return this[{ cerrar: "close", anterior: "prev", siguiente: "next" }[accion.dataset.accion]]();
        if (e.target === this.dialog) this.close();
      });
      this.dialog.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") this.next();
        if (e.key === "ArrowLeft") this.prev();
      });
      this.dialog.addEventListener("close", () => {
        const v = this.dialog.querySelector("video");
        if (v) v.pause();
        document.documentElement.classList.remove("no-scroll");
      });
      let x0 = null;
      const stage = document.getElementById("viewer-stage");
      stage.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
      stage.addEventListener("touchend", (e) => {
        if (x0 == null) return;
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 50) (dx < 0 ? this.next() : this.prev());
        x0 = null;
      });
    },
    // Recorre las imágenes de los trabajos visibles en la galería (respeta el filtro activo).
    construirPasos() {
      const visibles = [...document.querySelectorAll("#works-grid .work:not([hidden])")].map((n) => Number(n.dataset.index));
      const indices = visibles.length ? visibles : CV.trabajos.map((_, i) => i);
      this.pasos = indices.flatMap((i) => CV.trabajos[i].media.map((_, m) => [i, m]));
    },
    openItem(index, media = 0) {
      this.construirPasos();
      let pos = this.pasos.findIndex(([i, m]) => i === index && m === media);
      if (pos < 0) {
        this.pasos = CV.trabajos[index].media.map((_, m) => [index, m]);
        pos = media;
      }
      this.actual = pos;
      this.render();
      if (!this.dialog.open) {
        this.dialog.showModal();
        document.documentElement.classList.add("no-scroll");
      }
    },
    render() {
      const [i, m] = this.pasos[this.actual];
      const t = CV.trabajos[i];
      const media = t.media[m];
      const stage = document.getElementById("viewer-stage");
      stage.style.setProperty("--fondo", t.fondo || "#000");
      stage.classList.toggle("is-contain", t.ajuste === "contain");
      const nodo =
        media.tipo === "video"
          ? el("video", { src: media.src, poster: media.poster, controls: true, autoplay: true, muted: true, loop: true, playsinline: true, "aria-label": media.alt })
          : el("img", { src: media.src, alt: media.alt || t.titulo });
      if (media.tipo !== "video" && t.ajuste === "contain") {
        // Los logos chicos no se agrandan más del doble para que no se pixelen.
        nodo.addEventListener("load", () => {
          nodo.style.maxWidth = `${nodo.naturalWidth * 2}px`;
          nodo.style.maxHeight = `${nodo.naturalHeight * 2}px`;
        });
      }
      stage.replaceChildren(nodo);
      const etiquetas = t.categorias.map((k) => CATEGORIAS[k]).join(" · ");
      document.getElementById("viewer-meta").textContent = t.media.length > 1 ? `${etiquetas} — ${m + 1} de ${t.media.length}` : etiquetas;
      document.getElementById("viewer-title").textContent = t.titulo;
      document.getElementById("viewer-desc").replaceChildren(rich(t.descripcion || ""));
      document.getElementById("viewer-links").replaceChildren(...linkButtons(t.enlaces, "btn btn--ghost btn--small"));
      const multiple = this.pasos.length > 1;
      this.dialog.querySelectorAll(".viewer__nav").forEach((b) => (b.hidden = !multiple));
    },
    next() {
      this.actual = (this.actual + 1) % this.pasos.length;
      this.render();
    },
    prev() {
      this.actual = (this.actual - 1 + this.pasos.length) % this.pasos.length;
      this.render();
    },
    close() {
      this.dialog.close();
    },
  };

  /* ── Navegación, menú y animaciones ─────────────────────────── */
  function initNav() {
    const nav = document.getElementById("nav");
    const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const btn = document.getElementById("nav-menu");
    const menu = document.getElementById("nav-mobile");
    const toggle = (open) => {
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      menu.hidden = !open;
      nav.classList.toggle("is-open", open);
    };
    btn.addEventListener("click", () => toggle(menu.hidden));
    menu.addEventListener("click", (e) => e.target.closest("a") && toggle(false));

    document.getElementById("nav-cv").href = CV.pdf;

    const links = [...document.querySelectorAll(".nav__links a")];
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main > section[id]").forEach((sec) => spy.observe(sec));
  }

  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((n) => n.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach((n) => io.observe(n));
    // Al imprimir todo debe verse aunque no se haya hecho scroll.
    window.addEventListener("beforeprint", () => items.forEach((n) => n.classList.add("is-visible")));
  }

  renderHero();
  renderMarcas();
  renderSobreMi();
  renderTrabajos();
  renderEnVivo();
  renderProyectos();
  renderExperiencia();
  renderHabilidades();
  renderContacto();
  renderFooter();
  Viewer.init();
  initNav();
  initReveal();
})();
