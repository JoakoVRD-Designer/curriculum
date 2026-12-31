/*
 * ─────────────────────────────────────────────────────────────
 *  CONTENIDO DEL CURRÍCULUM
 *  Todo lo que se ve en la página sale de este archivo.
 *  Para agregar un trabajo nuevo:
 *    1. Sube la imagen (o video) a assets/img/trabajos/
 *    2. Copia uno de los bloques de "trabajos" y cambia los datos.
 *  Categorías disponibles: contabilidad, planillas, 3d, logos, web, iot, presentaciones
 *  Usa **texto** para poner algo en negrita.
 * ─────────────────────────────────────────────────────────────
 */
window.CV = {
  nombre: "Joaquín",
  apellidos: "Verdejo Pinto",
  alias: "JoakoVRD",
  roles: ["Contabilidad", "Desarrollo web e IoT", "Diseño 3D"],
  ubicacion: "Chillán, Región de Ñuble, Chile",
  disponibilidad: "Disponibilidad inmediata",

  // Qué buscas, después de la palabra "Busco". Los reclutadores lo leen primero (sale en el inicio y en el PDF)
  objetivo:
    "oportunidades remotas o presenciales en desarrollo web, automatización con IA o contabilidad (también tomo proyectos freelance).",

  // Frase corta del inicio
  presentacion:
    "Técnico en Contabilidad que programa, diseña en 3D y construye su propio hardware. Hago páginas web de punta a punta, sistemas IoT con ESP32 y modelos 3D para clientes de todo el mundo, y transmito en vivo mientras creo.",

  // Párrafos de "Sobre mí"
  perfil: [
    "Soy **Técnico de Nivel Medio en Contabilidad** con un perfil multidisciplinario que combina la rigurosidad del trabajo contable con el desarrollo de software y el diseño 3D. Trabajo con **planillas Excel con fórmulas**: libro de compras y ventas, libro diario, **Formulario 29** y análisis de ratios financieros.",
    "Programo en **Python** y **JavaScript**, desarrollo web de punta a punta, bases de datos y sistemas **IoT**, y he competido en **hackatones**. También sueldo componentes y fabrico mis propios proyectos. En **Fiverr** entregué modelos y renders a clientes internacionales.",
    "Soy paciente, respetuoso y atento, con ganas reales de aprender y aportar desde el primer día.",
  ],

  contacto: {
    correo: "joakovrd@gmail.com",
    telefono: "+56 9 5953 4726",
    whatsapp: "56959534726",
    github: "https://github.com/JoakoVRD-Designer",
    kick: "https://kick.com/joako-vrd",
    discord: "https://discord.gg/sa296brC7w",
  },

  // Dirección pública de esta página (aparece en el PDF)
  sitio: "https://joakovrd-designer.github.io/curriculum/",

  // CV para postular: 1 página, una sola columna, sin gráficos (lo leen bien los sistemas de selección).
  // Se arma solo en cv.html; ábrelo y usa Imprimir → Guardar como PDF para actualizarlo.
  pdf: "assets/cv/CV-Joaquin-Verdejo-Pinto.pdf",
  // Versión con diseño (2 páginas), para entregar en mano o mandar por correo
  pdfDiseno: "assets/cv/CV-Joaquin-Verdejo-Pinto-diseno.pdf",

  // Contenido extra del CV de 1 página (cv.html). Lo demás sale de experiencia, formación y habilidades.
  cvUnaPagina: {
    resumen:
      "Técnico de Nivel Medio en Contabilidad con formación en planillas Excel con fórmulas, libro de compras y ventas, Formulario 29 y análisis financiero. Desarrollo aplicaciones web, automatización y herramientas con IA (Python, JavaScript/TypeScript, Node.js), además de sistemas IoT y diseño 3D. Disponible para trabajo remoto y proyectos.",
    proyectos: [
      {
        nombre: "Planilla F29 y libros contables",
        detalle: "Excel con fórmulas · Cálculo y Registros de Impuestos · 2026",
        puntos: [
          "Armé el libro de compras y ventas (5 compras y 5 ventas), el libro diario, el Formulario 29 y la DJ F3500 de una empresa con retención total de IVA.",
          "Crucé 7 montos entre los libros, el F29 y la DJ F3500: los 7 cuadran.",
        ],
      },
      {
        nombre: "Lumen Slides · editor de presentaciones con IA",
        detalle: "TypeScript, Vite, HTML, API interna",
        enlace: "https://github.com/JoakoVRD-Designer/Presentaciones-Professional",
        puntos: [
          "Editor de presentaciones HTML con animaciones, transiciones 3D y API interna para que una IA cree o modifique diapositivas en vivo.",
        ],
      },
      {
        nombre: "DORN AGRO · riego inteligente con IoT e IA",
        detalle: "ESP32-S3, C++, MQTT, Firebase, app web",
        enlace: "https://joakovrd-designer.github.io/dorn-agro/",
        puntos: [
          "Las órdenes de la app web llegan al equipo y se confirman en 0,25 s, cifradas y firmadas.",
          "Hice el estudio de prefactibilidad y el modelo de negocio: plan gratis y Premium de $5.000/mes.",
        ],
      },
      {
        nombre: "Tribridge · CLI para coordinar agentes de IA",
        detalle: "Node.js puro, CLI, tests automatizados",
        enlace: "https://github.com/JoakoVRD-Designer/tribridge",
        puntos: [
          "Herramienta de línea de comandos para que Claude Code, Codex y Antigravity se deleguen tareas y revisen cambios entre sí.",
        ],
      },
    ],
    // Habilidades resumidas para que el CV quepa en 1 página
    habilidades: [
      { grupo: "Contabilidad", items: ["Excel con fórmulas", "libro de compras y ventas", "Formulario 29 (IVA)", "libro diario y mayor", "conciliaciones bancarias", "estados financieros y ratios", "remuneraciones"] },
      { grupo: "Software", items: ["Python y JavaScript (medio-alto)", "TypeScript", "Node.js", "Express", "HTML/CSS", "C++ (básico)", "Firebase", "Git"] },
      { grupo: "IA y automatización", items: ["Claude Code", "Codex", "Antigravity", "LLMs locales", "agentes con herramientas"] },
      { grupo: "Diseño 3D y electrónica", items: ["SolidWorks", "Blender", "Cinema 4D", "KeyShot", "three.js", "ESP32", "IoT", "soldadura"] },
    ],
  },

  cifras: [
    { valor: "F29", texto: "planilla con libros, diario y DJ 3500 que cuadran" },
    { valor: "0,25 s", texto: "de la web al ESP32 en DORN AGRO" },
    { valor: "Fiverr", texto: "modelos y renders para clientes internacionales" },
    { valor: "En vivo", texto: "creo en directo en Kick" },
  ],

  // Directos en Kick. La página revisa sola si estás transmitiendo.
  enVivo: {
    canal: "joako-vrd",
    descripcion:
      "Aquí jugamos, editamos y creamos en vivo. Me encanta mostrar cómo hago las cosas, desde el primer intento hasta el resultado final.",
    temas: ["Diseño y modelado 3D", "Programación web", "Edición de video", "IA", "Juegos con el chat"],
    // Grabaciones o clips que quieras destacar (además de los videos de Kick).
    // Ejemplo: { titulo: "Modelando AXIOMA en Blender", url: "https://kick.com/joako-vrd/videos/...", miniatura: "assets/img/trabajos/mi-clip.webp", fecha: "2026-10-20" }
    clips: [],
  },

  /*
   * TRABAJOS (galería)
   *  categorias: una o varias de las de arriba
   *  tamano:     "normal" | "ancho" | "alto"
   *  media:      lista de imágenes o videos que se ven al abrir el trabajo
   *  ajuste:     "contain" para logos (se ve completo sobre el color de fondo)
   */
  trabajos: [
    {
      titulo: "AXIOMA Dona · despiece del prototipo",
      categorias: ["3d"],
      tamano: "ancho",
      descripcion:
        "Animación del prototipo de AXIOMA: el equipo armado se desarma y muestra cada pieza por dentro — anillo de luz, micrófonos 360°, parlantes, placa de control y base de carga USB-C.",
      media: [
        {
          tipo: "video",
          src: "assets/video/axioma-despiece.mp4",
          srcMovil: "assets/video/axioma-despiece-movil.mp4", // versión liviana para celulares (opcional)
          poster: "assets/img/trabajos/axioma-prototipo.webp",
          alt: "Video del prototipo AXIOMA desarmándose pieza por pieza",
        },
      ],
      enlaces: [{ texto: "Ver repositorio", url: "https://github.com/JoakoVRD-Designer/AXIOMA" }],
    },
    {
      titulo: "Planilla F29 · cambio de sujeto de IVA",
      categorias: ["contabilidad", "planillas"],
      tamano: "alto",
      posicion: "top",
      descripcion:
        "Trabajo de Cálculo y Registros de Impuestos: una empresa ficticia compra productos silvestres con retención total del IVA (Res. Ex. SII N° 4095). Armé la planilla en Excel con fórmulas: **libro de compras y ventas** con 5 compras y 5 ventas, **libro diario**, **Formulario 29**, **DJ F3500** y una hoja de validación que cruza todos los montos.",
      media: [
        { tipo: "imagen", src: "assets/img/trabajos/planilla-f29-formulario.webp", alt: "Formulario 29 relleno: débitos, créditos, PPM y retención de IVA por cambio de sujeto" },
        { tipo: "imagen", src: "assets/img/trabajos/planilla-f29-resumen.webp", alt: "Resumen de las líneas y códigos del F29 usados en el ejercicio" },
        { tipo: "imagen", src: "assets/img/trabajos/planilla-libro-compras.webp", alt: "Libro de compras con 5 facturas de compra y su asiento contable" },
        { tipo: "imagen", src: "assets/img/trabajos/planilla-libro-diario.webp", alt: "Libro diario del mes: debe y haber cuadran" },
        { tipo: "imagen", src: "assets/img/trabajos/planilla-validacion.webp", alt: "Hoja de validación: cada monto cuadra entre libros, F29 y DJ F3500" },
        { tipo: "imagen", src: "assets/img/trabajos/planilla-dj3500.webp", alt: "Declaración jurada F3500 de retenedores de cambio de sujeto" },
      ],
      enlaces: [{ texto: "Ver repositorio", url: "https://github.com/JoakoVRD-Designer/contabilidad" }],
    },
    {
      titulo: "Factura de compra electrónica",
      categorias: ["contabilidad"],
      tamano: "normal",
      posicion: "top",
      fondo: "#ffffff",
      descripcion:
        "Diseño del modelo de factura de compra (DTE 46) del mismo trabajo: la empresa compradora retiene el 19 % del IVA al recolector y lo paga en el F29 (línea 117, código 39).",
      media: [{ tipo: "imagen", src: "assets/img/trabajos/factura-compra-cambio-sujeto.webp", alt: "Factura de compra electrónica N° 201 con retención total de IVA" }],
    },
    {
      titulo: "Logo Joakovrd",
      categorias: ["logos"],
      tamano: "normal",
      ajuste: "contain",
      fondo: "#000000",
      descripcion: "Mi marca personal: letras cromadas con efecto líquido. La uso en mis redes, mi perfil de GitHub y mis directos.",
      media: [
        { tipo: "imagen", src: "assets/img/logos/joakovrd.png", alt: "Logo Joakovrd en letras cromadas" },
        { tipo: "imagen", src: "assets/img/logos/joakovrd-banner.webp", alt: "Banner de Joakovrd: interfaces web, automatización y diseño digital" },
      ],
    },
    {
      titulo: "AXIOMA Dona · modelo 3D",
      categorias: ["3d"],
      tamano: "normal",
      descripcion:
        "Modelo 3D propio del dispositivo físico de AXIOMA, hecho con three.js: doce caras planas, bordes biselados, anillo de luz y 13 × 4 cm de tamaño.",
      media: [
        { tipo: "imagen", src: "assets/img/trabajos/axioma-render.webp", alt: "Render 3D de AXIOMA Dona en vista lateral" },
        { tipo: "imagen", src: "assets/img/trabajos/axioma-superior.webp", alt: "Render 3D de AXIOMA Dona visto desde arriba" },
      ],
    },
    {
      titulo: "Ratios financieros · AFP Capital",
      categorias: ["contabilidad"],
      tamano: "ancho",
      posicion: "top",
      fondo: "#ffffff",
      descripcion:
        "Análisis de los estados financieros auditados de AFP Capital (2025 vs 2024): razón corriente, capital de trabajo, endeudamiento, margen neto y ROE, con la variación de cada partida y la lectura de los resultados.",
      media: [{ tipo: "imagen", src: "assets/img/trabajos/ratios-afp-capital.webp", alt: "Tabla de ratios financieros de AFP Capital 2025 y 2024" }],
      enlaces: [{ texto: "Ver repositorio", url: "https://github.com/JoakoVRD-Designer/contabilidad" }],
    },
    {
      titulo: "Marca DORN",
      categorias: ["logos"],
      tamano: "normal",
      ajuste: "contain",
      fondo: "#0c140d",
      descripcion: "Identidad de DORN AGRO: isotipo de brote y logotipo en degradado verde, usados en el sitio, la app y el ícono instalable.",
      media: [
        { tipo: "imagen", src: "assets/img/logos/dorn-isotipo.webp", alt: "Isotipo de DORN: un brote verde" },
        { tipo: "imagen", src: "assets/img/logos/dorn-wordmark.webp", alt: "Logotipo DORN en degradado verde" },
      ],
    },
    {
      titulo: "DORN AGRO · sitio web",
      categorias: ["web", "iot"],
      tamano: "ancho",
      descripcion:
        "Portada cinematográfica del sitio de DORN AGRO, mi sistema de riego inteligente: video que avanza con el scroll, rápida y pensada para celulares de gama baja.",
      media: [{ tipo: "imagen", src: "assets/img/trabajos/dorn-portada.webp", alt: "Portada del sitio DORN AGRO" }],
      enlaces: [
        { texto: "Ver sitio", url: "https://joakovrd-designer.github.io/dorn-agro/" },
        { texto: "Probar la demo", url: "https://joakovrd-designer.github.io/dorn-agro/app.html?demo" },
      ],
    },
    {
      titulo: "DORN AGRO · app en el celular",
      categorias: ["web", "iot"],
      tamano: "alto",
      posicion: "top",
      descripcion: "App web instalable (PWA) para manejar el riego desde el celular, con panel en vivo y funcionamiento sin conexión.",
      media: [{ tipo: "imagen", src: "assets/img/trabajos/dorn-movil.webp", alt: "App DORN AGRO en un celular" }],
      enlaces: [{ texto: "Probar la demo", url: "https://joakovrd-designer.github.io/dorn-agro/app.html?demo" }],
    },
    {
      titulo: "DORN AGRO · panel en tiempo real",
      categorias: ["iot", "web"],
      tamano: "normal",
      descripcion:
        "Panel conectado a un ESP32-S3 por MQTT cifrado: estado de la bomba, humedad del suelo, temperatura, corriente y batería en vivo. Cada orden va firmada con HMAC-SHA256.",
      media: [{ tipo: "imagen", src: "assets/img/trabajos/dorn-panel.webp", alt: "Panel de análisis de DORN AGRO con la bomba encendida" }],
      enlaces: [{ texto: "Probar la demo", url: "https://joakovrd-designer.github.io/dorn-agro/app.html?demo" }],
    },
    {
      titulo: "AXIOMA · logo",
      categorias: ["logos"],
      tamano: "normal",
      ajuste: "contain",
      fondo: "#141414",
      descripcion: "Una A dentro de un hexágono, con tres puntos que son IA distintas conectadas que se revisan entre sí.",
      media: [{ tipo: "imagen", src: "assets/img/logos/axioma.svg", alt: "Logo de AXIOMA" }],
    },
    {
      titulo: "Contabilidad · fábrica de camisas",
      categorias: ["contabilidad", "planillas"],
      tamano: "alto",
      posicion: "top",
      descripcion:
        "Ejercicio completo de costos resuelto paso a paso: materia prima, mano de obra, CIF, costo de ventas, gastos y **estado de resultados** hasta la utilidad neta.",
      media: [
        { tipo: "imagen", src: "assets/img/trabajos/contabilidad-costos.webp", alt: "Detalle completo del cálculo: de la materia prima a la utilidad neta" },
        { tipo: "imagen", src: "assets/img/trabajos/contabilidad-hoja-costos.webp", alt: "Hoja de costos de ventas industriales llena" },
        { tipo: "imagen", src: "assets/img/trabajos/contabilidad-estado-resultados.webp", alt: "Estado de resultados lleno" },
      ],
      enlaces: [{ texto: "Ver repositorio", url: "https://github.com/JoakoVRD-Designer/contabilidad" }],
    },
    {
      titulo: "Taller de decisiones empresariales",
      categorias: ["contabilidad"],
      tamano: "normal",
      posicion: "top",
      fondo: "#ffffff",
      descripcion:
        "Tres casos resueltos: aceptar o no un pedido especial (margen de contribución y capacidad), utilidad versus dinero disponible en el presupuesto de caja, y desviaciones entre lo presupuestado y lo real.",
      media: [
        { tipo: "imagen", src: "assets/img/trabajos/decisiones-empresariales-1.webp", alt: "Caso 1: pedido especial de Textiles Ñuble" },
        { tipo: "imagen", src: "assets/img/trabajos/decisiones-empresariales-2.webp", alt: "Casos 2 y 3: presupuesto de caja y desviaciones del presupuesto" },
      ],
      enlaces: [{ texto: "Ver repositorio", url: "https://github.com/JoakoVRD-Designer/contabilidad" }],
    },
    {
      titulo: "Portadas para mis servicios en Fiverr",
      categorias: ["web"],
      tamano: "ancho",
      descripcion: "Diseño de las portadas con las que ofrezco páginas web: webs cinematográficas, paneles en tiempo real con IA y diseño móvil primero.",
      media: [
        { tipo: "imagen", src: "assets/img/trabajos/fiverr-webs-cinematograficas.webp", alt: "Portada: webs que se sienten como una película" },
        { tipo: "imagen", src: "assets/img/trabajos/fiverr-apps-tiempo-real.webp", alt: "Portada: paneles en tiempo real con IA" },
        { tipo: "imagen", src: "assets/img/trabajos/fiverr-movil-primero.webp", alt: "Portada: perfecta en cada celular" },
      ],
    },
    {
      titulo: "AXIOMA · presentación web",
      categorias: ["presentaciones"],
      tamano: "normal",
      descripcion:
        "Presentación hecha como página web, con notas del orador y atajos de teclado, para el ramo Innovación tecnológica y sociedad.",
      media: [{ tipo: "imagen", src: "assets/img/trabajos/axioma-presentacion.webp", alt: "Diapositiva de AXIOMA: a cada problema, una función" }],
      enlaces: [{ texto: "Ver repositorio", url: "https://github.com/JoakoVRD-Designer/AXIOMA" }],
    },
    {
      titulo: "Exportaciones · presentación web",
      categorias: ["presentaciones"],
      tamano: "normal",
      descripcion: "Presentación web sobre comercio exterior: ventajas, desafíos, Incoterms y un caso de importación.",
      media: [{ tipo: "imagen", src: "assets/img/trabajos/presentacion-exportaciones.webp", alt: "Portada de la presentación Exportaciones" }],
      enlaces: [{ texto: "Ver presentación", url: "https://joakovrd-designer.github.io/fps-juego/" }],
    },
    {
      titulo: "Personal Profile",
      categorias: ["web"],
      tamano: "normal",
      descripcion: "Mi perfil web con efectos, música y un editor visual que guarda y publica los cambios en GitHub con un botón.",
      media: [{ tipo: "imagen", src: "assets/img/trabajos/personal-profile.webp", alt: "Perfil web de JoakoVRD" }],
      enlaces: [
        { texto: "Ver perfil", url: "https://joakovrd-designer.github.io/Personal-Profile/" },
        { texto: "Código", url: "https://github.com/JoakoVRD-Designer/Personal-Profile" },
      ],
    },
  ],

  // PROYECTOS (con más detalle técnico). enPdf: false = se ve en la web pero no en el CV en PDF
  proyectos: [
    {
      nombre: "DORN AGRO",
      bajada: "Riego inteligente con IoT e IA",
      destacado: true,
      imagen: "assets/img/trabajos/dorn-panel.webp",
      logo: "assets/img/logos/dorn-isotipo-chico.webp",
      descripcion:
        "Sistema de riego para pequeños agricultores: un **ESP32-S3** con sensores controla una bomba de nanoburbujas y una **app web instalable** lo maneja en tiempo real desde cualquier parte del mundo, con un asistente de IA que lee los sensores, consulta el clima y decide cuándo regar.",
      puntos: [
        "Firmware en C++ con protecciones por sobrecorriente, batería baja y tiempo máximo; las reglas de riego viven en la placa.",
        "MQTT sobre TLS y órdenes firmadas con HMAC-SHA256: tener acceso al servidor no basta para mover la bomba.",
        "Cuentas con Firebase y demo con un ESP32 simulado que recorre el mismo código que el equipo real.",
        "Lado de negocio: estudio de prefactibilidad (costos, ingresos y recuperación de la inversión) y un modelo con plan gratis y plan **Premium de $5.000 al mes**.",
      ],
      metricas: [
        { valor: "0,25 s", texto: "de la web al equipo y vuelta" },
        { valor: "13 s", texto: "arranque y conexión cifrada (probado en simulador)" },
      ],
      tecnologias: ["ESP32-S3", "C++", "MQTT", "Firebase", "PWA", "IA"],
      enlaces: [
        { texto: "Ver sitio", url: "https://joakovrd-designer.github.io/dorn-agro/" },
        { texto: "Probar la demo", url: "https://joakovrd-designer.github.io/dorn-agro/app.html?demo" },
        { texto: "Código", url: "https://github.com/JoakoVRD-Designer/dorn-agro" },
      ],
    },
    {
      nombre: "AXIOMA",
      enPdf: false,
      bajada: "Router de IA + dispositivo físico",
      logo: "assets/img/logos/axioma.svg",
      descripcion:
        "Proyecto en equipo: une varias IA en un solo lugar, elige la mejor para cada tarea y hace que otra la revise antes de entregar. Incluye logo, presentación web y el modelo 3D del dispositivo.",
      tecnologias: ["three.js", "HTML", "Diseño 3D"],
      enlaces: [{ texto: "Repositorio", url: "https://github.com/JoakoVRD-Designer/AXIOMA" }],
    },
    {
      nombre: "Conexión Servicio",
      enPdf: false,
      bajada: "Pedidos y portal de cliente",
      logo: "assets/img/logos/conexion-servicio.svg",
      descripcion:
        "Sistema para vender creación de páginas web en varias tiendas a la vez: pedidos, portal del cliente con chat y revisiones, pagos, entregas y un panel con IA. Incluye pruebas automáticas del flujo.",
      tecnologias: ["Node.js", "Express", "IA", "Tests"],
      enlaces: [{ texto: "Repositorio", url: "https://github.com/JoakoVRD-Designer/Conexion-Servicio" }],
    },
    {
      nombre: "Tribridge",
      enPdf: false,
      bajada: "CLI para coordinar agentes de IA",
      descripcion:
        "Herramienta de línea de comandos para que Claude Code, Codex y Antigravity se deleguen trabajo y se revisen entre sí. Node puro, sin dependencias, funciona en Windows y tiene tests automáticos.",
      tecnologias: ["Node.js", "CLI", "Tests"],
      enlaces: [{ texto: "Repositorio", url: "https://github.com/JoakoVRD-Designer/tribridge" }],
    },
    {
      nombre: "Contabilidad (Chile)",
      bajada: "Paquete Python contable",
      descripcion:
        "Libro diario, mayor, balance, estados financieros, IVA, honorarios, depreciación y remuneraciones con la normativa chilena. Cada asiento se valida (debe = haber) y hay ejercicios de clases resueltos.",
      tecnologias: ["Python", "Contabilidad", "Tests"],
      enlaces: [{ texto: "Repositorio", url: "https://github.com/JoakoVRD-Designer/contabilidad" }],
    },
  ],

  // De lo más reciente a lo más antiguo
  experiencia: [
    {
      cargo: "Proyecto DORN · Torneo de Innovación",
      lugar: "Instituto Tecnológico UCSC, sede Chillán",
      fecha: "2026",
      etiqueta: "En curso",
      puntos: [
        "Desarrollo el prototipo de riego inteligente **DORN** (ESP32, sensores y app web) para el torneo de innovación de la sede.",
        "Gestioné la solicitud de recursos a la sede: cofinanciamiento 50/50 de $30.000 en insumos, impresión 3D del chasis diseñado en **SolidWorks** y apoyo técnico para integrar las placas (**ESP32-P4** y Arduino).",
      ],
      cvPuntos: [
        "Desarrollo el prototipo de riego inteligente **DORN** para el torneo de innovación de la sede.",
        "Gestioné recursos con la sede: cofinanciamiento 50/50 de $30.000 en insumos e impresión 3D del chasis diseñado en **SolidWorks**.",
      ],
    },
    {
      cargo: "Vendedor (Práctica)",
      lugar: "Hites · Chillán",
      etiqueta: "Presencial",
      puntos: [
        "Atención directa al público, asesoría de compra y apoyo en la operación diaria de tienda.",
        "Trato cercano con clientes, manejo de consultas y trabajo orientado al cumplimiento de metas.",
      ],
      cvPuntos: [
        "Atención directa al público, asesoría de compra y cumplimiento de metas en tienda.",
      ],
    },
    {
      cargo: "Diseñador 3D Freelance",
      lugar: "Fiverr · Clientes internacionales",
      etiqueta: "Remoto",
      puntos: [
        "Modelado, texturizado y renderizado de productos y piezas con **SolidWorks, Blender, Cinema 4D y KeyShot**.",
        "Trato directo con clientes y entregas iterativas hasta su aprobación.",
        "Gestión autónoma de varios proyectos a la vez, cumpliendo plazos.",
      ],
      // Versión corta para el CV de 1 página
      cvPuntos: [
        "Modelé y rendericé productos y piezas con **SolidWorks, Blender, Cinema 4D y KeyShot**, con entregas iterativas hasta la aprobación de cada cliente.",
      ],
    },
    {
      cargo: "Desarrollador Web y de Software",
      lugar: "Proyectos propios, open source en GitHub y hackatones",
      etiqueta: "Independiente",
      puntos: [
        "Desarrollo web **frontend y backend** con **Python** y **JavaScript**.",
        "Diseño e implementación de **bases de datos** para mis proyectos.",
        "Prototipos funcionales en **hackatones**, en equipo y bajo presión.",
      ],
      cvPuntos: [
        "Desarrollo aplicaciones web completas con **Python**, **JavaScript** y **Node.js**, y construí prototipos en **hackatones**, en equipo y bajo presión.",
      ],
    },
  ],

  formacion: [
    {
      titulo: "Técnico de Nivel Medio en Contabilidad",
      lugar: "Liceo Bicentenario de Excelencia INSUCO Chillán",
      etiqueta: "Egresado",
      descripcion: "Registro de transacciones, conciliaciones bancarias, estados financieros básicos y legislación tributaria y laboral.",
    },
  ],

  habilidades: [
    {
      grupo: "Contabilidad",
      items: [
        "Excel con fórmulas",
        "Libro de compras y ventas",
        "Formulario 29 (IVA)",
        "Libro diario y mayor",
        "Conciliaciones bancarias",
        "Estados financieros y ratios",
        "Remuneraciones",
        "Legislación tributaria y laboral",
      ],
    },
    {
      grupo: "Programación",
      niveles: [
        { nombre: "Python", nivel: "Medio-alto", valor: 78 },
        { nombre: "JavaScript", nivel: "Medio-alto", valor: 78 },
        { nombre: "C++", nivel: "Básico-medio", valor: 45 },
      ],
    },
    { grupo: "Diseño 3D y gráfico", items: ["SolidWorks", "Blender", "Cinema 4D", "KeyShot", "three.js", "Adobe Photoshop"] },
    { grupo: "Desarrollo web", items: ["HTML / CSS", "TypeScript", "Vite", "Node.js", "Express", "Firebase", "Bases de datos", "Git / GitHub", "PWA"] },
    { grupo: "Electrónica y taller", items: ["Reparación de placas PCB", "ESP32-S3", "IoT", "MQTT", "Soldadura electrónica", "Soldadura TIG / MIG / MAG / MMA", "Instalaciones eléctricas completas", "Carpintería", "Fabricación"] },
    { grupo: "IA y automatización", items: ["Claude Code", "Codex", "Antigravity", "Gemini", "LLMs locales", "Agentes con herramientas", "Automatización de tareas"] },
  ],

  idiomas: [{ nombre: "Español", nivel: "Nativo" }],
  cualidades: ["Paciente", "Respetuoso", "Atento al detalle", "Responsable", "Proactivo y con ganas de aprender"],
};
