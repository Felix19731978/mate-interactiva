document.addEventListener("DOMContentLoaded", () => {
  // Registrar Service Worker para funcionamiento offline / app móvil
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  const URL_PLATAFORMA = "https://felix19731978.github.io/mate-interactiva/";

  // Configuración de grados
  const gradosEscuela = [
    { nombre: "1.º Grado", icono: "🍎", desc: "Conteo, sumas y restas básicas" },
    { nombre: "2.º Grado", icono: "🧩", desc: "Dos cifras, dobles y mitades" },
    { nombre: "3.º Grado", icono: "✖️", desc: "Tablas, divisiones y centenas" },
    { nombre: "4.º Grado", icono: "📐", desc: "Perímetros, fracciones y medidas" },
    { nombre: "5.º Grado", icono: "🔢", desc: "Decimales, áreas y ángulos" },
    { nombre: "6.º Grado", icono: "📊", desc: "m.c.m., M.C.D. y porcentajes" },
    { nombre: "7.º Grado", icono: "⚖️", desc: "Proporciones, raíces y volumen" }
  ];

  const gradosColegio = [
    { nombre: "8.º Grado", icono: "➕", desc: "Números enteros y ecuaciones" },
    { nombre: "9.º Grado", icono: "📏", desc: "Pitágoras, factorización y potencias" },
    { nombre: "10.º Grado", icono: "📈", desc: "Funciones, sistemas 2×2 y trigonometría" },
    { nombre: "1.º Bachillerato", icono: "🧭", desc: "Parábolas, vectores y estadística" },
    { nombre: "2.º Bachillerato", icono: "🧮", desc: "Logaritmos, matrices y probabilidad" },
    { nombre: "3.º Bachillerato", icono: "∫", desc: "Límites, derivadas e integrales" }
  ];

  // Estado global
  let nombreEstudiante = localStorage.getItem("mate_nombre") || "";
  let puntosTotales = parseInt(localStorage.getItem("mate_puntos") || "0", 10);
  let recordsPorGrado = JSON.parse(localStorage.getItem("mate_records") || "{}");
  let modoSeleccionado = "libre"; // libre (10), tarea (15), completo (60)
  let sonidoActivo = false;
  let audioCtx = null;

  // Estado de sesión de práctica
  let gradoActual = "";
  let nivelActual = "";
  let listaEjerciciosSesion = [];
  let ejerciciosFallados = [];
  let indiceActual = 0;
  let aciertos = 0;
  let racha = 0;
  let respondidoActual = false;
  let opcionElegida = null;
  let segundosTranscurridos = 0;
  let intervaloCronometro = null;

  // Referencias DOM
  const modalNombre = document.getElementById("modalNombre");
  const inputNombreEstudiante = document.getElementById("inputNombreEstudiante");
  const btnGuardarNombre = document.getElementById("btnGuardarNombre");
  const nombreEstudianteMostrar = document.getElementById("nombreEstudianteMostrar");
  const totalPuntosEl = document.getElementById("totalPuntos");
  const rachaActualEl = document.getElementById("rachaActual");

  const vistaMenu = document.getElementById("vistaMenu");
  const vistaPractica = document.getElementById("vistaPractica");
  const vistaResumen = document.getElementById("vistaResumen");

  // Sonido sintetizado con Web Audio API
  function reproducirTono(tipo) {
    if (!sonidoActivo) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (tipo === "acierto") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, audioCtx.currentTime);
        osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.09);
        osc.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.18);
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.35);
      } else {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(220, audioCtx.currentTime);
        osc.frequency.setValueAtTime(175, audioCtx.currentTime + 0.14);
        gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.3);
      }
    } catch (e) {}
  }

  const btnMusica = document.getElementById("btnMusica");
  btnMusica.addEventListener("click", () => {
    sonidoActivo = !sonidoActivo;
    btnMusica.textContent = sonidoActivo ? "🔊 Sonido: ON" : "🔇 Sonido: OFF";
    btnMusica.classList.toggle("activa", sonidoActivo);
    if (sonidoActivo) reproducirTono("acierto");
  });

  // Gestión de nombre de estudiante
  function actualizarUIUsuario() {
    nombreEstudianteMostrar.textContent = nombreEstudiante || "Estudiante";
    totalPuntosEl.textContent = puntosTotales;
    rachaActualEl.textContent = racha;
  }

  if (nombreEstudiante) {
    modalNombre.classList.add("oculto");
    actualizarUIUsuario();
  }

  function guardarNombre() {
    const val = inputNombreEstudiante.value.trim();
    if (!val) {
      inputNombreEstudiante.classList.add("input-alerta");
      inputNombreEstudiante.focus();
      return;
    }
    inputNombreEstudiante.classList.remove("input-alerta");
    nombreEstudiante = val;
    localStorage.setItem("mate_nombre", nombreEstudiante);
    modalNombre.classList.add("oculto");
    actualizarUIUsuario();
  }

  btnGuardarNombre.addEventListener("click", guardarNombre);
  inputNombreEstudiante.addEventListener("keydown", (e) => {
    if (e.key === "Enter") guardarNombre();
  });

  document.getElementById("btnCambiarNombre").addEventListener("click", () => {
    inputNombreEstudiante.value = nombreEstudiante;
    modalNombre.classList.remove("oculto");
    inputNombreEstudiante.focus();
  });

  // Modos de práctica
  document.querySelectorAll(".btn-modo").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".btn-modo").forEach((b) => b.classList.remove("activo"));
      btn.classList.add("activo");
      modoSeleccionado = btn.dataset.modo;
    });
  });

  // Modal Reglas de Oro
  const modalReglas = document.getElementById("modalReglas");
  document.getElementById("btnAbrirReglas").addEventListener("click", () => {
    modalReglas.classList.remove("oculto");
  });
  document.getElementById("btnCerrarReglasTop").addEventListener("click", () => {
    modalReglas.classList.add("oculto");
  });
  document.getElementById("btnCerrarReglasBottom").addEventListener("click", () => {
    modalReglas.classList.add("oculto");
  });

  const buscadorReglas = document.getElementById("buscadorReglas");
  let categoriaReglaActiva = "todas";

  function filtrarReglas() {
    const texto = buscadorReglas.value.toLowerCase().trim();
    document.querySelectorAll(".bloque-regla").forEach((bloque) => {
      const cats = bloque.dataset.cat || "";
      const coincideCat = categoriaReglaActiva === "todas" || cats.includes(categoriaReglaActiva);
      const coincideTexto = bloque.textContent.toLowerCase().includes(texto);
      bloque.classList.toggle("oculto", !(coincideCat && coincideTexto));
    });
  }

  buscadorReglas.addEventListener("input", filtrarReglas);
  document.querySelectorAll(".chip-filtro").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip-filtro").forEach((c) => c.classList.remove("activo"));
      chip.classList.add("activo");
      categoriaReglaActiva = chip.dataset.cat;
      filtrarReglas();
    });
  });

  // Modal Código QR para compartir la app y envío por WhatsApp
  const modalQR = document.getElementById("modalQR");
  const imgCodigoQR = document.getElementById("imgCodigoQR");
  const btnCompartirWhatsApp = document.getElementById("btnCompartirWhatsApp");

  function abrirModalQR() {
    if (modalQR && imgCodigoQR) {
      const urlCodificada = encodeURIComponent(URL_PLATAFORMA);
      imgCodigoQR.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${urlCodificada}`;
      modalQR.classList.remove("oculto");
    }
  }

  document.getElementById("btnAbrirQR").addEventListener("click", abrirModalQR);
  document.getElementById("btnQRResumen").addEventListener("click", abrirModalQR);
  document.getElementById("btnCerrarQR").addEventListener("click", () => {
    modalQR.classList.add("oculto");
  });

  if (btnCompartirWhatsApp) {
    btnCompartirWhatsApp.addEventListener("click", () => {
      const mensaje = encodeURIComponent(
        `📐 *Matemática Interactiva — Félix Coque*\n` +
        `Practica 600 ejercicios interactivos desde 1.º EGB hasta 3.º BGU.\n` +
        `👉 Ingresa aquí: ${URL_PLATAFORMA}`
      );
      window.open(`https://wa.me/?text=${mensaje}`, "_blank");
    });
  }

  // Renderizar tarjetas de aulas
  function renderizarAulas() {
    const gridEscuela = document.getElementById("gridEscuela");
    const gridColegio = document.getElementById("gridColegio");
    gridEscuela.innerHTML = "";
    gridColegio.innerHTML = "";

    gradosEscuela.forEach((g) => {
      const rec = recordsPorGrado[g.nombre];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-aula escuela";
      btn.innerHTML = `
        <span class="icono-aula">${g.icono}</span>
        <strong>${g.nombre}</strong>
        <small>${g.desc}</small>
        ${rec ? `<span class="record-aula">Récord: ${rec}%</span>` : ""}
      `;
      btn.addEventListener("click", () => iniciarPractica(g.nombre, "escuela"));
      gridEscuela.appendChild(btn);
    });

    gradosColegio.forEach((g) => {
      const rec = recordsPorGrado[g.nombre];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-aula colegio";
      btn.innerHTML = `
        <span class="icono-aula">${g.icono}</span>
        <strong>${g.nombre}</strong>
        <small>${g.desc}</small>
        ${rec ? `<span class="record-aula">Récord: ${rec}%</span>` : ""}
      `;
      btn.addEventListener("click", () => iniciarPractica(g.nombre, "colegio"));
      gridColegio.appendChild(btn);
    });
  }

  function mezclarArray(arr) {
    const copia = [...arr];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  function formatearTiempo(seg) {
    const m = String(Math.floor(seg / 60)).padStart(2, "0");
    const s = String(seg % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function iniciarCronometro() {
    clearInterval(intervaloCronometro);
    segundosTranscurridos = 0;
    document.getElementById("cronometro").textContent = "⏱ 00:00";
    intervaloCronometro = setInterval(() => {
      segundosTranscurridos++;
      document.getElementById("cronometro").textContent = `⏱ ${formatearTiempo(segundosTranscurridos)}`;
    }, 1000);
  }

  // Iniciar sesión de ejercicios
  function iniciarPractica(grado, nivel, listaPersonalizada = null) {
    gradoActual = grado;
    nivelActual = nivel;
    const banco = (typeof baseDatosEjercicios !== "undefined" && baseDatosEjercicios[grado]) || [];

    if (listaPersonalizada) {
      listaEjerciciosSesion = listaPersonalizada;
    } else {
      const mezclados = mezclarArray(banco);
      const cantidad = modoSeleccionado === "libre" ? 10 : modoSeleccionado === "tarea" ? 15 : mezclados.length;
      listaEjerciciosSesion = mezclados.slice(0, cantidad);
    }

    ejerciciosFallados = [];
    indiceActual = 0;
    aciertos = 0;
    racha = 0;
    actualizarUIUsuario();

    document.getElementById("tituloAulaActual").textContent = grado;
    const badgeNivel = document.getElementById("badgeNivelActual");
    badgeNivel.textContent = nivel === "escuela" ? "EGB" : "BGU / Sup";
    badgeNivel.className = `badge-nivel ${nivel}`;

    const badgeModo = document.getElementById("badgeModoActual");
    if (listaPersonalizada) {
      badgeModo.textContent = "Repaso Errores";
      badgeModo.className = "badge-modo-actual repaso";
    } else if (modoSeleccionado === "tarea") {
      badgeModo.textContent = "Modo Tarea (15)";
      badgeModo.className = "badge-modo-actual tarea";
    } else if (modoSeleccionado === "completo") {
      badgeModo.textContent = `Completo (${listaEjerciciosSesion.length})`;
      badgeModo.className = "badge-modo-actual tarea";
    } else {
      badgeModo.textContent = "Modo Libre (10)";
      badgeModo.className = "badge-modo-actual libre";
    }

    document.getElementById("totalPreguntas").textContent = listaEjerciciosSesion.length;
    document.getElementById("aciertosActuales").textContent = "0";

    vistaMenu.classList.add("oculto");
    vistaResumen.classList.add("oculto");
    vistaPractica.classList.remove("oculto");

    iniciarCronometro();
    mostrarEjercicioActual();
  }

  function generarOpcionesMultiples(respuestaCorrecta) {
    const opciones = new Set([respuestaCorrecta]);
    const num = parseFloat(respuestaCorrecta);
    if (!isNaN(num)) {
      const variaciones = [num + 1, num - 1, num + 2, num + 3, Math.max(0, num - 2)];
      for (const v of variaciones) {
        if (opciones.size < 4 && v >= 0) opciones.add(String(v));
      }
    }
    while (opciones.size < 4) {
      opciones.add(String(Math.floor(Math.random() * 15) + 1));
    }
    return mezclarArray([...opciones]);
  }

  function mostrarEjercicioActual() {
    const ej = listaEjerciciosSesion[indiceActual];
    respondidoActual = false;
    opcionElegida = null;

    document.getElementById("numPreguntaActual").textContent = indiceActual + 1;
    const porcentajeProgreso = (indiceActual / listaEjerciciosSesion.length) * 100;
    document.getElementById("progresoRelleno").style.width = `${porcentajeProgreso}%`;

    document.getElementById("temaEjercicio").textContent = ej.titulo;
    document.getElementById("descEjercicio").textContent = ej.descripcion;
    document.getElementById("textoPregunta").textContent = ej.pregunta;

    document.getElementById("panelLateralIzq").classList.add("oculto");
    document.getElementById("panelLateralDer").classList.add("oculto");
    document.getElementById("cajaRetroalimentacion").classList.add("oculto");
    document.getElementById("cajaProcedimiento").classList.add("oculto");
    document.getElementById("btnSiguiente").classList.add("oculto");

    const zonaTexto = document.getElementById("zonaRespuestaTexto");
    const zonaOpciones = document.getElementById("zonaOpciones");
    const inputResp = document.getElementById("inputRespuesta");
    const btnComprobar = document.getElementById("btnComprobar");

    const usarBotones = (gradoActual === "1.º Grado" || gradoActual === "2.º Grado") && !isNaN(Number(ej.respuesta));

    if (usarBotones) {
      zonaTexto.classList.add("oculto");
      zonaOpciones.classList.remove("oculto");
      const gridOp = document.getElementById("gridOpciones");
      const btnVerifOp = document.getElementById("btnVerificarOpcion");
      gridOp.innerHTML = "";
      btnVerifOp.disabled = true;

      const opciones = generarOpcionesMultiples(ej.respuesta);
      opciones.forEach((op) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "btn-opcion";
        b.textContent = op;
        b.addEventListener("click", () => {
          if (respondidoActual) return;
          document.querySelectorAll(".btn-opcion").forEach((x) => x.classList.remove("seleccionada"));
          b.classList.add("seleccionada");
          opcionElegida = op;
          btnVerifOp.disabled = false;
        });
        gridOp.appendChild(b);
      });
    } else {
      zonaOpciones.classList.add("oculto");
      zonaTexto.classList.remove("oculto");
      inputResp.value = "";
      inputResp.disabled = false;
      btnComprobar.disabled = false;
      setTimeout(() => inputResp.focus(), 50);
    }
  }

  function normalizarRespuesta(str) {
    return String(str)
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "")
      .replace(/,/g, ".")
      .replace(/í/g, "i");
  }

  function validarRespuesta(respuestaUsuario) {
    if (respondidoActual) return;
    const ej = listaEjerciciosSesion[indiceActual];
    const userNorm = normalizarRespuesta(respuestaUsuario);
    if (!userNorm) return;

    respondidoActual = true;
    const respCorrectaNorm = normalizarRespuesta(ej.respuesta);
    const esCorrecta = userNorm === respCorrectaNorm;

    const cajaRetro = document.getElementById("cajaRetroalimentacion");
    const textoRetro = document.getElementById("textoRetroalimentacion");
    const panelDer = document.getElementById("panelLateralDer");
    const iconoDer = document.getElementById("iconoLateralDer");
    const tituloDer = document.getElementById("tituloLateralDer");
    const textoDer = document.getElementById("textoLateralDer");

    document.getElementById("inputRespuesta").disabled = true;
    document.getElementById("btnComprobar").disabled = true;
    document.getElementById("btnVerificarOpcion").disabled = true;

    document.querySelectorAll(".btn-opcion").forEach((b) => {
      b.disabled = true;
      if (normalizarRespuesta(b.textContent) === respCorrectaNorm) {
        b.classList.add("opcion-correcta");
      } else if (b.classList.contains("seleccionada") && !esCorrecta) {
        b.classList.add("opcion-incorrecta");
      }
    });

    cajaRetro.classList.remove("oculto", "correcta", "incorrecta");
    panelDer.classList.remove("oculto", "tarjeta-error-lateral");

    if (esCorrecta) {
      aciertos++;
      racha++;
      puntosTotales += 10;
      localStorage.setItem("mate_puntos", String(puntosTotales));
      document.getElementById("aciertosActuales").textContent = aciertos;
      actualizarUIUsuario();
      reproducirTono("acierto");
      lanzarChispas();

      cajaRetro.classList.add("correcta");
      textoRetro.innerHTML = `✅ <strong>¡Correcto!</strong> La respuesta es <strong>${ej.respuesta}</strong> (+10 pts)`;

      iconoDer.textContent = "🌟";
      tituloDer.className = "titulo-azul";
      tituloDer.textContent = racha >= 3 ? `🔥 ¡Racha de ${racha}!` : "¡Excelente trabajo!";
      textoDer.className = "texto-azul-fuerte";
      textoDer.textContent = `¡Muy bien, ${nombreEstudiante || "Campeón"}! Sigue así.`;
    } else {
      racha = 0;
      ejerciciosFallados.push(ej);
      actualizarUIUsuario();
      reproducirTono("error");

      cajaRetro.classList.add("incorrecta");
      textoRetro.innerHTML = `❌ <strong>Incorrecto.</strong> La respuesta correcta es <strong>${ej.respuesta}</strong>.`;

      panelDer.classList.add("tarjeta-error-lateral");
      iconoDer.textContent = "📘";
      tituloDer.className = "titulo-rojo";
      tituloDer.textContent = "Revisa el procedimiento";
      textoDer.className = "texto-rojo-fuerte";
      textoDer.textContent = `Respuesta esperada: ${ej.respuesta}. Mira los pasos abajo para reforzar.`;

      mostrarProcedimiento();
    }

    const btnSig = document.getElementById("btnSiguiente");
    btnSig.textContent = indiceActual + 1 < listaEjerciciosSesion.length ? "Siguiente Ejercicio →" : "Ver Resultados 🏆";
    btnSig.classList.remove("oculto");
  }

  document.getElementById("btnComprobar").addEventListener("click", () => {
    validarRespuesta(document.getElementById("inputRespuesta").value);
  });

  document.getElementById("inputRespuesta").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      if (!respondidoActual) {
        validarRespuesta(e.target.value);
      } else {
        avanzarEjercicio();
      }
    }
  });

  document.getElementById("btnVerificarOpcion").addEventListener("click", () => {
    if (opcionElegida !== null) validarRespuesta(opcionElegida);
  });

  document.getElementById("btnVerPista").addEventListener("click", () => {
    const ej = listaEjerciciosSesion[indiceActual];
    document.getElementById("textoPistaLateral").textContent = ej.pista || "Analiza los datos paso a paso.";
    document.getElementById("panelLateralIzq").classList.remove("oculto");
  });

  function mostrarProcedimiento() {
    const ej = listaEjerciciosSesion[indiceActual];
    const lista = document.getElementById("listaProcedimiento");
    lista.innerHTML = "";
    (ej.procedimiento || []).forEach((paso) => {
      const li = document.createElement("li");
      li.textContent = paso;
      lista.appendChild(li);
    });
    document.getElementById("cajaProcedimiento").classList.remove("oculto");
  }

  document.getElementById("btnVerProcedimiento").addEventListener("click", mostrarProcedimiento);

  function avanzarEjercicio() {
    indiceActual++;
    if (indiceActual < listaEjerciciosSesion.length) {
      mostrarEjercicioActual();
    } else {
      finalizarPractica();
    }
  }

  document.getElementById("btnSiguiente").addEventListener("click", avanzarEjercicio);

  function finalizarPractica() {
    clearInterval(intervaloCronometro);
    document.getElementById("progresoRelleno").style.width = "100%";

    vistaPractica.classList.add("oculto");
    vistaResumen.classList.remove("oculto");

    const total = listaEjerciciosSesion.length;
    const porcentaje = Math.round((aciertos / total) * 100);
    const tiempoStr = formatearTiempo(segundosTranscurridos);

    if (!recordsPorGrado[gradoActual] || porcentaje > recordsPorGrado[gradoActual]) {
      recordsPorGrado[gradoActual] = porcentaje;
      localStorage.setItem("mate_records", JSON.stringify(recordsPorGrado));
      renderizarAulas();
    }

    document.getElementById("nombreResumen").textContent = nombreEstudiante || "Estudiante";
    document.getElementById("resumenAciertos").textContent = aciertos;
    document.getElementById("resumenTotal").textContent = total;
    document.getElementById("resumenPorcentaje").textContent = `${porcentaje}%`;
    document.getElementById("resumenTiempo").textContent = tiempoStr;

    const banner = document.getElementById("bannerMensajeEspecial");
    const iconoRes = document.getElementById("iconoResumen");
    banner.className = "mensaje-especial";

    if (porcentaje >= 90) {
      iconoRes.textContent = "🏆";
      banner.classList.add(nivelActual === "escuela" ? "escuela-perfecto" : "colegio-perfecto");
      banner.textContent = `¡DOMINIO SOBRESALIENTE (${porcentaje}%)! Estás listo para el siguiente desafío.`;
      lanzarChispas(35);
    } else if (porcentaje >= 70) {
      iconoRes.textContent = "🎉";
      banner.classList.add("buen-trabajo-banner");
      banner.textContent = `¡BUEN TRABAJO (${porcentaje}%)! Has aprobado satisfactoriamente este nivel.`;
    } else {
      iconoRes.textContent = "💪";
      banner.classList.add("buen-trabajo-banner");
      banner.textContent = `Obtuviste ${porcentaje}%. Usa el botón "Repasar Errores" para reforzar los temas pendientes.`;
    }

    const fechaHoy = new Date().toLocaleDateString("es-EC");
    const reporte = [
      `📚 REPORTE MATEMÁTICA INTERACTIVA`,
      `👤 Estudiante: ${nombreEstudiante || "Estudiante"}`,
      `🎓 Curso: ${gradoActual}`,
      `✅ Calificación: ${aciertos}/${total} (${porcentaje}%)`,
      `⏱ Tiempo: ${tiempoStr} | 📅 Fecha: ${fechaHoy}`,
      `✍️ Plataforma: Félix Coque`
    ].join("\n");
    document.getElementById("textoReporteTarea").textContent = reporte;
    document.getElementById("msgCopiado").classList.add("oculto");

    const btnRepaso = document.getElementById("btnRepasarErrores");
    if (ejerciciosFallados.length > 0) {
      btnRepaso.textContent = `🔁 Repasar Errores (${ejerciciosFallados.length})`;
      btnRepaso.classList.remove("oculto");
    } else {
      btnRepaso.classList.add("oculto");
    }
  }

  document.getElementById("btnCopiarReporte").addEventListener("click", () => {
    const texto = document.getElementById("textoReporteTarea").textContent;
    navigator.clipboard.writeText(texto).then(() => {
      document.getElementById("msgCopiado").classList.remove("oculto");
    });
  });

  function volverAlMenu() {
    clearInterval(intervaloCronometro);
    document.getElementById("panelLateralIzq").classList.add("oculto");
    document.getElementById("panelLateralDer").classList.add("oculto");
    vistaPractica.classList.add("oculto");
    vistaResumen.classList.add("oculto");
    vistaMenu.classList.remove("oculto");
    renderizarAulas();
  }

  document.getElementById("btnVolverMenu").addEventListener("click", volverAlMenu);
  document.getElementById("btnVolverInicioResumen").addEventListener("click", volverAlMenu);
  document.getElementById("btnRepetirAula").addEventListener("click", () => iniciarPractica(gradoActual, nivelActual));
  document.getElementById("btnRepasarErrores").addEventListener("click", () => {
    if (ejerciciosFallados.length > 0) {
      iniciarPractica(gradoActual, nivelActual, [...ejerciciosFallados]);
    }
  });

  // Modal Certificado y descarga PNG con QR incluido
  const modalCertificado = document.getElementById("modalCertificado");
  document.getElementById("btnAbrirCertificado").addEventListener("click", () => {
    const total = listaEjerciciosSesion.length;
    const porcentaje = Math.round((aciertos / total) * 100);
    document.getElementById("statsCertificadoModal").innerHTML = `
      <span>🎓 <strong>${gradoActual}</strong></span>
      <span>✅ <strong>${aciertos}/${total} (${porcentaje}%)</strong></span>
      <span>⏱ <strong>${formatearTiempo(segundosTranscurridos)}</strong></span>
    `;
    document.getElementById("certNombreInput").value = nombreEstudiante;
    modalCertificado.classList.remove("oculto");
  });

  document.getElementById("btnCerrarCertificado").addEventListener("click", () => {
    modalCertificado.classList.add("oculto");
  });

  function exportarImagenDiploma(canvas, nombreCert) {
    const enlace = document.createElement("a");
    enlace.download = `Diploma_${gradoActual.replace(/\s+/g, "_")}_${nombreCert.replace(/\s+/g, "_")}.png`;
    enlace.href = canvas.toDataURL("image/png");
    enlace.click();
  }

  document.getElementById("btnDescargarDiploma").addEventListener("click", () => {
    const nombreCert = document.getElementById("certNombreInput").value.trim() || nombreEstudiante || "Estudiante";
    const institucion = document.getElementById("certInstitucionInput").value.trim();
    const total = listaEjerciciosSesion.length;
    const porcentaje = Math.round((aciertos / total) * 100);
    const fecha = new Date().toLocaleDateString("es-EC", { year: "numeric", month: "long", day: "numeric" });

    const canvas = document.createElement("canvas");
    canvas.width = 1100;
    canvas.height = 760;
    const ctx = canvas.getContext("2d");

    // Fondo y marcos
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#072f5f";
    ctx.lineWidth = 18;
    ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);

    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 5;
    ctx.strokeRect(48, 48, canvas.width - 96, canvas.height - 96);

    // Encabezado del diploma
    ctx.textAlign = "center";
    ctx.fillStyle = "#072f5f";
    ctx.font = "bold 44px Georgia, serif";
    ctx.fillText("CERTIFICADO DE LOGRO MATEMÁTICO", canvas.width / 2, 140);

    ctx.fillStyle = "#d97706";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText("PLATAFORMA EDUCATIVA · MATEMÁTICA INTERACTIVA", canvas.width / 2, 185);

    ctx.fillStyle = "#334155";
    ctx.font = "24px sans-serif";
    ctx.fillText("Se otorga el presente reconocimiento a:", canvas.width / 2, 255);

    ctx.fillStyle = "#1d4ed8";
    ctx.font = "bold 50px Georgia, serif";
    ctx.fillText(nombreCert.toUpperCase(), canvas.width / 2, 325);

    if (institucion) {
      ctx.fillStyle = "#475569";
      ctx.font = "italic 22px sans-serif";
      ctx.fillText(institucion, canvas.width / 2, 370);
    }

    ctx.fillStyle = "#0f172a";
    ctx.font = "24px sans-serif";
    ctx.fillText(`Por completar satisfactoriamente la práctica de ${gradoActual}`, canvas.width / 2, 435);

    ctx.fillStyle = "#15803d";
    ctx.font = "bold 30px sans-serif";
    ctx.fillText(`Calificación obtenida: ${aciertos} de ${total} (${porcentaje}%)`, canvas.width / 2, 490);

    ctx.fillStyle = "#64748b";
    ctx.font = "19px sans-serif";
    ctx.fillText(`Emitido el ${fecha}`, canvas.width / 2, 545);

    // Firma centrada
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(390, 635);
    ctx.lineTo(710, 635);
    ctx.stroke();

    ctx.fillStyle = "#072f5f";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText("Félix Coque", canvas.width / 2, 665);
    ctx.fillStyle = "#475569";
    ctx.font = "16px sans-serif";
    ctx.fillText("Autor y Desarrollador · Matemática Interactiva", canvas.width / 2, 690);

    // Cargar imagen QR y estamparla en la esquina inferior derecha del certificado
    const qrImg = new Image();
    qrImg.crossOrigin = "anonymous";
    qrImg.onload = () => {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(885, 535, 136, 158);
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 2;
      ctx.strokeRect(885, 535, 136, 158);

      ctx.drawImage(qrImg, 895, 543, 116, 116);

      ctx.fillStyle = "#072f5f";
      ctx.font = "bold 12px sans-serif";
      ctx.fillText("Escanea y practica", 953, 678);

      exportarImagenDiploma(canvas, nombreCert);
    };
    qrImg.onerror = () => {
      exportarImagenDiploma(canvas, nombreCert);
    };
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(URL_PLATAFORMA)}`;
  });

  // Efecto visual de chispas
  function lanzarChispas(cantidad = 16) {
    const capa = document.getElementById("capaCelebracion");
    const colores = ["#fde047", "#38bdf8", "#4ade80", "#fb923c", "#f472b6"];
    for (let i = 0; i < cantidad; i++) {
      const chispa = document.createElement("div");
      chispa.className = "chispa-luz";
      chispa.style.left = `${20 + Math.random() * 60}%`;
      chispa.style.top = `${25 + Math.random() * 40}%`;
      chispa.style.backgroundColor = colores[i % colores.length];
      chispa.style.setProperty("--dx", `${(Math.random() - 0.5) * 260}px`);
      chispa.style.setProperty("--dy", `${(Math.random() - 0.5) * 260}px`);
      capa.appendChild(chispa);
      setTimeout(() => chispa.remove(), 1000);
    }
  }

  // Inicializar menú de aulas
  renderizarAulas();
});
