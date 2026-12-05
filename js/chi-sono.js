/* ==========================================================================
   chi-sono.js — Chi Sono: il racconto a scorrimento.

   Tutto è legato alla posizione di scorrimento, in modo continuo, a ogni
   fotogramma (requestAnimationFrame): se si torna su, tutto torna indietro
   allo stesso modo. Niente transition o animazioni a tempo. Ogni passaggio
   segue una curva morbida (ease-in-out, `morbida()`): comincia piano,
   accelera a metà e si posa piano, mai a velocità costante.

   1. IL FOGLIO CAMBIA COLORE. Tre stati per quattro zone: CARTA (testata,
      ritratti in studio) → ROSSO (regia e camera, foto di Verona) → NERO
      (il video e i contatti, saldati al footer). Il fondo è un livello
      fisso (.csa-sfondo): carta, con sopra un rosso e un nero di cui si
      cambia solo l'opacità. I due passaggi sono lunghi: carta → rosso per
      i due schermi in cui la frase della citazione è ferma al centro, rosso
      → nero per più di uno schermo, dall'ultimo blocco della zona rossa al
      video. Le scritte invece cambiano colore: a ogni fotogramma
        1. si calcola il fondo mescolando i due stati vicini (la stessa
           mescolanza che fa il browser con l'opacità degli strati);
        2. ogni scritta prende il suo colore di progetto per quel lato
           (scuro finché il fondo è più chiaro della soglia, chiaro dopo);
        3. se contro quel fondo non arriva al contrasto minimo, viene spinta
           verso il nero (o il bianco) solo quanto basta.
      La soglia è la luminanza 0,179, il punto in cui nero e bianco hanno lo
      stesso contrasto col fondo (4,58:1): lì le scritte passano da scure a
      chiare in un colpo solo, ed entrambe reggono. L'unica scritta sullo
      schermo in quel momento è la frase della citazione, e in quel punto è
      in dissolvenza (opacità zero): il salto di colore non si vede, e
      quando la frase è piena il contrasto è sempre almeno 4,5:1. Perché non
      le animazioni CSS legate allo scroll: su Safari esistono solo dalla
      versione 26, e una dissolvenza CSS fra due colori non può garantire il
      contrasto a metà strada.

   2. LE COLONNE BIANCHE (da 901px): i ritratti in gessato stanno fermi ai
      bordi per tutta la zona bianca; mentre il fondo passa dalla carta al
      rosso si dissolvono con un leggerissimo zoom, con lo stesso
      avanzamento del colore. Alla fine della citazione, quando le colonne
      si sganciano, sono già invisibili.

   3. LE FOTO ROSSE (tutte le larghezze): scorrono con la pagina, intere.
      Entrando dal basso compaiono in dissolvenza ingrandendosi appena (da
      0,96 a 1); uscendo in alto si dissolvono. Il testo che le segue entra
      subito dopo.

   4. I BLOCCHI ENTRANO: ogni blocco di testo (e, sotto i 901px, la coppia
      di ritratti in gessato) compare in dissolvenza salendo un poco quando
      entra dal basso e si attenua quando esce in alto. Il video entra con
      un leggero ingrandimento.

   Prestazioni: le misure (dove sta ogni elemento nella pagina) si prendono
   solo quando cambia l'impaginazione (resize, caricamento, font); durante
   lo scorrimento ci sono solo conti e si scrivono solo transform e
   opacity, e solo se il valore è cambiato. Le variabili dei colori delle
   scritte si riscrivono solo durante i due passaggi di colore.

   Movimento ridotto (prefers-reduced-motion): niente colonne ferme (le
   toglie il CSS) né animazioni; i colori scattano da uno stato all'altro a
   metà di ogni passaggio, cioè per sezione. Senza JavaScript il foglio
   resta carta e tutto è visibile.
   ========================================================================== */
