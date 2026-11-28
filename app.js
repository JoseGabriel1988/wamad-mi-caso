/* Mi caso · WAMAD — Muestra con datos ficticios.
   Todo ocurre en el navegador: no hay conexiones externas ni se envía ningún dato. */
(function () {
  "use strict";

  var PANTALLAS = ["ruta", "inicio", "requerimiento", "glosario", "consultoria"];
  var app = document.querySelector(".app");
  var encTitulo = document.getElementById("enc-titulo");
  var encSub = document.getElementById("enc-sub");

  /* ---------- Fechas ficticias relativas a hoy ----------
     Así la muestra siempre dice "vence en 10 días", se abra el día que se abra. */
  function sumarDias(dias) {
    var d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + dias);
    return d;
  }
  function formatoFecha(d, conDiaSemana) {
    var opciones = { day: "numeric", month: "long", year: "numeric" };
    if (conDiaSemana) opciones = { weekday: "long", day: "numeric", month: "long" };
    return d.toLocaleDateString("es", opciones);
  }
  document.querySelectorAll("[data-fecha]").forEach(function (el) {
    el.textContent = formatoFecha(sumarDias(parseInt(el.getAttribute("data-fecha"), 10)));
  });

  /* ---------- Navegación entre pantallas (por #hash) ---------- */
  var contenido = document.getElementById("contenido");

  function mostrar(nombre, enfocar) {
    if (PANTALLAS.indexOf(nombre) === -1) nombre = "ruta";
    var esRuta = nombre === "ruta";
    app.classList.toggle("modo-ruta", esRuta);
    encTitulo.textContent = esRuta ? "Ruta WAMAD" : "Mi caso";
    encSub.textContent = esRuta ? "Estrategia migratoria · Barcelona" : "WAMAD · Extranjería en Barcelona";
    if (esRuta && window.Ruta) window.Ruta.reiniciar();
    var hojaAbierta = document.getElementById("hoja-mensaje");
    if (hojaAbierta) hojaAbierta.hidden = true;
    document.querySelectorAll(".pantalla").forEach(function (p) {
      p.classList.toggle("activa", p.getAttribute("data-pantalla") === nombre);
    });
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === nombre) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    contenido.scrollTop = 0;
    if (enfocar) contenido.focus({ preventScroll: true });
  }

  function rutaActual() {
    return (location.hash || "#ruta").slice(1);
  }

  window.addEventListener("hashchange", function () { mostrar(rutaActual(), true); });

  document.querySelectorAll("[data-ir]").forEach(function (btn) {
    btn.addEventListener("click", function () { location.hash = btn.getAttribute("data-ir"); });
  });

  mostrar(rutaActual(), false);

  /* ---------- Hoja "Escribirnos" ---------- */
  var hoja = document.getElementById("hoja-mensaje");
  var form = document.getElementById("form-mensaje");
  var campoMensaje = document.getElementById("mensaje");
  var errorMensaje = document.getElementById("error-mensaje");
  var mensajeOk = document.getElementById("mensaje-ok");
  var abrirBtn = document.getElementById("abrir-mensaje");

  function abrirHoja() {
    form.hidden = false;
    mensajeOk.hidden = true;
    errorMensaje.hidden = true;
    campoMensaje.value = "";
    hoja.hidden = false;
    campoMensaje.focus();
  }
  function cerrarHoja() {
    hoja.hidden = true;
    abrirBtn.focus();
  }

  abrirBtn.addEventListener("click", abrirHoja);
  hoja.querySelectorAll("[data-cerrar]").forEach(function (b) { b.addEventListener("click", cerrarHoja); });
  hoja.addEventListener("click", function (e) { if (e.target === hoja) cerrarHoja(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !hoja.hidden) cerrarHoja();
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // No se envía nada a ningún lado.
    if (!campoMensaje.value.trim()) {
      errorMensaje.hidden = false;
      campoMensaje.focus();
      return;
    }
    form.hidden = true;
    mensajeOk.hidden = false;
    mensajeOk.focus();
  });

  /* ---------- Horarios ficticios de consultoría ---------- */
  var HORAS = [["10:00", "12:30", "16:00"], ["09:30", "11:00", "17:30"], ["10:30", "13:00", "15:30"]];
  var contHorarios = document.getElementById("horarios");
  var confirmarBtn = document.getElementById("confirmar-reunion");
  var ayuda = document.getElementById("ayuda-horario");
  var agenda = document.getElementById("agenda");
  var ok = document.getElementById("reunion-ok");
  var detalle = document.getElementById("reunion-detalle");
  var elegido = null;

  // Próximos 3 días hábiles, desde pasado mañana.
  var dias = [];
  var cursor = 2;
  while (dias.length < 3) {
    var d = sumarDias(cursor++);
    if (d.getDay() !== 0 && d.getDay() !== 6) dias.push(d);
  }

  dias.forEach(function (dia, i) {
    var bloque = document.createElement("div");
    bloque.className = "dia";
    var nombre = document.createElement("div");
    nombre.className = "dia__nombre";
    nombre.textContent = formatoFecha(dia, true);
    var grilla = document.createElement("div");
    grilla.className = "horarios";
    HORAS[i].forEach(function (hora) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "horario";
      b.textContent = hora;
      b.setAttribute("aria-pressed", "false");
      b.setAttribute("aria-label", formatoFecha(dia, true) + ", " + hora);
      b.addEventListener("click", function () {
        contHorarios.querySelectorAll(".horario").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        elegido = formatoFecha(dia, true) + " a las " + hora;
        confirmarBtn.disabled = false;
        ayuda.textContent = "Elegiste: " + elegido + ".";
      });
      grilla.appendChild(b);
    });
    bloque.appendChild(nombre);
    bloque.appendChild(grilla);
    contHorarios.appendChild(bloque);
  });

  confirmarBtn.addEventListener("click", function () {
    if (!elegido) return;
    detalle.textContent = "Te esperamos el " + elegido + " (hora de Barcelona).";
    agenda.hidden = true;
    ok.hidden = false;
    ok.focus();
  });

  document.getElementById("cambiar-reunion").addEventListener("click", function () {
    ok.hidden = true;
    agenda.hidden = false;
    confirmarBtn.focus();
  });
})();
