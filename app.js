/* ============================================================
   TECNO FIX - App de mantenimiento, ensamblaje, cámaras y redes
   Todo se guarda en localStorage (se mantiene al cerrar la app)
   ============================================================ */

/* ---------- Almacenamiento ---------- */
const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem("tecnofix_" + key);
      return v ? JSON.parse(v) : fallback;
    } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem("tecnofix_" + key, JSON.stringify(value)); } catch {}
  }
};

/* ---------- Utilidades DOM ---------- */
function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") el.className = v;
    else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) el.setAttribute(k, v === true ? "" : v);
  }
  for (const c of children.flat()) {
    if (c == null || c === false) continue;
    el.append(c.nodeType ? c : document.createTextNode(c));
  }
  return el;
}
const ul = (items) => h("ul", {}, items.map((i) => h("li", {}, i)));
const ol = (items) => h("ol", {}, items.map((i) => h("li", {}, i)));

/* ---------- Datos ---------- */
const MANTENIMIENTO = [
  {
    nombre: "Mantenimiento preventivo",
    desc: "Se hace ANTES de que haya una falla para alargar la vida del equipo.",
    items: [
      "Limpieza interna con aire comprimido y brocha antiestática.",
      "Limpieza de ventiladores y disipadores.",
      "Cambio de pasta térmica cada 1 a 2 años (según uso).",
      "Revisión de temperaturas y estado del disco (SMART).",
      "Actualización de sistema operativo, drivers y antivirus.",
      "Revisión de cables, conectores y fuente de poder."
    ]
  },
  {
    nombre: "Mantenimiento correctivo",
    desc: "Se hace DESPUÉS de que el equipo falla, para repararlo.",
    items: [
      "Diagnóstico del problema (hardware o software).",
      "Reemplazo de piezas dañadas (RAM, disco, fuente, batería).",
      "Reparación o reinstalación del sistema operativo.",
      "Eliminación de virus y malware.",
      "Pruebas finales para confirmar que quedó solucionado."
    ]
  },
  {
    nombre: "Mantenimiento predictivo",
    desc: "Se anticipa la falla midiendo el estado de los componentes.",
    items: [
      "Monitoreo de temperatura de CPU y GPU.",
      "Lectura del estado SMART del disco duro/SSD.",
      "Revisión de la salud de la batería en laptops.",
      "Pruebas de memoria RAM (MemTest).",
      "Registro histórico de fallas para detectar patrones."
    ]
  },
  {
    nombre: "Mantenimiento de software",
    desc: "Cuidado del sistema, programas y datos.",
    items: [
      "Desinstalar programas que no se usan.",
      "Limpiar archivos temporales y caché.",
      "Desfragmentar HDD (nunca un SSD).",
      "Hacer copias de seguridad (backup).",
      "Mantener actualizaciones al día."
    ]
  }
];

const ENSAMBLAJE = [
  "Reúne herramientas: destornillador, pulsera antiestática, pasta térmica, bridas.",
  "Prepara un espacio limpio, sin estática y con buena luz.",
  "Instala el procesador (CPU) en el socket de la placa madre, alineando el triángulo dorado.",
  "Aplica pasta térmica (una gota del tamaño de un arroz) y coloca el disipador/cooler.",
  "Instala los módulos de memoria RAM en las ranuras correctas hasta oír el 'clic'.",
  "Instala el SSD M.2 en la placa madre (si tiene).",
  "Coloca el espaciador/standoffs y monta la placa madre en el gabinete.",
  "Instala la fuente de poder en su lugar.",
  "Instala discos SATA y conecta cables de datos y alimentación.",
  "Instala la tarjeta gráfica en la ranura PCIe x16 y conecta su alimentación.",
  "Conecta el cable de 24 pines, el de CPU (4/8 pines) y los frontales (power, reset, USB, audio).",
  "Ordena los cables con bridas para buen flujo de aire.",
  "Conecta monitor, teclado y mouse. Enciende y entra a la BIOS para verificar todo.",
  "Instala el sistema operativo, drivers y haz pruebas de temperatura y estabilidad."
];

