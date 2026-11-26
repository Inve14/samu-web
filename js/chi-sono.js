/* ==========================================================================
   chi-sono.js — Chi Sono: il racconto a scorrimento.

   Tutto è legato alla posizione di scorrimento, in modo continuo, a ogni
   fotogramma (requestAnimationFrame): se si torna su, tutto torna indietro
   allo stesso modo. Niente transition o animazioni a tempo.

   1. IL FOGLIO CAMBIA COLORE. Tre stati per quattro zone: CARTA (testata,
      ritratti in studio) → ROSSO (regia e camera, foto di Verona) → NERO
      (il video e i contatti, saldati al footer). Il fondo è un livello
      fisso (.csa-sfondo): carta, con sopra un rosso e un nero di cui si
      cambia solo l'opacità. Le scritte invece cambiano colore: a ogni
      fotogramma
        1. si calcola il fondo mescolando i due stati vicini (la stessa
           mescolanza che fa il browser con l'opacità degli strati);
        2. ogni scritta prende il suo colore di progetto per quel lato
           (scuro finché il fondo è più chiaro della soglia, chiaro dopo);
        3. se contro quel fondo non arriva al contrasto minimo, viene spinta
           verso il nero (o il bianco) solo quanto basta.
      La soglia è la luminanza 0,179, il punto in cui nero e bianco hanno lo
      stesso contrasto col fondo (4,58:1): lì le scritte passano da scure a
      chiare in un colpo solo, ed entrambe reggono. Perché non le
      animazioni CSS legate allo scroll: su Safari esistono solo dalla
      versione 26, e una dissolvenza CSS fra due colori non può garantire il
      contrasto a metà strada.

   2. LE COLONNE (da 901px): le foto bianche e rosse stanno ferme nello
      stesso punto; mentre il fondo passa dalla carta al rosso le bianche
      si dissolvono e le rosse compaiono, con un leggerissimo zoom; mentre
      il fondo passa al nero le rosse si dissolvono, prima che le colonne
      si sgancino.

   3. I BLOCCHI ENTRANO: ogni blocco di testo (e, sotto i 901px, ogni
      coppia di foto) compare in dissolvenza salendo un poco quando entra
      dal basso e si attenua quando esce in alto. Il video entra con un
      leggero ingrandimento.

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
  var foto = tutti('.csa-foto');
  var fotoBianche = tutti('.csa-foto--bianca');
  var fotoRosse = tutti('.csa-foto--rossa');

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

  // ---------- Misure (solo quando cambia l'impaginazione) ----------
  // offsetTop non risente delle transform che lo script stesso applica.
  function suNellaPagina(el) {
    var t = 0;
    while (el) { t += el.offsetTop; el = el.offsetParent; }
    return t;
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
      rossaGiu: suNellaPagina(rossa) + rossa.offsetHeight,
      videoSu: suNellaPagina(cornice),
      uscitaCarta: 0
    };
    m.citGiu = m.citSu + citazione.offsetHeight;
    soloCarta.forEach(function (el) {
      m.uscitaCarta = Math.max(m.uscitaCarta, suNellaPagina(el) + el.offsetHeight);
    });
    m.blocchi = blocchi.map(function (el) {
      return { el: el, su: suNellaPagina(el), h: el.offsetHeight };
    });
    // Con le colonne le foto sono sticky: la loro posizione non serve
    m.foto = m.colonne ? [] : foto.map(function (el) {
      return { el: el, su: suNellaPagina(el), h: el.offsetHeight };
    });
    // I due passaggi di colore, in px di scorrimento.
    // CARTA → ROSSO: per tutto il tratto in cui la frase della citazione è
    // ferma al centro (dal momento in cui si aggancia sotto la barra a
    // quello in cui si sgancia); mai prima che il ritratto della testata sia
    // uscito dallo schermo. Con il movimento ridotto la citazione è alta
    // uno schermo: il tratto si riduce a un punto, quando la citazione
    // riempie lo schermo, e lì il colore scatta.
    m.a1 = Math.max(m.uscitaCarta, m.citSu - m.barra);
    m.b1 = Math.max(m.a1 + 1, m.citGiu - vh);
    // ROSSO → NERO. Con le colonne: nello schermo vuoto alla fine della zona
    // rossa, e finisce quando le colonne si sganciano (il fondo della zona
    // rossa tocca il fondo dello schermo). Senza: quando il video entra dal
    // basso, fino a quando il suo bordo alto arriva a un terzo di schermo.
    if (m.colonne) {
      m.b2 = m.rossaGiu - vh;
      m.a2 = Math.max(m.b1, m.b2 - 0.7 * vh);
    } else {
      m.a2 = Math.max(m.b1, m.videoSu - vh);
      m.b2 = Math.min(m.videoSu - vh / 3, m.max);
    }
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

  var gestiti = [stratoRosso, stratoNero, cornice].concat(blocchi, foto, frase ? [frase] : [],
    foto.map(function (f) { return f.querySelector('img'); }));

  function pulisci() {
    gestiti.forEach(function (el) {
      if (!el) return;
      ['opacity', 'transform'].forEach(function (p) {
        el.style[p] = '';
        el['__csa_' + p] = undefined;
      });
    });
  }

  function limita(t) { return t < 0 ? 0 : t > 1 ? 1 : t; }
  function liscia(t) { t = limita(t); return t * t * (3 - 2 * t); }
  function tratto(y, a, b) { return limita((y - a) / (b - a)); }
  function n(x, d) { return x.toFixed(d); }

  // Entrata e uscita di un blocco, dalla posizione sullo schermo del suo
  // bordo alto (su) e basso (giu): pieno quando il bordo alto è salito
  // sopra il 75% dello schermo e finché il bordo basso non scende sotto
  // un quarto di schermo dalla barra. Fuori da lì sfuma; entrando sale di
  // 48px, uscendo sale ancora di 24px.
  function rivela(el, su, giu, m) {
    var dentro = liscia((m.vh - su) / (0.25 * m.vh));
    var fuori = liscia((giu - m.barra) / (0.25 * m.vh));
    var o = Math.min(dentro, fuori);
    var dy = (1 - dentro) * 48 - (1 - fuori) * 24;
    scrivi(el, 'opacity', o >= 0.999 ? '1' : n(o, 3));
    scrivi(el, 'transform', 'translate3d(0,' + n(dy, 1) + 'px,0)');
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
    var p1 = anima ? liscia(t1) : Math.round(t1);
    var p2 = anima ? liscia(t2) : Math.round(t2);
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
    for (var i = 0; i < m.blocchi.length; i++) {
      var b = m.blocchi[i];
      rivela(b.el, b.su - y, b.su - y + b.h, m);
    }

    // La frase della citazione: il suo palco è sticky, quindi la posizione
    // si calcola (sale fino alla barra, resta ferma, poi risale)
    if (frase) {
      var palcoSu = Math.min(Math.max(m.citSu - y, m.barra), m.citGiu - y - m.palcoH);
      var fraseSu = palcoSu + (m.palcoH - m.fraseH) / 2;
      rivela(frase, fraseSu, fraseSu + m.fraseH, m);
    }

    // 3. Il video entra ingrandendosi appena
    var s = 0.9 + 0.1 * liscia(tratto(y, m.v1, m.v2));
    scrivi(cornice, 'transform', s >= 0.9999 ? 'none' : 'scale(' + n(s, 4) + ')');

    // 4. Le foto
    if (m.colonne) {
      // Dissolvenza incrociata nello stesso punto, legata al cambio di
      // colore: le bianche sfumano e si avvicinano appena, le rosse
      // compaiono e si posano; poi, verso il nero, le rosse spariscono.
      var j, img;
      for (j = 0; j < fotoBianche.length; j++) {
        scrivi(fotoBianche[j], 'opacity', n(1 - p1, 3));
        img = fotoBianche[j].querySelector('img');
        scrivi(img, 'transform', 'scale(' + n(1 + 0.05 * p1, 4) + ')');
      }
      for (j = 0; j < fotoRosse.length; j++) {
        scrivi(fotoRosse[j], 'opacity', n(p1 * (1 - p2), 3));
        img = fotoRosse[j].querySelector('img');
        scrivi(img, 'transform', 'scale(' + n(1.05 - 0.05 * p1, 4) + ')');
      }
    } else {
      // Sotto i 901px le coppie di foto entrano come i blocchi
      for (var k = 0; k < m.foto.length; k++) {
        var f = m.foto[k];
        rivela(f.el, f.su - y, f.su - y + f.h, m);
      }
    }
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
