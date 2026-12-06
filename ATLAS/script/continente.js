(function () {
  const DATOS = {
    antartida: {
      nombre: "Antártida",
      descripcion: "Desde el paso de Drake hasta las bahías llenas de icebergs, el continente blanco es un lugar de silencio, hielo y vida inesperada. Un viaje que cambia la forma de mirar el planeta.",
      degradado: "linear-gradient(135deg, #cfe6f5 0%, #8fc1e3 50%, #4a7fb0 100%)",
      articulos: [
        ["Cruzar el paso de Drake: el mar más temido", "Dos días de oleaje, albatros y paciencia que separan Sudamérica del continente blanco.", "Shea García", "9 de noviembre de 2026", "#Aventura"],
        ["Pingüinos en la isla Decepción", "Una colonia de miles de pingüinos barbijo dentro de un volcán activo.", "Carlos Ariza", "10 de noviembre de 2026", "#Naturaleza"],
        ["Un invierno en una base científica", "Cómo viven y trabajan los investigadores cuando el sol casi no sale durante meses.", "Luisa Pérez", "11 de noviembre de 2026", "#Ciencia"],
        ["Kayak entre icebergs", "Remar en silencio por bahías donde el hielo cruje y las focas observan desde lejos.", "Marta Candel", "6 de noviembre de 2026", "#Aventura"],
        ["Fotografiar el continente blanco", "Consejos de luz, frío y paciencia para volver con imágenes que merezcan el viaje.", "Shea García", "4 de noviembre de 2026", "#Fotografía"]
      ]
    },
    asia: {
      nombre: "Asia",
      descripcion: "Templos al amanecer, trenes puntuales y mercados que no duermen. Asia reúne ciudades enormes, playas tranquilas y tradiciones que se sienten en cada plato y en cada calle.",
      degradado: "linear-gradient(135deg, #f2c6c2 0%, #d98fa0 45%, #4f7f9c 100%)",
      articulos: [
        ["Un viaje en tren por Japón", "Tokio, Kioto y Osaka en pocas horas, con trenes puntuales y bentos distintos en cada región.", "Marta Candel", "7 de noviembre de 2026", "#Ciudad"],
        ["Koh Lanta: las playas tranquilas de Tailandia", "Arena clara, pescadores al atardecer y excursiones en barca a islas sin habitantes.", "Luisa Pérez", "8 de noviembre de 2026", "#Playa"],
        ["Los templos de Kioto sin multitudes", "Madrugar y elegir santuarios pequeños para recorrer los jardines en silencio.", "Carlos Ariza", "9 de noviembre de 2026", "#Cultura"],
        ["Mercados nocturnos de Taipéi", "Un recorrido por los puestos de comida callejera más famosos de la ciudad.", "Shea García", "12 de noviembre de 2026", "#Gastronomía"],
        ["Amanecer en los arrozales de Bali", "Terrazas verdes, niebla y caminos de tierra antes de que despierte el turismo.", "Marta Candel", "5 de noviembre de 2026", "#Naturaleza"]
      ]
    },
    europa: {
      nombre: "Europa",
      descripcion: "Desde los Alpes cubiertos de nieve hasta las costas bañadas por aguas cristalinas, pasando por pueblos llenos de encanto y ciudades que parecen sacadas de un cuento. Europa está llena de paisajes que merecen ser descubiertos.",
      degradado: "linear-gradient(135deg, #3b6fa8 0%, #6fb1d9 45%, #7fb069 100%)",
      articulos: [
        ["El silencio eterno: una travesía por los fiordos de Noruega", "Descubre las rutas inexploradas del norte donde el tiempo se detiene entre glaciares milenarios y auroras boreales inolvidables.", "Luisa Pérez", "6 de noviembre de 2026", "#Naturaleza"],
        ["Tres días en Lisboa", "Alfama, Belém y un pastel de nata recién hecho: la ciudad se recorre mejor a pie y sin prisa.", "Marta Candel", "8 de noviembre de 2026", "#Ciudad"],
        ["Senderismo en los Alpes suizos", "De Grindelwald al lago Bachalpsee, tres horas de camino con el Eiger siempre al fondo.", "Carlos Ariza", "9 de noviembre de 2026", "#Montaña"],
        ["Sintra en un día: palacios entre la niebla", "Tren desde Lisboa, jardines románticos y castillos de colores en una excursión fácil.", "Shea García", "10 de noviembre de 2026", "#Cultura"],
        ["Sabores del Bairro Alto", "Tascas pequeñas donde el bacalao y las sardinas son los protagonistas de la noche.", "Luisa Pérez", "11 de noviembre de 2026", "#Gastronomía"]
      ]
    },
    oceania: {
      nombre: "Oceanía",
      descripcion: "Arrecifes de coral, fiordos, desierto rojo e islas sin prisa. Oceanía ofrece paisajes tan distintos entre sí que parece un viaje por varios planetas dentro del mismo océano.",
      degradado: "linear-gradient(135deg, #7fd6d0 0%, #3ba7c9 50%, #1f5f8f 100%)",
      articulos: [
        ["La Gran Barrera de Coral, paso a paso", "Cómo hacer snorkel sin dañar el arrecife y qué islas elegir según la época del año.", "Luisa Pérez", "8 de noviembre de 2026", "#Naturaleza"],
        ["Carretera por la costa de Nueva Zelanda", "Fiordos, volcanes y ovejas: dos semanas al volante por la isla Sur.", "Carlos Ariza", "9 de noviembre de 2026", "#Aventura"],
        ["Sídney más allá de la Ópera", "Barrios, ferris y playas urbanas para conocer la ciudad como un local.", "Marta Candel", "10 de noviembre de 2026", "#Ciudad"],
        ["Islas Cook: el Pacífico sin prisas", "Lagunas turquesas, mercados de domingo y ningún reloj a la vista.", "Shea García", "7 de noviembre de 2026", "#Playa"],
        ["Uluru al amanecer", "El monolito rojo del desierto y la cultura aborigen que lo rodea desde hace milenios.", "Luisa Pérez", "11 de noviembre de 2026", "#Cultura"]
      ]
    },
    america: {
      nombre: "América",
      descripcion: "De Alaska a la Patagonia, un continente de montañas, selvas, desiertos y ciudades que nunca paran. América mezcla culturas antiguas con metrópolis modernas y una cocina que merece un viaje propio.",
      degradado: "linear-gradient(135deg, #f0b77a 0%, #c9784a 45%, #4f8a5b 100%)",
      articulos: [
        ["Machu Picchu fuera de temporada", "Menos gente, más niebla y una luz distinta sobre las terrazas de piedra.", "Carlos Ariza", "6 de noviembre de 2026", "#Cultura"],
        ["Patagonia: Torres del Paine en cinco días", "Un circuito de refugios, viento y glaciares para quien no teme al mal tiempo.", "Marta Candel", "8 de noviembre de 2026", "#Montaña"],
        ["Nueva York a pie, barrio a barrio", "De Brooklyn a Harlem sin tocar el metro: la ciudad cambia cada diez minutos.", "Shea García", "9 de noviembre de 2026", "#Ciudad"],
        ["Tacos y mezcal en Oaxaca", "Mercados, moles y destilerías familiares en la capital gastronómica de México.", "Luisa Pérez", "10 de noviembre de 2026", "#Gastronomía"],
        ["Las playas escondidas de Costa Rica", "Calas de selva y arena oscura donde todavía se oye más el mar que a la gente.", "Carlos Ariza", "12 de noviembre de 2026", "#Playa"]
      ]
    },
    africa: {
      nombre: "África",
      descripcion: "Sabanas infinitas, dunas rojas, zocos llenos de color y costas de agua turquesa. África sorprende en cada región y deja la sensación de haber visto solo una parte de todo lo que ofrece.",
      degradado: "linear-gradient(135deg, #f3d9a4 0%, #e0a35a 45%, #a4572e 100%)",
      articulos: [
        ["Safari al amanecer en el Serengueti", "Leones, elefantes y la gran migración vistos desde un jeep a primera hora.", "Luisa Pérez", "7 de noviembre de 2026", "#Naturaleza"],
        ["Marrakech: zocos, tés y azoteas", "Perderse en la medina por la mañana y mirar la ciudad desde arriba al atardecer.", "Marta Candel", "8 de noviembre de 2026", "#Ciudad"],
        ["Las dunas rojas de Namibia", "Subir a Sossusvlei antes de que salga el sol y ver cómo cambia el color de la arena.", "Carlos Ariza", "9 de noviembre de 2026", "#Aventura"],
        ["Ciudad del Cabo entre dos océanos", "Montaña, viñedos y costa en una ciudad que se recorre en coche, a pie y en teleférico.", "Shea García", "11 de noviembre de 2026", "#Ciudad"],
        ["Zanzíbar: especias y mar turquesa", "Playas tranquilas, calles estrechas y mercados con olor a clavo y canela.", "Luisa Pérez", "5 de noviembre de 2026", "#Playa"]
      ]
    }
  };

  // ---------- qué continente hay que mostrar (viene en la dirección: ?c=europa) ----------
  const params = new URLSearchParams(window.location.search);
  let clave = params.get("c");
  if (!DATOS[clave]) {
    clave = "europa";
  }
  const continente = DATOS[clave];

  document.title = continente.nombre + " · Nombre Travel Magazine";
  document.getElementById("c-nombre").textContent = continente.nombre;
  document.getElementById("c-desc").textContent = continente.descripcion;

  // marcar el continente actual en la barra superior
  document.querySelectorAll(".continentes a").forEach(function (enlace) {
    if (enlace.dataset.c === clave) {
      enlace.classList.add("actual");
    }
  });

  // ---------- construir las tarjetas ----------
  const MINUTOS = [3, 5, 4, 6, 2];
  const contenedor = document.getElementById("c-rejilla");

  continente.articulos.forEach(function (datos, i) {
    const art = document.createElement("article");
    art.id = clave + "-" + (i + 1);
    art.className = "articulo " + (i === 0 ? "grande" : "horizontal");

    const categoria = continente.nombre + (i === 0 ? " · Destacado" : "");

    art.innerHTML =
      '<div class="cabecera-tarjeta">' +
        '<p class="insignia"><span class="categoria">' + categoria + '</span> ' +
        '<span class="tiempo">⏱ ' + MINUTOS[i] + ' min</span></p>' +
        '<button class="boton-modo guardar"></button>' +
      '</div>' +
      '<div class="imagen" style="background:' + continente.degradado + '"></div>' +
      '<p class="meta"><span class="fecha">' + datos[3] + '</span> <span class="autor">By ' + datos[2] + '</span></p>' +
      '<h2>' + datos[0] + '</h2>' +
      '<div class="texto"><p>' + datos[1] + '</p></div>' +
      '<div class="acciones">' +
        '<button class="etiqueta">#' + continente.nombre + '</button>' +
        '<button class="etiqueta">' + datos[4] + '</button>' +
      '</div>';

    contenedor.appendChild(art);
  });

  // ---------- guardar artículos (misma lista "guardados" que en la portada) ----------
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

  function pintarGuardados() {
    const lista = leerGuardados();
    document.querySelectorAll(".articulo").forEach(function (art) {
      const boton = art.querySelector(".guardar");
      const guardado = lista.includes(art.id);
      boton.textContent = guardado ? "★" : "☆";
      boton.title = guardado ? "Quitar de guardados" : "Guardar";
      boton.classList.toggle("activo", guardado);
    });
  }

  contenedor.addEventListener("click", function (evento) {
    const objetivo = evento.target;

    // botón guardar
    if (objetivo.classList.contains("guardar")) {
      const id = objetivo.closest(".articulo").id;
      let lista = leerGuardados();
      if (lista.includes(id)) {
        lista = lista.filter(function (x) {
          return x !== id;
        });
      } else {
        lista.push(id);
      }
      escribirGuardados(lista);
      pintarGuardados();
    }

    // etiqueta: nos lleva a la portada filtrada por esa etiqueta
    if (objetivo.classList.contains("etiqueta")) {
      window.location.href = "index.html?etiqueta=" + encodeURIComponent(objetivo.textContent.trim());
    }
  });

  // ---------- buscador: nos lleva a la portada con la búsqueda hecha ----------
  const formBuscar = document.getElementById("form-buscar");
  formBuscar.addEventListener("submit", function () {
    const texto = formBuscar.querySelector("input").value.trim();
    if (texto !== "") {
      window.location.href = "index.html?q=" + encodeURIComponent(texto);
    }
  });

  // ---------- barra de progreso de lectura ----------
  const progreso = document.getElementById("progreso");

  function actualizarProgreso() {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const porcentaje = total > 0 ? (window.scrollY / total) * 100 : 0;
    progreso.style.width = porcentaje + "%";
  }
  window.addEventListener("scroll", actualizarProgreso);

  // ---------- arranque ----------
  pintarGuardados();
  actualizarProgreso();
})();