/* Livräddaren – app. Korten är DOM, kedjan är en lista. Rösten är förinspelade mp3-filer. */
(function () {
  "use strict";
  const D = window.LIV;
  const $ = (id) => document.getElementById(id);
  const el = {
    start: $("start"), spela: $("spela"), slut: $("slut"), niva: $("niva"),
    hud: $("hud"), fraga: $("fraga"), amne: $("amne"), kedja: $("kedja"), hylla: $("hylla"),
    forklaring: $("forklaring"), nasta: $("nasta"), prickar: $("hudprickar"),
    stjarnor: $("stjarnrad"), ljud: $("ljudknapp"), slutstjarnor: $("slutstjarnor"),
    slutrad: $("slutrad"), slutrubrik: $("slutrubrik"), nivaRad: $("nivarad"),
    nivaRubrik: $("nivarubrik")
  };

  const S = {
    niva: 0, idx: 0, stjarnor: 0, nivaStart: 0, fel: 0, ljud: true,
    uppgifter: [], steg: 0, kort: [], last: false, nastaNiva: 0
  };

  /* Dubbeltryck: ett andra tryck inom 450 ms efter ett godkänt tryck, eller efter att skärmen
     bytts, räknas inte. Ett fel kort som redan är markerat räknas inte igen. */
  let sparrTill = 0;
  function sparr(ms) { sparrTill = Date.now() + (ms || 450); }
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest("button");
    if (!b || b.id === "ljudknapp") return;
    if (Date.now() < sparrTill || b.classList.contains("fel")) {
      e.stopImmediatePropagation(); e.preventDefault(); return;
    }
    sparr();
  }, true);

  /* ---------------- röst ---------------- */
  function säg(text) {
    if (!S.ljud || !text) return;
    if (typeof window.__rost === "function") {
      if (!window.__rost(text)) console.warn("saknar mp3:", text);
    } else {
      console.warn("saknar mp3:", text);
    }
  }
  /* Rulla spelvyn så att knappen syns. Bara spelvyn – scrollIntoView skulle också flytta sidan
     (body har overflow:hidden) och lägga text i Kotten-hörnet. */
  function visaIRutan(knapp) {
    const r = knapp.getBoundingClientRect(), ruta = el.spela.getBoundingClientRect();
    if (r.bottom > ruta.bottom) el.spela.scrollTop += r.bottom - ruta.bottom + 12;
  }
  function tyst() { if (typeof window.__rostStopp === "function") window.__rostStopp(); }

  /* ---------------- små ljud (WebAudio, inga filer) ---------------- */
  let ak = null;
  function blip(frekvens, langd) {
    if (!S.ljud) return;
    try {
      ak = ak || new (window.AudioContext || window.webkitAudioContext)();
      const o = ak.createOscillator(), g = ak.createGain();
      o.type = "triangle"; o.frequency.value = frekvens;
      g.gain.value = 0.06;
      o.connect(g); g.connect(ak.destination);
      o.start();
      g.gain.exponentialRampToValueAtTime(0.0001, ak.currentTime + (langd || 0.12));
      o.stop(ak.currentTime + (langd || 0.12) + 0.02);
    } catch (e) { /* ljud är inte ett krav */ }
  }

  /* ---------------- Kotten ---------------- */
  function kotten(uttryck) {
    /* Åk 7–9: no Kotten figure (skolappar's guide); only the site's home button in the corner. */
    return '';
  }

  /* ---------------- spel ---------------- */
  function uppgifterINiva(n) { return D.UPPGIFTER.filter((u) => u.niva === n); }

  function startaNiva(n) {
    S.niva = n; S.idx = 0; S.nivaStart = S.stjarnor;
    S.uppgifter = uppgifterINiva(n);
    el.niva.hidden = true; el.slut.hidden = true; el.start.hidden = true;
    el.hud.hidden = false; el.spela.hidden = false;
    if (window.skolappar && window.skolappar.event) window.skolappar.event("level", n + 1);
    tyst();
    säg(D.NIVAER[n].intro);
    visaUppgift();
  }

  function blanda(a) {
    const b = a.slice();
    for (let i = b.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = b[i]; b[i] = b[j]; b[j] = t;
    }
    return b;
  }

  function visaUppgift() {
    const u = S.uppgifter[S.idx];
    S.steg = 0; S.fel = 0; S.last = false;
    el.fraga.textContent = u.fraga;
    el.amne.textContent = u.amne + " · " + u.steg.length + " steg";
    el.forklaring.hidden = true; el.forklaring.textContent = "";
    el.nasta.hidden = true;
    el.hylla.hidden = false;
    S.kort = blanda(u.steg.map((text, i) => ({ text, ratt: i })));
    ritaKedja(); ritaHylla(); ritaPrickar();
    el.spela.scrollTop = 0;
    sparr();
    säg(u.fraga);
    if (window.skolappar && window.skolappar.event) window.skolappar.event("round_start");
  }

  function ritaKedja() {
    const u = S.uppgifter[S.idx];
    el.kedja.innerHTML = "";
    u.steg.forEach((text, i) => {
      const li = document.createElement("li");
      li.className = "steg" + (i < S.steg ? " fylld" : "") + (i === S.steg ? " nu" : "");
      const nr = document.createElement("span");
      nr.className = "nr"; nr.textContent = i + 1;
      const tx = document.createElement("span");
      tx.className = "tx";
      tx.textContent = i < S.steg ? text : "…";
      li.appendChild(nr); li.appendChild(tx);
      el.kedja.appendChild(li);
    });
  }

  function ritaHylla() {
    el.hylla.innerHTML = "";
    S.kort.forEach((k, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "stegkort" + (k.placerad ? " placerad" : "");
      b.textContent = k.text;
      b.setAttribute("aria-label", "Steg: " + k.text);
      b.disabled = !!k.placerad || S.last;
      b.addEventListener("click", () => valj(i, b));
      el.hylla.appendChild(b);
    });
  }

  function ritaPrickar() {
    el.prickar.innerHTML = "";
    S.uppgifter.forEach((_, i) => {
      const i2 = document.createElement("i");
      if (i < S.idx) i2.className = "klar";
      if (i === S.idx) i2.className = "nu";
      el.prickar.appendChild(i2);
    });
    el.stjarnor.textContent = "★ " + S.stjarnor;
  }

  function valj(i, knapp) {
    if (S.last) return;
    const k = S.kort[i];
    if (!k || k.placerad) return;
    if (k.ratt === S.steg) {
      k.placerad = true;
      S.steg++;
      knapp.classList.add("ratt");
      blip(660);
      ritaKedja();
      sparr(); /* kedjan växer och korten flyttar sig – ett tryck på väg räknas inte */
      setTimeout(ritaHylla, 180);
      if (S.steg === S.uppgifter[S.idx].steg.length) klartSteg();
    } else {
      S.fel++;
      knapp.classList.add("fel");
      sparr();
      blip(180, 0.18);
      setTimeout(() => knapp.classList.remove("fel"), 700);
      if (S.fel === 1) säg(D.FEL1);
      else {
        säg(D.FEL2);
        const rattKort = S.kort.findIndex((x) => x.ratt === S.steg && !x.placerad);
        const rattKnapp = el.hylla.children[rattKort];
        if (rattKnapp) rattKnapp.classList.add("puls");
      }
    }
  }

  function klartSteg() {
    const u = S.uppgifter[S.idx];
    S.last = true;
    if (S.fel === 0) S.stjarnor++;
    el.stjarnor.textContent = "★ " + S.stjarnor;
    el.forklaring.textContent = D.RATT + " " + u.forklaring;
    el.forklaring.hidden = false;
    el.nasta.hidden = false;
    /* korten är slut: hyllan ger plats åt förklaringen och Nästa */
    el.hylla.hidden = true;
    ritaHylla();
    sparr();
    visaIRutan(el.nasta);
    blip(880, 0.16);
    säg(D.RATT + " " + u.forklaring);
    if (window.skolappar && window.skolappar.event) {
      window.skolappar.event("round_done", Math.round(((S.idx + 1) / S.uppgifter.length) * 100));
    }
  }

  function nasta() {
    S.idx++;
    if (S.idx < S.uppgifter.length) { visaUppgift(); return; }
    tyst();
    if (S.niva < D.NIVAER.length - 1) {
      el.spela.hidden = true; el.hud.hidden = true;
      el.nivaRubrik.textContent = "Snyggt!";
      el.nivaRad.textContent = D.NIVA_KLAR;
      const antal = S.uppgifter.length, nivans = S.stjarnor - S.nivaStart;
      $("nivastjarnor").textContent = antal + " kedjor · " + nivans + " av " + antal + " stjärnor";
      $("kottenniva").innerHTML = kotten("hejar");
      el.niva.hidden = false;
      sparr();
      säg(D.NIVA_KLAR);
      S.nastaNiva = S.niva + 1;
    } else {
      el.spela.hidden = true; el.hud.hidden = true;
      el.slutstjarnor.textContent = "★ " + S.stjarnor + " av " + D.UPPGIFTER.length;
      el.slutrubrik.textContent = D.ALLA_KLARA;
      el.slutrad.textContent = D.SLUT_RAD;
      $("kottenslut").innerHTML = kotten("firar");
      el.slut.hidden = false;
      sparr();
      säg(D.ALLA_KLARA + " " + D.SLUT_RAD);
    }
  }

  function borja() {
    S.stjarnor = 0; S.niva = 0; S.nivaStart = 0;
    el.stjarnor.textContent = "★ 0";
    tyst();
    startaNiva(0);
  }

  /* ---------------- ljud och knappar ---------------- */
  function ljudLage() {
    el.ljud.textContent = S.ljud ? "🔊" : "🔇";
    el.ljud.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
  }
  el.ljud.addEventListener("click", () => {
    S.ljud = !S.ljud;
    ljudLage();
    if (!S.ljud) tyst();
    else säg(D.NIVAER[S.niva].intro);
    if (!S.ljud && window.skolappar && window.skolappar.event) window.skolappar.event("sound_off");
  });

  $("spelaknapp").addEventListener("click", borja);
  $("igenknapp").addEventListener("click", borja);
  $("fortsattknapp").addEventListener("click", () => startaNiva(S.nastaNiva));
  el.nasta.addEventListener("click", nasta);

  $("kottenstart").innerHTML = kotten("glad");
  ljudLage();

  /* dev/testkrok */
  window.__spel = {
    S, startaNiva, visaUppgift, nasta, klartSteg,
    valj: (i) => { const k = el.hylla.children[i]; if (k) valj(i, k); },
    rattIndex: () => S.kort.findIndex((x) => x.ratt === S.steg && !x.placerad),
    kotten
  };
})();
