/* ==========================================================================
   chi-sono.js — Chi Sono: il racconto a scorrimento.

   Tutto è legato alla posizione di scorrimento, in modo continuo, a ogni
   fotogramma (requestAnimationFrame): se si torna su, tutto torna indietro
   allo stesso modo. Niente transition o animazioni a tempo, a parte le
   luci dello sfondo (sotto). Ogni passaggio segue una curva morbida
   (ease-in-out, `morbida()`): comincia piano, accelera a metà e si posa
   piano. Il progresso delle animazioni non salta con lo scorrimento ma lo
   insegue (5, sotto).

   1. IL FOGLIO CAMBIA COLORE. Tre stati: CARTA (testata, zona bianca) →
      BORDEAUX (citazione e zona rossa) → NERO (il video e i contatti,
      saldati al footer). Il fondo è un livello fisso (.csa-sfondo): carta,
      con sopra un bordeaux e un nero di cui si cambia solo l'opacità. Le
      scritte invece cambiano colore: a ogni fotogramma si calcola il fondo
      mescolando i due stati vicini, ogni scritta prende il suo colore di
      progetto per quel lato (scuro finché il fondo è più chiaro della
      soglia, chiaro dopo) e, se non arriva al contrasto minimo, viene
      spinta verso il nero o il bianco quanto basta. La soglia è la
      luminanza 0,179, in cui nero e bianco hanno lo stesso contrasto
      (4,58:1): lì le scritte passano da scure a chiare in un colpo solo.
      L'unica scritta sullo schermo in quel momento è la citazione, e in
      quel punto è in dissolvenza (opacità zero): il salto non si vede.

   2. LE LUCI. Nel bordeaux ci sono macchie di luce fuori fuoco (LUCI):
      piccole immagini con un gradiente radiale, create qui, ingrandite e
      mosse lentissime dal CSS (solo transform). La loro opacità segue lo
      scorrimento: compaiono dopo il punto in cui le scritte diventano
      chiare, e il nero le copre nel passaggio finale; quando non si vedono
      sono in pausa. Per il contrasto conta il punto più chiaro che le luci
      possono fare sovrapponendosi tutte al massimo (CHIARO): le scritte
      chiare sono calcolate contro quello, quindi reggono anche se una
      macchia passa dietro.

   3. IL PALCO (da 900px, movimento non ridotto: classe .csa--palco).
      - Zona bianca: i testi fra le colonne di ritratti ferme ai bordi;
        mentre esce l'ultimo testo i ritratti si dissolvono nella carta, e
        le colonne si sganciano quando sono a opacità zero. Un quarto di
        schermo vuoto.
      - La scena: un palco fermo sotto la barra, in cui si succedono, con
        durate in schermi di scorrimento (DURATE) e ogni fase che parte
        quando la precedente è all'80%: la citazione,
        mentre il fondo passa dalla carta al bordeaux; verona-1 a tutto
        schermo, che si restringe verso sinistra; i testi della diretta a
        destra; una pausa; i testi escono e verona-3 prende il posto di
        verona-1; verona-3 si restringe verso destra; il montaggio a
        sinistra; una pausa; poi tutto si dissolve mentre il fondo va al
        nero, e arriva il video.
      - Restringere una foto: la cornice (overflow hidden) si restringe con
        una scala, e la foto dentro ha la scala inversa, così non si
        deforma: solo transform. Intanto la foto scorre dentro la cornice
        perché il riquadro con testa e mani di Samuele (data-soggetto)
        resti al centro della parte visibile, o almeno con la testa dentro
        se tutto non ci sta; e non lascia mai un bordo scoperto.

   4. IL FLUSSO (sotto i 900px, o movimento ridotto): una colonna. Ogni
      blocco di testo (e i ritratti affiancati) compare in dissolvenza
      salendo un poco quando entra dal basso e si attenua uscendo in alto.
      La citazione è ferma al centro mentre il fondo cambia. Ogni foto di
      Verona entra in dissolvenza a tutta larghezza, poi si riduce appena
      mentre sotto entra il suo testo, ed esce in dissolvenza.

   5. L'INSEGUIMENTO. Tutte le animazioni (opacità, scale, restringimenti,
      colori) seguono un progresso che a ogni fotogramma si avvicina allo
      scorrimento vero del 16% della distanza: lo raggiunge in circa 300
      ms, così i passi della rotellina (circa 100px) diventano un
      movimento continuo. Oltre 0,15 schermi (almeno 150px) di distanza
      accelera senza salti (scorrendo veloce recupera subito), e non va
      mai oltre 0,4 schermi. Le fasi vicine a uno sgancio (colonne, palco)
      finiscono più lontano di così, e una guardia sulla posizione vera
      tiene comunque a zero ritratti e contenuto del palco quando si
      sganciano (serve solo con i lanci): una foto o un testo non scorrono
      mai via ancora visibili. La posizione della pagina e del palco resta
      quella vera. Quando il progresso ha raggiunto lo scorrimento il ciclo
      si ferma. Con il movimento ridotto niente inseguimento.

   Prestazioni: le misure (dove sta ogni elemento, e le altezze della
   riga vuota delle colonne e della scena, che lo script calcola) si
   prendono solo quando cambia l'impaginazione (resize, caricamento,
   font); durante lo scorrimento ci sono solo conti e si scrivono solo
   transform e opacity, e solo se il valore è cambiato.

   Movimento ridotto: flusso senza animazioni né palco, luci ferme; i
   colori scattano da uno stato all'altro a metà di ogni passaggio, cioè
   per sezione. Senza JavaScript il foglio resta carta, niente palco, e
   tutto è visibile.
   ========================================================================== */
