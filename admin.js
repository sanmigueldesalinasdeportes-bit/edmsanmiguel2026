/* Panel de administración de renovaciones (solo español). */
(function () {
  "use strict";

  var TOKEN_KEY = "edm-admin-token";
  var token = "";
  try { token = sessionStorage.getItem(TOKEN_KEY) || ""; } catch (e) { token = ""; }

  var rows = [];
  var DISC = {
    tenis: { n: "Tenis", c: "#2F6E45" },
    padel: { n: "Pádel", c: "#2A5C8A" },
    atletismo: { n: "Atletismo", c: "#D9782E" },
    patinaje: { n: "Patinaje", c: "#C98F1E" },
    danza: { n: "Arte y Danza", c: "#7C2340" }
  };

  var $ = function (id) { return document.getElementById(id); };
  var loginView = $("login-view"), appView = $("app-view"), topActions = $("top-actions");

  /* ---------------- Utilidades ---------------- */
  function h(tag, props, children) {
    var n = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      if (k === "class") n.className = props[k];
      else if (k === "text") n.textContent = props[k];
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), props[k]);
      else n.setAttribute(k, props[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }

  var eur = function (n) {
    return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(n);
  };
  var fmtDate = function (iso) {
    return new Date(iso).toLocaleString("es-ES", { timeZone: "Europe/Madrid", dateStyle: "short", timeStyle: "short" });
  };
  var norm = function (s) {
    return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  };

  async function api(path, opts) {
    opts = opts || {};
    opts.headers = Object.assign({ Authorization: "Bearer " + token }, opts.headers || {});
    var res = await fetch("/api/admin/" + path, opts);
    if (res.status === 401 && path !== "login") { logout("La sesión ha caducado. Vuelve a entrar."); throw new Error("401"); }
    return res;
  }

  /* ---------------- Sesión ---------------- */
  function showLogin(msg) {
    appView.hidden = true;
    topActions.hidden = true;
    loginView.hidden = false;
    $("login-msg").textContent = msg || "";
    $("password").value = "";
  }

  function logout(msg) {
    token = "";
    try { sessionStorage.removeItem(TOKEN_KEY); } catch (e) { /* nada */ }
    showLogin(msg);
  }

  $("login-form").addEventListener("submit", async function (e) {
    e.preventDefault();
    var btn = $("btn-login");
    btn.disabled = true;
    $("login-msg").textContent = "";
    try {
      var res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: $("password").value })
      });
      var data = await res.json().catch(function () { return {}; });
      if (res.ok && data.token) {
        token = data.token;
        try { sessionStorage.setItem(TOKEN_KEY, token); } catch (e2) { /* nada */ }
        await load();
      } else if (res.status === 503) {
        $("login-msg").textContent = "El acceso aún no está configurado: falta crear la variable ADMIN_PASSWORD en Netlify.";
      } else if (res.status === 429) {
        $("login-msg").textContent = "Demasiados intentos. Espera unos minutos e inténtalo de nuevo.";
      } else if (res.status === 401) {
        $("login-msg").textContent = "Contraseña incorrecta.";
      } else {
        $("login-msg").textContent = "No se pudo conectar con el servidor. Comprueba que la web está desplegada con funciones (ver instrucciones).";
      }
    } catch (err) {
      $("login-msg").textContent = "No se pudo conectar con el servidor.";
    }
    btn.disabled = false;
  });

  $("btn-logout").addEventListener("click", function () { logout(""); });
  $("btn-refresh").addEventListener("click", function () { load(); });

  /* ---------------- Carga y pintado ---------------- */
  async function load() {
    var res = await api("list");
    if (!res.ok) { showLogin("No se pudieron cargar los datos."); return; }
    var data = await res.json();
    rows = data.rows || [];
    $("deadline-chip").innerHTML = "";
    var d = new Date(data.deadline);
    $("deadline-chip").appendChild(document.createTextNode("Fecha límite de confirmación: "));
    $("deadline-chip").appendChild(h("b", { text: d.toLocaleDateString("es-ES", { timeZone: "Europe/Madrid", day: "numeric", month: "long", year: "numeric" }) }));
    if (Date.now() > d.getTime()) $("deadline-chip").appendChild(document.createTextNode(" · plazo cerrado"));

    loginView.hidden = true;
    appView.hidden = false;
    topActions.hidden = false;
    render();
  }

  function dupKey(r) { return norm(r.alumnoNombre + " " + r.alumnoApellidos) + "|" + r.disciplinaId; }

  function filtered() {
    var d = $("f-disc").value, s = $("f-estado").value, q = norm($("f-q").value);
    return rows.filter(function (r) {
      if (d && r.disciplinaId !== d) return false;
      if (s && r.estado !== s) return false;
      if (q) {
        var hay = norm([r.ref, r.alumnoNombre, r.alumnoApellidos, r.tutor, r.telefono, r.email, r.grupo].join(" "));
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function render() {
    // Estadísticas (sobre todo lo recibido, sin filtros)
    var ok = rows.filter(function (r) { return r.estado === "verificado"; }).length;
    $("st-total").textContent = rows.length;
    $("st-ok").textContent = ok;
    $("st-pend").textContent = rows.length - ok;
    $("st-eur").textContent = eur(rows.reduce(function (a, r) { return a + (r.importe || 0); }, 0));

    var strip = $("disc-strip");
    strip.innerHTML = "";
    Object.keys(DISC).forEach(function (id) {
      var n = rows.filter(function (r) { return r.disciplinaId === id; }).length;
      var chip = h("span", { class: "disc-chip" }, [DISC[id].n, h("b", { text: String(n) })]);
      chip.style.setProperty("--c", DISC[id].c);
      strip.appendChild(chip);
    });

    var counts = {};
    rows.forEach(function (r) { counts[dupKey(r)] = (counts[dupKey(r)] || 0) + 1; });

    var list = filtered();
    $("result-count").textContent = list.length + " de " + rows.length + " mostradas";

    var tb = $("tbody");
    tb.innerHTML = "";
    if (!list.length) {
      tb.appendChild(h("tr", {}, [h("td", { class: "empty", colspan: "8", text: rows.length ? "Ninguna renovación coincide con los filtros." : "Todavía no se ha recibido ninguna renovación." })]));
      return;
    }

    list.forEach(function (r) {
      var verificado = r.estado === "verificado";
      var tdAlumno = h("td", {}, [
        h("strong", { text: r.alumnoApellidos + ", " + r.alumnoNombre }),
        counts[dupKey(r)] > 1 ? h("span", { class: "badge badge-dup", text: "Duplicado" }) : null
      ]);

      var tdDisc = h("td", {}, [
        h("strong", { text: r.disciplina }),
        h("span", { class: "sub", text: r.grupo })
      ]);

      var tdImporte = h("td", { class: "num" }, [
        eur(r.importe),
        h("span", { class: "sub", text: r.tarifa === "bonificada" ? "Bonificada" : "General" })
      ]);

      var tdContacto = h("td", {}, [
        r.tutor,
        h("span", { class: "sub" }, [h("a", { href: "tel:" + r.telefono, text: r.telefono })]),
        h("span", { class: "sub" }, [h("a", { href: "mailto:" + r.email, text: r.email })]),
        r.observaciones ? h("span", { class: "sub", text: "Obs.: " + r.observaciones }) : null
      ]);

      var tdFile = h("td", {}, [
        h("button", { type: "button", class: "mini-btn", text: "Ver justificante", onclick: function () { viewFile(r); } })
      ]);

      var tdEstado = h("td", {}, [
        h("span", { class: "badge " + (verificado ? "badge-ok" : "badge-pend"), text: verificado ? "Verificado" : "Pendiente" })
      ]);

      var tdAcc = h("td", {}, [
        h("div", { class: "row-actions" }, [
          h("button", {
            type: "button",
            class: "mini-btn " + (verificado ? "" : "good"),
            text: verificado ? "Desmarcar" : "Marcar verificado",
            onclick: function () { setEstado(r, verificado ? "pendiente" : "verificado"); }
          }),
          h("button", { type: "button", class: "mini-btn danger", text: "Eliminar", onclick: function () { remove(r); } })
        ])
      ]);

      tb.appendChild(h("tr", {}, [
        h("td", {}, [h("span", { class: "ref", text: r.ref }), h("span", { class: "sub", text: fmtDate(r.createdAt) })]),
        tdAlumno, tdDisc, tdImporte, tdContacto, tdFile, tdEstado, tdAcc
      ]));
    });
  }

  ["f-disc", "f-estado"].forEach(function (id) { $(id).addEventListener("change", render); });
  $("f-q").addEventListener("input", render);

  /* ---------------- Acciones ---------------- */
  async function setEstado(r, estado) {
    var res = await api("estado", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ref: r.ref, estado: estado })
    });
    if (res.ok) { r.estado = estado; render(); }
    else alert("No se pudo actualizar el estado.");
  }

  async function remove(r) {
    var ok = confirm(
      "¿Eliminar la renovación " + r.ref + " de " + r.alumnoNombre + " " + r.alumnoApellidos +
      " y su justificante?\n\nEsta acción no se puede deshacer."
    );
    if (!ok) return;
    var res = await api("item/" + encodeURIComponent(r.ref), { method: "DELETE" });
    if (res.ok) { rows = rows.filter(function (x) { return x.ref !== r.ref; }); render(); }
    else alert("No se pudo eliminar.");
  }

  /* Exportar CSV con los filtros activos */
  $("btn-csv").addEventListener("click", async function () {
    var qs = new URLSearchParams();
    if ($("f-disc").value) qs.set("disciplina", $("f-disc").value);
    if ($("f-estado").value) qs.set("estado", $("f-estado").value);
    var res = await api("csv" + (qs.toString() ? "?" + qs.toString() : ""));
    if (!res.ok) { alert("No se pudo generar el CSV."); return; }
    var blob = await res.blob();
    var url = URL.createObjectURL(blob);
    var a = h("a", { href: url, download: "renovaciones-EDM-" + new Date().toISOString().slice(0, 10) + ".csv" });
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  });

  /* Visor de justificantes */
  var viewerUrl = null;
  async function viewFile(r) {
    var res = await api("file/" + encodeURIComponent(r.ref));
    if (!res.ok) { alert("No se pudo abrir el justificante."); return; }
    var blob = await res.blob();
    if (viewerUrl) URL.revokeObjectURL(viewerUrl);
    viewerUrl = URL.createObjectURL(blob);

    $("viewer-title").textContent = r.ref + " · " + (r.justificante && r.justificante.nombre ? r.justificante.nombre : "justificante");
    var dl = $("viewer-download");
    dl.href = viewerUrl;
    dl.setAttribute("download", (r.justificante && r.justificante.nombre) || r.ref);

    var body = $("viewer-body");
    body.innerHTML = "";
    if (blob.type === "application/pdf") body.appendChild(h("iframe", { src: viewerUrl, title: "Justificante" }));
    else body.appendChild(h("img", { src: viewerUrl, alt: "Justificante de pago" }));
    $("viewer").hidden = false;
  }
  function closeViewer() { $("viewer").hidden = true; $("viewer-body").innerHTML = ""; }
  $("viewer-close").addEventListener("click", closeViewer);
  $("viewer").addEventListener("click", function (e) { if (e.target === $("viewer")) closeViewer(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !$("viewer").hidden) closeViewer(); });

  /* ---------------- Inicio ---------------- */
  if (token) load().catch(function () { showLogin(""); });
  else showLogin("");
})();
