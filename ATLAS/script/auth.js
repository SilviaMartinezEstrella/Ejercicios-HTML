(function () {
  const form = document.getElementById("form-auth");
  const tipo = form.dataset.tipo;               // "login" o "registro"
  const exito = document.getElementById("exito");

  // ---------- buscador de la cabecera: lleva a la portada con la búsqueda ----------
  const buscador = document.getElementById("form-buscar");
  buscador.addEventListener("submit", function () {
    const texto = buscador.querySelector("input").value.trim();
    if (texto !== "") {
      window.location.href = "index.html?q=" + encodeURIComponent(texto);
    }
  });

  // ---------- mostrar / ocultar contraseña ----------
  document.querySelectorAll(".ver-pass").forEach(function (boton) {
    boton.addEventListener("click", function () {
      const input = boton.parentElement.querySelector("input");
      const visible = input.type === "text";
      input.type = visible ? "password" : "text";
      boton.textContent = visible ? "Mostrar" : "Ocultar";
    });
  });

  // ---------- errores por campo ----------
  function marcar(campo, mensaje) {
    const caja = campo.closest(".campo, .check");
    const texto = caja.querySelector(".mensaje-error");
    if (mensaje) {
      caja.classList.add("error");
      caja.classList.remove("ok");
      texto.textContent = mensaje;
    } else {
      caja.classList.remove("error");
      if (caja.classList.contains("campo")) {
        caja.classList.add("ok");
      }
    }
    return mensaje === "";
  }

  function emailValido(valor) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
  }

  // ---------- fuerza de la contraseña (solo en registro) ----------
  const campoPass = document.getElementById("password");
  const fuerza = document.getElementById("fuerza");

  function calcularFuerza(valor) {
    let puntos = 0;
    if (valor.length >= 8) puntos++;
    if (/[a-z]/.test(valor) && /[A-Z]/.test(valor)) puntos++;
    if (/\d/.test(valor)) puntos++;
    if (/[^A-Za-z0-9]/.test(valor)) puntos++;
    return puntos;
  }

  if (fuerza && campoPass) {
    campoPass.addEventListener("input", function () {
      const valor = campoPass.value;
      fuerza.classList.remove("debil", "media", "fuerte");
      const texto = fuerza.querySelector(".fuerza-texto");
      if (valor === "") {
        texto.textContent = "Mínimo 8 caracteres. Mezcla mayúsculas, números y símbolos.";
        return;
      }
      const puntos = calcularFuerza(valor);
      if (puntos <= 1) {
        fuerza.classList.add("debil");
        texto.textContent = "Contraseña débil";
      } else if (puntos <= 3) {
        fuerza.classList.add("media");
        texto.textContent = "Contraseña media";
      } else {
        fuerza.classList.add("fuerte");
        texto.textContent = "Contraseña fuerte";
      }
    });
  }

  // ---------- validación al enviar ----------
  form.addEventListener("submit", function (evento) {
    evento.preventDefault();
    exito.classList.remove("visible");
    let todoBien = true;

    const email = document.getElementById("email");
    if (!marcar(email, emailValido(email.value.trim()) ? "" : "Escribe un email válido.")) {
      todoBien = false;
    }

    const pass = document.getElementById("password");

    if (tipo === "login") {
      if (!marcar(pass, pass.value === "" ? "Escribe tu contraseña." : "")) {
        todoBien = false;
      }
    }

    if (tipo === "registro") {
      const nombre = document.getElementById("nombre");
      if (!marcar(nombre, nombre.value.trim().length < 2 ? "Escribe tu nombre (mínimo 2 letras)." : "")) {
        todoBien = false;
      }

      if (!marcar(pass, pass.value.length < 8 ? "La contraseña debe tener al menos 8 caracteres." : "")) {
        todoBien = false;
      }

      const repetir = document.getElementById("repetir");
      if (!marcar(repetir, repetir.value !== pass.value || repetir.value === "" ? "Las contraseñas no coinciden." : "")) {
        todoBien = false;
      }

      const politica = document.getElementById("politica");
      if (!marcar(politica, politica.checked ? "" : "Debes aceptar la política de privacidad para continuar.")) {
        todoBien = false;
      }
    }

    if (!todoBien) {
      return;
    }

    // aquí iría el envío real al servidor
    exito.textContent = tipo === "login"
      ? "¡Bienvenido de nuevo! (aquí iría el inicio de sesión real)"
      : "¡Cuenta creada! (aquí iría el registro real)";
    exito.classList.add("visible");
  });
})();