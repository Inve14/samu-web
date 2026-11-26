/* ==========================================================================
   chi-sono.js — Chi Sono: il foglio cambia colore scorrendo.

   Tre stati per quattro zone: CARTA (testata, ritratti in studio) → ROSSO
   (regia e camera, foto di Verona) → NERO (il video e i contatti, saldati
   al footer). Il colore
   segue lo scorrimento in modo continuo: niente animazioni CSS, niente
   transition, quindi fondo e scritte cambiano nello stesso fotogramma.

   Perché JavaScript e non le animazioni CSS legate allo scroll
   (animation-timeline): su Safari esistono solo dalla versione 26, e
   soprattutto una dissolvenza CSS fra due colori non può garantire il
   contrasto a metà strada. Fra la carta (chiara) e il rosso (scuro) c'è un
   punto in cui il fondo è un grigio-rosa medio: lì né l'inchiostro né il
   crema arrivano a 4,5:1. Qui invece, a ogni fotogramma:
     1. si calcola il fondo mescolando i due stati vicini;
     2. ogni scritta prende il suo colore di progetto per quel lato
        (scuro finché il fondo è più chiaro della soglia, chiaro dopo);
     3. se contro quel fondo non arriva al contrasto minimo, viene spinta
        verso il nero (o il bianco) solo quanto basta.
   La soglia è la luminanza 0,179, il punto in cui nero e bianco hanno lo
   stesso contrasto col fondo (4,58:1): lì le scritte passano da scure a
   chiare in un colpo solo, ed entrambe reggono.

   Movimento ridotto (prefers-reduced-motion): niente sfumatura, gli stati
   scattano a metà di ogni tratto. Senza JavaScript il foglio resta carta,
   come i valori di partenza in css/chi-sono.css.
   ========================================================================== */
