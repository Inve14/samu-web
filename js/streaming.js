/* ==========================================================================
   streaming.js — impaginazione cinematografica della pagina Streaming
   (era la variante B del prototipo, scelta da Samuele).

   Ogni ruolo di STREAM_DATA diventa una fascia alta quanto lo schermo: la
   prima foto del ruolo fa da sfondo, il titolo ci sta sopra in grande e il
   testo in una colonna stretta; le altre foto scorrono in una striscia sotto,
   come i fotogrammi di una pellicola. Si legge come i titoli di un film.

   - Il ritaglio dello sfondo usa il campo `fuoco` della foto, così sul
     telefono (dove una foto orizzontale diventa una fetta verticale) resta
     nell'inquadratura la parte che conta.
   - La striscia non ritaglia: altezza fissa e larghezza naturale, quindi le
     foto verticali restano intere.
   - Un ruolo senza foto diventa una fascia scura con il solo mirino
     disegnato: sembra voluto, non un buco. Oggi tutti e quattro i ruoli hanno
     le foto, quindi non si vede; resta per un ruolo nuovo ancora senza.
   - Con prefers-reduced-motion niente comparse né zoom: tutto è già fermo.
   ========================================================================== */
(function () {
  const root = document.getElementById('cine');
  if (!root || typeof STREAM_DATA === 'undefined') return;

  const intro = document.getElementById('stream-intro');
  if (intro && typeof STREAM_INTRO !== 'undefined') intro.textContent = STREAM_INTRO;

  const totale = String(STREAM_DATA.length).padStart(2, '0');
  const numero = (i) => String(i + 1).padStart(2, '0');
  const url = (r, f) => `assets/foto/streaming/${escapeHtml(r.slug)}/${escapeHtml(f.file)}`;

  // Cartello d'apertura: i ruoli come i nomi nei titoli di testa
  const titoli = document.getElementById('cine-titoli');
  if (titoli) {
    titoli.innerHTML = STREAM_DATA.map((r, i) => `
      <li><a href="#${escapeHtml(r.slug)}"><span>${numero(i)}</span>${escapeHtml(r.titolo)}</a></li>`).join('');
  }

  root.innerHTML = STREAM_DATA.map((r, i) => {
    const foto = r.foto || [];
    const copertina = foto[0];
    const striscia = foto.slice(1);

    const sfondo = copertina
      ? `<div class="cine-sfondo">
           <img src="${url(r, copertina)}" alt="${escapeHtml(copertina.alt)}"
                style="object-position: ${escapeHtml(copertina.fuoco || '50% 50%')}"
                ${i === 0 ? '' : 'loading="lazy"'}>
         </div>`
      : '';

    // Produzioni reali e competenze: due elenchi, ognuno con la sua etichetta
    const elenco = (etichetta, voci) => voci && voci.length
      ? `<div class="cine-elenco">
           <p class="cine-etichetta">${etichetta}</p>
           <ul class="cine-esempi">${voci.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}</ul>
         </div>`
      : '';
    const esempi = elenco('Produzioni', r.esempi) + elenco('Competenze', r.competenze);

    const pellicola = striscia.length
      ? `<div class="cine-striscia" role="list" aria-label="Altre foto: ${escapeHtml(r.titolo)}">
          ${striscia.map((f) => `
            <figure class="cine-fotogramma${f.verticale ? ' is-verticale' : ''}" role="listitem">
              <img src="${url(r, f)}" alt="${escapeHtml(f.alt)}" loading="lazy">
              ${f.didascalia ? `<figcaption>${escapeHtml(f.didascalia)}</figcaption>` : ''}
            </figure>`).join('')}
        </div>`
      : '';

    return `
      <section class="cine-ruolo${copertina ? '' : ' cine-ruolo--senza-foto'}" id="${escapeHtml(r.slug)}"
               aria-labelledby="cine-titolo-${escapeHtml(r.slug)}">
        <div class="cine-fascia">
          ${sfondo}
          <div class="cine-mirino" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
          <div class="cine-contenuto">
            <p class="cine-numero">${numero(i)}<span> / ${totale}</span></p>
            <h2 class="cine-titolo" id="cine-titolo-${escapeHtml(r.slug)}">${escapeHtml(r.titolo)}</h2>
            <div class="cine-testo">
              <p>${escapeHtml(r.descrizione)}</p>
              ${esempi}
            </div>
          </div>
        </div>
        ${pellicola}
      </section>`;
  }).join('');

  // Comparsa delle fasce mentre si scorre. Le classi si aggiungono solo se il
  // movimento è ammesso: senza JS o con movimento ridotto è tutto visibile.
  const ridotto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (ridotto || !('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('cine-anima');
  const osservatore = new IntersectionObserver((voci) => {
    voci.forEach((v) => {
      if (!v.isIntersecting) return;
      v.target.classList.add('is-visibile');
      osservatore.unobserve(v.target);
    });
  }, { threshold: 0.2 });
  root.querySelectorAll('.cine-ruolo').forEach((s) => osservatore.observe(s));
})();
