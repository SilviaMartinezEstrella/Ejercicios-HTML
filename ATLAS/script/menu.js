const sesionIniciada = true;   // cámbialo a true/false para probar con sesión

const fondo = document.getElementById("fondo");
const formBuscar = document.getElementById("form-buscar");
const inputBuscar = formBuscar.querySelector("input");

// paneles que se abren con un botón (usuario y lateral)
const paneles = [
  { boton: document.getElementById("btn-usuario"), panel: document.getElementById("menu-usuario") },
  { boton: document.getElementById("btn-menu"),    panel: document.getElementById("lateral") }
];

function cerrarTodo() {
  paneles.forEach(function (p) {
    p.panel.classList.remove("abierto");
  });
  fondo.classList.remove("abierto");
  inputBuscar.blur();   // quita el foco, así el buscador se puede encoger
}

// 1. Botones de usuario y de menú lateral
paneles.forEach(function (p) {
  p.boton.addEventListener("click", function () {
    const estabaAbierto = p.panel.classList.contains("abierto");
    cerrarTodo();
    if (!estabaAbierto) {
      p.panel.classList.add("abierto");
      if (p.panel.id === "lateral") {
        fondo.classList.add("abierto");
      }
    }
  });
});

// 2. Buscador: se expande con CSS; la búsqueda la hace articulos.js
formBuscar.addEventListener("submit", function (evento) {
  evento.preventDefault();
  if (inputBuscar.value.trim() === "") {
    inputBuscar.focus();
  }
});

// 3. Clic fuera de cualquier panel → cerrar todo
document.addEventListener("click", function (evento) {
  const dentroDePanel = paneles.some(function (p) {
    return p.panel.contains(evento.target) || p.boton.contains(evento.target);
  });
  if (!dentroDePanel && !formBuscar.contains(evento.target)) {
    cerrarTodo();
  }
});

// 4. Tecla Esc → cerrar todo
document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape") {
    cerrarTodo();
  }
});

// 5. Botón ✕ del panel lateral
document.getElementById("btn-cerrar").addEventListener("click", cerrarTodo);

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