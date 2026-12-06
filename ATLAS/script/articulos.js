(function () {
  const articulos = document.querySelectorAll(".articulo");
  const progreso = document.getElementById("progreso");
  const listaIndice = document.getElementById("indice-lista");
  const inputBuscar = document.querySelector("#form-buscar input");
  const btnVerGuardados = document.getElementById("btn-ver-guardados");
  const filtroActivo = document.getElementById("filtro-activo");
  const filtroNombre = document.getElementById("filtro-nombre");
  const sinResultados = document.getElementById("sin-resultados");

  // lo que el usuario ha elegido filtrar ahora mismo
  const estado = { etiqueta: null, soloGuardados: false, texto: "" };

  // si venimos de otra página (continente.html) con ?etiqueta=... o ?q=...
  const params = new URLSearchParams(window.location.search);
  if (params.get("etiqueta")) {
    estado.etiqueta = params.get("etiqueta");
  }
  if (params.get("q")) {
    estado.texto = params.get("q");
    inputBuscar.value = estado.texto;
  }

  // ---------- 0. Un id para cada artículo (para el índice) ----------
  articulos.forEach(function (art, i) {
    art.id = "art-" + (i + 1);
  });

  // ---------- 1. Barra de progreso de lectura ----------
  function actualizarProgreso() {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const porcentaje = total > 0 ? (window.scrollY / total) * 100 : 0;
    progreso.style.width = porcentaje + "%";
  }
  window.addEventListener("scroll", actualizarProgreso);

  // ---------- 2. Tiempo de lectura (200 palabras por minuto) ----------
  articulos.forEach(function (art) {
    const texto = art.querySelector(".texto").textContent;
    const palabras = texto.trim().split(/\s+/).length;
    const minutos = Math.max(1, Math.ceil(palabras / 200));
    art.querySelector(".tiempo").textContent = "⏱ " + minutos + " min";
  });

  // ---------- 3. Guardar artículos (se recuerdan en el navegador) ----------
  function leerGuardados() {
    try {
      return JSON.parse(localStorage.getItem("guardados")) || [];
    } catch (error) {
      return [];
    }
  }

  function escribirGuardados(lista) {
    try {
      localStorage.setItem("guardados", JSON.stringify(lista));
    } catch (error) {
      // si el navegador no deja guardar, simplemente no se guarda
    }
  }

  function actualizarGuardados() {
    const lista = leerGuardados();
    let cuantos = 0;
    articulos.forEach(function (art) {
      const boton = art.querySelector(".guardar");
      const guardado = lista.includes(art.id);
      if (guardado) {
        cuantos++;
      }
      boton.textContent = guardado ? "★" : "☆";
      boton.title = guardado ? "Quitar de guardados" : "Guardar";
      boton.classList.toggle("activo", guardado);
    });
    btnVerGuardados.textContent = "★ Mis guardados (" + cuantos + ")";
    btnVerGuardados.classList.toggle("activo", estado.soloGuardados);
  }

  // ---------- 4. Resaltar coincidencias de la búsqueda ----------
  function escaparRegex(texto) {
    return texto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function resaltar(elemento, termino) {
    // primero quitamos los resaltados anteriores
    elemento.querySelectorAll("mark").forEach(function (marca) {
      marca.replaceWith(document.createTextNode(marca.textContent));
    });
    elemento.normalize();

    if (termino === "") {
      return;
    }

    const regex = new RegExp(escaparRegex(termino), "gi");
    const recorrido = document.createTreeWalker(elemento, NodeFilter.SHOW_TEXT);
    const nodos = [];
    while (recorrido.nextNode()) {
      nodos.push(recorrido.currentNode);
    }

    nodos.forEach(function (nodo) {
      const texto = nodo.textContent;
      if (texto.search(regex) === -1) {
        return;
      }
      const fragmento = document.createDocumentFragment();
      let ultimo = 0;
      texto.replace(regex, function (coincidencia, posicion) {
        fragmento.appendChild(document.createTextNode(texto.slice(ultimo, posicion)));
        const marca = document.createElement("mark");
        marca.textContent = coincidencia;
        fragmento.appendChild(marca);
        ultimo = posicion + coincidencia.length;
        return coincidencia;
      });
      fragmento.appendChild(document.createTextNode(texto.slice(ultimo)));
      nodo.replaceWith(fragmento);
    });
  }

  // ---------- 5. Índice automático ----------
  function construirIndice() {
    listaIndice.innerHTML = "";
    articulos.forEach(function (art) {
      if (art.hidden) {
        return;
      }
      const li = document.createElement("li");
      const enlace = document.createElement("a");
      enlace.href = "#" + art.id;
      enlace.textContent = art.querySelector("h2").textContent;
      li.appendChild(enlace);
      listaIndice.appendChild(li);
    });
  }

  // ---------- 6. Aplicar filtros (etiqueta + guardados + búsqueda) ----------
  function aplicarFiltros() {
    const termino = estado.texto.trim();
    const guardados = leerGuardados();
    let visibles = 0;

    articulos.forEach(function (art) {
      const etiquetas = Array.from(art.querySelectorAll(".etiqueta")).map(function (e) {
        return e.textContent.trim();
      });
      const contenido = (
        art.querySelector("h2").textContent + " " + art.querySelector(".texto").textContent
      ).toLowerCase();

      const okEtiqueta = estado.etiqueta === null || etiquetas.includes(estado.etiqueta);
      const okGuardado = !estado.soloGuardados || guardados.includes(art.id);
      const okTexto = termino === "" || contenido.includes(termino.toLowerCase());
      const visible = okEtiqueta && okGuardado && okTexto;

      art.hidden = !visible;
      if (visible) {
        visibles++;
      }
      resaltar(art.querySelector("h2"), visible ? termino : "");
      resaltar(art.querySelector(".texto"), visible ? termino : "");
    });

    // ocultar las secciones de continente que se han quedado sin artículos
    document.querySelectorAll(".seccion").forEach(function (sec) {
      sec.hidden = sec.querySelector(".articulo:not([hidden])") === null;
    });

    sinResultados.hidden = visibles > 0;

    const partes = [];
    if (estado.etiqueta) {
      partes.push(estado.etiqueta);
    }
    if (estado.soloGuardados) {
      partes.push("guardados");
    }
    if (termino !== "") {
      partes.push("«" + termino + "»");
    }
    filtroActivo.hidden = partes.length === 0;
    filtroNombre.textContent = partes.join(" + ");

    actualizarGuardados();
    construirIndice();
  }

  function filtrarPorEtiqueta(etiqueta) {
    estado.etiqueta = etiqueta;
    aplicarFiltros();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- 7. Eventos ----------
  // clic en una etiqueta de un artículo
  document.querySelectorAll(".etiqueta").forEach(function (boton) {
    boton.addEventListener("click", function () {
      filtrarPorEtiqueta(boton.textContent.trim());
    });
  });

  // botón guardar de cada artículo
  document.querySelectorAll(".guardar").forEach(function (boton) {
    boton.addEventListener("click", function () {
      const id = boton.closest(".articulo").id;
      let lista = leerGuardados();
      if (lista.includes(id)) {
        lista = lista.filter(function (x) {
          return x !== id;
        });
      } else {
        lista.push(id);
      }
      escribirGuardados(lista);
      aplicarFiltros();
    });
  });

  // botón "Mis guardados"
  btnVerGuardados.addEventListener("click", function () {
    estado.soloGuardados = !estado.soloGuardados;
    aplicarFiltros();
  });

  // buscador: filtra mientras se escribe
  inputBuscar.addEventListener("input", function () {
    estado.texto = inputBuscar.value;
    aplicarFiltros();
  });

  // quitar todos los filtros
  document.getElementById("quitar-filtro").addEventListener("click", function () {
    estado.etiqueta = null;
    estado.soloGuardados = false;
    estado.texto = "";
    inputBuscar.value = "";
    aplicarFiltros();
  });

  // ---------- Arranque ----------
  aplicarFiltros();
  actualizarProgreso();
})();