(function () {
  'use strict';

  var radice = document.querySelector('.csa');
  // Le foto col fondo bianco fuso nella carta: finché se ne vede una, niente rosso
  var soloCarta = document.querySelectorAll('[data-solo-carta]');
  var citazione = document.querySelector('.csa-citazione');
  var rossa = document.querySelector('[data-zona="rossa"]');
  var video = document.querySelector('.csa-video');
  // Le colonne di foto ai bordi: il taglio fra foto bianca e rossa
  var colonne = document.querySelector('.csa-colonne');
  if (!radice || !soloCarta.length || !citazione || !rossa || !video) return;

  // I tre stati. "Testo" e compagni sono il colore di PROGETTO: quello che
  // si vede a stato fermo. Il contrasto minimo è imposto da contrastoMin.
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

  // Variabile CSS di ogni colore e contrasto minimo contro il fondo.
  // Tutte le scritte stanno a 4,5:1 anche se titoli e capolettera, grandi,
  // basterebbero a 3:1. Il filetto è decorazione: solo un minimo di stacco.
  var VOCI = [
    ['testo', '--testo', 4.5],
    ['tenue', '--testo-tenue', 4.5],
    ['sommario', '--testo-sommario', 4.5],
    ['accento', '--accento', 4.5],
    ['filetto', '--filetto', 1.4]
  ];

  var SOGLIA = 0.179; // luminanza del fondo in cui si passa a scritte chiare

  // ---------- Colore ----------
  function rgb(hex) {
    return [1, 3, 5].map(function (i) { return parseInt(hex.substr(i, 2), 16); });
  }
  // Arrotonda subito agli interi: il contrasto si calcola sul colore che il
  // browser mostra davvero, non su uno con i decimali (a cavallo della
  // soglia la differenza portava a 4,47:1).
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
  // raggiungere il contrasto minimo; ricerca binaria, 12 passi. "hi" resta
  // sempre dalla parte che rispetta il minimo (l'estremo puro, hi = 1, lo
  // rispetta sempre: alla soglia vale 4,58:1).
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

  // ---------- Dove avvengono i cambi ----------
  // Tutto in coordinate di scorrimento, ricalcolato a ogni fotogramma
  // (pochi getBoundingClientRect: così font, immagini e rotazioni del
  // telefono non lasciano punti vecchi).
  function avanzamento() {
    var y = window.pageYOffset;
    var vh = window.innerHeight;
    var max = document.documentElement.scrollHeight - vh;
    function doc(el, lato) { return el.getBoundingClientRect()[lato] + y; }

    // CARTA → ROSSO: comincia quando la citazione entra dal basso, ma mai
    // prima che tutte le foto [data-solo-carta] (ritratto della testata e
    // ritratti in gessato) siano uscite del tutto dallo schermo: il loro
    // fondo bianco si fonde solo con la carta, e la barra in alto è
    // trasparente all'8%, quindi non basta che siano passate sotto la barra.
    // Finisce quando la zona rossa ("In regia") arriva a metà schermo, e
    // comunque non prima di mezzo schermo di scorrimento: se i ritratti
    // finiscono tardi si allunga il tratto, non si anticipa l'inizio.
    //
    // Eccezione: le foto bianche delle colonne ai bordi (da 901px in su)
    // scendono dentro la citazione, fino al taglio con la foto rossa, e
    // cambiano INSIEME al fondo per scelta: non contano. Si riconoscono
    // perché finiscono oltre l'inizio della citazione. Su telefono stanno
    // in cima alla zona bianca, finiscono prima, e contano come sempre.
    var citazioneSu = doc(citazione, 'top');
    var uscitaCarta = 0;
    for (var i = 0; i < soloCarta.length; i++) {
      var giu = doc(soloCarta[i], 'bottom');
      if (giu > citazioneSu + 1) continue;
      uscitaCarta = Math.max(uscitaCarta, giu);
    }
    var inizio1 = Math.max(uscitaCarta, citazioneSu - vh);
    var fine1 = Math.max(doc(rossa, 'top') - vh * 0.5, inizio1 + vh * 0.5);

    // Il taglio fra foto bianca e rossa nelle colonne: dove si trova il
    // centro dello schermo quando il primo tratto è a metà (lì le scritte
    // passano da scure a chiare, e con il movimento ridotto scatta il
    // colore). Misurato dall'inizio della citazione, dentro la citazione.
    taglio = Math.round(Math.min(citazione.offsetHeight,
      Math.max(0, (inizio1 + fine1) / 2 + vh / 2 - citazioneSu)));

    // ROSSO → NERO: comincia quando il video entra dal basso e finisce
    // quando il suo bordo alto arriva a un terzo dello schermo: il video e
    // i contatti sotto stanno già sul nero, che si salda al footer.
    var inizio2 = Math.max(fine1, doc(video, 'top') - vh);
    var fine2 = Math.min(doc(video, 'top') - vh / 3, max);
    if (fine2 < inizio2 + 150) fine2 = Math.min(max, inizio2 + 150);
    if (fine2 <= inizio2) fine2 = inizio2 + 1;

    function tratto(a, b) { return Math.min(1, Math.max(0, (y - a) / (b - a))); }
    return tratto(inizio1, fine1) + tratto(inizio2, fine2);
  }

  // Curva morbida dentro ogni tratto (parte e arriva piano)
  function morbida(p) {
    var i = Math.floor(p);
    var t = p - i;
    return i + t * t * (3 - 2 * t);
  }

  var ridotto = window.matchMedia('(prefers-reduced-motion: reduce)');
  var ultima = -1;
  var inCoda = false;
  var taglio = 0;
  var taglioScritto = -1;

  function aggiorna() {
    inCoda = false;
    var p = avanzamento();
    // Il taglio sposta le foto bianche, e quindi quali contano per la
    // carta: se è cambiato si ricalcola al fotogramma dopo (si ferma in
    // due o tre passi). Le foto non cambiano l'altezza del testo, quindi
    // citazione e zona rossa non si muovono.
    if (colonne && taglio !== taglioScritto) {
      taglioScritto = taglio;
      colonne.style.setProperty('--taglio', taglio + 'px');
      chiedi();
    }
    // Movimento ridotto: si salta da uno stato all'altro a metà del tratto
    p = ridotto.matches ? Math.round(p) : morbida(p);
    if (Math.abs(p - ultima) < 0.0005) return;
    ultima = p;
    var c = colori(p);
    Object.keys(c).forEach(function (k) { radice.style.setProperty(k, c[k]); });
    radice.setAttribute('data-stato', p < 0.5 ? 'carta' : p < 1.5 ? 'rosso' : 'nero');
  }

  function chiedi() {
    if (inCoda) return;
    inCoda = true;
    window.requestAnimationFrame(aggiorna);
  }

  window.addEventListener('scroll', chiedi, { passive: true });
  window.addEventListener('resize', chiedi);
  window.addEventListener('load', chiedi);
  if (ridotto.addEventListener) ridotto.addEventListener('change', function () { ultima = -1; chiedi(); });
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