(function () {
  'use strict';

  function tutti(sel, base) {
    return Array.prototype.slice.call((base || document).querySelectorAll(sel));
  }

  var radice = document.querySelector('.csa');
  var colonne = document.querySelector('.csa-colonne');
  var scena = document.querySelector('.csa-scena');
  var video = document.querySelector('.csa-video');
  if (!radice || !colonne || !scena || !video) return;

  var palco = scena.querySelector('.csa-palco');
  var citazione = scena.querySelector('.csa-citazione');
  var citPalco = citazione.querySelector('.csa-citazione-palco');
  var frase = citazione.querySelector('p');
  var stratoRosso = document.querySelector('.csa-sfondo-rosso');
  var stratoNero = document.querySelector('.csa-sfondo-nero');
  var luci = document.querySelector('.csa-luci');
  var cornice = video.querySelector('.csa-video-cornice') || video;
  // Foto col fondo bianco fuso nella carta (il ritratto della testata): il
  // rosso non comincia finché se ne vede una
  var soloCarta = tutti('[data-solo-carta]');
  var blocchiBianchi = tutti('.csa-blocco', colonne);
  var fotoBianche = tutti('.csa-foto--bianca');
  var quadri = tutti('.csa-quadro', scena);
  // I testi della scena, a gruppi: quelli accanto a verona-1, quelli
  // accanto a verona-3
  var gruppi = tutti('.csa-testi', scena).map(function (g) { return tutti('.csa-blocco', g); });
  var blocchiRossi = [].concat.apply([], gruppi);

  var modoPalco = window.matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)');
  var ridotto = window.matchMedia('(prefers-reduced-motion: reduce)');

  // I tre stati. "Testo" e compagni sono il colore di PROGETTO: quello che
  // si vede a stato fermo. Il fondo CARTA e il NERO sono quelli degli strati
  // in css/chi-sono.css; il fondo BORDEAUX è BASE_ROSSA.
  var BASE_ROSSA = '#240b10';
  var STATI = [
    { // CARTA — com'era la pagina
      fondo: '#ece8df', testo: '#17171b', tenue: '#5d5b57',
      sommario: '#3a3935', filetto: '#c9c3b6', accento: '#8a5e22'
    },
    { // BORDEAUX — le ombre delle foto di Verona
      fondo: BASE_ROSSA, testo: '#f7efe3', tenue: '#e6cfc0',
      sommario: '#f0e3d3', filetto: '#8e4a3f', accento: '#c9a26b'
    },
    { // NERO — i colori del resto del sito (style.css)
      fondo: '#0e0e10', testo: '#f2f2f0', tenue: '#9a9aa2',
      sommario: '#d8d8dc', filetto: '#34343b', accento: '#c9a26b'
    }
  ];

  // Le luci: colore (dalle foto di Verona), opacità di picco, centro (% dello
  // schermo), diametro (vmax), movimento (@keyframes csa-deriva-N), durata e
  // ritardo (s). Prima le ombre e le masse di vino e mattone, poi le
  // macchie corallo, poco opache, infine tre punti pesca, piccoli e tenui.
  // Le opacità sono tarate perché anche con tutte le macchie sovrapposte al
  // massimo nello stesso punto il testo chiaro resti sopra 5:1 (CHIARO).
  var LUCI = [
    ['#2d121d', 0.9, 50, 100, 110, 1, 38, -9],
    ['#400c11', 0.9, 20, 70, 115, 2, 34, -21],
    ['#571a22', 0.7, 78, 22, 95, 3, 31, -5],
    ['#6a2926', 0.5, 12, 18, 80, 1, 27, -16],
    ['#7c3a36', 0.35, 88, 82, 70, 2, 36, -11],
    ['#982429', 0.35, 58, 58, 60, 3, 24, -3],
    ['#ad5456', 0.16, 26, 44, 50, 2, 29, -14],
    ['#bd6154', 0.12, 80, 56, 40, 1, 22, -8],
    ['#e6604e', 0.08, 62, 12, 32, 3, 33, -25],
    ['#fdd6c2', 0.06, 36, 30, 7, 1, 21, -6],
    ['#e0bcaf', 0.05, 70, 72, 5, 2, 26, -17],
    ['#fdd6c2', 0.04, 90, 36, 4, 3, 30, -12]
  ];

  // Variabile CSS di ogni colore e contrasto minimo contro il fondo. Le
  // scritte puntano a 4,6:1 per stare sopra 4,5 anche con l'arrotondamento
  // del browser quando mescola gli strati. Il filetto è decorazione.
  var VOCI = [
    ['testo', '--testo', 4.6],
    ['tenue', '--testo-tenue', 4.6],
    ['sommario', '--testo-sommario', 4.6],
    ['accento', '--accento', 4.6],
    ['filetto', '--filetto', 1.4]
  ];

  var SOGLIA = 0.179; // luminanza del fondo in cui si passa a scritte chiare

  // Quanto è larga, in frazione del passaggio carta → bordeaux, la
  // dissolvenza della citazione intorno al punto in cui le scritte cambiano
  // lato: 0,12 per parte (un ottavo di schermo prima e uno dopo); prima e
  // dopo la frase resta piena per circa mezzo schermo in tutto.
  var BUCO = 0.12;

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

  // Il colore più chiaro che le luci possono dare: ogni macchia al suo
  // picco, sovrapposta alle altre nell'ordine in cui il browser le dipinge,
  // canale per canale presa solo se lo schiarisce. È un limite superiore:
  // nessun punto reale dello sfondo è più chiaro.
  var CHIARO = (function () {
    var v = S[1].fondo.slice();
    LUCI.forEach(function (l) {
      var c = rgb(l[0]), a = l[1];
      v = v.map(function (x, i) { return Math.max(x, x * (1 - a) + c[i] * a); });
    });
    return v.map(Math.ceil);
  })();

  // pos va da 0 (carta) a 1 (bordeaux) a 2 (nero); luce è l'opacità delle
  // luci. Due fondi: il più scuro (senza luci), che conta per le scritte
  // scure e per decidere il lato, e il più chiaro (con le luci al massimo
  // dove si sovrappongono), che conta per le scritte chiare.
  function colori(pos, luce) {
    var i = pos < 1 ? 0 : 1;
    var t = pos - i;
    var conLuci = mescola(S[1].fondo, CHIARO, luce);
    var scuro = mescola(S[i].fondo, S[i + 1].fondo, t);
    var chiaroF = i === 0 ? mescola(S[0].fondo, conLuci, t) : mescola(conLuci, S[2].fondo, t);
    var chiaro = luminanza(scuro) < SOGLIA;
    var lFondo = luminanza(chiaro ? chiaroF : scuro);
    var out = { '--fondo': css(scuro) };
    VOCI.forEach(function (v) {
      var base;
      if (!chiaro) base = S[0][v[0]];                       // solo fra carta e bordeaux
      else if (i === 0) base = S[1][v[0]];                   // già nel lato bordeaux
      else base = mescola(S[1][v[0]], S[2][v[0]], t);        // fra bordeaux e nero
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
  function fra(x, a, b) { return x < a ? a : x > b ? b : x; }
  function n(x, d) { return x.toFixed(d); }

  // Il punto del passaggio carta → bordeaux in cui il fondo scende sotto la
  // soglia e le scritte cambiano lato: POS_CAMBIO in avanzamento del
  // colore, CAMBIO in frazione di scorrimento. Due ricerche binarie.
  var POS_CAMBIO = (function () {
    var lo = 0, hi = 1;
    for (var i = 0; i < 30; i++) {
      var m = (lo + hi) / 2;
      if (luminanza(mescola(S[0].fondo, S[1].fondo, m)) < SOGLIA) hi = m; else lo = m;
    }
    return hi;
  })();
  var CAMBIO = (function () {
    var lo = 0, hi = 1;
    for (var i = 0; i < 30; i++) {
      var t = (lo + hi) / 2;
      if (morbida(t) < POS_CAMBIO) lo = t; else hi = t;
    }
    return hi;
  })();
  // Le luci: zero fino al cambio di lato, piene a fine passaggio
  function opacitaLuci(p1) { return morbida((p1 - POS_CAMBIO) / (1 - POS_CAMBIO)); }

  // ---------- Le luci ----------
  // Una macchia: 128px, un gradiente radiale quasi gaussiano che arriva a
  // zero sul bordo. Ingrandita dal browser resta morbida, e il browser la
  // tiene in memoria alla sua misura, non a quella dello schermo.
  var macchie = {};
  function macchia(colore) {
    if (macchie[colore]) return macchie[colore];
    var tela = document.createElement('canvas');
    tela.width = tela.height = 128;
    var g = tela.getContext('2d');
    if (!g) return '';
    var r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    var c = rgb(colore).join(',');
    for (var i = 0; i <= 10; i++) {
      var t = i / 10;
      var a = Math.exp(-4.5 * t * t) * (1 - Math.pow(t, 6));
      r.addColorStop(t, 'rgba(' + c + ',' + n(a, 4) + ')');
    }
    g.fillStyle = r;
    g.fillRect(0, 0, 128, 128);
    macchie[colore] = tela.toDataURL('image/png');
    return macchie[colore];
  }

  if (luci) {
    LUCI.forEach(function (l) {
      var img = document.createElement('img');
      img.alt = '';
      img.src = macchia(l[0]);
      var s = img.style;
      s.left = l[2] + '%';
      s.top = l[3] + '%';
      s.width = s.height = l[4] + 'vmax';
      s.marginLeft = s.marginTop = (-l[4] / 2) + 'vmax';
      s.opacity = l[1];
      s.animationName = 'csa-deriva-' + l[5];
      s.animationDuration = l[6] + 's';
      s.animationDelay = l[7] + 's';
      luci.appendChild(img);
    });
  }

  // ---------- Misure (solo quando cambia l'impaginazione) ----------
  // offsetTop non risente delle transform che lo script stesso applica.
  function suNellaPagina(el) {
    var t = 0;
    while (el) { t += el.offsetTop; el = el.offsetParent; }
    return t;
  }
  function posto(el) {
    return { el: el, su: suNellaPagina(el), h: el.offsetHeight };
  }

  // ---------- Le fasi del palco ----------
  // Durate in schermi di scorrimento (altezze della finestra), così la
  // sequenza scala con la finestra. Fasi vicine si sovrappongono: la
  // successiva parte quando la precedente è all'80% (SOVRAPPOSIZIONE). Non
  // si muove niente solo nelle due pause di lettura e nel respiro vuoto
  // color carta. Dalla fine dell'ultimo testo bianco al video in posizione
  // sono circa sei schermi.
  var DURATE = {
    dissolvenza: 0.5,      // i ritratti si dissolvono nella carta
    respiro: 0.25,         // schermo vuoto, solo carta
    passaggio: 1.0,        // carta → bordeaux, con la citazione
    citazioneEntra: 0.15,
    citazioneEsce: 0.2,    // parte al 90% del passaggio
    verona1Entra: 0.35,
    stringe: 0.5,          // ognuno dei due restringimenti
    testo: 0.25,           // entrata di un blocco di testo
    sfasati: 0.12,         // fra un blocco e il successivo dello stesso gruppo
    pausa: 0.4,            // ognuna delle due pause di lettura
    testiEscono: 0.16,     // poi l'incrocio: insieme fanno 0,6
    incrocio: 0.44,        // verona-1 esce, verona-3 entra
    fine: 0.26             // verona-3 e il montaggio escono (il fondo va al nero)
  };
  var SOVRAPPOSIZIONE = 0.8;
  // Entrata e uscita dei blocchi nel flusso e dei testi della zona bianca
  // (rivela): il 35% di schermo
  var RAMPA = 0.35;

  // L'inseguimento: a ogni fotogramma (a 60 al secondo) il progresso delle
  // animazioni copre il 16% della distanza dallo scorrimento vero, quindi
  // lo raggiunge in circa 300 ms, anche se la rotellina scorre a scatti.
  // Oltre una certa distanza (morbido(): 0,15 schermi, ma almeno 150px,
  // più di un passo di rotellina) recupera anche il 35% dell'eccesso a ogni
  // fotogramma: scorrendo veloce non resta indietro, e senza salti.
  // RITARDO_MAX (0,4 schermi) è il limite rigido, che tocca solo con lanci
  // velocissimi. Vale solo per il progresso delle animazioni, mai per la
  // posizione della pagina o del palco.
  var INSEGUE = 0.16;
  var RECUPERA = 0.35;
  var RITARDO_MAX = 0.4;
  function morbido(vh) { return Math.max(0.15 * vh, 150); }
  // La guardia agli sganci: ritratti e contenuto del palco sono a zero
  // quando la posizione VERA arriva a uno sgancio, anche se l'animazione è
  // indietro (si chiude negli ultimi GUARDIA px). Le fasi vicine a uno
  // sgancio finiscono almeno m.margine prima: il ritardo normale
  // (morbido()) più 60px. Così la guardia interviene solo con i lanci.
  var GUARDIA = 30;

  // L'inversa di morbida(): a che punto del tratto la curva vale v
  function inversaMorbida(v) {
    var lo = 0, hi = 1;
    for (var i = 0; i < 20; i++) {
      var t = (lo + hi) / 2;
      if (morbida(t) < v) lo = t; else hi = t;
    }
    return hi;
  }

  var M = null;
  function misura() {
    var vh = window.innerHeight;
    var m = {
      vh: vh,
      // .csa ha padding-top uguale all'altezza della barra
      barra: parseFloat(window.getComputedStyle(radice).paddingTop) || 0,
      palco: radice.classList.contains('csa--palco'),
      uscitaCarta: 0
    };
    soloCarta.forEach(function (el) {
      m.uscitaCarta = Math.max(m.uscitaCarta, suNellaPagina(el) + el.offsetHeight);
    });
    m.bianchi = blocchiBianchi.map(posto);
    if (m.palco) misuraPalco(m); else misuraFlusso(m);
    // Dopo: misuraPalco dà alla scena l'altezza che serve
    m.max = document.documentElement.scrollHeight - vh;
    m.videoSu = suNellaPagina(cornice);
    m.b2 = Math.min(m.videoSu - vh / 3, m.max);
    if (m.b2 < m.a2 + 150) m.b2 = Math.min(m.max, m.a2 + 150);
    if (m.b2 <= m.a2) m.b2 = m.a2 + 1;
    // Il video si ingrandisce da quando entra a quando il suo bordo alto è
    // al 40% dello schermo (o prima, se la pagina finisce prima)
    m.v1 = m.videoSu - vh;
    m.v2 = Math.max(m.v1 + 1, Math.min(m.videoSu - 0.4 * vh, m.max));
    m.chiaro = CHIARO;
    M = m;
    window.__csaMisure = m; // per le verifiche dalla console
    window.__csaProgresso = function () { return yAnim; };
  }

  function misuraPalco(m) {
    var vh = m.vh, D = DURATE;
    var rit = m.margine = morbido(vh) + 60;
    function s(schermi) { return schermi * vh; }
    function da(inizio, durata) { return [inizio, inizio + s(durata)]; }
    // La fase che parte quando la precedente è all'80%
    function poi(prima, durata) {
      return da(prima[0] + SOVRAPPOSIZIONE * (prima[1] - prima[0]), durata);
    }

    // Geometria delle foto. La foto ha la misura che copre il palco (cw ×
    // ch); la cornice alla fine del restringimento è `fine` (x0 y0 x1 y1),
    // nella sua metà del palco, con un margine intorno e uno spazio verso
    // la metà dei testi.
    var W = palco.clientWidth, H = palco.clientHeight;
    m.W = W;
    m.H = H;
    var mx = fra(0.04 * W, 32, 64), my = fra(0.07 * H, 24, 64), g = fra(0.025 * W, 24, 48);
    m.quadri = quadri.map(function (q) {
      var img = q.querySelector('img');
      var nw = +img.getAttribute('width') || 3, nh = +img.getAttribute('height') || 2;
      var k = Math.max(W / nw, H / nh);
      var cw = nw * k, ch = nh * k;
      var sog = (q.getAttribute('data-soggetto') || '0 0 1 1').split(/\s+/).map(Number);
      var fine = q.getAttribute('data-verso') === 'destra'
        ? [W / 2 + g / 2, my, W - mx, H - my]
        : [mx, my, W / 2 - g / 2, H - my];
      var b = [sog[0] * cw, sog[1] * ch, sog[2] * cw, sog[3] * ch];
      var fw = fine[2] - fine[0], fh = fine[3] - fine[1];
      // Scala finale della foto: quella che fa stare il soggetto nella
      // cornice ristretta (con un 8% d'aria), al più 1,05, ma mai così
      // piccola da lasciare scoperta la cornice
      var adatta = Math.min(0.92 * fw / (b[2] - b[0]), 0.92 * fh / (b[3] - b[1]));
      var copre = Math.max(fw / cw, fh / ch);
      img.style.width = n(cw, 1) + 'px';
      img.style.height = n(ch, 1) + 'px';
      return { el: q, img: img, cw: cw, ch: ch, b: b, fine: fine, sFine: Math.max(copre, Math.min(1.05, adatta)) };
    });

    // I testi entrano mentre il restringimento finisce: dal momento in cui
    // la cornice ha lasciato libero il loro spazio (con 12px d'aria), e non
    // prima del 75% del restringimento. `libera` è la frazione di
    // restringimento a cui succede.
    var p0 = palco.getBoundingClientRect().left;
    function bordi(blocchi) {
      return blocchi.reduce(function (r, el) {
        var b = el.getBoundingClientRect();
        return [Math.min(r[0], b.left - p0), Math.max(r[1], b.right - p0)];
      }, [Infinity, -Infinity]);
    }
    var destra = bordi(gruppi[0]), sinistra = bordi(gruppi[1]);
    var q1 = m.quadri[0], q3 = m.quadri[1];
    var libera = [
      limita((W - (destra[0] - 12)) / (W - q1.fine[2])),
      limita((sinistra[1] + 12) / q3.fine[0])
    ];
    function testi(stringe, gruppo) {
      var inizio = stringe[0] + Math.max(0.75, inversaMorbida(libera[gruppo])) * (stringe[1] - stringe[0]);
      return gruppi[gruppo].map(function (el, j) { return da(inizio + j * s(D.sfasati), D.testo); });
    }

    // I ritratti si dissolvono quando l'uscita dell'ultimo testo bianco è
    // all'80%. Le colonne si sganciano m.margine dopo la fine della
    // dissolvenza. Lo sgancio avviene quando la griglia finisce in fondo
    // allo schermo, quindi la sua riga vuota (--coda) è alta quanto serve.
    var ultimo = m.bianchi[m.bianchi.length - 1];
    var uscito = ultimo.su + ultimo.h - m.barra;
    var inizio = uscito - (1 - SOVRAPPOSIZIONE) * RAMPA * vh;
    m.dissolvenza = da(inizio, D.dissolvenza);
    var zona = colonne.querySelector('.csa-zona--carta-testo');
    var rigaGiu = suNellaPagina(zona) + zona.offsetHeight;
    colonne.style.setProperty('--coda', n(m.dissolvenza[1] + rit + vh - rigaGiu, 1) + 'px');
    var giuColonne = suNellaPagina(colonne) + colonne.offsetHeight;
    m.sgancio = giuColonne - vh;
    // Il respiro, poi carta → bordeaux. Il palco deve essere fermo da
    // m.margine quando entra la citazione (tornando su, la citazione è già
    // sparita quando il palco si sgancia): la scena sale sulle colonne
    // (margin-top negativo) quanto serve, ma mai sui testi bianchi. Il
    // palco può fermarsi prima che le colonne si sgancino: è vuoto.
    m.a1 = m.dissolvenza[1] + s(D.respiro);
    var suScena = Math.max(m.a1 - rit + m.barra, rigaGiu);
    scena.style.marginTop = n(suScena - giuColonne, 1) + 'px';
    m.ferma = suNellaPagina(scena) - m.barra;
    m.a1 = Math.max(m.a1, m.ferma + rit);
    m.b1 = m.a1 + s(D.passaggio);

    var F = {};
    F.citazioneEntra = da(m.a1, D.citazioneEntra);
    F.citazioneEsce = da(m.a1 + 0.9 * s(D.passaggio), D.citazioneEsce);
    // verona-1 entra quando la citazione è uscita: il testo non sta mai
    // sopra una foto. Così anche fra i testi che escono e verona-3.
    F.verona1Entra = da(F.citazioneEsce[1], D.verona1Entra);
    F.verona1Stringe = poi(F.verona1Entra, D.stringe);
    var testi1 = testi(F.verona1Stringe, 0);
    F.testi1Escono = da(testi1[testi1.length - 1][1] + s(D.pausa), D.testiEscono);
    F.incrocio = da(F.testi1Escono[1], D.incrocio);
    F.verona3Stringe = poi(F.incrocio, D.stringe);
    var testi2 = testi(F.verona3Stringe, 1);
    F.fine = da(testi2[testi2.length - 1][1] + s(D.pausa), D.fine);
    m.fasi = F;
    m.entrate = testi1.concat(testi2);
    m.a2 = F.fine[0];

    // Il punto in cui ogni testo è pieno, a metà della sua pausa (per
    // portarci la pagina quando ci arriva la tastiera)
    var uscite = [F.testi1Escono[0], F.fine[0]];
    m.momenti = m.entrate.map(function (e, k) {
      return Math.round((e[1] + uscite[k < testi1.length ? 0 : 1]) / 2);
    });

    // La scena è alta quanto serve: il palco riparte m.margine dopo che
    // tutto è uscito
    m.riparte = F.fine[1] + rit;
    scena.style.height = n(m.riparte - m.ferma + H, 1) + 'px';
  }

  function misuraFlusso(m) {
    var vh = m.vh;
    m.citSu = suNellaPagina(citazione);
    m.citGiu = m.citSu + citazione.offsetHeight;
    m.citPalcoH = citPalco.offsetHeight;
    m.fraseH = frase.offsetHeight;
    // CARTA → BORDEAUX: per tutto il tratto in cui la frase è ferma al
    // centro; mai prima che il ritratto della testata sia uscito. Con il
    // movimento ridotto la citazione è alta uno schermo: il tratto si
    // riduce a un punto, e lì il colore scatta.
    m.a1 = Math.max(m.uscitaCarta, m.citSu - m.barra);
    m.b1 = Math.max(m.a1 + 1, m.citGiu - vh);
    m.bianche = fotoBianche.map(posto);
    m.rossi = blocchiRossi.map(posto);
    // Le foto: tratto di entrata e di uscita (60% della foto, almeno il 35%
    // dello schermo, al più metà schermo) e il primo testo che le segue
    m.quadri = quadri.map(function (q, i) {
      var p = posto(q);
      p.rampa = Math.min(0.5 * (vh - m.barra), Math.max(0.6 * p.h, RAMPA * vh));
      p.testo = posto(gruppi[i][0]);
      return p;
    });
    // BORDEAUX → NERO: comincia quando l'ultimo blocco ("Al montaggio") è
    // al centro dello schermo e finisce quando il video è a un terzo
    var ur = m.rossi[m.rossi.length - 1];
    m.a2 = Math.max(m.b1, ur.su + ur.h / 2 - (m.barra + vh) / 2);
  }

  // ---------- Scrittura (solo se il valore cambia) ----------
  function scrivi(el, prop, valore) {
    var k = '__csa_' + prop;
    if (el[k] === valore) return;
    el[k] = valore;
    el.style[prop] = valore;
  }

  var tutteLeFoto = fotoBianche.concat(quadri);
  var gestiti = [stratoRosso, stratoNero, luci, cornice, frase, scena].concat(blocchiBianchi, blocchiRossi,
    tutteLeFoto, tutteLeFoto.map(function (f) { return f.querySelector('img'); }));

  function pulisci() {
    colonne.style.removeProperty('--coda');
    gestiti.forEach(function (el) {
      if (!el) return;
      ['opacity', 'transform', 'width', 'height', 'marginTop', 'pointerEvents'].forEach(function (p) {
        el.style[p] = '';
        el['__csa_' + p] = undefined;
      });
    });
  }

  function opacita(el, o) {
    scrivi(el, 'opacity', o >= 0.999 ? '1' : n(o, 3));
  }

  // Entrata e uscita di un blocco nel flusso, dalla posizione sullo schermo
  // del suo bordo alto (su) e basso (giu): pieno quando il bordo alto è
  // salito sopra il 65% dello schermo e finché il bordo basso resta più giù
  // del 35% di schermo sotto la barra. Fuori da lì sfuma; entrando sale di
  // 40px, uscendo sale ancora di 20px. `k` moltiplica l'opacità.
  function rivela(el, su, giu, m, k) {
    var dentro = morbida((m.vh - su) / (RAMPA * m.vh));
    var fuori = morbida((giu - m.barra) / (RAMPA * m.vh));
    var o = Math.min(dentro, fuori) * (k === undefined ? 1 : k);
    var dy = (1 - dentro) * 40 - (1 - fuori) * 20;
    opacita(el, o);
    scrivi(el, 'transform', 'translate3d(0,' + n(dy, 1) + 'px,0)');
  }

  // Un blocco di testo nel palco: entra salendo di 24px, esce salendo di
  // 12px. Prende i click solo quando si vede. `guardia` moltiplica
  // l'opacità.
  function testo(el, dentro, fuori, guardia) {
    var o = dentro * (1 - fuori) * guardia;
    opacita(el, o);
    scrivi(el, 'transform', 'translate3d(0,' + n((1 - dentro) * 24 - fuori * 12, 1) + 'px,0)');
    scrivi(el, 'pointerEvents', o > 0.5 ? 'auto' : 'none');
  }

  // Una coordinata della foto dentro la cornice [w0, w1]: c è la misura
  // della foto, [b0, b1] il soggetto (in px della foto), s la scala.
  // Il soggetto al centro della cornice se ci sta (con il 4% di margine),
  // altrimenti con il suo inizio (la testa) al margine; poi limitata perché
  // la foto copra sempre tutta la cornice. È continua: al confine fra i due
  // casi le due posizioni coincidono.
  function asse(w0, w1, c, b0, b1, s) {
    var margine = 0.04 * (w1 - w0);
    var t = Math.max((w0 + w1) / 2 - s * (b0 + b1) / 2, w0 + margine - s * b0);
    return Math.min(w0, Math.max(w1 - s * c, t));
  }

  // Una foto del palco: e = restringimento (0 tutto schermo, 1 la sua
  // metà), s = scala della foto, o = opacità. La cornice è grande quanto il
  // palco e si restringe con translate + scale; la foto dentro ha la scala
  // inversa più la sua, così sullo schermo è solo ingrandita di s.
  function quadro(q, e, s, o, m) {
    var W = m.W, H = m.H, f = q.fine;
    var x0 = f[0] * e, y0 = f[1] * e;
    var x1 = W + (f[2] - W) * e, y1 = H + (f[3] - H) * e;
    var sx = (x1 - x0) / W, sy = (y1 - y0) / H;
    var tx = asse(x0, x1, q.cw, q.b[0], q.b[2], s);
    var ty = asse(y0, y1, q.ch, q.b[1], q.b[3], s);
    opacita(q.el, o);
    scrivi(q.el, 'transform', 'translate3d(' + n(x0, 2) + 'px,' + n(y0, 2) + 'px,0) scale(' +
      n(sx, 5) + ',' + n(sy, 5) + ')');
    scrivi(q.img, 'transform', 'translate3d(' + n((tx - x0) / sx, 2) + 'px,' + n((ty - y0) / sy, 2) +
      'px,0) scale(' + n(s / sx, 5) + ',' + n(s / sy, 5) + ')');
  }

  var ultima = -1;
  var luciAccese = null;
  var inCoda = false;
  // Il progresso delle animazioni (in px di scorrimento) e l'ora del
  // fotogramma precedente, mentre insegue lo scorrimento
  var yAnim = null;
  var tPrima = 0;

  function aggiorna(ora) {
    inCoda = false;
    if (!M) misura();
    var m = M;
    var vero = window.pageYOffset;
    var anima = !ridotto.matches;

    // 0. L'inseguimento. Con il movimento ridotto (e al primo giro) niente:
    // il progresso è lo scorrimento. Il fattore tiene conto del tempo
    // passato, così la velocità non dipende dalla frequenza dello schermo.
    if (!anima || yAnim === null || !ora) {
      yAnim = vero;
    } else if (yAnim !== vero) {
      var f = (tPrima ? fra(ora - tPrima, 1, 100) : 1000 / 60) * 60 / 1000;
      var gap = vero - yAnim;
      var eccesso = Math.max(0, Math.abs(gap) - morbido(m.vh));
      var passo = gap * (1 - Math.pow(1 - INSEGUE, f)) +
        (gap > 0 ? 1 : -1) * eccesso * (1 - Math.pow(1 - RECUPERA, f));
      yAnim += Math.abs(passo) > Math.abs(gap) ? gap : passo;
      var lim = Math.max(RITARDO_MAX * m.vh, 1.6 * morbido(m.vh));
      yAnim = fra(yAnim, vero - lim, vero + lim);
      if (Math.abs(vero - yAnim) < 0.5) yAnim = vero;
    }
    tPrima = yAnim === vero ? 0 : ora;
    var y = yAnim;

    // 1. Colore e luci
    var t1 = tratto(y, m.a1, m.b1);
    var t2 = tratto(y, m.a2, m.b2);
    var p1 = anima ? morbida(t1) : Math.round(t1);
    var p2 = anima ? morbida(t2) : Math.round(t2);
    var pos = p1 + p2;
    if (Math.abs(pos - ultima) >= 0.0005) {
      ultima = pos;
      var luce = opacitaLuci(p1);
      var c = colori(pos, luce);
      Object.keys(c).forEach(function (k) { radice.style.setProperty(k, c[k]); });
      radice.setAttribute('data-stato', pos < 0.5 ? 'carta' : pos < 1.5 ? 'rosso' : 'nero');
      if (stratoRosso) scrivi(stratoRosso, 'opacity', n(p1, 4));
      if (stratoNero) scrivi(stratoNero, 'opacity', n(p2, 4));
      if (luci) {
        scrivi(luci, 'opacity', n(luce, 4));
        // In pausa (e fuori dal disegno) quando non si vedono: prima del
        // bordeaux o sotto il nero pieno
        var accese = p1 * luce > 0.002 && p2 < 0.998;
        if (accese !== luciAccese) {
          luciAccese = accese;
          luci.classList.toggle('is-ferma', !accese);
        }
      }
    }
    if (!anima) return;

    // 2. Il video entra ingrandendosi appena
    var s = 0.9 + 0.1 * morbida(tratto(y, m.v1, m.v2));
    scrivi(cornice, 'transform', s >= 0.9999 ? 'none' : 'scale(' + n(s, 4) + ')');

    // 3. I testi della zona bianca
    var i;
    for (i = 0; i < m.bianchi.length; i++) {
      var b = m.bianchi[i];
      rivela(b.el, b.su - y, b.su - y + b.h, m);
    }

    // La citazione si dissolve e ricompare intorno al cambio di lato
    var buco = morbida(Math.abs(t1 - CAMBIO) / BUCO);

    if (m.palco) aggiornaPalco(m, y, buco, vero);
    else aggiornaFlusso(m, y, buco);

    // Finché non ha raggiunto lo scorrimento, un altro fotogramma; poi il
    // ciclo si ferma: a pagina ferma lo script non lavora
    if (yAnim !== vero) chiedi();
  }

  function aggiornaPalco(m, y, buco, vero) {
    var F = m.fasi;
    function fase(a) { return morbida(tratto(y, a[0], a[1])); }
    var i;
    // Le guardie, sulla posizione vera: a zero allo sgancio delle colonne,
    // e prima che il palco si fermi o dopo che è ripartito
    var g = GUARDIA;
    var guardiaColonne = morbida((m.sgancio - vero) / g);
    var guardiaPalco = Math.min(morbida((vero - m.ferma) / g), morbida((m.riparte - vero) / g));

    // I ritratti si dissolvono nella carta, avvicinandosi appena
    var d = fase(m.dissolvenza);
    for (i = 0; i < fotoBianche.length; i++) {
      opacita(fotoBianche[i], Math.min(1 - d, guardiaColonne));
      scrivi(fotoBianche[i].querySelector('img'), 'transform', 'scale(' + n(1 + 0.04 * d, 4) + ')');
    }

    // La citazione, da sola al centro del palco
    var ci = fase(F.citazioneEntra), ce = fase(F.citazioneEsce);
    opacita(frase, ci * (1 - ce) * buco * guardiaPalco);
    scrivi(frase, 'transform', 'translate3d(0,' + n((1 - ci) * 30 - ce * 20, 1) + 'px,0)');

    // verona-1: entra a tutto schermo posandosi (da 1,04 a 1), si
    // restringe a sinistra, esce mentre entra verona-3
    var v1 = fase(F.verona1Entra), r1 = fase(F.verona1Stringe), x = fase(F.incrocio);
    var q1 = m.quadri[0];
    quadro(q1, r1, 1.04 - 0.04 * v1 + (q1.sFine - 1) * r1, v1 * (1 - x) * guardiaPalco, m);

    // verona-3: entra a tutto schermo al posto di verona-1, si restringe a
    // destra, esce alla fine
    var r3 = fase(F.verona3Stringe), fine = fase(F.fine);
    var q3 = m.quadri[1];
    quadro(q3, r3, 1.04 - 0.04 * x + (q3.sFine - 1) * r3, x * (1 - fine) * guardiaPalco, m);

    // I testi accanto alle foto ristrette
    var uscite = [fase(F.testi1Escono), fine];
    var k = 0;
    for (var gr = 0; gr < gruppi.length; gr++) {
      for (var j = 0; j < gruppi[gr].length; j++, k++) {
        testo(gruppi[gr][j], fase(m.entrate[k]), uscite[gr], guardiaPalco);
      }
    }
  }

  function aggiornaFlusso(m, y, buco) {
    var i;
    for (i = 0; i < m.rossi.length; i++) {
      var b = m.rossi[i];
      rivela(b.el, b.su - y, b.su - y + b.h, m);
    }
    // I ritratti affiancati entrano e si dissolvono nella carta uscendo
    for (i = 0; i < m.bianche.length; i++) {
      var f = m.bianche[i];
      rivela(f.el, f.su - y, f.su - y + f.h, m);
    }
    // La frase: il suo palco è sticky, quindi la posizione si calcola
    // (sale fino alla barra, resta ferma, poi risale)
    var palcoSu = Math.min(Math.max(m.citSu - y, m.barra), m.citGiu - y - m.citPalcoH);
    var fraseSu = palcoSu + (m.citPalcoH - m.fraseH) / 2;
    rivela(frase, fraseSu, fraseSu + m.fraseH, m, buco);
    // Le foto di Verona: entrano in dissolvenza a tutta larghezza, si
    // riducono appena (fino a 0,92) mentre entra il loro testo, escono in
    // dissolvenza
    for (i = 0; i < m.quadri.length; i++) {
      var q = m.quadri[i];
      var su = q.su - y;
      var entra = morbida((m.vh - su) / q.rampa);
      var esce = morbida((su + q.h - m.barra) / q.rampa);
      var riduce = morbida((m.vh - (q.testo.su - y)) / (RAMPA * m.vh));
      opacita(q.el, Math.min(entra, esce));
      var s = 1 - 0.08 * riduce;
      scrivi(q.el, 'transform', s >= 0.9999 ? 'none' : 'scale(' + n(s, 4) + ')');
    }
  }

  function chiedi() {
    if (inCoda) return;
    inCoda = true;
    window.requestAnimationFrame(aggiorna);
  }

  // Cambia l'impaginazione: nuove misure. Se cambia il modo (palco,
  // movimento ridotto): la classe del palco, via gli stili scritti per il
  // modo di prima, e nuove misure.
  function rimisura() {
    M = null;
    chiedi();
  }
  function applicaModo() {
    radice.classList.toggle('csa--palco', modoPalco.matches);
  }
  function cambiaModo() {
    applicaModo();
    pulisci();
    ultima = -1;
    rimisura();
  }

  // Con la tastiera: se il fuoco arriva su un collegamento di un testo del
  // palco, la pagina scorre fino al punto in cui quel testo è pieno. Dopo
  // un giro: prima il browser fa il suo scorrimento verso l'elemento con il
  // fuoco, che altrimenti annullerebbe questo.
  scena.addEventListener('focusin', function (e) {
    if (!M || !M.palco || !e.target.closest) return;
    var k = blocchiRossi.indexOf(e.target.closest('.csa-blocco'));
    if (k < 0) return;
    // Solo con la tastiera: un clic del mouse su un testo visibile non
    // deve far saltare la pagina
    try { if (!e.target.matches(':focus-visible')) return; } catch (err) { /* browser vecchio */ }
    var y = M.momenti[k];
    window.setTimeout(function () { window.scrollTo(0, y); }, 0);
  });

  window.addEventListener('scroll', chiedi, { passive: true });
  window.addEventListener('resize', rimisura);
  window.addEventListener('load', rimisura);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(rimisura);
  if ('ResizeObserver' in window) new ResizeObserver(rimisura).observe(document.body);
  [modoPalco, ridotto].forEach(function (mq) {
    if (mq.addEventListener) mq.addEventListener('change', cambiaModo);
    else if (mq.addListener) mq.addListener(cambiaModo);
  });
  applicaModo();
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
