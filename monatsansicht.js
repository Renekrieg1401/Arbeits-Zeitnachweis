// Mein Monat: liest nur die Eintraege des gewaehlten Monats aus den Feldern der App, speichert nichts.
(function () {
  const STIL = ":host{all:initial}\ndialog{border:0;padding:0;margin:0;width:100%;height:100%;max-width:none;max-height:none;color:#14202A;font-family:-apple-system,Arial,sans-serif;overflow:auto;\nbackground:radial-gradient(70% 40% at 0 0,rgba(23,162,176,.28),transparent 70%),radial-gradient(60% 40% at 100% 55%,rgba(14,110,122,.18),transparent 70%),#e9eef3}\n.blatt{max-width:460px;margin:0 auto;padding:calc(14px + env(safe-area-inset-top)) 16px calc(30px + env(safe-area-inset-bottom));perspective:1100px}\n.zu{display:block;margin:0 0 14px auto;min-height:44px;padding:0 20px;border:0;border-radius:22px;background:#fff;color:#0E6E7A;font:700 1rem -apple-system,Arial,sans-serif;box-shadow:0 5px 0 #bfdde1}\n.oeffnen{position:fixed;right:14px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:900;width:52px;height:52px;padding:0;border:0;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;background:linear-gradient(135deg,#17A2B0,#0E6E7A);box-shadow:0 4px 0 #09515a,0 9px 14px rgba(14,110,122,.35)}.oeffnen:active{translate:0 3px;box-shadow:0 1px 0 #09515a}\nh1,h2,p{margin:0}\n.auftritt{animation:auftritt 1s cubic-bezier(.16,1,.3,1) var(--d,0ms) both;transform-style:preserve-3d;margin-bottom:28px}\n@keyframes auftritt{from{opacity:0;transform:translateY(34px) rotateX(-18deg);filter:blur(10px)}}\n.karte{position:relative;border-radius:24px;padding:18px;transform-style:preserve-3d;transition:transform .5s cubic-bezier(.16,1,.3,1);\n  background:linear-gradient(155deg,rgba(255,255,255,.96),rgba(244,248,251,.9));border:1px solid #fff;\n  box-shadow:0 2px 0 #fff inset,0 10px 0 #bfdde1,0 28px 38px rgba(9,70,80,.22)}\n.karte.held{background:linear-gradient(155deg,#17A2B0,#0E6E7A 55%,#09515a);color:#fff;border-color:#5fc4ce;box-shadow:0 2px 0 rgba(255,255,255,.35) inset,0 10px 0 #08424a,0 30px 40px rgba(9,70,80,.4)}\n.vorn{transform:translateZ(34px)}.mitte{transform:translateZ(18px)}\n.held h1{margin:0;font-size:1rem;font-weight:600;opacity:.88}\n.zahl{font-size:4.2rem;font-weight:800;letter-spacing:-.03em;line-height:1.05;margin:.1rem 0;text-shadow:0 4px 0 rgba(9,70,80,.45),0 14px 22px rgba(9,70,80,.45);font-variant-numeric:tabular-nums}\n.held p{margin:.1rem 0 0;font-size:1.05rem}\n.rohr{height:30px;border-radius:15px;background:#d5e0e9;box-shadow:inset 0 5px 9px rgba(9,70,80,.28),0 1px 0 #fff;margin:1rem 0 .6rem;transform:translateZ(14px)}\n.held .rohr{background:#063238;box-shadow:inset 0 5px 9px rgba(0,0,0,.5),0 1px 0 rgba(255,255,255,.25)}\n.rohr i{display:block;height:100%;border-radius:15px;width:0;transition:width 1.4s cubic-bezier(.16,1,.3,1) .35s;\n  background:linear-gradient(180deg,#9fe6ec 0%,#17A2B0 30%,#0E6E7A 65%,#09515a 100%);box-shadow:0 4px 8px rgba(9,70,80,.4),inset 0 2px 0 rgba(255,255,255,.55)}\n.held .rohr i{background:linear-gradient(180deg,#fff 0%,#d4f3f5 35%,#7FD6DE 100%)}\n.zeile{display:flex;justify-content:space-between;font-weight:700}\nh2{font-size:1.1rem;margin:0}\n.karte p{margin:.3rem 0;color:#465963}.karte.held p{color:#fff}\n.raster{display:grid;grid-template-columns:repeat(7,1fr);gap:11px 5px;text-align:center;margin-top:14px;transform-style:preserve-3d;transform:translateZ(16px)}\n.raster>b{font-size:.75rem;color:#465963}\n.tag{min-height:50px;border:0;padding:0;border-radius:11px;display:flex;flex-direction:column;align-items:center;justify-content:center;font:inherit;font-size:.7rem;color:#465963;\n  background:linear-gradient(180deg,#fff,#e9eff4);box-shadow:inset 0 1px 0 #fff,0 5px 0 #b9d6da,0 9px 12px rgba(9,70,80,.18);\n  animation:klapp .6s cubic-bezier(.16,1,.3,1) var(--d,0ms) both;transform-origin:top;cursor:pointer}\n@keyframes klapp{from{opacity:0;transform:rotateX(-90deg)}}\n.tag strong{font-size:.88rem;color:#14202A}\n.tag.ok{background:linear-gradient(180deg,#f0fbfc,#b7e6ea);box-shadow:inset 0 1px 0 #fff,0 5px 0 #4fb0b9,0 9px 12px rgba(9,81,90,.24)}\n.tag.fehlt{background:#fff;border:2px dashed #d9480f;box-shadow:inset 0 5px 9px rgba(168,56,10,.2)}\n.tag.fehlt,.tag.fehlt strong{color:#a8380a}\n.tag.heute{outline:3px solid #0E6E7A;outline-offset:1px}\n.tag:active,.tag.wahl{translate:0 4px;box-shadow:inset 0 2px 5px rgba(9,70,80,.3),0 1px 0 #b9d6da}\n.karte p#tagtext{min-height:1.4em;font-weight:700;color:#0E6E7A}\n@media(prefers-reduced-motion:reduce){.auftritt,.tag{animation:none}.rohr i,.karte{transition:none}}\n\n/* Milchglas: durchscheinende Flaechen ueber ruhigen Farbfeldern */\ndialog{background:radial-gradient(55% 30% at 8% 8%,rgba(23,162,176,.55),transparent 70%),radial-gradient(60% 32% at 100% 34%,rgba(127,214,222,.65),transparent 72%),radial-gradient(65% 34% at 0 68%,rgba(14,110,122,.34),transparent 72%),radial-gradient(50% 28% at 92% 94%,rgba(23,162,176,.42),transparent 70%),#e9f1f3}\n.karte{background:linear-gradient(155deg,rgba(255,255,255,.62),rgba(255,255,255,.34));-webkit-backdrop-filter:blur(22px) saturate(170%);backdrop-filter:blur(22px) saturate(170%);border:1px solid rgba(255,255,255,.85);box-shadow:inset 0 1px 0 #fff,0 8px 0 rgba(120,175,184,.28),0 26px 38px rgba(9,70,80,.18)}\n.karte.held{background:linear-gradient(155deg,rgba(14,110,122,.88),rgba(9,81,90,.92));border:1px solid rgba(255,255,255,.45);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 8px 0 rgba(8,66,74,.75),0 30px 40px rgba(9,70,80,.35)}\n.zu{background:rgba(255,255,255,.6);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.9);color:#0E6E7A;box-shadow:0 5px 0 rgba(120,175,184,.35)}\n.tag{background:linear-gradient(180deg,rgba(255,255,255,.85),rgba(255,255,255,.5));border:1px solid rgba(255,255,255,.9)}\n.tag.ok{background:linear-gradient(180deg,#f0fbfc,#b7e6ea)}\n.tag.fehlt{background:rgba(255,255,255,.55);border:2px dashed #d9480f}\n.tag.heute{outline:3px solid #0E6E7A}\n.karte p#tagtext{color:#0E6E7A}\n.zu:focus-visible,.tag:focus-visible{outline:3px solid #0E6E7A;outline-offset:2px}\n\n.karte.held{cursor:pointer}.karte.held:focus-visible{outline:3px solid #0E6E7A;outline-offset:4px}\n.mehr{display:block;text-align:center;font-size:.9rem;opacity:.85;margin-top:12px}\n.tage{perspective:1100px}\n.zeile-tag{display:grid;grid-template-columns:52px 1fr 58px;gap:10px;align-items:center;margin-bottom:12px;padding:10px 14px;border-radius:18px;\n background:linear-gradient(155deg,rgba(255,255,255,.66),rgba(255,255,255,.36));-webkit-backdrop-filter:blur(18px) saturate(170%);backdrop-filter:blur(18px) saturate(170%);\n border:1px solid rgba(255,255,255,.85);box-shadow:inset 0 1px 0 #fff,0 5px 0 rgba(120,175,184,.3),0 12px 18px rgba(9,70,80,.14);\n animation:kipp .7s cubic-bezier(.16,1,.3,1) var(--d,0ms) both;transform-origin:top}\n@keyframes kipp{from{opacity:0;transform:rotateX(-55deg) translateY(14px)}}\n.zeile-tag .datum{font-weight:800;color:#0E6E7A;line-height:1.15;text-align:center}.zeile-tag .datum small{display:block;font-weight:600;color:#465963}\n.zeile-tag .spur{height:14px;border-radius:7px;background:#d5e0e9;box-shadow:inset 0 3px 5px rgba(9,70,80,.25);overflow:hidden}\n.zeile-tag .spur i{display:block;height:100%;border-radius:7px;background:linear-gradient(180deg,#9fe6ec,#17A2B0 40%,#09515a);box-shadow:inset 0 1px 0 rgba(255,255,255,.55)}\n.zeile-tag .info{display:block;margin-top:5px;font-size:.8rem;color:#465963}\n.zeile-tag .std{font-weight:800;text-align:right;font-variant-numeric:tabular-nums}\n.zeile-tag.ruhe{opacity:.72;box-shadow:inset 0 1px 0 #fff,0 2px 0 rgba(120,175,184,.25)}\n.zeile-tag.heute{outline:3px solid #0E6E7A;opacity:1}\n@media(prefers-reduced-motion:reduce){.zeile-tag{animation:none}}\n\n.woche{margin-top:16px}.woche .rohr{height:22px;margin:.45rem 0 .25rem}.woche p{font-size:.85rem;margin:0}.woche.jetzt .zeile{color:#0E6E7A}\n";
  const huelle = document.createElement('div');
  const wurzel = huelle.attachShadow({ mode: 'open' });
  wurzel.innerHTML = `<style>${STIL}</style><button type="button" class="oeffnen" aria-label="Mein Monat" title="Mein Monat"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M8 17v-2M12 17v-4M16 17v-3"/></svg></button><dialog aria-label="Mein Monat"></dialog>`;
  document.body.append(huelle);
  // Platz zum Scrollen, damit der Knopf nichts dauerhaft verdeckt
  const eingabe = document.getElementById('ansichtTageseingabe');
  if (eingabe) eingabe.style.paddingBottom = '84px';
  // ueber der unteren Leiste der Dokumentansicht bleiben, sobald sie sichtbar ist
  const leiste = document.querySelector('.steuerungs-leiste-mobil');
  if (leiste) new ResizeObserver(() => { wurzel.querySelector('.oeffnen').style.bottom = `calc(${16 + leiste.offsetHeight}px + env(safe-area-inset-bottom))`; }).observe(leiste);
  const fenster = wurzel.querySelector('dialog');
  const RUHIG = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const std = m => `${Math.floor(Math.abs(m) / 60)}:${String(Math.abs(m) % 60).padStart(2, '0')}`;
  const worte = m => { const h = Math.floor(Math.abs(m) / 60), r = Math.abs(m) % 60; return [h && `${h} ${h === 1 ? 'Stunde' : 'Stunden'}`, r && `${r} Minuten`].filter(Boolean).join(' und ') || '0 Minuten'; };
  const feld = (t, name) => (document.getElementById(`cell-${t}-${name}`)?.value || '').trim();
  const dauer = (t, teil) => { const a = zeitZuMinuten(feld(t, teil + '-von')), b = zeitZuMinuten(feld(t, teil + '-bis')); return a >= 0 && b > a ? b - a : 0; };

  function zeige() {
    const wert = document.getElementById('monthInput').value;
    const [jahr, mon] = wert.split('-').map(Number);
    const anzahl = new Date(jahr, mon, 0).getDate(), jetzt = new Date();
    const laufend = jahr === jetzt.getFullYear() && mon === jetzt.getMonth() + 1;
    const vorbei = new Date(jahr, mon - 1, anzahl, 23, 59) < jetzt;
    const heute = laufend ? jetzt.getDate() : vorbei ? anzahl : 0;
    const feiertage = getFeiertageHessen(jahr);
    const tag = t => new Date(jahr, mon - 1, t);
    const feier = t => feiertage[mon + '-' + t];
    const tage = [...Array(anzahl)].map((_, i) => i + 1);
    const ist = t => dauer(t, 'frueh') + dauer(t, 'spaet');
    const eingetragen = t => ist(t) > 0 || feld(t, 'bemerkung') !== '' || feld(t, 'frueh-von') !== '';
    const summe = l => l.reduce((n, t) => n + ist(t), 0);
    const woche = berechneSollMinProWoche();
    const monatSoll = Math.round(woche * 52 / 12);
    // genau wie "Gesamtarbeitszeit" in der App: alle Eintraege des Monats gegen das volle Monatssoll
    const saldo = summe(tage) - monatSoll;
    const leer = !tage.some(eingetragen);
    const vz = saldo < 0 ? '−' : '+';
    const monatName = tag(1).toLocaleDateString('de-DE', { month: 'long', year: 'numeric' });
    const kopf = leer ? 'Noch nichts eingetragen' : saldo === 0 ? 'Genau im Soll' : saldo > 0 ? 'Du bist im Plus' : 'Dir fehlen Stunden';
    const satz = leer ? 'Sobald Zeiten in der App stehen, siehst du hier deinen Stand.' : saldo ? `${worte(saldo)} ${saldo > 0 ? 'über' : 'bis zum'} Monatssoll.` : 'Alles passt.';

    fenster.innerHTML = `<div class="blatt"><button type="button" class="zu">Schließen</button>
      <div class="auftritt" style="--d:0ms"><section class="karte held" role="button" tabindex="0" aria-label="Alle Tage des Monats zeigen"><h1 class="mitte">${kopf}</h1><div class="zahl vorn" id="zahl">${leer ? '0:00' : vz + std(saldo)}</div><p class="mitte">${satz}</p>
        <div class="rohr"><i id="monat"></i></div><div class="zeile mitte"><span>${std(summe(tage))} eingetragen</span><span>von ${std(monatSoll)}</span></div><span class="mehr">Antippen: alle Tage ›</span></section></div>
      <div class="auftritt" style="--d:140ms"><section class="karte"><h2 class="mitte">Wochen im Monat</h2><div id="wochen"></div></section></div></div>`;
    const $ = id => wurzel.getElementById(id);
    wurzel.querySelector('.zu').onclick = () => fenster.close();

    // je Kalenderwoche wie in der App: Eintraege des Monats gegen das volle Wochensoll
    const wochen = new Map();
    for (const t of tage) { const kw = getISOWeek(tag(t)); wochen.set(kw, (wochen.get(kw) || 0) + ist(t)); }
    // aktuelle Woche oben, dann rueckwaerts; kommende Wochen ans Ende
    const reihe = [...wochen], nun = reihe.findIndex(([kw]) => laufend && kw === getISOWeek(tag(heute)));
    const sortiert = nun < 0 ? reihe.reverse() : [...reihe.slice(0, nun + 1).reverse(), ...reihe.slice(nun + 1)];
    for (const [kw, min] of sortiert) {
      const diff = min - woche, z = document.createElement('div');
      z.className = 'woche' + (laufend && kw === getISOWeek(tag(heute)) ? ' jetzt' : '');
      z.innerHTML = '<div class="zeile"><span></span><span></span></div><div class="rohr"><i></i></div><p></p>';
      const [name, zahl] = z.querySelectorAll('span');
      name.textContent = `KW ${kw}`; zahl.textContent = `${std(min)} von ${std(woche)}`;
      z.querySelector('i').dataset.breite = woche ? Math.min(100, min / woche * 100) : 0;
      z.querySelector('p').textContent = diff === 0 ? 'Genau im Soll' : `${diff > 0 ? '+' : '−'}${std(diff)}`;
      $('wochen').append(z);
    }

    const held = wurzel.querySelector('.karte.held');
    const alleTage = () => {
      const zeit = (t, teil) => dauer(t, teil) ? `${feld(t, teil + '-von')}–${feld(t, teil + '-bis')}` : '';
      const laengster = Math.max(600, ...tage.map(ist));
      wurzel.querySelector('.blatt').innerHTML = `<button type="button" class="zu">‹ Zurück</button><div class="tage"></div>`;
      const liste = wurzel.querySelector('.tage');
      for (const t of tage) {
        const m = ist(t), z = document.createElement('div');
        z.className = 'zeile-tag' + (m ? '' : ' ruhe') + (laufend && t === heute ? ' heute' : '');
        z.style.setProperty('--d', Math.min(t * 35, 700) + 'ms');
        z.innerHTML = '<div class="datum"></div><div><div class="spur"><i></i></div><span class="info"></span></div><div class="std"></div>';
        const d = z.querySelector('.datum'), k = document.createElement('small');
        d.textContent = t + '.'; k.textContent = tag(t).toLocaleDateString('de-DE', { weekday: 'short' }); d.append(k);
        z.querySelector('i').style.width = m / laengster * 100 + '%';
        z.querySelector('.std').textContent = m ? std(m) : '0:00';
        z.querySelector('.info').textContent = [zeit(t, 'frueh'), zeit(t, 'spaet'), feld(t, 'bemerkung') || (!m && feier(t)) || ''].filter(Boolean).join(' · ') || '–';
        liste.append(z);
      }
      wurzel.querySelector('.zu').onclick = zeige;
      fenster.scrollTop = 0;
    };
    held.onclick = alleTage;
    held.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); alleTage(); } };

    if (!fenster.open) fenster.showModal();
    fenster.scrollTop = 0;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      $('monat').style.width = Math.min(100, summe(tage) / monatSoll * 100) + '%';
      for (const i of wurzel.querySelectorAll('#wochen i')) i.style.width = i.dataset.breite + '%';
    }));
    if (RUHIG) return;
    // Karten neigen sich zum Finger und federn zurueck
    for (const k of wurzel.querySelectorAll('.karte')) {
      const neige = e => { const b = k.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5, max = b.height > 400 ? 3 : 8; k.style.transform = `rotateX(${-y * max}deg) rotateY(${x * max}deg)`; };
      const los = () => { k.style.transform = ''; };
      k.addEventListener('pointerdown', neige); k.addEventListener('pointermove', neige);
      for (const n of ['pointerup', 'pointerleave', 'pointercancel']) k.addEventListener(n, los);
    }
    if (leer) return;
    const start = performance.now(), ziel = $('zahl');
    (function zaehle(t) {
      const x = Math.min(1, Math.max(0, (t - start - 300) / 1100));
      ziel.textContent = vz + std(Math.round(Math.abs(saldo) * (1 - Math.pow(1 - x, 3))));
      if (x < 1) requestAnimationFrame(zaehle);
    })(start);
  }
  wurzel.querySelector('.oeffnen').onclick = zeige;
})();