const CAMARAS = [
  {
    nombre: "Cámara Bullet (tipo bala)",
    significado: "Cámara alargada, ideal para exteriores. Es visible y funciona como disuasivo. Suele ser resistente al agua (IP66/IP67).",
    instalacion: [
      "Elige un punto alto (2.5 a 3 m) con buena vista del área.",
      "Marca y taladra los agujeros del soporte.",
      "Fija el soporte con tarugos y tornillos.",
      "Pasa el cable (UTP o coaxial + alimentación) por un conducto.",
      "Conecta, ajusta el ángulo y aprieta los tornillos.",
      "Sella conexiones expuestas contra la humedad."
    ]
  },
  {
    nombre: "Cámara Domo",
    significado: "Cámara en forma de cúpula, discreta y resistente a vandalismo. Muy usada en interiores, tiendas y techos.",
    instalacion: [
      "Colócala en el techo o pared, lejos de luces directas.",
      "Fija la base con tornillos.",
      "Conecta el cable, orienta el lente y cierra la cúpula.",
      "Limpia la cúpula para que no haya reflejos."
    ]
  },
  {
    nombre: "Cámara PTZ",
    significado: "PTZ = Pan (girar), Tilt (inclinar), Zoom. Se controla a distancia y cubre grandes áreas como estacionamientos o patios.",
    instalacion: [
      "Usa un soporte firme (pesa más que otras cámaras).",
      "Instálala en un lugar alto sin obstáculos.",
      "Conecta alimentación y datos (algunas usan PoE).",
      "Configura posiciones predefinidas (presets) y rondas automáticas."
    ]
  },
  {
    nombre: "Cámara IP",
    significado: "Envía el video por red (cable UTP o WiFi). Ofrece alta resolución y acceso remoto desde celular. Muchas usan PoE (energía por el mismo cable de red).",
    instalacion: [
      "Pasa cable UTP Cat5e/Cat6 desde la cámara hasta el switch PoE o NVR.",
      "Crimpa los conectores RJ45 en ambos extremos.",
      "Conecta al switch PoE o NVR.",
      "Asigna IP a la cámara y configúrala en el NVR o app.",
      "Configura el acceso remoto y contraseña segura."
    ]
  },
  {
    nombre: "Cámara analógica HD (AHD / HDCVI / TVI)",
    significado: "Envía video por cable coaxial al DVR. Es económica y fácil de instalar, con buena calidad HD.",
    instalacion: [
      "Tiende cable coaxial RG59 + cable de energía (o cable siamés).",
      "Coloca conectores BNC y conectores de alimentación.",
      "Conecta al DVR y a una fuente de poder 12V.",
      "Ajusta la imagen desde el DVR."
    ]
  },
  {
    nombre: "Cámara WiFi inalámbrica",
    significado: "Se conecta por WiFi y es muy fácil de instalar. Ideal para hogares. Depende de la calidad de la señal.",
    instalacion: [
      "Alimenta la cámara con su cargador.",
      "Descarga la app del fabricante y registra la cámara.",
      "Conéctala a tu red WiFi (preferible 2.4 GHz).",
      "Colócala en un lugar con buena señal y ajusta el ángulo."
    ]
  },
  {
    nombre: "Cámara Fisheye 360°",
    significado: "Lente 'ojo de pez' que cubre una vista panorámica de 360° desde un solo punto.",
    instalacion: [
      "Instálala en el centro del techo.",
      "Conecta cable de red/energía.",
      "Configura el modo de vista (panorámica, dividida) en el software."
    ]
  },
  {
    nombre: "Cámara con visión nocturna (IR)",
    significado: "Tiene LEDs infrarrojos que permiten ver en la oscuridad (imagen en blanco y negro).",
    instalacion: [
      "Evita colocarla detrás de vidrios (el IR se refleja).",
      "No la dirijas hacia paredes cercanas que reboten la luz.",
      "Prueba la imagen de noche y ajusta."
    ]
  }
];

