/* CV de 1 página (cv.html) a partir de window.CV (assets/js/data.js). */
(function () {
  "use strict";

  const CV = window.CV;
  const c = CV.contacto;
  const extra = CV.cvUnaPagina || {};

  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      if (value == null || value === false) continue;
      if (key === "class") node.className = value;
      else node.setAttribute(key, value === true ? "" : value);
    }
    for (const child of children.flat()) {
      if (child == null || child === false) continue;
      node.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }
    return node;
  }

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

  const sinProtocolo = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const separados = (nodos) => nodos.flatMap((n, i) => (i ? [" · ", n] : [n]));

  function seccion(titulo, ...contenido) {
    return el("section", { class: "cv-sec" }, el("h2", null, titulo), ...contenido);
  }

  function entrada({ titulo, lado, sub, texto, puntos }) {
    return el(
      "div",
      { class: "cv-item" },
      el("div", { class: "cv-item__head" }, el("h3", null, titulo), lado ? el("span", { class: "cv-item__side" }, lado) : null),
      sub ? el("p", { class: "cv-item__sub" }, sub) : null,
      texto ? el("p", { class: "cv-item__text" }, rich(texto)) : null,
      puntos && puntos.length ? el("ul", null, puntos.map((p) => el("li", null, rich(p)))) : null
    );
  }

  // Dos líneas: datos de contacto y enlaces (con etiqueta, para que se entiendan al leer el texto plano)
  const contacto = [
    `${CV.ubicacion.split(",")[0]}, Chile`,
    el("a", { href: "tel:" + c.telefono.replace(/[^\d+]/g, "") }, c.telefono),
    el("a", { href: `mailto:${c.correo}` }, c.correo),
  ];
  const enlaces = [
    CV.sitio ? el("span", null, "Portafolio: ", el("a", { href: CV.sitio }, sinProtocolo(CV.sitio))) : null,
    el("span", null, "GitHub: ", el("a", { href: c.github }, sinProtocolo(c.github))),
  ].filter(Boolean);

  const habilidades = (extra.habilidades || CV.habilidades).map((g) =>
    el(
      "li",
      null,
      el("strong", null, `${g.grupo}: `),
      (g.items || g.niveles.map((n) => `${n.nombre} (${n.nivel.toLowerCase()})`)).join(", ")
    )
  );
  if (CV.idiomas && CV.idiomas.length) {
    habilidades.push(el("li", null, el("strong", null, "Idiomas: "), CV.idiomas.map((i) => `${i.nombre} (${i.nivel.toLowerCase()})`).join(", ")));
  }

  document.getElementById("cv").append(
    el(
      "header",
      { class: "cv-head" },
      el("h1", null, `${CV.nombre} ${CV.apellidos}`),
      el("p", { class: "cv-contact" }, separados(contacto)),
      el("p", { class: "cv-contact" }, separados(enlaces))
    ),
    seccion("Perfil", el("p", null, rich(extra.resumen || CV.presentacion))),
    // Formación primero: es lo que pide la pauta del liceo y lo habitual cuando recién egresas
    seccion(
      "Formación",
      CV.formacion.map((f) => entrada({ titulo: f.titulo, lado: [f.fecha, f.etiqueta].filter(Boolean).join(" · "), sub: f.lugar, texto: f.descripcion }))
    ),
    seccion(
      "Experiencia",
      CV.experiencia.map((e) =>
        entrada({ titulo: e.cargo, lado: [e.fecha, e.etiqueta].filter(Boolean).join(" · "), sub: e.lugar, puntos: e.cvPuntos || e.puntos })
      )
    ),
    extra.proyectos && extra.proyectos.length
      ? seccion(
          "Proyectos",
          extra.proyectos.map((p) =>
            entrada({
              titulo: p.nombre,
              lado: p.enlace ? el("a", { href: p.enlace }, sinProtocolo(p.enlace)) : null,
              sub: p.detalle,
              puntos: p.puntos,
            })
          )
        )
      : null,
    seccion("Habilidades", el("ul", { class: "cv-skills" }, habilidades))
  );

  document.getElementById("cv-imprimir").addEventListener("click", () => window.print());
  document.getElementById("cv-descargar").href = CV.pdf;
})();
