/* Formulario de renovación del 2º pago: validación, subida del justificante y envío a /api/renovar */
(function () {
  "use strict";

  var form = document.getElementById("renovacion-form");
  if (!form) return;

  var T = function (k, v) { return window.EDM.t(k, v); };
  var MAX_BYTES = 4.5 * 1024 * 1024;

  /* ---------------------------------------------------------------
     Catálogo (debe coincidir con netlify/lib/common.mjs;
     lo comprueba scripts/check-catalog.mjs)
  ---------------------------------------------------------------- */
  var CAT = {
    tenis: {
      label: "tenis.name", concepto: "TENIS", general: 45, bonificada: 38.25,
      grupos: [
        { v: "Lunes y miércoles · 18:00–19:00", en: "Mondays and Wednesdays · 6:00–7:00 pm" },
        { v: "Martes y jueves · 17:00–18:00", en: "Tuesdays and Thursdays · 5:00–6:00 pm" }
      ]
    },
    padel: {
      label: "padel.name", concepto: "PADEL", general: 45, bonificada: 38.25,
      grupos: [
        { v: "Lunes y miércoles · 16:00–17:00", en: "Mondays and Wednesdays · 4:00–5:00 pm" },
        { v: "Lunes y miércoles · 17:00–18:00", en: "Mondays and Wednesdays · 5:00–6:00 pm" },
        { v: "Lunes y miércoles · 19:00–20:00", en: "Mondays and Wednesdays · 7:00–8:00 pm" },
        { v: "Martes y jueves · 18:00–19:00", en: "Tuesdays and Thursdays · 6:00–7:00 pm" }
      ]
    },
    atletismo: {
      label: "atletismo.name", concepto: "ATLETISMO", general: 45, bonificada: 38.25,
      grupos: [
        { v: "Martes y jueves · 17:00–18:00", en: "Tuesdays and Thursdays · 5:00–6:00 pm" },
        { v: "Martes y jueves · 18:00–19:00", en: "Tuesdays and Thursdays · 6:00–7:00 pm" }
      ]
    },
    patinaje: {
      label: "patinaje.name", concepto: "PATINAJE", general: 45, bonificada: 38.25,
      grupos: [
        { v: "Sábados · 10:00–11:30", en: "Saturdays · 10:00–11:30 am" },
        { v: "Sábados · 11:30–13:00", en: "Saturdays · 11:30 am–1:00 pm" }
      ]
    },
    danza: {
      label: "danza.eyebrow", concepto: "ARTE Y DANZA", general: 90, bonificada: 76.5,
      grupos: [
        { v: "Danza Kids · Martes y jueves · 17:30–18:30", en: "Dance Kids · Tuesdays and Thursdays · 5:30–6:30 pm" },
        { v: "Danza Junior · Martes y jueves · 18:30–20:00", en: "Dance Junior · Tuesdays and Thursdays · 6:30–8:00 pm" },
        { v: "Danza Teens · Lunes y miércoles · 18:00–19:30", en: "Dance Teens · Mondays and Wednesdays · 6:00–7:30 pm" }
      ]
    }
  };

  var el = {
    nombre: document.getElementById("alumno_nombre"),
    apellidos: document.getElementById("alumno_apellidos"),
    disciplina: document.getElementById("disciplina"),
    grupo: document.getElementById("grupo"),
    tutor: document.getElementById("tutor_nombre"),
    telefono: document.getElementById("telefono"),
    email: document.getElementById("email"),
    obs: document.getElementById("observaciones"),
    plazo: document.getElementById("acepta_plazo"),
    datos: document.getElementById("acepta_datos"),
    file: document.getElementById("justificante"),
    fileBox: document.getElementById("file-box"),
    fileList: document.getElementById("file-list"),
    psImporte: document.getElementById("ps-importe"),
    psConcepto: document.getElementById("ps-concepto"),
    copyConcepto: document.getElementById("copy-concepto"),
    submit: document.getElementById("btn-submit"),
    status: document.getElementById("form-status"),
    formCard: document.getElementById("form-card"),
    successCard: document.getElementById("success-card"),
    deadlineAlert: document.getElementById("deadline-alert"),
    closedNotice: document.getElementById("closed-notice")
  };

  var chosenFile = null;
  var sending = false;

  function selectedTarifa() {
    var r = form.querySelector('input[name="tarifa"]:checked');
    return r ? r.value : "";
  }

  function money(n) {
    return new Intl.NumberFormat(window.EDM.lang() === "en" ? "en-IE" : "es-ES", {
      style: "currency", currency: "EUR"
    }).format(n);
  }

  /* ---------------- Selects dependientes ---------------- */
  function fillDisciplinas() {
    var current = el.disciplina.value;
    el.disciplina.innerHTML = "";
    el.disciplina.appendChild(new Option(T("rf.select"), ""));
    Object.keys(CAT).forEach(function (id) {
      el.disciplina.appendChild(new Option(T(CAT[id].label), id));
    });
    el.disciplina.value = current;
  }

  function fillGrupos() {
    var d = el.disciplina.value;
    var current = el.grupo.value;
    el.grupo.innerHTML = "";
    if (!d || !CAT[d]) {
      el.grupo.appendChild(new Option(T("rf.grupo_first"), ""));
      el.grupo.disabled = true;
      return;
    }
    el.grupo.disabled = false;
    el.grupo.appendChild(new Option(T("rf.select"), ""));
    var lang = window.EDM.lang();
    CAT[d].grupos.forEach(function (g) {
      el.grupo.appendChild(new Option(lang === "en" ? g.en : g.v, g.v));
    });
    el.grupo.value = current; // si ya no existe en la nueva disciplina queda vacío
  }

  function renderSummary() {
    var d = el.disciplina.value;
    var tar = selectedTarifa();
    if (d && CAT[d] && tar) {
      el.psImporte.textContent = money(CAT[d][tar]);
    } else {
      el.psImporte.textContent = T("rf.importe.empty");
    }
    if (d && CAT[d]) {
      var concepto = "2º PAGO EDM " + CAT[d].concepto;
      el.psConcepto.textContent = concepto;
      el.psConcepto.setAttribute("data-value", concepto);
      el.copyConcepto.hidden = false;
    } else {
      el.psConcepto.textContent = T("rf.concepto.empty");
      el.psConcepto.setAttribute("data-value", "");
      el.copyConcepto.hidden = true;
    }
  }

  /* ---------------- Errores por campo ---------------- */
  function wrapOf(node) { return node.closest(".field"); }

  function setError(node, key) {
    var w = wrapOf(node);
    if (!w) return;
    var span = w.querySelector("[data-err]");
    if (key) {
      w.classList.add("invalid");
      node.setAttribute && node.setAttribute("aria-invalid", "true");
      if (span) { span.textContent = T(key); span.setAttribute("data-err-key", key); }
    } else {
      w.classList.remove("invalid");
      node.removeAttribute && node.removeAttribute("aria-invalid");
      if (span) { span.textContent = ""; span.removeAttribute("data-err-key"); }
    }
  }

  function refreshErrorTexts() {
    form.querySelectorAll("[data-err-key]").forEach(function (s) {
      s.textContent = T(s.getAttribute("data-err-key"));
    });
  }

  function showStatusKey(key) {
    el.status.setAttribute("data-key", key);
    el.status.textContent = T(key);
    el.status.hidden = false;
  }

  /* ---------------- Validación ---------------- */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE_RE = /^\+?\d{9,15}$/;

  function validate() {
    var first = null;
    function bad(node, key) { setError(node, key); if (!first) first = node; }
    function ok(node) { setError(node, null); }

    [el.nombre, el.apellidos, el.tutor].forEach(function (n) {
      n.value.trim().length >= 2 ? ok(n) : bad(n, "rf.err.required");
    });
    el.disciplina.value ? ok(el.disciplina) : bad(el.disciplina, "rf.err.required");
    el.grupo.value ? ok(el.grupo) : bad(el.grupo, "rf.err.required");

    var tarifaInput = form.querySelector('input[name="tarifa"]');
    selectedTarifa() ? ok(tarifaInput) : bad(tarifaInput, "rf.err.required");

    PHONE_RE.test(el.telefono.value.replace(/[\s.-]/g, "")) ? ok(el.telefono) : bad(el.telefono, "rf.err.phone");
    EMAIL_RE.test(el.email.value.trim()) ? ok(el.email) : bad(el.email, "rf.err.email");

    el.plazo.checked ? ok(el.plazo) : bad(el.plazo, "rf.err.check");
    el.datos.checked ? ok(el.datos) : bad(el.datos, "rf.err.check");

    if (!chosenFile) bad(el.file, "rf.err.file_required");
    else if (chosenFile.size > MAX_BYTES) bad(el.file, "rf.err.file_big");
    else ok(el.file);

    return first;
  }

  /* ---------------- Justificante ---------------- */
  function sizeLabel(bytes) {
    return bytes < 1024 * 1024 ? Math.max(1, Math.round(bytes / 1024)) + " KB" : (bytes / 1048576).toFixed(1) + " MB";
  }

  function renderFile() {
    el.fileList.innerHTML = "";
    el.fileBox.classList.toggle("has-files", !!chosenFile);
    if (!chosenFile) return;
    var li = document.createElement("li");
    var name = document.createElement("span");
    name.className = "fname";
    name.textContent = chosenFile.name + " · " + sizeLabel(chosenFile.size);
    var rm = document.createElement("button");
    rm.type = "button";
    rm.setAttribute("aria-label", T("rf.file.remove"));
    rm.title = T("rf.file.remove");
    rm.textContent = "×";
    rm.addEventListener("click", function () {
      chosenFile = null;
      el.file.value = "";
      renderFile();
    });
    li.appendChild(name);
    li.appendChild(rm);
    el.fileList.appendChild(li);
  }

  /* Reduce las fotos del justificante (las del móvil pesan varios MB) para que quepan en el envío */
  function shrinkImage(file) {
    return new Promise(function (resolve) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        var w = img.naturalWidth, h = img.naturalHeight;
        var scale = Math.min(1, 1800 / Math.max(w, h));
        if (scale === 1 && file.size < 1.2 * 1024 * 1024) return resolve(file);
        var c = document.createElement("canvas");
        c.width = Math.round(w * scale);
        c.height = Math.round(h * scale);
        var ctx = c.getContext("2d");
        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        c.toBlob(function (blob) {
          if (!blob || blob.size >= file.size) return resolve(file);
          var base = file.name.replace(/\.[^.]+$/, "") || "justificante";
          resolve(new File([blob], base + ".jpg", { type: "image/jpeg" }));
        }, "image/jpeg", 0.82);
      };
      img.onerror = function () { URL.revokeObjectURL(url); resolve(file); };
      img.src = url;
    });
  }

  async function handleFile(file) {
    setError(el.file, null);
    if (!file) { chosenFile = null; renderFile(); return; }
    var ext = (file.name.split(".").pop() || "").toLowerCase();
    var isPdf = file.type === "application/pdf" || ext === "pdf";
    var isImg = /^image\/(jpeg|png)$/.test(file.type) || ext === "jpg" || ext === "jpeg" || ext === "png";
    if (!isPdf && !isImg) {
      chosenFile = null; el.file.value = ""; renderFile();
      setError(el.file, "rf.err.file_type");
      return;
    }
    if (isImg) {
      el.fileBox.classList.add("is-working");
      file = await shrinkImage(file);
      el.fileBox.classList.remove("is-working");
    }
    if (file.size > MAX_BYTES) {
      chosenFile = null; el.file.value = ""; renderFile();
      setError(el.file, "rf.err.file_big");
      return;
    }
    chosenFile = file;
    renderFile();
  }

  el.file.addEventListener("change", function () { handleFile(el.file.files[0]); });
  el.fileBox.addEventListener("dragover", function (e) { e.preventDefault(); el.fileBox.classList.add("dragover"); });
  el.fileBox.addEventListener("dragleave", function () { el.fileBox.classList.remove("dragover"); });
  el.fileBox.addEventListener("drop", function (e) {
    e.preventDefault();
    el.fileBox.classList.remove("dragover");
    if (e.dataTransfer.files && e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
  });

  /* ---------------- Envío ---------------- */
  var FIELD_NODES = {
    alumnoNombre: el.nombre, alumnoApellidos: el.apellidos, tutor: el.tutor,
    telefono: el.telefono, email: el.email, disciplina: el.disciplina, grupo: el.grupo,
    aceptaPlazo: el.plazo, aceptaDatos: el.datos, justificante: el.file
  };
  var CODE_TO_KEY = {
    required: "rf.err.required", phone: "rf.err.phone", email: "rf.err.email",
    too_big: "rf.err.file_big", type: "rf.err.file_type"
  };

  function setSending(on) {
    sending = on;
    el.submit.disabled = on;
    el.submit.textContent = on ? T("rf.sending") : T("rf.submit");
  }

  function showClosed() {
    el.formCard.hidden = true;
    el.deadlineAlert.hidden = true;
    el.successCard.hidden = true;
    el.closedNotice.hidden = false;
  }

  function showSuccess(data) {
    document.getElementById("sc-ref").textContent = data.ref;
    document.getElementById("sc-alumno").textContent = data.alumno || "";
    document.getElementById("sc-disciplina").textContent = data.disciplina || "";
    document.getElementById("sc-importe").textContent = money(data.importe);
    var fecha = document.getElementById("sc-fecha");
    if (fecha) fecha.textContent = new Date().toLocaleString(window.EDM.lang() === "en" ? "en-GB" : "es-ES");
    el.formCard.hidden = true;
    el.deadlineAlert.hidden = true;
    el.successCard.hidden = false;
    el.successCard.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    if (sending) return;
    el.status.hidden = true;

    var first = validate();
    if (first) {
      showStatusKey("rf.err.form");
      first.scrollIntoView({ behavior: "smooth", block: "center" });
      if (first.focus) first.focus({ preventScroll: true });
      return;
    }

    var fd = new FormData();
    fd.append("alumno_nombre", el.nombre.value.trim());
    fd.append("alumno_apellidos", el.apellidos.value.trim());
    fd.append("disciplina", el.disciplina.value);
    fd.append("grupo", el.grupo.value);
    fd.append("tarifa", selectedTarifa());
    fd.append("tutor_nombre", el.tutor.value.trim());
    fd.append("telefono", el.telefono.value.trim());
    fd.append("email", el.email.value.trim());
    fd.append("observaciones", el.obs.value.trim());
    fd.append("acepta_plazo", "on");
    fd.append("acepta_datos", "on");
    fd.append("idioma", window.EDM.lang());
    fd.append("website", form.querySelector('input[name="website"]').value);
    fd.append("justificante", chosenFile, chosenFile.name);

    setSending(true);
    var res = null, data = null;
    try {
      res = await fetch("/api/renovar", { method: "POST", body: fd });
      data = await res.json().catch(function () { return null; });
    } catch (err) {
      res = null;
    }
    setSending(false);

    if (res && res.ok && data && data.ok) return showSuccess(data);

    if (res && res.status === 410) { showClosed(); return; }
    if (res && res.status === 429) { showStatusKey("rf.err.many"); return; }
    if (res && res.status === 422 && data && data.fields) {
      var firstBad = null;
      Object.keys(data.fields).forEach(function (f) {
        var node = FIELD_NODES[f];
        if (!node) return;
        setError(node, CODE_TO_KEY[data.fields[f]] || "rf.err.required");
        if (!firstBad) firstBad = node;
      });
      showStatusKey("rf.err.form");
      if (firstBad) firstBad.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    showStatusKey("rf.err.server");
  });

  /* ---------------- Limpieza de errores al escribir ---------------- */
  form.addEventListener("input", function (e) {
    if (e.target.matches("input, select, textarea") && e.target !== el.file) setError(e.target, null);
  });
  form.addEventListener("change", function (e) {
    if (e.target === el.disciplina) { fillGrupos(); }
    if (e.target === el.disciplina || e.target.name === "tarifa") renderSummary();
  });

  /* ---------------- Otro alumno/a ---------------- */
  document.getElementById("btn-again").addEventListener("click", function () {
    form.reset();
    chosenFile = null;
    renderFile();
    fillGrupos();
    renderSummary();
    form.querySelectorAll(".invalid").forEach(function (w) { w.classList.remove("invalid"); });
    el.status.hidden = true;
    el.successCard.hidden = true;
    el.formCard.hidden = false;
    el.deadlineAlert.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.getElementById("btn-print").addEventListener("click", function () { window.print(); });

  /* ---------------- Idioma ---------------- */
  document.addEventListener("edm:lang", function () {
    fillDisciplinas();
    fillGrupos();
    renderSummary();
    refreshErrorTexts();
    renderFile();
    if (!el.status.hidden && el.status.getAttribute("data-key")) el.status.textContent = T(el.status.getAttribute("data-key"));
    if (!sending) el.submit.textContent = T("rf.submit");
  });

  /* ---------------- Inicio ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    fillDisciplinas();
    fillGrupos();
    renderSummary();

    // Si el plazo ya ha pasado, se cierra el formulario (el servidor también lo rechaza)
    var banner = document.getElementById("renewal-banner");
    var deadline = banner ? new Date(banner.getAttribute("data-deadline")) : null;
    if (deadline && !isNaN(deadline.getTime()) && Date.now() > deadline.getTime()) showClosed();

    // Preselección desde el enlace: renovacion.html?d=tenis
    var pre = new URLSearchParams(location.search).get("d");
    if (pre && CAT[pre]) { el.disciplina.value = pre; fillGrupos(); renderSummary(); }
  });
})();