const UTP = {
  funcionamiento: [
    "El cable UTP (Unshielded Twisted Pair) tiene 8 hilos de cobre agrupados en 4 pares trenzados.",
    "El trenzado reduce la interferencia entre pares (diafonía) y el ruido externo.",
    "Transporta datos como señales eléctricas entre dispositivos (PC, router, switch, cámaras IP).",
    "Máxima distancia recomendada: 100 metros por tramo."
  ],
  categorias: [
    ["Cat5e", "Hasta 1 Gbps", "100 MHz"],
    ["Cat6", "Hasta 1 Gbps (10 Gbps en 55 m)", "250 MHz"],
    ["Cat6a", "Hasta 10 Gbps", "500 MHz"],
    ["Cat7", "Hasta 10 Gbps (blindado)", "600 MHz"]
  ],
  rj45: [
    "El RJ45 es el conector plástico de 8 pines en el extremo del cable.",
    "Cada pin hace contacto con un hilo del cable UTP.",
    "Se fija con una crimpadora, que presiona los contactos metálicos sobre los hilos.",
    "Se conecta a la tarjeta de red, router, switch, patch panel o cámara IP."
  ],
  t568b: [
    ["1", "Blanco/Naranja", "#ffd9a8"],
    ["2", "Naranja", "#ff8c00"],
    ["3", "Blanco/Verde", "#c8f7c5"],
    ["4", "Azul", "#1e66ff"],
    ["5", "Blanco/Azul", "#b9d4ff"],
    ["6", "Verde", "#1fa84a"],
    ["7", "Blanco/Marrón", "#d9b48f"],
    ["8", "Marrón", "#7a4a21"]
  ],
  t568a: [
    ["1", "Blanco/Verde", "#c8f7c5"],
    ["2", "Verde", "#1fa84a"],
    ["3", "Blanco/Naranja", "#ffd9a8"],
    ["4", "Azul", "#1e66ff"],
    ["5", "Blanco/Azul", "#b9d4ff"],
    ["6", "Naranja", "#ff8c00"],
    ["7", "Blanco/Marrón", "#d9b48f"],
    ["8", "Marrón", "#7a4a21"]
  ],
  pasos: [
    "Corta el cable al largo necesario con un corte limpio y recto.",
    "Pela unos 3 cm de la chaqueta exterior con el pelacables, sin cortar los hilos.",
    "Destrenza los 4 pares y estira los hilos.",
    "Ordénalos según la norma T568B (o T568A) y alinéalos.",
    "Corta los hilos parejos, dejando unos 1.2 cm.",
    "Introduce los hilos en el conector RJ45 hasta el fondo (se deben ver los cobres al frente).",
    "Crimpa con la crimpadora presionando firme.",
    "Repite en el otro extremo con la MISMA norma (cable directo).",
    "Prueba el cable con el probador de red: deben encenderse los 8 LED en orden."
  ],
  tipos: [
    "Cable directo: misma norma en ambos extremos (T568B-T568B). Conecta PC a router/switch.",
    "Cable cruzado: T568A en un extremo y T568B en el otro. Conecta equipos iguales entre sí."
  ]
};

const MATERIALES_BASE = [
  { n: "Cable UTP (Cat5e / Cat6)", d: "Transporta los datos. Se compra por metro o en caja de 305 m." },
  { n: "Conectores RJ45", d: "Se colocan en los extremos del cable para conectarlo a los equipos." },
  { n: "Crimpadora (ponchadora) RJ45", d: "Herramienta que fija el conector al cable presionando los contactos." },
  { n: "Pelacables / pelador de cable de red", d: "Quita la chaqueta externa sin dañar los hilos internos." },
  { n: "Probador de cable de red (tester)", d: "Verifica que los 8 hilos estén bien conectados." },
  { n: "Botas o capuchones protectores", d: "Cubren el conector y protegen el cable de dobleces y tirones." },
  { n: "Alicate de corte / tijera", d: "Corta el cable y empareja los hilos antes de insertarlos." },
  { n: "Cinta de medir", d: "Para calcular el largo de cable necesario." },
  { n: "Etiquetas / marcador", d: "Para identificar cada cable en instalaciones grandes." },
  { n: "Bridas / amarras", d: "Para ordenar y sujetar los cables." },
  { n: "Patch panel y keystones (opcional)", d: "Para instalaciones ordenadas en rack u oficina." }
];

const TIPOS_RECORDATORIO = ["Cambio de pasta térmica", "Cambio de pieza", "Limpieza interna", "Otro"];

