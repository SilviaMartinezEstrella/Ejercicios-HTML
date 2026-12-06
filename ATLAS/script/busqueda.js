const rejilla = document.getElementById("rejilla-todos");
const inputBusqueda = document.getElementById("input-busqueda-pagina");
const formBusqueda = document.getElementById("form-busqueda-pagina");
const listaSugerencias = document.getElementById("sugerencias-busqueda");
const sinResultados = document.getElementById("sin-resultados");

const meses = {
  enero: 0, febrero: 1, marzo: 2, abril: 3, mayo: 4, junio: 5,
  julio: 6, agosto: 7, septiembre: 8, octubre: 9, noviembre: 10, diciembre: 11
};

// Palabras comunes que no aportan valor como sugerencia
const palabrasIgnoradas = new Set([
  "para", "como", "entre", "sobre", "desde", "hasta", "donde", "cuando",
  "esta", "este", "estos", "estas", "pero", "porque", "aunque", "mientras",
  "todo", "toda", "todos", "todas", "cada", "otro", "otra", "otros", "otras",
  "poco", "pocas", "pocos", "mucho", "mucha", "muchos", "muchas", "antes",
  "despues", "dentro", "fuera", "junto", "bajo", "hacia", "segun", "sin"
]);

function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function parsearFecha(textoFecha) {
  const partes = textoFecha.toLowerCase().trim().split(" de ");
  if (partes.length !== 3) return new Date(0);
  const dia = parseInt(partes[0], 10);
  const mes = meses[partes[1]] ?? 0;
  const anio = parseInt(partes[2], 10);
  return new Date(anio, mes, dia);
}

let todosLosArticulos = [];
let bancoSugerencias = [];

// 1. Cargar artículos desde index.html y ordenarlos por fecha
fetch("index.html")
  .then(res => res.text())
  .then(html => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");
    const articulos = Array.from(doc.querySelectorAll("article.articulo"));

    articulos.sort((a, b) => {
      const fechaA = parsearFecha(a.querySelector(".fecha")?.textContent || "");
      const fechaB = parsearFecha(b.querySelector(".fecha")?.textContent || "");
      return fechaB - fechaA;
    });

    const mapaSugerencias = new Map();
    const palabrasVistas = new Set();

    todosLosArticulos = articulos.map(art => {
      art.classList.remove("destacado");

      // A. Títulos completos
      const titulo = art.querySelector("h2")?.textContent.trim();
      if (titulo) {
        mapaSugerencias.set(titulo, "Artículo");
        palabrasVistas.add(normalizar(titulo));
      }

      // B. Etiquetas (#Europa, #Playa...)
      art.querySelectorAll(".etiqueta").forEach(et => {
        const tag = et.textContent.trim();
        if (tag) {
          mapaSugerencias.set(tag, "Etiqueta");
          palabrasVistas.add(normalizar(tag));
        }
      });

      // C. Continentes
      const cat = art.querySelector(".categoria")?.textContent.split("·")[0].trim();
      if (cat) {
        mapaSugerencias.set(cat, "Continente");
        palabrasVistas.add(normalizar(cat));
      }

      // D. Autores
      const autor = art.querySelector(".autor")?.textContent.replace(/^By\s+/i, "").trim();
      if (autor) {
        mapaSugerencias.set(autor, "Autor");
        palabrasVistas.add(normalizar(autor));
      }

      // E. Palabras sueltas del título y la descripción (ej: "lagos", "aguas", "glaciares")
      const textoCompleto = `${titulo || ""} ${art.querySelector(".texto")?.textContent || ""}`;
      const palabras = textoCompleto
        .replace(/[.,;:¡!¿?()«»"“”]/g, " ")
        .split(/\s+/);

      palabras.forEach(palabra => {
        const limpia = palabra.trim();
        const norm = normalizar(limpia);
        if (norm.length >= 4 && !palabrasIgnoradas.has(norm) && !palabrasVistas.has(norm)) {
          palabrasVistas.add(norm);
          mapaSugerencias.set(limpia.toLowerCase(), "Tema");
        }
      });

      return art;
    });

    bancoSugerencias = Array.from(mapaSugerencias, ([texto, tipo]) => ({ texto, tipo }));
    pintarArticulos(todosLosArticulos);
  });

// 2. Pintar los artículos que coinciden
function pintarArticulos(lista) {
  rejilla.innerHTML = "";
  lista.forEach(art => rejilla.appendChild(art.cloneNode(true)));
  sinResultados.hidden = lista.length > 0;
}

// 3. Mostrar sugerencias desplegables mientras se escribe
function actualizarSugerencias(consulta) {
  const q = normalizar(consulta);
  listaSugerencias.innerHTML = "";

  if (!q) {
    listaSugerencias.hidden = true;
    return;
  }

  const coincidencias = bancoSugerencias
    .filter(item => normalizar(item.texto).includes(q))
    .slice(0, 6);

  if (coincidencias.length === 0) {
    listaSugerencias.hidden = true;
    return;
  }

  coincidencias.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${item.texto}</span><span class="tipo-sugerencia">${item.tipo}</span>`;
    li.addEventListener("click", () => {
      inputBusqueda.value = item.texto;
      listaSugerencias.hidden = true;
      filtrarPorTexto();
    });
    listaSugerencias.appendChild(li);
  });

  listaSugerencias.hidden = false;
}

// 4. Filtrar tarjetas en tiempo real
function filtrarPorTexto() {
  const q = normalizar(inputBusqueda.value);
  const filtrados = todosLosArticulos.filter(art =>
    normalizar(art.textContent).includes(q)
  );
  pintarArticulos(filtrados);
}

inputBusqueda.addEventListener("input", () => {
  filtrarPorTexto();
  actualizarSugerencias(inputBusqueda.value);
});

formBusqueda.addEventListener("submit", e => {
  e.preventDefault();
  listaSugerencias.hidden = true;
  filtrarPorTexto();
});

// Cerrar sugerencias si se hace clic fuera del buscador
document.addEventListener("click", e => {
  if (!e.target.closest(".envoltorio-buscador")) {
    listaSugerencias.hidden = true;
  }
});