/* ==========================================================================
   streaming-c.js — PROTOTIPO, variante C (indice fisso) di Streaming.

   Impaginazione da studio di produzione: a sinistra i quattro ruoli restano
   fermi mentre si scorre e si accende quello che si sta leggendo, con una
   barra che si riempie man mano; a destra ogni ruolo è una scheda ordinata
   (descrizione, produzioni, materiale) con le foto in una griglia composta.
   Sotto i 900px l'indice diventa una barra fissa sotto il menu, con i nomi
   corti del campo `breve`.

   Griglia delle foto (6 colonne, righe ad altezza fissa, niente buchi):
   - la prima foto apre la scheda in grande; se il ruolo ha una foto
     verticale, le sta accanto a tutta altezza invece di essere schiacciata
     in un riquadro orizzontale
   - le altre orizzontali vanno a tre per riga; se ne avanzano una o due, si
     allargano a chiudere la riga
   - sul telefono (2 colonne) la verticale occupa due righe e, se il conto
     resta dispari, l'ultima orizzontale si allarga a tutta riga
   Il ritaglio usa il campo `fuoco` di ogni foto.

   Un ruolo senza foto (oggi Operatore PTZ) ha solo la scheda di testo.
   ========================================================================== */
(function () {
  const nav = document.getElementById('indice-nav');
  const root = document.getElementById('indice-contenuti');
  if (!nav || !root || typeof STREAM_DATA === 'undefined') return;

  const intro = document.getElementById('stream-intro');
  if (intro && typeof STREAM_INTRO !== 'undefined') intro.textContent = STREAM_INTRO;

  const totale = String(STREAM_DATA.length).padStart(2, '0');
  const numero = (i) => String(i + 1).padStart(2, '0');
  const url = (r, f) => `assets/foto/streaming/${escapeHtml(r.slug)}/${escapeHtml(f.file)}`;

  /* Classi di impaginazione di ogni foto, vedi la regola in testa al file */
  function classiFoto(foto) {
    const [prima, ...resto] = foto;
    const verticali = resto.filter((f) => f.verticale);
    const orizzontali = resto.filter((f) => !f.verticale);
    const classi = new Map();

    classi.set(prima, verticali.length ? 'is-apertura is-apertura--affiancata' : 'is-apertura');
    verticali.forEach((f) => classi.set(f, 'is-verticale'));
    orizzontali.forEach((f) => classi.set(f, ''));

    const avanzo = orizzontali.length % 3;
    if (avanzo === 1) classi.set(orizzontali[orizzontali.length - 1], 'd-intera');
    if (avanzo === 2) orizzontali.slice(-2).forEach((f) => classi.set(f, 'd-mezza'));

    // Telefono: la verticale vale 2 celle, le orizzontali 1
    if ((orizzontali.length + verticali.length * 2) % 2 === 1 && orizzontali.length) {
      const ultima = orizzontali[orizzontali.length - 1];
      classi.set(ultima, `${classi.get(ultima)} m-intera`);
    }

    // Ordine: apertura, poi le verticali (accanto all'apertura), poi le altre
    return [prima, ...verticali, ...orizzontali].map((f) => ({ f, classi: classi.get(f) }));
  }

  nav.innerHTML = `<ol>${STREAM_DATA.map((r, i) => `
    <li>
      <a href="#${escapeHtml(r.slug)}">
        <span class="indice-n">${numero(i)}</span>
        <span class="indice-nome">${escapeHtml(r.titolo)}</span>
        <span class="indice-breve">${escapeHtml(r.breve || r.titolo)}</span>
        <span class="indice-barra" aria-hidden="true"><i></i></span>
      </a>
    </li>`).join('')}</ol>`;

  root.innerHTML = STREAM_DATA.map((r, i) => {
    const foto = r.foto || [];
    const riga = (etichetta, voci) => voci && voci.length
      ? `<div><dt>${etichetta}</dt><dd><ul>${voci.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}</ul></dd></div>`
      : '';
    const esempi = riga('Produzioni', r.esempi) + riga('Competenze', r.competenze);
    const materiale = foto.length
      ? `<div><dt>Materiale</dt><dd>${foto.length} foto di lavorazione</dd></div>`
      : '';
    const griglia = foto.length
      ? `<div class="scheda-foto">${classiFoto(foto).map(({ f, classi }) => `
          <figure class="scheda-scatto ${classi}">
            <img src="${url(r, f)}" alt="${escapeHtml(f.alt)}" loading="lazy"
                 style="object-position: ${escapeHtml(f.fuoco || '50% 50%')}">
            ${f.didascalia ? `<figcaption>${escapeHtml(f.didascalia)}</figcaption>` : ''}
          </figure>`).join('')}</div>`
      : '';

    return `
      <section class="scheda${foto.length ? '' : ' scheda--senza-foto'}" id="${escapeHtml(r.slug)}">
        <header class="scheda-testa">
          <p class="scheda-n">Ruolo ${numero(i)} <span>/ ${totale}</span></p>
          <h2>${escapeHtml(r.titolo)}</h2>
        </header>
        <div class="scheda-corpo">
          <p class="scheda-descrizione">${escapeHtml(r.descrizione)}</p>
          <dl class="scheda-dati">${esempi}${materiale}</dl>
        </div>
        ${griglia}
      </section>`;
  }).join('');

  /* Ruolo corrente e avanzamento nella sua scheda */
  const voci = Array.from(nav.querySelectorAll('li'));
  const schede = Array.from(root.querySelectorAll('.scheda'));
  const ridotto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function aggiorna() {
    const restante = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
    const inFondo = restante <= 4;
    // Verso la fine della pagina la linea di lettura scende: l'ultima scheda
    // è corta e altrimenti resterebbe acceso il ruolo prima mentre la si legge
    const linea = window.innerHeight * (restante < window.innerHeight * 0.4 ? 0.7 : 0.35);
    let attiva = 0;
    schede.forEach((s, i) => {
      const box = s.getBoundingClientRect();
      const avanzamento = Math.min(1, Math.max(0, (linea - box.top) / box.height));
      voci[i].style.setProperty('--avanzamento', inFondo ? 1 : avanzamento);
      if (box.top <= linea) attiva = i;
    });
    // L'ultima scheda è corta e non arriva mai alla linea: in fondo vince lei
    if (inFondo) attiva = schede.length - 1;
    voci.forEach((v, i) => {
      const a = v.querySelector('a');
      if (i === attiva) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  let inAttesa = false;
  window.addEventListener('scroll', () => {
    if (inAttesa) return;
    inAttesa = true;
    requestAnimationFrame(() => { inAttesa = false; aggiorna(); });
  }, { passive: true });
  window.addEventListener('resize', aggiorna);
  aggiorna();

  nav.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    const meta = document.getElementById(a.getAttribute('href').slice(1));
    if (!meta) return;
    e.preventDefault();
    meta.scrollIntoView({ behavior: ridotto ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', a.getAttribute('href'));
  });
})();