/* ---------- Estado persistente ---------- */
let state = {
  view: store.get("view", "inicio"),
  recordatorios: store.get("recordatorios", []),
  ensamblajeEstado: store.get("ensamblajeEstado", {}),
  ensamblajeExtra: store.get("ensamblajeExtra", []),
  materialesEstado: store.get("materialesEstado", {}),
  materialesExtra: store.get("materialesExtra", [])
};
const app = document.getElementById("app");

/* ---------- Vistas ---------- */
function vistaInicio() {
  const items = [
    ["mantenimiento", "🛠️", "Mantenimiento", "Tipos y buenas prácticas"],
    ["ensamblaje", "🖥️", "Ensamblaje", "Paso a paso de una PC"],
    ["recordatorios", "🔔", "Recordatorios", "Pasta térmica y piezas"],
    ["camaras", "📹", "Cámaras de seguridad", "Tipos e instalación"],
    ["utp", "🔌", "Cable UTP y RJ45", "Cómo funciona y se arma"],
    ["materiales", "🧰", "Materiales de red", "Lista de herramientas"]
  ];
  return h("section", {},
    h("div", { class: "hero" },
      h("img", { src: "logo.png", alt: "Tecno Fix" }),
      h("h2", {}, "Bienvenido a Tecno Fix"),
      h("p", { class: "lead" }, "Tu guía de mantenimiento, ensamblaje, cámaras y redes.")),
    h("div", { class: "grid" },
      items.map(([v, e, t, d]) =>
        h("div", { class: "card menu-card gold", onclick: () => go(v) },
          h("div", { class: "emoji" }, e), h("h3", {}, t), h("p", {}, d)))
    )
  );
}

function vistaMantenimiento() {
  return h("section", {},
    h("h2", {}, "Tipos de mantenimiento"),
    h("p", { class: "lead" }, "Cada tipo con su significado y tareas principales."),
    h("div", { class: "grid" },
      MANTENIMIENTO.map((m) =>
        h("div", { class: "card gold" },
          h("span", { class: "tag" }, "Mantenimiento"),
          h("h3", {}, m.nombre), h("p", {}, m.desc), ul(m.items)))
    ),
    h("p", { class: "lead", style: "margin-top:14px" },
      "💡 Para programar un aviso (pasta térmica o piezas) ve a la pestaña Recordatorios.")
  );
}

/* Lista con check + agregar propio (reutilizable) */
function listaChecklist({ base, extraKey, estadoKey, placeholder, ordenada }) {
  const extra = state[extraKey];
  const estado = state[estadoKey];
  const all = [...base.map((t, i) => ({ id: "b" + i, t, base: true })),
               ...extra.map((t, i) => ({ id: "e" + i, t, base: false, i }))];
  const wrap = h("div", {});
  const list = h("ul", { class: "check-list" });
  all.forEach((it, idx) => {
    const cb = h("input", { type: "checkbox", ...(estado[it.id] ? { checked: true } : {}) });
    cb.addEventListener("change", () => {
      state[estadoKey][it.id] = cb.checked;
      store.set(estadoKey, state[estadoKey]);
      li.classList.toggle("done", cb.checked);
    });
    const li = h("li", { class: estado[it.id] ? "done" : "" },
      cb, h("span", {}, (ordenada ? (idx + 1) + ". " : "") + it.t),
      it.base ? null : h("button", {
        class: "btn danger small", type: "button", onclick: () => {
          state[extraKey].splice(it.i, 1);
          state[estadoKey] = {};
          store.set(extraKey, state[extraKey]); store.set(estadoKey, state[estadoKey]);
          render();
        }
      }, "Quitar"));
    list.append(li);
  });
  const input = h("input", { type: "text", placeholder, required: true });
  const form = h("form", { class: "add", onsubmit: (e) => {
    e.preventDefault();
    const v = input.value.trim(); if (!v) return;
    state[extraKey].push(v); store.set(extraKey, state[extraKey]); render();
  } }, input, h("button", { class: "btn", type: "submit" }, "➕ Agregar"));
  const reset = h("button", { class: "btn ghost small", type: "button", onclick: () => {
    state[estadoKey] = {}; store.set(estadoKey, {}); render();
  } }, "Desmarcar todo");
  wrap.append(list, form, reset);
  return wrap;
}