(function () {
  'use strict';

  function tutti(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }

  var radice = document.querySelector('.csa');
  var citazione = document.querySelector('.csa-citazione');
  var rossa = document.querySelector('[data-zona="rossa"]');
  var video = document.querySelector('.csa-video');
  if (!radice || !citazione || !rossa || !video) return;

  var stratoRosso = document.querySelector('.csa-sfondo-rosso');
  var stratoNero = document.querySelector('.csa-sfondo-nero');
  var palco = citazione.querySelector('.csa-citazione-palco');
  var frase = citazione.querySelector('p');
  var cornice = video.querySelector('.csa-video-cornice') || video;
  // Foto col fondo bianco fuso nella carta (il ritratto della testata): il
  // rosso non comincia finché se ne vede una
  var soloCarta = tutti('[data-solo-carta]');
  var blocchi = tutti('.csa-blocco');
  var fotoBianche = tutti('.csa-foto--bianca');
  var fotoRosse = tutti('.csa-foto--rossa');
  // L'ultimo blocco della zona rossa: il nero comincia quando è al centro
  var ultimoRosso = tutti('[data-zona="rossa"] .csa-blocco').pop() || null;

  var conColonne = window.matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference)');
  var ridotto = window.matchMedia('(prefers-reduced-motion: reduce)');

  // I tre stati. "Testo" e compagni sono il colore di PROGETTO: quello che
  // si vede a stato fermo. Il contrasto minimo è imposto da contrastoMin.
  // I fondi sono gli stessi degli strati in css/chi-sono.css.
  var STATI = [
    { // CARTA — com'era la pagina
      fondo: '#ece8df', testo: '#17171b', tenue: '#5d5b57',
      sommario: '#3a3935', filetto: '#c9c3b6', accento: '#8a5e22'
    },
    { // ROSSO — preso dalle luci di verona-2.jpg, scurito
      fondo: '#5a1813', testo: '#f7efe3', tenue: '#e6cfc0',
      sommario: '#f0e3d3', filetto: '#8e4a3f', accento: '#c9a26b'
    },
    { // NERO — i colori del resto del sito (style.css)
      fondo: '#0e0e10', testo: '#f2f2f0', tenue: '#9a9aa2',
      sommario: '#d8d8dc', filetto: '#34343b', accento: '#c9a26b'
    }
  ];

  // Variabile CSS di ogni colore e contrasto minimo contro il fondo. Le
  // scritte puntano a 4,6:1 per stare sopra 4,5 anche con l'arrotondamento
  // del browser quando mescola gli strati (al più un'unità per canale).
  // Il filetto è decorazione: solo un minimo di stacco.
  var VOCI = [
    ['testo', '--testo', 4.6],
    ['tenue', '--testo-tenue', 4.6],
    ['sommario', '--testo-sommario', 4.6],
    ['accento', '--accento', 4.6],
    ['filetto', '--filetto', 1.4]
  ];

  var SOGLIA = 0.179; // luminanza del fondo in cui si passa a scritte chiare

  // Quanto è larga, in frazione del passaggio carta → rosso, la dissolvenza
  // della frase intorno al punto in cui le scritte cambiano lato: 0,18 per
  // parte, cioè circa un terzo di schermo prima e uno dopo.
  var BUCO = 0.18;

  // ---------- Colore ----------
  function rgb(hex) {
    return [1, 3, 5].map(function (i) { return parseInt(hex.substr(i, 2), 16); });
  }
  // Arrotonda subito agli interi: il contrasto si calcola sul colore che il
  // browser mostra davvero, non su uno con i decimali.
  function mescola(a, b, t) {
    return [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * t); });
  }
  function canale(c) {
    c /= 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  }
  function luminanza(c) {
    return 0.2126 * canale(c[0]) + 0.7152 * canale(c[1]) + 0.0722 * canale(c[2]);
  }
  function contrasto(l1, l2) {
    return l1 > l2 ? (l1 + 0.05) / (l2 + 0.05) : (l2 + 0.05) / (l1 + 0.05);
  }
  function css(c) {
    return 'rgb(' + c.join(',') + ')';
  }

  // Spinge il colore verso l'estremo (nero o bianco) quanto basta a
  // raggiungere il contrasto minimo; ricerca binaria, 12 passi.
  function garantisci(colore, lFondo, minimo, chiaro) {
    if (contrasto(luminanza(colore), lFondo) >= minimo) return colore;
    var estremo = chiaro ? [255, 255, 255] : [0, 0, 0];
    var lo = 0, hi = 1;
    for (var i = 0; i < 12; i++) {
      var m = (lo + hi) / 2;
      if (contrasto(luminanza(mescola(colore, estremo, m)), lFondo) >= minimo) hi = m;
      else lo = m;
    }
    return mescola(colore, estremo, hi);
  }

  var S = STATI.map(function (s) {
    var o = {};
    Object.keys(s).forEach(function (k) { o[k] = rgb(s[k]); });
    return o;
  });

  // pos va da 0 (carta) a 1 (rosso) a 2 (nero)
  function colori(pos) {
    var i = pos < 1 ? 0 : 1;
    var t = pos - i;
    var fondo = mescola(S[i].fondo, S[i + 1].fondo, t);
    var lFondo = luminanza(fondo);
    var chiaro = lFondo < SOGLIA;
    var out = { '--fondo': css(fondo) };
    VOCI.forEach(function (v) {
      var base;
      if (!chiaro) base = S[0][v[0]];                       // solo fra carta e rosso
      else if (i === 0) base = S[1][v[0]];                   // già nel lato rosso
      else base = mescola(S[1][v[0]], S[2][v[0]], t);        // fra rosso e nero
      out[v[1]] = css(garantisci(base, lFondo, v[2], chiaro));
    });
    return out;
  }

  // ---------- Curve ----------
  function limita(t) { return t < 0 ? 0 : t > 1 ? 1 : t; }
  // La curva morbida di tutti i passaggi: ease-in-out (smoothstep),
  // pendenza zero all'inizio e alla fine
  function morbida(t) { t = limita(t); return t * t * (3 - 2 * t); }
  function tratto(y, a, b) { return limita((y - a) / (b - a)); }
  function n(x, d) { return x.toFixed(d); }

  // Il punto del passaggio carta → rosso (in frazione di scorrimento) in
  // cui il fondo scende sotto la soglia e le scritte cambiano lato. Si
  // calcola una volta, dai colori: due ricerche binarie.
  var CAMBIO = (function () {
    var lo = 0, hi = 1, i;
    for (i = 0; i < 30; i++) {
      var m = (lo + hi) / 2;
      if (luminanza(mescola(S[0].fondo, S[1].fondo, m)) < SOGLIA) hi = m; else lo = m;
    }
    var pos = hi;
    lo = 0; hi = 1;
    for (i = 0; i < 30; i++) {
      var t = (lo + hi) / 2;
      if (morbida(t) < pos) lo = t; else hi = t;
    }
    return hi;
  })();

  // ---------- Misure (solo quando cambia l'impaginazione) ----------
  // offsetTop non risente delle transform che lo script stesso applica.
  function suNellaPagina(el) {
    var t = 0;
    while (el) { t += el.offsetTop; el = el.offsetParent; }
    return t;
  }
  function posto(el) {
    return { el: el, su: suNellaPagina(el), h: el.offsetHeight, img: el.querySelector('img') };
  }

  var M = null;
  function misura() {
    var vh = window.innerHeight;
    var m = {
      vh: vh,
      // .csa ha padding-top uguale all'altezza della barra
      barra: parseFloat(window.getComputedStyle(radice).paddingTop) || 0,
      max: document.documentElement.scrollHeight - vh,
      colonne: conColonne.matches,
      citSu: suNellaPagina(citazione),
      palcoH: palco ? palco.offsetHeight : citazione.offsetHeight,
      fraseH: frase ? frase.offsetHeight : 0,
      videoSu: suNellaPagina(cornice),
      uscitaCarta: 0
    };
    m.citGiu = m.citSu + citazione.offsetHeight;
    soloCarta.forEach(function (el) {
      m.uscitaCarta = Math.max(m.uscitaCarta, suNellaPagina(el) + el.offsetHeight);
    });
    m.blocchi = blocchi.map(posto);
    // Con le colonne i ritratti in gessato sono sticky: la loro posizione
    // non serve. Senza, entrano come i blocchi.
    m.bianche = m.colonne ? [] : fotoBianche.map(posto);
    m.rosse = fotoRosse.map(posto);
    // Tratto di ingresso e di uscita delle foto rosse: il 60% della foto,
    // ma almeno il 35% dello schermo (come i blocchi di testo: su telefono
    // la foto è bassa) e al più metà dello schermo sotto la barra. Così
    // restano piene finché sono quasi tutte sullo schermo.
    m.rosse.forEach(function (f) {
      f.rampa = Math.min(0.5 * (vh - m.barra), Math.max(0.6 * f.h, 0.35 * vh));
    });

    // I due passaggi di colore, in px di scorrimento.
    // CARTA → ROSSO: per tutto il tratto in cui la frase della citazione è
    // ferma al centro (dal momento in cui si aggancia sotto la barra a
    // quello in cui si sgancia, due schermi); mai prima che il ritratto
    // della testata sia uscito dallo schermo. È anche il tratto in cui le
    // colonne bianche si dissolvono: si sganciano alla fine, insieme alla
    // frase. Con il movimento ridotto la citazione è alta uno schermo: il
    // tratto si riduce a un punto, quando la citazione riempie lo schermo,
    // e lì il colore scatta.
    m.a1 = Math.max(m.uscitaCarta, m.citSu - m.barra);
    m.b1 = Math.max(m.a1 + 1, m.citGiu - vh);
    // ROSSO → NERO: comincia quando l'ultimo blocco della zona rossa ("Al
    // montaggio") è al centro dello schermo e finisce quando il bordo alto
    // del video arriva a un terzo di schermo. In mezzo c'è quasi uno
    // schermo vuoto (css/chi-sono.css): il passaggio dura circa uno schermo
    // e un quarto.
    if (ultimoRosso) {
      var ur = posto(ultimoRosso);
      m.a2 = ur.su + ur.h / 2 - (m.barra + vh) / 2;
    } else {
      m.a2 = m.videoSu - vh;
    }
    m.a2 = Math.max(m.b1, m.a2);
    m.b2 = Math.min(m.videoSu - vh / 3, m.max);
    if (m.b2 < m.a2 + 150) m.b2 = Math.min(m.max, m.a2 + 150);
    if (m.b2 <= m.a2) m.b2 = m.a2 + 1;
    // Il video si ingrandisce da quando entra a quando il suo bordo alto è
    // al 40% dello schermo (o prima, se la pagina finisce prima)
    m.v1 = m.videoSu - vh;
    m.v2 = Math.max(m.v1 + 1, Math.min(m.videoSu - 0.4 * vh, m.max));
    M = m;
    window.__csaMisure = m; // per le verifiche dalla console
  }

  // ---------- Scrittura (solo se il valore cambia) ----------
  function scrivi(el, prop, valore) {
    var k = '__csa_' + prop;
    if (el[k] === valore) return;
    el[k] = valore;
    el.style[prop] = valore;
  }

  var tutteLeFoto = fotoBianche.concat(fotoRosse);
  var gestiti = [stratoRosso, stratoNero, cornice].concat(blocchi, tutteLeFoto, frase ? [frase] : [],
    tutteLeFoto.map(function (f) { return f.querySelector('img'); }));

  function pulisci() {
    gestiti.forEach(function (el) {
      if (!el) return;
      ['opacity', 'transform'].forEach(function (p) {
        el.style[p] = '';
        el['__csa_' + p] = undefined;
      });
    });
  }

  function opacita(el, o) {
    scrivi(el, 'opacity', o >= 0.999 ? '1' : n(o, 3));
  }

  // Entrata e uscita di un blocco, dalla posizione sullo schermo del suo
  // bordo alto (su) e basso (giu): pieno quando il bordo alto è salito
  // sopra il 65% dello schermo e finché il bordo basso non scende sotto il
  // 35% di schermo dalla barra. Fuori da lì sfuma; entrando sale di 40px,
  // uscendo sale ancora di 20px. `k` moltiplica l'opacità (la frase della
  // citazione la usa per sparire nel punto del cambio di lato).
  function rivela(el, su, giu, m, k) {
    var dentro = morbida((m.vh - su) / (0.35 * m.vh));
    var fuori = morbida((giu - m.barra) / (0.35 * m.vh));
    var o = Math.min(dentro, fuori) * (k === undefined ? 1 : k);
    var dy = (1 - dentro) * 40 - (1 - fuori) * 20;
    opacita(el, o);
    scrivi(el, 'transform', 'translate3d(0,' + n(dy, 1) + 'px,0)');
  }

  // Una foto rossa: compare entrando dal basso, ingrandendosi da 0,96 a 1,
  // e si dissolve uscendo in alto. La scala è sulla figura intera, quindi
  // la foto resta intera (rimpicciolita, mai ritagliata).
  function fotoRossa(f, y, m) {
    var su = f.su - y;
    var giu = su + f.h;
    var entra = morbida((m.vh - su) / f.rampa);
    var esce = morbida((giu - m.barra) / f.rampa);
    opacita(f.el, Math.min(entra, esce));
    var s = 0.96 + 0.04 * entra;
    scrivi(f.el, 'transform', s >= 0.9999 ? 'none' : 'scale(' + n(s, 4) + ')');
  }

  var ultima = -1;
  var inCoda = false;

  function aggiorna() {
    inCoda = false;
    if (!M) misura();
    var m = M;
    var y = window.pageYOffset;
    var anima = !ridotto.matches;

    // 1. Colore
    var t1 = tratto(y, m.a1, m.b1);
    var t2 = tratto(y, m.a2, m.b2);
    var p1 = anima ? morbida(t1) : Math.round(t1);
    var p2 = anima ? morbida(t2) : Math.round(t2);
    var pos = p1 + p2;
    if (Math.abs(pos - ultima) >= 0.0005) {
      ultima = pos;
      var c = colori(pos);
      Object.keys(c).forEach(function (k) { radice.style.setProperty(k, c[k]); });
      radice.setAttribute('data-stato', pos < 0.5 ? 'carta' : pos < 1.5 ? 'rosso' : 'nero');
      if (stratoRosso) scrivi(stratoRosso, 'opacity', n(pos < 1 ? pos : 1, 4));
      if (stratoNero) scrivi(stratoNero, 'opacity', n(pos < 1 ? 0 : pos - 1, 4));
    }
    if (!anima) return;

    // 2. Blocchi di testo
    var i;
    for (i = 0; i < m.blocchi.length; i++) {
      var b = m.blocchi[i];
      rivela(b.el, b.su - y, b.su - y + b.h, m);
    }

    // La frase della citazione: il suo palco è sticky, quindi la posizione
    // si calcola (sale fino alla barra, resta ferma, poi risale). Intorno al
    // punto in cui le scritte cambiano lato si dissolve e ricompare.
    if (frase) {
      var palcoSu = Math.min(Math.max(m.citSu - y, m.barra), m.citGiu - y - m.palcoH);
      var fraseSu = palcoSu + (m.palcoH - m.fraseH) / 2;
      var buco = morbida(Math.abs(t1 - CAMBIO) / BUCO);
      rivela(frase, fraseSu, fraseSu + m.fraseH, m, buco);
    }

    // 3. Il video entra ingrandendosi appena
    var s = 0.9 + 0.1 * morbida(tratto(y, m.v1, m.v2));
    scrivi(cornice, 'transform', s >= 0.9999 ? 'none' : 'scale(' + n(s, 4) + ')');

    // 4. I ritratti in gessato
    if (m.colonne) {
      // Colonne ferme: si dissolvono con lo stesso avanzamento del colore,
      // avvicinandosi appena
      for (i = 0; i < fotoBianche.length; i++) {
        opacita(fotoBianche[i], 1 - p1);
        scrivi(fotoBianche[i].querySelector('img'), 'transform', 'scale(' + n(1 + 0.05 * p1, 4) + ')');
      }
    } else {
      // Sotto i 901px la coppia entra come i blocchi
      for (i = 0; i < m.bianche.length; i++) {
        var f = m.bianche[i];
        rivela(f.el, f.su - y, f.su - y + f.h, m);
      }
    }

    // 5. Le foto rosse, a tutte le larghezze
    for (i = 0; i < m.rosse.length; i++) fotoRossa(m.rosse[i], y, m);
  }

  function chiedi() {
    if (inCoda) return;
    inCoda = true;
    window.requestAnimationFrame(aggiorna);
  }

  // Cambia l'impaginazione: nuove misure e, se cambia il modo (colonne,
  // movimento ridotto), via gli stili scritti per il modo di prima
  function rimisura() {
    M = null;
    chiedi();
  }
  function cambiaModo() {
    pulisci();
    ultima = -1;
    rimisura();
  }

  window.addEventListener('scroll', chiedi, { passive: true });
  window.addEventListener('resize', rimisura);
  window.addEventListener('load', rimisura);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(rimisura);
  if ('ResizeObserver' in window) new ResizeObserver(rimisura).observe(document.body);
  [conColonne, ridotto].forEach(function (mq) {
    if (mq.addEventListener) mq.addEventListener('change', cambiaModo);
    else if (mq.addListener) mq.addListener(cambiaModo);
  });
  aggiorna();
})();

