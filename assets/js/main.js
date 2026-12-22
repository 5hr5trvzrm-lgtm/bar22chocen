/* BAR 22 – skript webu. Obsah se bere ze složky data/ (tam se dělají úpravy). */
(function () {
  "use strict";
  var D = window.BAR22 || {};
  var N = D.nastaveni || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var kc = function (n) { return typeof n === "number" ? n.toLocaleString("cs-CZ").replace(/\u00a0/g, " ") + " Kč" : esc(n); };
  var ukazChybejici = N.zobrazitChybejici !== false;
  var ukazCeny = N.zobrazitCeny === true;
  if (!ukazCeny) document.documentElement.classList.add("bez-cen");
  var redukce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Kontakty ---------- */
  var telHref = "tel:" + String(N.telefon || "").replace(/[^\d+]/g, "");
  $$("[data-tel]").forEach(function (a) {
    if (!N.telefon) return;
    a.href = telHref;
    if (!a.querySelector("svg")) a.textContent = N.telefon;
  });
  $$("[data-tel-cta]").forEach(function (a) { if (N.telefon) a.href = telHref; });
  $$("[data-ig-cta]").forEach(function (a) { if (N.instagram) a.href = N.instagram; });
  $$("[data-ig]").forEach(function (a) { if (N.instagram) { a.href = N.instagram; a.textContent = N.instagramJmeno || "Instagram"; } });
  $$("[data-fb]").forEach(function (a) { if (N.facebook) a.href = N.facebook; });
  if ($("[data-ulice]") && N.ulice) $("[data-ulice]").textContent = N.ulice;
  if ($("[data-mesto]") && N.mesto) $("[data-mesto]").textContent = (N.psc ? N.psc + " " : "") + N.mesto;
  if (N.mapaDotaz) {
    var q = encodeURIComponent(N.mapaDotaz);
    $$("[data-navigovat]").forEach(function (a) { a.href = "https://www.google.com/maps/dir/?api=1&destination=" + q; });
    $$("[data-mapycz]").forEach(function (a) { a.href = "https://mapy.cz/zakladni?q=" + q; });
  }
  var emailEl = $("[data-email]");
  if (emailEl) {
    if (N.email) emailEl.innerHTML = '<a href="mailto:' + esc(N.email) + '">' + esc(N.email) + "</a>";
    else if (ukazChybejici) emailEl.innerHTML = '<span class="doplnit-text">Doplnit e-mail</span>';
    else $("[data-email-radek]").remove();
  }
  var prov = $("[data-provozovatel]");
  if (prov) {
    var t = [N.provozovatel, N.ico ? "IČO " + N.ico : ""].filter(Boolean).join(", ");
    if (t) prov.textContent = "Provozovatel: " + t;
    else if (ukazChybejici) prov.innerHTML = '<span class="doplnit-text">Doplnit provozovatele a IČO</span>';
    else prov.remove();
  }
  var rok = $("[data-rok]"); if (rok) rok.textContent = new Date().getFullYear();

  /* ---------- Otevírací doba a stav „teď otevřeno“ ---------- */
  var DNY = ["ne", "po", "ut", "st", "ct", "pa", "so"];
  var NAZVY = { po: "Pondělí", ut: "Úterý", st: "Středa", ct: "Čtvrtek", pa: "Pátek", so: "Sobota", ne: "Neděle" };
  var H = N.hodiny || {};
  var min = function (s) { var p = String(s).split(":"); return (+p[0]) * 60 + (+p[1] || 0); };
  function interval(den) {
    var h = H[den]; if (!h) return null;
    var o = min(h[0]), c = min(h[1]); if (c <= o) c += 1440; return [o, c];
  }
  function stav() {
    var now = new Date(), d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
    var dnes = interval(DNY[d]), vcera = interval(DNY[(d + 6) % 7]);
    if (vcera && vcera[1] > 1440 && m < vcera[1] - 1440) return { o: true, txt: "Teď otevřeno, do " + H[DNY[(d + 6) % 7]][1] };
    if (dnes && m >= dnes[0] && m < dnes[1]) return { o: true, txt: "Teď otevřeno, do " + H[DNY[d]][1] };
    if (dnes && m < dnes[0]) return { o: false, txt: "Dnes otevíráme v " + H[DNY[d]][0] };
    for (var i = 1; i <= 7; i++) {
      var dd = DNY[(d + i) % 7];
      if (H[dd]) return { o: false, txt: "Zavřeno, otevíráme " + (i === 1 ? "zítra" : NAZVY[dd].toLowerCase()) + " v " + H[dd][0] };
    }
    return null;
  }
  function vykresliStav() {
    var s = stav(); var el = $("[data-stav]");
    if (!el || !s) return;
    el.textContent = s.txt;
    el.style.setProperty("--stav", s.o ? "#2fbf71" : "#f2b134");
  }
  vykresliStav(); setInterval(vykresliStav, 60000);
  var hl = $("[data-hodiny]");
  if (hl) {
    var dnesKod = DNY[new Date().getDay()];
    hl.innerHTML = ["po", "ut", "st", "ct", "pa", "so", "ne"].map(function (k) {
      var h = H[k];
      return '<li class="' + (k === dnesKod ? "dnes" : "") + '"><span>' + NAZVY[k] + "</span><span>" +
        (h ? esc(h[0]) + " – " + esc(h[1]) : "zavřeno") + "</span></li>";
    }).join("");
  }
  if ($("[data-hodiny-poznamka]")) $("[data-hodiny-poznamka]").textContent = N.hodinyPoznamka || "";

  /* ---------- Hlavička a menu ---------- */
  var hlava = $("#hlava"), burger = $("#burger"), menu = $("#menu");
  var scroll = function () { hlava.classList.toggle("je-pevna", window.scrollY > 30); };
  scroll(); addEventListener("scroll", scroll, { passive: true });
  function menuOtevri(o) {
    burger.setAttribute("aria-expanded", o); menu.classList.toggle("je-otevrene", o);
    burger.setAttribute("aria-label", o ? "Zavřít menu" : "Otevřít menu");
  }
  burger.addEventListener("click", function () { menuOtevri(burger.getAttribute("aria-expanded") !== "true"); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { menuOtevri(false); }); });
  addEventListener("keydown", function (e) { if (e.key === "Escape") menuOtevri(false); });
  if ("IntersectionObserver" in window) {
    var odkazy = $$('.menu a[href^="#"]');
    var sledSekce = new IntersectionObserver(function (zaznamy) {
      zaznamy.forEach(function (z) {
        if (!z.isIntersecting) return;
        odkazy.forEach(function (a) { a.classList.toggle("je-aktivni", a.getAttribute("href") === "#" + z.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { sledSekce.observe(s); });
  }

  /* ---------- Nápojový lístek ---------- */
  var NP = D.napoje || { kategorie: [] };
  var pocet = 0;
  NP.kategorie.forEach(function (k) {
    if (["koktejly", "spritz"].indexOf(k.id) > -1) k.skupiny.forEach(function (s) { pocet += s.polozky.length; });
    if (k.id === "nealko") pocet += (k.skupiny[0] || { polozky: [] }).polozky.length;
  });
  if (pocet && $("[data-pocet-drinku]")) $("[data-pocet-drinku]").textContent = Math.floor(pocet / 10) * 10 + "+";
  if ($("[data-napoje-poznamka]")) $("[data-napoje-poznamka]").textContent = (NP.poznamka || "") + (ukazCeny && NP.aktualizovano ? " Ceny platné k: " + NP.aktualizovano + "." : "");

  function polozkaHTML(p, skup, hledano) {
    var zv = function (t) {
      t = esc(t);
      if (!hledano) return t;
      var i = t.toLowerCase().indexOf(esc(hledano).toLowerCase());
      return i < 0 ? t : t.slice(0, i) + '<mark class="mark">' + t.slice(i, i + hledano.length) + "</mark>" + t.slice(i + hledano.length);
    };
    var nazev = '<span class="polozka__nazev">' + zv(p.nazev) + (p.objem ? "<em>" + esc(p.objem) + "</em>" : "") + (p.zvyraznit ? '<span class="stitek">Tip</span>' : "") + "</span>";
    var popis = p.popis ? '<span class="polozka__popis">' + zv(p.popis) + "</span>" : "";
    if (!ukazCeny) return '<li class="polozka">' + nazev + popis + "</li>";
    if (p.ceny) {
      return '<li class="polozka polozka--ceny">' + nazev + p.ceny.map(function (c) { return '<span class="cena">' + kc(c) + "</span>"; }).join("") + popis + "</li>";
    }
    return '<li class="polozka">' + nazev + '<span class="cena">' + kc(p.cena) + "</span>" + popis + "</li>";
  }
  function skupinaHTML(s, polozky, hledano) {
    var hl = ukazCeny && s.velikosti ? '<div class="velikosti"><span></span>' + s.velikosti.map(function (v) { return "<span>" + esc(v) + "</span>"; }).join("") + "</div>" : "";
    return '<div class="skupina"><h4>' + esc(s.nazev) + "</h4>" + (s.poznamka ? '<p class="skupina__pozn">' + esc(s.poznamka) + "</p>" : "") + hl +
      '<ul class="polozky">' + polozky.map(function (p) { return polozkaHTML(p, s, hledano); }).join("") + "</ul></div>";
  }
  var obsah = $("#listek"), zalozky = $("[data-zalozky]"), hledat = $("#hledat");
  var vybrana = 0;
  try { var ul = sessionStorage.getItem("bar22-kat"); if (ul !== null && NP.kategorie[+ul]) vybrana = +ul; } catch (e) {}
  function vykresliZalozky() {
    zalozky.innerHTML = NP.kategorie.map(function (k, i) {
      return '<button type="button" role="tab" id="tab-' + esc(k.id) + '" aria-selected="' + (i === vybrana && !hledat.value) + '" data-i="' + i + '">' + esc(k.nazev) + "</button>";
    }).join("");
  }
  function vykresliKategorii() {
    var k = NP.kategorie[vybrana]; if (!k) return;
    obsah.setAttribute("aria-labelledby", "tab-" + k.id);
    obsah.innerHTML = '<div class="kat__hlava"><h3>' + esc(k.nazev) + "</h3><p>" + esc(k.popis || "") + '</p></div><div class="' + (k.foto ? "kat__telo" : "") + '"><div class="skupiny">' +
      k.skupiny.map(function (s) { return skupinaHTML(s, s.polozky); }).join("") + "</div>" +
      (k.foto ? '<figure class="kat__foto"><img src="' + esc(k.foto) + '" alt="' + esc(k.fotoPopis || k.nazev) + '" width="640" height="853"></figure>' : "") + "</div>";
  }
  function vykresliHledani(q) {
    var ql = q.toLowerCase(), skupiny = [];
    NP.kategorie.forEach(function (k) {
      k.skupiny.forEach(function (s) {
        var f = s.polozky.filter(function (p) { return (p.nazev + " " + (p.popis || "")).toLowerCase().indexOf(ql) > -1; });
        if (f.length) skupiny.push(skupinaHTML({ nazev: k.nazev + ", " + s.nazev, velikosti: s.velikosti, poznamka: s.poznamka }, f, q));
      });
    });
    obsah.innerHTML = '<div class="kat__hlava"><h3>Hledáš „' + esc(q) + '“</h3><p>' + (skupiny.length ? "Nalezeno v lístku:" : "") + "</p></div>" +
      (skupiny.length ? '<div class="skupiny">' + skupiny.join("") + "</div>" : '<p class="nic">Nic takového v lístku nemáme. Zkus jiné slovo nebo se zeptej na baru.</p>');
  }
  if (obsah && NP.kategorie.length) {
    vykresliZalozky(); vykresliKategorii();
    zalozky.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      vybrana = +b.dataset.i; hledat.value = "";
      try { sessionStorage.setItem("bar22-kat", vybrana); } catch (er) {}
      vykresliZalozky(); vykresliKategorii();
      var rect = $(".listek").getBoundingClientRect();
      if (rect.top < 0) $(".listek").scrollIntoView({ behavior: redukce ? "auto" : "smooth", block: "start" });
    });
    zalozky.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var n = NP.kategorie.length; vybrana = (vybrana + (e.key === "ArrowRight" ? 1 : n - 1)) % n;
      vykresliZalozky(); vykresliKategorii(); $('[data-i="' + vybrana + '"]', zalozky).focus();
      $('[data-i="' + vybrana + '"]', zalozky).scrollIntoView({ inline: "center", block: "nearest" });
    });
    hledat.addEventListener("input", function () {
      var q = hledat.value.trim();
      if (q.length >= 2) { vykresliZalozky(); vykresliHledani(q); }
      else { vykresliZalozky(); vykresliKategorii(); }
    });
  }

  /* ---------- Jídlo ---------- */
  var J = D.jidlo || { skupiny: [] };
  if ($("[data-jidlo-uvod]")) $("[data-jidlo-uvod]").textContent = J.uvod || "";
  if ($("[data-jidlo]")) {
    $("[data-jidlo]").innerHTML = J.skupiny.map(function (s) { return skupinaHTML(s, s.polozky); }).join("");
  }
  var jf = $("[data-jidlo-fotky]");
  if (jf) {
    var fotky = [];
    (J.fotky || []).forEach(function (f) { fotky.push({ foto: f.foto, nazev: f.popis }); });
    J.skupiny.forEach(function (s) { s.polozky.forEach(function (p) { if (p.foto) fotky.push(p); }); });
    var html = fotky.slice(0, 3).map(function (p) {
      return '<figure><img src="' + esc(p.foto) + '" alt="' + esc(p.nazev) + '" loading="lazy"><figcaption>' + esc(p.nazev) + "</figcaption></figure>";
    }).join("");
    if (!fotky.length && ukazChybejici && J.fotkyChybi) html += '<div class="doplnit">Místo pro fotku jídla<br>(např. nachos se sýrovou omáčkou)</div>';
    jf.insertAdjacentHTML("beforeend", html);
  }

  /* ---------- Akce ---------- */
  var A = D.akce || {};
  var MES = ["led", "úno", "bře", "dub", "kvě", "čvn", "čvc", "srp", "zář", "říj", "lis", "pro"];
  var pl = $("[data-planovane]");
  if (pl) {
    var dnesStr = new Date(); dnesStr.setHours(0, 0, 0, 0);
    var budouci = (A.planovane || []).filter(function (a) {
      var d = new Date(a.datum + "T00:00:00"); return !isNaN(d) && d >= dnesStr;
    }).sort(function (a, b) { return a.datum < b.datum ? -1 : 1; });
    if (budouci.length) {
      pl.innerHTML = "<h3>Nejbližší akce</h3>" + budouci.map(function (a) {
        var d = new Date(a.datum + "T00:00:00");
        return '<article class="termin"><div class="termin__datum"><strong>' + d.getDate() + "</strong><span>" + MES[d.getMonth()] + "</span></div><div>" +
          '<span class="termin__typ">' + esc(a.typ || "Akce") + (a.cas ? ", " + esc(a.cas) : "") + "</span><h3>" + esc(a.nazev) + "</h3><p>" + esc(a.popis || "") + "</p></div>" +
          (a.odkaz ? '<a class="btn btn--ghost" href="' + esc(a.odkaz) + '" rel="noopener">Podrobnosti</a>' : "") + "</article>";
      }).join("");
    } else {
      pl.innerHTML = '<div class="planovane__prazdne"><p>' + esc(A.zadnaAkce || "") + '</p><div class="tlacitka" style="margin:0">' +
        '<a class="btn btn--red" href="' + esc(N.instagram) + '" rel="noopener">Instagram</a>' +
        '<a class="btn btn--ghost" href="' + esc(N.facebook) + '" rel="noopener">Facebook</a></div></div>';
    }
  }
  var pr = $("[data-pravidelne]");
  if (pr) {
    pr.innerHTML = (A.pravidelne || []).map(function (k) {
      return '<article class="karta">' + (k.foto ? '<img src="' + esc(k.foto) + '" alt="" loading="lazy">' : "") +
        "<h3>" + esc(k.nazev) + "</h3><p>" + esc(k.text) + "</p>" +
        (k.tlacitko ? '<a class="btn btn--red" href="' + (k.odkaz ? esc(k.odkaz) : telHref) + '">' + esc(k.tlacitko) + "</a>" : "") + "</article>";
    }).join("");
  }
  var pb = $("[data-probehle]");
  if (pb) {
    pb.innerHTML = (A.probehle || []).map(function (f) {
      return '<figure><img src="' + esc(f.foto) + '" alt="' + esc(f.popis) + '" loading="lazy"><figcaption>' + esc(f.popis) + "</figcaption></figure>";
    }).join("");
    pb.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") pb.scrollBy({ left: 280, behavior: "smooth" });
      if (e.key === "ArrowLeft") pb.scrollBy({ left: -280, behavior: "smooth" });
    });
  }

  /* ---------- Galerie a lightbox ---------- */
  var G = D.galerie || { fotky: [], kategorie: [] };
  var gal = $("[data-galerie]"), filtry = $("[data-filtry]"), filtr = "vse", vidim = [], vsechny = false, PRVNICH = 12, dalsi = $("[data-galerie-dalsi]");
  function vykresliGalerii() {
    vidim = G.fotky.filter(function (f) { return filtr === "vse" || f.kategorie === filtr; });
    var kusy = vsechny || filtr !== "vse" ? vidim : vidim.slice(0, PRVNICH);
    if (dalsi) dalsi.hidden = kusy.length === vidim.length;
    gal.innerHTML = kusy.map(function (f, i) {
      return '<button type="button" data-i="' + i + '" data-popis="' + esc(f.popis) + '" aria-label="Zvětšit: ' + esc(f.popis) + '"><img src="' + esc(f.nahled || f.foto) + '" alt="' + esc(f.popis) + '" loading="lazy"></button>';
    }).join("");
  }
  if (gal) {
    filtry.innerHTML = G.kategorie.map(function (k) {
      return '<button type="button" data-k="' + esc(k.id) + '" aria-pressed="' + (k.id === filtr) + '">' + esc(k.nazev) + "</button>";
    }).join("");
    filtry.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      filtr = b.dataset.k;
      $$("button", filtry).forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      vykresliGalerii();
    });
    vykresliGalerii();
    if (dalsi) dalsi.addEventListener("click", function () {
      vsechny = true; vykresliGalerii();
      var b = $('[data-i="' + PRVNICH + '"]', gal); if (b) b.focus({ preventScroll: true });
    });
    var lb = $("#lightbox"), lbImg = $("img", lb), lbCap = $("figcaption", lb), lbI = 0, predtim = null;
    var ukaz = function (i) {
      lbI = (i + vidim.length) % vidim.length;
      lbImg.src = vidim[lbI].foto; lbImg.alt = vidim[lbI].popis; lbCap.textContent = vidim[lbI].popis + " (" + (lbI + 1) + " z " + vidim.length + ")";
    };
    var otevri = function (i) { predtim = document.activeElement; lb.hidden = false; document.body.style.overflow = "hidden"; ukaz(i); $(".lightbox__zavrit").focus(); };
    var zavri = function () { lb.hidden = true; document.body.style.overflow = ""; if (predtim) predtim.focus(); };
    gal.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) otevri(+b.dataset.i); });
    $(".lightbox__zavrit").addEventListener("click", zavri);
    $(".lightbox__sipka--l").addEventListener("click", function () { ukaz(lbI - 1); });
    $(".lightbox__sipka--p").addEventListener("click", function () { ukaz(lbI + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) zavri(); });
    addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") zavri();
      if (e.key === "ArrowLeft") ukaz(lbI - 1);
      if (e.key === "ArrowRight") ukaz(lbI + 1);
      if (e.key === "Tab") { var f = $$("button", lb); var i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); }
    });
    var sx = null;
    lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (sx === null) return; var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) ukaz(lbI + (dx < 0 ? 1 : -1)); sx = null;
    });
  }

  /* ---------- Videa: hrají jen když jsou vidět ---------- */
  var setri = navigator.connection && navigator.connection.saveData;
  var smycky = $$("[data-hero-video], [data-reel], [data-smycka]");
  if (!redukce && !setri && "IntersectionObserver" in window) {
    var sledVideo = new IntersectionObserver(function (zaznamy) {
      zaznamy.forEach(function (z) {
        var v = z.target;
        if (getComputedStyle(v).display === "none" || (v.parentElement && getComputedStyle(v.parentElement).display === "none")) return;
        if (z.isIntersecting) { if (v.preload === "none") { v.preload = "auto"; v.load(); } var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else v.pause();
      });
    }, { threshold: 0.2 });
    smycky.forEach(function (v) { sledVideo.observe(v); });
  }
})();