function vistaEnsamblaje() {
  return h("section", {},
    h("h2", {}, "Pasos del ensamblaje de una PC"),
    h("p", { class: "lead" }, "Marca cada paso al completarlo. Puedes agregar tus propios pasos."),
    listaChecklist({
      base: ENSAMBLAJE, extraKey: "ensamblajeExtra", estadoKey: "ensamblajeEstado",
      placeholder: "Agregar un paso propio...", ordenada: true
    })
  );
}

/* ---------- Recordatorios ---------- */
function fmtFecha(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}
function hoyISO() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
function vencidos() {
  const hoy = hoyISO();
  return state.recordatorios.filter((r) => r.fecha <= hoy && !r.hecho);
}
function guardarRecordatorios() { store.set("recordatorios", state.recordatorios); actualizarBadge(); }

function vistaRecordatorios() {
  const tipo = h("select", {}, TIPOS_RECORDATORIO.map((t) => h("option", {}, t)));
  const equipo = h("input", { type: "text", placeholder: "Equipo / cliente (ej: PC de Juan)", required: true });
  const fecha = h("input", { type: "date", value: hoyISO(), required: true });
  const nota = h("input", { type: "text", placeholder: "Nota o pieza (opcional)" });
  const form = h("form", { class: "add", onsubmit: async (e) => {
    e.preventDefault();
    state.recordatorios.push({
      id: Date.now(), tipo: tipo.value, equipo: equipo.value.trim(),
      fecha: fecha.value, nota: nota.value.trim(), hecho: false, avisado: false
    });
    guardarRecordatorios();
    pedirPermisoNotificaciones();
    render();
  } }, tipo, equipo, fecha, nota, h("button", { class: "btn", type: "submit" }, "➕ Agregar recordatorio"));

  const ordenados = [...state.recordatorios].sort((a, b) => a.fecha.localeCompare(b.fecha));
  const lista = ordenados.length
    ? ordenados.map((r) => {
        const due = !r.hecho && r.fecha <= hoyISO();
        return h("div", { class: "reminder" + (due ? " due" : "") },
          h("div", { class: "info" },
            h("strong", {}, (due ? "⚠️ " : "🔔 ") + r.tipo + " — " + r.equipo),
            h("small", {}, "Fecha: " + fmtFecha(r.fecha) + (r.hecho ? " · ✅ Hecho" : due ? " · ¡Toca hacerlo!" : "")),
            r.nota ? h("small", {}, r.nota) : null),
          h("div", {},
            r.hecho ? null : h("button", { class: "btn small", type: "button", onclick: () => {
              r.hecho = true; guardarRecordatorios(); render();
            } }, "Hecho"),
            " ",
            h("button", { class: "btn danger small", type: "button", onclick: () => {
              state.recordatorios = state.recordatorios.filter((x) => x.id !== r.id);
              guardarRecordatorios(); render();
            } }, "Eliminar")));
      })
    : [h("p", { class: "lead" }, "Aún no tienes recordatorios. Agrega el primero arriba.")];

  const permiso = ("Notification" in window && Notification.permission !== "granted")
    ? h("button", { class: "btn ghost small", type: "button", onclick: pedirPermisoNotificaciones },
        "Activar avisos del dispositivo")
    : null;

  return h("section", {},
    h("h2", {}, "Recordatorios y notificaciones"),
    h("p", { class: "lead" },
      "Programa el cambio de pasta térmica o de piezas. Se guardan aunque cierres la app."),
    permiso, form, lista);
}

function pedirPermisoNotificaciones() {
  if ("Notification" in window && Notification.permission === "default") {
    Notification.requestPermission().then(() => render());
  }
}

function actualizarBadge() {
  const n = vencidos().length;
  const b = document.getElementById("badge");
  b.textContent = n;
  b.classList.toggle("hidden", n === 0);
  const banner = document.getElementById("banner");
  if (n > 0) {
    banner.textContent = `🔔 Tienes ${n} recordatorio(s) pendiente(s) de mantenimiento.`;
    banner.classList.remove("hidden");
  } else banner.classList.add("hidden");
}