/* ---------- Il video dietro le quinte ----------
   Muto e in loop. Parte da solo quando entra nello schermo e si ferma
   quando esce (IntersectionObserver), così non consuma batteria fuori
   vista; preload="none" nell'HTML: il file (1,8 MB) si scarica solo quando
   serve. Con prefers-reduced-motion non parte da solo: resta la copertina
   con un pulsante play, e dopo il primo play compaiono i controlli.
   Senza JavaScript restano i controlli del browser (attributo controls). */
(function () {
  'use strict';

  var video = document.querySelector('.csa-video video');
  if (!video) return;
  var cornice = video.parentNode;
  var ridotto = window.matchMedia('(prefers-reduced-motion: reduce)');
  var visibile = false;
  var avviatoDaUtente = false;

  video.muted = true; // serve anche come proprietà per l'autoplay su iOS
  video.removeAttribute('controls');

  function prova() {
    var p = video.play();
    if (p && p.catch) p.catch(function () { mostraPulsante(); });
  }

  var pulsante = null;
  function mostraPulsante() {
    if (pulsante) { pulsante.hidden = false; return; }
    pulsante = document.createElement('button');
    pulsante.type = 'button';
    pulsante.className = 'csa-play';
    pulsante.setAttribute('aria-label', 'Riproduci il video');
    pulsante.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>';
    pulsante.addEventListener('click', function () {
      avviatoDaUtente = true;
      pulsante.hidden = true;
      video.setAttribute('controls', '');
      prova();
    });
    cornice.appendChild(pulsante);
  }

  function decidi() {
    if (ridotto.matches && !avviatoDaUtente) {
      video.pause();
      mostraPulsante();
      return;
    }
    if (pulsante && !avviatoDaUtente) pulsante.hidden = true;
    if (visibile) prova();
    else video.pause();
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (voci) {
      visibile = voci[0].isIntersecting;
      decidi();
    }, { threshold: 0.25 }).observe(video);
  } else {
    visibile = true;
  }
  if (ridotto.addEventListener) ridotto.addEventListener('change', decidi);
  decidi();
})();
