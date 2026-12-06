const sesionIniciada = true;   // cámbialo a true/false para probar con sesión

const fondo = document.getElementById("fondo");
const btnFiltros = document.getElementById('btn-filtros');
const lateralFiltros = document.getElementById('lateral-filtros');

// paneles que se abren con un botón (usuario y lateral)
const paneles = [
  { boton: document.getElementById("btn-usuario"), panel: document.getElementById("menu-usuario") },
  { boton: document.getElementById("btn-menu"),    panel: document.getElementById("lateral") },
  { boton: document.getElementById("btn-filtros"), panel: document.getElementById("lateral-filtros") }
];

function cerrarTodo() {
  paneles.forEach(function (p) {
    if (p.panel) p.panel.classList.remove("abierto");
  });
  fondo.classList.remove("abierto");
  
}

// 1. Botones de usuario, menú lateral y filtros
paneles.forEach(function (p) {
  if (!p.boton || !p.panel) return;
  p.boton.addEventListener("click", function () {
    const estabaAbierto = p.panel.classList.contains("abierto");
    cerrarTodo();
    if (!estabaAbierto) {
      p.panel.classList.add("abierto");
      if (p.panel.id === "lateral" || p.panel.id === "lateral-filtros") {
        fondo.classList.add("abierto");
      }
    }
  });
});

// Activar / desactivar etiquetas al hacer clic
document.querySelectorAll(".tag-filtro").forEach(function (tag) {
  tag.addEventListener("click", function () {
    tag.classList.toggle("activo");
  });
});


// 3. Clic fuera de cualquier panel → cerrar todo
document.addEventListener("click", function (evento) {
  const dentroDePanel = paneles.some(function (p) {
    return p.panel && p.boton && (p.panel.contains(evento.target) || p.boton.contains(evento.target));
  });
  if (!dentroDePanel) {
    cerrarTodo();
  }
});

// 4. Tecla Esc → cerrar todo
document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape") {
    cerrarTodo();
  }
});

// 5. Botones ✕ de los paneles laterales
document.getElementById("btn-cerrar").addEventListener("click", cerrarTodo);
const btnCerrarFiltros = document.getElementById("btn-cerrar-filtros");
if (btnCerrarFiltros) {
  btnCerrarFiltros.addEventListener("click", cerrarTodo);
}

// 6. Modo de lectura (claro / oscuro / sepia)
const botonesModo = document.querySelectorAll(".boton-modo[data-modo]");

function aplicarModo(modo) {
  document.body.classList.remove("modo-oscuro", "modo-sepia");
  if (modo !== "claro") {
    document.body.classList.add("modo-" + modo);
  }
  botonesModo.forEach(function (b) {
    b.classList.toggle("activo", b.dataset.modo === modo);
  });
}

botonesModo.forEach(function (boton) {
  boton.addEventListener("click", function () {
    aplicarModo(boton.dataset.modo);
  });
});

aplicarModo("claro");

// 7. Newsletter
document.getElementById("form-newsletter").addEventListener("submit", function (evento) {
  evento.preventDefault();
  alert("¡Gracias por suscribirte! (aquí iría el envío real)");
  evento.target.reset();
});

// 8. Enlaces que requieren sesión
if (!sesionIniciada) {
  document.body.classList.add("sin-sesion");
}

document.querySelectorAll(".requiere-sesion").forEach(function (enlace) {
  enlace.addEventListener("click", function (evento) {
    if (!sesionIniciada) {
      evento.preventDefault();
      alert("Debes iniciar sesión primero (aquí iría la página Log in).");
    }
  });
});

// 9. Idioma (solo estilo: marca el botón activo, no traduce)
const botonesIdioma = document.querySelectorAll("[data-idioma]");

function aplicarIdioma(idioma) {
  botonesIdioma.forEach(function (b) {
    b.classList.toggle("activo", b.dataset.idioma === idioma);
  });
}

botonesIdioma.forEach(function (boton) {
  boton.addEventListener("click", function () {
    aplicarIdioma(boton.dataset.idioma);
  });
});

aplicarIdioma("es");