function revisarRecordatorios() {
  actualizarBadge();
  let cambio = false;
  vencidos().forEach((r) => {
    if (!r.avisado) {
      r.avisado = true; cambio = true;
      if ("Notification" in window && Notification.permission === "granted") {
        try { new Notification("Tecno Fix", { body: `${r.tipo} — ${r.equipo}`, icon: "logo.png" }); } catch {}
      }
    }
  });
  if (cambio) store.set("recordatorios", state.recordatorios);
}

/* ---------- Cámaras ---------- */
function vistaCamaras() {
  return h("section", {},
    h("h2", {}, "Sistema de cámaras de seguridad"),
    h("p", { class: "lead" }, "Toca cada tipo para ver su significado e instalación."),
    CAMARAS.map((c) =>
      h("details", {},
        h("summary", {}, "📹 " + c.nombre),
        h("div", { class: "body" },
          h("h3", {}, "¿Qué significa?"), h("p", {}, c.significado),
          h("h3", { style: "margin-top:10px" }, "Instalación"), ol(c.instalacion))))
  );
}

/* ---------- UTP / RJ45 ---------- */
function tablaColores(titulo, filas) {
  return h("div", { class: "card gold" },
    h("h3", {}, titulo),
    h("table", {},
      h("tr", {}, h("th", {}, "Pin"), h("th", {}, "Color")),
      filas.map(([p, n, c]) =>
        h("tr", {}, h("td", {}, p),
          h("td", {}, h("span", { class: "wire", style: `background:${c}` }), n)))));
}

function vistaUTP() {
  return h("section", {},
    h("h2", {}, "Cable UTP y conectores RJ45"),
    h("div", { class: "grid" },
      h("div", { class: "card gold" }, h("h3", {}, "¿Cómo funciona el cable UTP?"), ul(UTP.funcionamiento)),
      h("div", { class: "card gold" }, h("h3", {}, "¿Qué es el conector RJ45?"), ul(UTP.rj45)),
      h("div", { class: "card gold" }, h("h3", {}, "Categorías"),
        h("table", {},
          h("tr", {}, h("th", {}, "Cat"), h("th", {}, "Velocidad"), h("th", {}, "Frecuencia")),
          UTP.categorias.map((r) => h("tr", {}, r.map((c) => h("td", {}, c)))))),
      tablaColores("Norma T568B (más usada)", UTP.t568b),
      tablaColores("Norma T568A", UTP.t568a),
      h("div", { class: "card gold" }, h("h3", {}, "Tipos de cable"), ul(UTP.tipos))
    ),
    h("h2", { style: "margin-top:18px" }, "Cómo armar el cable de red"),
    h("div", { class: "card gold" }, ol(UTP.pasos))
  );
}

/* ---------- Materiales ---------- */
function vistaMateriales() {
  return h("section", {},
    h("h2", {}, "Materiales para hacer un cable de red"),
    h("p", { class: "lead" }, "Toca cada material para saber para qué sirve. Marca los que ya tienes y agrega más."),
    MATERIALES_BASE.map((m) => h("details", {}, h("summary", {}, "🧰 " + m.n), h("div", { class: "body" }, h("p", {}, m.d)))),
    h("h3", { style: "margin-top:16px" }, "Mi lista de compra / checklist"),
    listaChecklist({
      base: MATERIALES_BASE.map((m) => m.n),
      extraKey: "materialesExtra", estadoKey: "materialesEstado",
      placeholder: "Agregar otro material...", ordenada: false
    })
  );
}

/* ---------- Navegación ---------- */
const VISTAS = {
  inicio: vistaInicio, mantenimiento: vistaMantenimiento, ensamblaje: vistaEnsamblaje,
  recordatorios: vistaRecordatorios, camaras: vistaCamaras, utp: vistaUTP, materiales: vistaMateriales
};

function render() {
  if (!VISTAS[state.view]) state.view = "inicio";
  app.replaceChildren(VISTAS[state.view]());
  document.querySelectorAll("#tabs button").forEach((b) =>
    b.classList.toggle("active", b.dataset.view === state.view));
  actualizarBadge();
}
function go(v) {
  state.view = v; store.set("view", v); render(); window.scrollTo(0, 0);
}

document.getElementById("tabs").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-view]");
  if (b) go(b.dataset.view);
});

/* ---------- Inicio ---------- */
render();
revisarRecordatorios();
setInterval(revisarRecordatorios, 60 * 1000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) revisarRecordatorios(); });

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
