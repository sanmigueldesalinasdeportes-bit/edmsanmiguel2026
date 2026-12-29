/* Aviso de renovación (cuenta atrás) y botones «Copiar». Se usa en la web y en el formulario. */
(function () {
  "use strict";

  var t = function (k, v) { return window.EDM ? window.EDM.t(k, v) : k; };

  /* Fecha (AAAA-MM-DD) en hora de Madrid, para contar días naturales sin errores de zona horaria */
  function madridYMD(d) {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit"
    }).format(d);
  }
  function ymdToUTC(s) {
    var p = s.split("-");
    return Date.UTC(+p[0], +p[1] - 1, +p[2]);
  }

  /* ---------------- Aviso superior ---------------- */
  function updateBanner() {
    var banner = document.getElementById("renewal-banner");
    if (!banner) return;
    var deadline = new Date(banner.getAttribute("data-deadline"));
    if (isNaN(deadline.getTime())) return;

    var now = new Date();
    var closed = now.getTime() > deadline.getTime();

    banner.classList.toggle("is-closed", closed);
    banner.querySelectorAll(".ban-open").forEach(function (el) { el.hidden = closed; });
    banner.querySelectorAll(".ban-closed").forEach(function (el) { el.hidden = !closed; });

    var counter = banner.querySelector("[data-countdown]");
    if (counter && !closed) {
      var days = Math.round((ymdToUTC(madridYMD(deadline)) - ymdToUTC(madridYMD(now))) / 86400000);
      counter.textContent =
        days <= 0 ? t("ban.left_0") : days === 1 ? t("ban.left_1") : t("ban.left_n", { n: days });
    }
  }

  /* ---------------- Botones «Copiar» ---------------- */
  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-copy]");
    if (!btn) return;
    var value = btn.getAttribute("data-copy");
    if (btn.hasAttribute("data-copy-from")) {
      var src = document.getElementById(btn.getAttribute("data-copy-from"));
      value = src ? src.getAttribute("data-value") || "" : "";
    }
    if (!value) return;
    copyText(value).then(function (ok) {
      if (!ok) return;
      btn.classList.add("is-copied");
      btn.textContent = t("ren.bank.copied");
      clearTimeout(btn._t);
      btn._t = setTimeout(function () {
        btn.classList.remove("is-copied");
        btn.textContent = t("ren.bank.copy");
      }, 1800);
    });
  });

  document.addEventListener("DOMContentLoaded", updateBanner);
  document.addEventListener("edm:lang", updateBanner);
  setInterval(updateBanner, 60 * 60 * 1000); // por si la pestaña queda abierta varios días
})();
