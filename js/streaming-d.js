/* ==========================================================================
   streaming-d.js — PROTOTIPO, variante D (editoriale) di Streaming.

   Più rivista che sito: ogni ruolo si apre con il suo numero enorme (01-04)
   su cui si appoggia il titolo, il testo è un attacco d'articolo con il
   capolettera e le produzioni sono i crediti. Le foto non stanno in griglia
   ma in un collage sfalsato su due colonne di larghezza diversa, alternate
   a destra e sinistra da un ruolo all'altro.

   - Le foto del collage non si ritagliano mai: larghezza decisa dalla
     colonna, altezza naturale. Le verticali vanno sempre nella colonna
     stretta, così non diventano altissime.
   - Le foto si distribuiscono fra le due colonne tenendole circa alla stessa
     altezza; sul telefono tornano una sotto l'altra nell'ordine del dataset,
     a zig-zag.
   - Un ruolo senza foto (oggi Operatore PTZ) resta un'apertura solo
     tipografica, che in una rivista è normale.
   ========================================================================== */
(function () {
  const root = document.getElementById('rivista');
  if (!root || typeof STREAM_DATA === 'undefined') return;

  const intro = document.getElementById('stream-intro');
  if (intro && typeof STREAM_INTRO !== 'undefined') intro.textContent = STREAM_INTRO;

  const numero = (i) => String(i + 1).padStart(2, '0');
  const url = (r, f) => `assets/foto/streaming/${escapeHtml(r.slug)}/${escapeHtml(f.file)}`;

  const sommario = document.getElementById('riv-sommario');
  if (sommario) {
    sommario.innerHTML = STREAM_DATA.map((r, i) => `
      <li><a href="#${escapeHtml(r.slug)}"><span>${numero(i)}</span>${escapeHtml(r.titolo)}</a></li>`).join('');
  }

  /* Larghezze relative delle due colonne (devono corrispondere al CSS) e
     altezza relativa di ogni foto in quella colonna: serve solo a bilanciare */
  const LARGA = 0.57;
  const STRETTA = 0.36;
  const altezza = (f, larghezza) => larghezza * (f.verticale ? 0.75 * 16 / 9 : 9 / 16);

  function distribuisci(foto) {
    const larga = [];
    const stretta = [];
    // La colonna stretta parte più in basso (vedi CSS): conta come già piena.
    // Le verticali ci vanno comunque, quindi si contano subito; poi ogni
    // orizzontale va nella colonna più corta.
    let hLarga = 0;
    let hStretta = 0.08;
    foto.forEach((f, ordine) => {
      if (f.verticale) { stretta.push({ f, ordine }); hStretta += altezza(f, STRETTA); }
    });
    foto.forEach((f, ordine) => {
      if (f.verticale) return;
      if (hStretta < hLarga) {
        stretta.push({ f, ordine });
        hStretta += altezza(f, STRETTA);
      } else {
        larga.push({ f, ordine });
        hLarga += altezza(f, LARGA);
      }
    });
    // Dentro ogni colonna resta l'ordine del dataset
    stretta.sort((x, y) => x.ordine - y.ordine);
    return { larga, stretta };
  }

  root.innerHTML = STREAM_DATA.map((r, i) => {
    const foto = r.foto || [];
    const n = numero(i);

    const figura = ({ f, ordine }, j) => `
      <figure class="riv-foto riv-foto--${(j % 3) + 1}${f.verticale ? ' is-verticale' : ''}${ordine % 2 ? ' is-destra' : ''}" style="order: ${ordine}">
        <img src="${url(r, f)}" alt="${escapeHtml(f.alt)}" loading="lazy">
        <figcaption><span>${n}.${ordine + 1}</span>${escapeHtml(f.didascalia || '')}</figcaption>
      </figure>`;

    let collage = '';
    if (foto.length) {
      const { larga, stretta } = distribuisci(foto);
      collage = `
        <div class="riv-collage">
          <div class="riv-colonna riv-colonna--larga">${larga.map(figura).join('')}</div>
          <div class="riv-colonna riv-colonna--stretta">${stretta.map(figura).join('')}</div>
        </div>`;
    }

    // Separatore a punto, non a barra: alcune voci contengono già una barra
    // ("Corriere della Sera / Corriere della Salute") e sembrerebbero due
    const blocco = (etichetta, voci) => voci && voci.length
      ? `<div class="riv-crediti">
           <p class="riv-etichetta">${etichetta}</p>
           <p>${voci.map(escapeHtml).join('<span aria-hidden="true"> · </span>')}</p>
         </div>`
      : '';
    const crediti = blocco('Produzioni', r.esempi) + blocco('Competenze', r.competenze);

    return `
      <article class="riv-articolo${i % 2 ? ' riv-articolo--specchio' : ''}${foto.length ? '' : ' riv-articolo--senza-foto'}"
               id="${escapeHtml(r.slug)}" aria-labelledby="riv-titolo-${escapeHtml(r.slug)}">
        <header class="riv-testa">
          <span class="riv-numero" aria-hidden="true">${n}</span>
          <h2 class="riv-titolo" id="riv-titolo-${escapeHtml(r.slug)}">${escapeHtml(r.titolo)}</h2>
        </header>
        <div class="riv-testo">
          <p class="riv-attacco">${escapeHtml(r.descrizione)}</p>
          ${crediti}
        </div>
        ${collage}
      </article>`;
  }).join('');

  // Comparsa leggera mentre si scorre, solo se il movimento è ammesso
  const ridotto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (ridotto || !('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('riv-anima');
  const osservatore = new IntersectionObserver((voci) => {
    voci.forEach((v) => {
      if (!v.isIntersecting) return;
      v.target.classList.add('is-visibile');
      osservatore.unobserve(v.target);
    });
  }, { threshold: 0.15 });
  root.querySelectorAll('.riv-testa, .riv-testo, .riv-foto').forEach((el) => osservatore.observe(el));
})();
