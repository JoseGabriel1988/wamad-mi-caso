/* Ruta WAMAD — entrada pública de la muestra.
   Todo es simulado: las respuestas, el nombre y el correo viven solo en memoria
   mientras la página está abierta. No se envía ni se guarda nada. */
(function () {
  "use strict";

  /* ---------- Preguntas ---------- */
  var PREGUNTAS = [
    {
      id: "nacionalidad",
      titulo: "¿Cuál es tu nacionalidad?",
      opciones: [
        ["argentina", "Argentina"], ["chile", "Chile"], ["colombia", "Colombia"],
        ["ecuador", "Ecuador"], ["mexico", "México"], ["peru", "Perú"],
        ["venezuela", "Venezuela"], ["otro", "Otro"]
      ]
    },
    {
      id: "tiempo",
      titulo: "¿Cuánto tiempo llevas en España?",
      opciones: [
        ["no", "Todavía no he llegado"], ["menos1", "Menos de 1 año"], ["1a2", "Entre 1 y 2 años"],
        ["2a3", "Entre 2 y 3 años"], ["mas3", "Más de 3 años"]
      ]
    },
    {
      id: "situacion",
      titulo: "¿Cuál es tu situación actual?",
      opciones: [
        ["sinpapeles", "Sin papeles"], ["estancia", "Estancia o estudios"],
        ["residencia", "Residencia temporal"], ["otra", "Otra situación"]
      ]
    },
    {
      id: "ingresos",
      titulo: "¿De qué vives hoy?",
      opciones: [
        ["remoto", "Trabajo remoto para una empresa extranjera"], ["ahorros", "Ahorros o rentas"],
        ["empleo", "Empleo en España"], ["estudios", "Estudios"]
      ]
    },
    {
      id: "objetivo",
      titulo: "¿Qué buscas en España?",
      opciones: [
        ["vivir", "Vivir"], ["trabajar", "Trabajar"],
        ["emprender", "Emprender o invertir"], ["nacionalidad", "La nacionalidad"]
      ]
    },
    {
      id: "plazo",
      titulo: "¿En cuánto tiempo lo necesitas?",
      opciones: [["ya", "Ya"], ["6m", "En unos 6 meses"], ["1a", "En 1 año o más"]]
    }
  ];

  /* ---------- Vías (contenido orientativo de muestra) ---------- */
  var VIAS = {
    nomada: {
      nombre: "Visado para nómadas digitales",
      resumen: "Para quienes trabajan en remoto para empresas o clientes fuera de España y quieren vivir aquí.",
      pasos: [
        "Revisamos tu contrato, tus ingresos y tu experiencia para confirmar que cumples.",
        "Reunimos, apostillamos y traducimos tus documentos.",
        "Presentamos tu solicitud y te avisamos de cada novedad.",
        "Te acompañamos con tu TIE y planificamos la renovación."
      ],
      fases: [["Consulta estratégica", "Semana 1"], ["Preparación del expediente", "2 a 6 semanas"], ["Presentación y espera", "1 a 2 meses"], ["Aprobación y TIE", "1 a 2 meses"]],
      total: "3 a 5 meses",
      documentos: ["Pasaporte vigente", "Contrato o acuerdo de trabajo remoto", "Prueba de ingresos de los últimos meses", "Título universitario o prueba de experiencia profesional", "Certificado de antecedentes penales apostillado", "Seguro médico"],
      errores: ["Ingresos por debajo del mínimo exigido para esta vía.", "Un contrato que no deja claro que el trabajo es remoto.", "Antecedentes penales sin apostillar o vencidos al presentar."]
    },
    nolucrativa: {
      nombre: "Residencia no lucrativa",
      resumen: "Para vivir en España con tus propios ahorros o rentas, sin trabajar aquí.",
      pasos: [
        "Analizamos tus medios económicos y si esta vía es la mejor para ti.",
        "Preparamos tu expediente: fondos, seguro médico y certificados.",
        "Presentamos tu solicitud en el consulado y hacemos seguimiento.",
        "Te acompañamos al llegar: empadronamiento, huellas y TIE."
      ],
      fases: [["Consulta estratégica", "Semana 1"], ["Preparación del expediente", "1 a 2 meses"], ["Presentación y espera", "1 a 3 meses"], ["Visado, llegada y TIE", "1 a 2 meses"]],
      total: "4 a 7 meses",
      documentos: ["Pasaporte vigente", "Prueba de medios económicos suficientes", "Seguro médico privado sin copagos", "Certificado de antecedentes penales apostillado", "Certificado médico"],
      errores: ["Planear trabajar en España con esta residencia (no lo permite).", "Contratar un seguro médico con copagos o carencias.", "Presentar extractos que no demuestran que el dinero está disponible."]
    },
    arraigo: {
      nombre: "Arraigo",
      resumen: "Para quienes ya viven en España y pueden demostrar su vínculo con el país.",
      pasos: [
        "Revisamos tu historial en España y elegimos el tipo de arraigo que más te conviene.",
        "Reunimos tu empadronamiento, antecedentes y el resto de documentos.",
        "Presentamos tu solicitud y respondemos cualquier requerimiento.",
        "Te acompañamos con tu cita de huellas, tu TIE y la renovación."
      ],
      fases: [["Consulta estratégica", "Semana 1"], ["Preparación del expediente", "1 a 2 meses"], ["Presentación y espera", "Hasta 3 meses"], ["Aprobación, huellas y TIE", "1 a 2 meses"]],
      total: "4 a 7 meses",
      documentos: ["Pasaporte completo", "Certificado de empadronamiento histórico", "Antecedentes penales de tu país, apostillados", "Según el tipo: matrícula de formación o contrato de trabajo", "Comprobante de pago de la tasa 790"],
      errores: ["Tener períodos sin empadronamiento que cortan tu tiempo en España.", "Antecedentes penales vencidos o sin apostillar.", "No responder a tiempo un requerimiento."]
    },
    estudios: {
      nombre: "Estancia por estudios",
      resumen: "Para venir o quedarte en España mientras estudias en un centro autorizado.",
      pasos: [
        "Te ayudamos a elegir un programa que cumpla los requisitos.",
        "Preparamos tu expediente: matrícula, medios económicos y seguro.",
        "Presentamos tu solicitud a tiempo para el inicio del curso.",
        "Te acompañamos con tu TIE y planificamos los siguientes pasos."
      ],
      fases: [["Consulta estratégica", "Semana 1"], ["Admisión y preparación", "1 a 3 meses"], ["Presentación y espera", "1 a 2 meses"], ["Aprobación y TIE", "1 a 2 meses"]],
      total: "3 a 6 meses",
      documentos: ["Admisión o matrícula en un centro autorizado", "Pasaporte vigente", "Prueba de medios económicos", "Seguro médico", "Antecedentes penales, si corresponde"],
      errores: ["Elegir un curso que no cumple las horas exigidas.", "Pedir la cita demasiado tarde para el inicio de clases.", "Olvidar que la estancia se renueva cada año."]
    },
    nacionalidad: {
      nombre: "Nacionalidad española por residencia",
      resumen: "Para quienes ya tienen residencia legal y quieren dar el paso a la nacionalidad.",
      pasos: [
        "Revisamos tu tiempo de residencia legal y confirmamos desde cuándo puedes pedirla.",
        "Preparamos tus documentos de origen y el examen CCSE.",
        "Presentamos tu solicitud y hacemos seguimiento.",
        "Te acompañamos en la jura y en tu DNI español."
      ],
      fases: [["Consulta estratégica", "Semana 1"], ["Preparación y examen CCSE", "1 a 3 meses"], ["Presentación y espera", "1 a 2 años"], ["Jura y DNI", "2 a 4 meses"]],
      total: "1,5 a 2,5 años",
      documentos: ["TIE vigente y prueba de residencia legal continuada", "Certificado de nacimiento apostillado", "Antecedentes penales de tu país, apostillados", "Examen CCSE aprobado", "Certificado de empadronamiento"],
      errores: ["Tener interrupciones en tu residencia legal.", "Dejar el examen CCSE para el final.", "Presentar documentos de origen vencidos."]
    }
  };

  var TEXTOS = {
    tiempo: { no: "Todavía no estás en España.", menos1: "Llevas menos de 1 año en España.", "1a2": "Llevas entre 1 y 2 años en España.", "2a3": "Llevas entre 2 y 3 años en España.", mas3: "Llevas más de 3 años en España." },
    situacion: { sinpapeles: "Hoy no tienes una autorización de residencia.", estancia: "Tienes una estancia o estás estudiando.", residencia: "Ya tienes residencia temporal.", otra: "Tu situación es particular: la revisamos en detalle en la consulta." },
    ingresos: { remoto: "Trabajas en remoto para una empresa extranjera.", ahorros: "Vives de tus ahorros o rentas.", empleo: "Trabajas en España.", estudios: "Te dedicas a estudiar." },
    objetivo: { vivir: "Buscas vivir en España.", trabajar: "Buscas trabajar en España.", emprender: "Quieres emprender o invertir.", nacionalidad: "Tu meta es la nacionalidad." },
    plazo: {
      ya: "Como lo necesitas ya, lo ideal es empezar con la consulta estratégica esta semana.",
      "6m": "Con unos 6 meses por delante, tienes tiempo para preparar todo con calma.",
      "1a": "Con un año o más, puedes planificar sin apuro y evitar errores."
    }
  };

  /* ---------- Reglas simples ---------- */
  function calcularVia(r) {
    var latam = r.nacionalidad !== "otro";
    var dosAnios = r.tiempo === "2a3" || r.tiempo === "mas3";
    var enEspana = r.tiempo !== "no";
    var notas = [];
    var clave;

    if (r.objetivo === "nacionalidad" && r.situacion === "residencia") {
      clave = "nacionalidad";
      if (!latam) notas.push("Para la mayoría de nacionalidades el plazo general es de 10 años de residencia legal; lo revisamos en tu caso.");
      else if (!dosAnios) notas.push("Si eres de un país latinoamericano, normalmente se piden 2 años de residencia legal. Te ayudamos a prepararte mientras tanto.");
    } else if (r.situacion === "sinpapeles" && enEspana) {
      clave = "arraigo";
      if (!dosAnios) notas.push("Para el arraigo normalmente se piden 2 años en España. Te ayudamos a prepararte desde ya.");
    } else if (r.ingresos === "remoto") {
      clave = "nomada";
    } else if (r.ingresos === "ahorros") {
      clave = "nolucrativa";
    } else if (r.ingresos === "estudios" || r.situacion === "estancia") {
      clave = "estudios";
    } else if (r.situacion === "residencia") {
      clave = "nacionalidad";
      notas.push("Con residencia temporal, el siguiente gran paso suele ser la nacionalidad. En la consulta vemos también tu renovación.");
    } else if (enEspana && dosAnios) {
      clave = "arraigo";
    } else {
      clave = "estudios";
      notas.push("Hay otras vías, como una oferta de empleo, que evaluamos contigo en la consulta.");
    }

    var via = Object.assign({ clave: clave }, VIAS[clave]);
    if (clave === "arraigo") {
      if (r.ingresos === "estudios" || r.situacion === "estancia") via.nombre = "Arraigo socioformativo";
      else if (r.ingresos === "empleo") via.nombre = "Arraigo sociolaboral";
    }
    if (r.objetivo === "nacionalidad" && clave !== "nacionalidad") {
      notas.push("La nacionalidad llega después: primero necesitas una residencia legal. Esta vía es tu primer paso.");
    }
    via.notas = notas;
    via.porque = [TEXTOS.tiempo[r.tiempo], TEXTOS.situacion[r.situacion], TEXTOS.ingresos[r.ingresos], TEXTOS.objetivo[r.objetivo]];
    via.urgencia = TEXTOS.plazo[r.plazo];
    return via;
  }

  /* ---------- Estado y vistas ---------- */
  var contenido = document.getElementById("contenido");
  var seccion = document.getElementById("pantalla-ruta");
  var respuestas = {};
  var indice = 0;
  var via = null;

  function $(id) { return document.getElementById(id); }

  // En escritorio, el resultado y el formulario de correo se ven lado a lado.
  var escritorio = window.matchMedia("(min-width: 1025px)");
  var vistaActual = "portada";
  var DOBLE = ["resultado", "correo"];

  function verVista(nombre, sinMover) {
    vistaActual = nombre;
    var doble = escritorio.matches && DOBLE.indexOf(nombre) !== -1;
    seccion.classList.toggle("ruta-doble", doble);
    seccion.querySelectorAll(".vista").forEach(function (v) {
      var n = v.getAttribute("data-vista");
      v.hidden = !(n === nombre || (doble && DOBLE.indexOf(n) !== -1));
    });
    if (sinMover) return;
    contenido.scrollTop = 0;
    var h1 = seccion.querySelector('[data-vista="' + nombre + '"] h1');
    if (h1) h1.focus({ preventScroll: true });
  }

  function lista(el, items, crear) {
    el.innerHTML = "";
    items.forEach(function (item, i) { el.appendChild(crear(item, i)); });
  }
  function li(texto) { var e = document.createElement("li"); e.textContent = texto; return e; }

  function mostrarPregunta() {
    var p = PREGUNTAS[indice];
    $("progreso-texto").textContent = "Pregunta " + (indice + 1) + " de " + PREGUNTAS.length;
    $("progreso-relleno").style.width = ((indice + 1) / PREGUNTAS.length) * 100 + "%";
    seccion.querySelector(".progreso__barra").setAttribute("aria-valuenow", String(indice + 1));
    $("pregunta-titulo").textContent = p.titulo;
    lista($("pregunta-opciones"), p.opciones, function (op) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "opcion";
      b.textContent = op[1];
      b.setAttribute("aria-pressed", respuestas[p.id] === op[0] ? "true" : "false");
      b.addEventListener("click", function () { responder(p.id, op[0], b); });
      return b;
    });
    verVista("pregunta");
  }

  var avanzando = false;
  function responder(id, valor, boton) {
    if (avanzando) return;
    avanzando = true;
    respuestas[id] = valor;
    $("pregunta-opciones").querySelectorAll(".opcion").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
    boton.setAttribute("aria-pressed", "true");
    setTimeout(function () {
      avanzando = false;
      if (indice < PREGUNTAS.length - 1) { indice++; mostrarPregunta(); }
      else mostrarResultado();
    }, 220);
  }

  function mostrarResultado() {
    via = calcularVia(respuestas);
    $("via-nombre").textContent = via.nombre;
    $("via-resumen").textContent = via.resumen;
    lista($("via-porque"), via.porque, li);
    $("via-notas").textContent = via.notas.join(" ");
    var nombresPasos = ["Consulta estratégica", "Preparación", "Presentación y espera", "Aprobación y próximos pasos"];
    lista($("via-pasos"), nombresPasos, function (nombre, i) {
      var e = document.createElement("li");
      e.className = "paso" + (i === 0 ? " paso--actual" : "");
      if (i === 0) e.setAttribute("aria-current", "step");
      e.innerHTML = '<span class="paso__numero" aria-hidden="true">' + (i + 1) + "</span><span></span>";
      var cuerpo = e.lastChild;
      var n = document.createElement("span"); n.className = "paso__nombre"; n.style.display = "block"; n.textContent = nombre;
      var d = document.createElement("span"); d.className = "paso__detalle"; d.textContent = via.pasos[i];
      cuerpo.appendChild(n); cuerpo.appendChild(d);
      if (i === 0) { var a = document.createElement("span"); a.className = "paso__estado"; a.textContent = "Empiezas aquí"; cuerpo.appendChild(a); }
      return e;
    });
    lista($("via-fases"), via.fases, function (f) {
      var e = document.createElement("li");
      var a = document.createElement("span"); a.textContent = f[0];
      var b = document.createElement("span"); b.className = "fases__duracion"; b.textContent = f[1];
      e.appendChild(a); e.appendChild(b);
      return e;
    });
    $("via-total").textContent = via.total;
    $("via-urgencia").textContent = via.urgencia;
    $("correo-via").textContent = via.nombre;
    verVista("resultado");
  }

  function reiniciar() {
    respuestas = {};
    indice = 0;
    via = null;
    form.reset();
    limpiarErrores();
    $("privacidad-texto").hidden = true;
    $("ver-privacidad").setAttribute("aria-expanded", "false");
    verVista("portada");
  }

  /* ---------- Formulario de correo (simulado) ---------- */
  var form = $("form-ruta");
  function limpiarErrores() {
    ["nombre", "email", "privacidad"].forEach(function (c) {
      $("error-" + c).hidden = true;
      var campo = $("ruta-" + c);
      campo.removeAttribute("aria-invalid");
      campo.removeAttribute("aria-describedby");
    });
  }
  function marcarError(c) {
    $("error-" + c).hidden = false;
    $("ruta-" + c).setAttribute("aria-invalid", "true");
    $("ruta-" + c).setAttribute("aria-describedby", "error-" + c);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // No se envía nada a ningún lado.
    limpiarErrores();
    var nombre = $("ruta-nombre").value.trim();
    var email = $("ruta-email").value.trim();
    var errores = [];
    if (!nombre) errores.push("nombre");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errores.push("email");
    if (!$("ruta-privacidad").checked) errores.push("privacidad");
    if (errores.length) {
      errores.forEach(marcarError);
      $("ruta-" + errores[0]).focus();
      return;
    }
    var primerNombre = nombre.split(/\s+/)[0];
    $("listo-email").textContent = email;
    $("correo-asunto").textContent = "Tu Ruta WAMAD: " + via.nombre;
    $("correo-saludo").textContent = "Hola, " + primerNombre + ":";
    lista($("correo-documentos"), via.documentos, li);
    lista($("correo-plazos"), via.fases.map(function (f) { return f[0] + ": " + f[1]; }).concat(["Total estimado: " + via.total]), li);
    lista($("correo-errores"), via.errores, li);
    verVista("listo");
  });

  ["nombre", "email", "privacidad"].forEach(function (c) {
    var campo = $("ruta-" + c);
    campo.addEventListener(c === "privacidad" ? "change" : "input", function () {
      $("error-" + c).hidden = true;
      campo.removeAttribute("aria-invalid");
      campo.removeAttribute("aria-describedby");
    });
  });

  $("ver-privacidad").addEventListener("click", function () {
    var t = $("privacidad-texto");
    t.hidden = !t.hidden;
    this.setAttribute("aria-expanded", String(!t.hidden));
  });

  /* ---------- Botones ---------- */
  $("ruta-empezar").addEventListener("click", function () { indice = 0; mostrarPregunta(); });
  $("ruta-atras").addEventListener("click", function () {
    if (indice > 0) { indice--; mostrarPregunta(); } else verVista("portada");
  });
  $("ruta-ir-correo").addEventListener("click", function () {
    $("correo-via").textContent = via.nombre;
    verVista("correo");
  });
  $("correo-atras").addEventListener("click", function () { verVista("resultado"); });
  $("ruta-reiniciar").addEventListener("click", reiniciar);

  function alCambiarTamano() {
    if (DOBLE.indexOf(vistaActual) !== -1 && !seccion.hidden) verVista(vistaActual, true);
  }
  if (escritorio.addEventListener) escritorio.addEventListener("change", alCambiarTamano);
  else if (escritorio.addListener) escritorio.addListener(alCambiarTamano);

  window.Ruta = { reiniciar: reiniciar, calcularVia: calcularVia };
})();
