# PROGRESS.md — Portfolio Samuele Casabianca

Log di lavoro del progetto. Da aggiornare ad ogni step significativo, così
qualsiasi sessione futura (anche senza contesto) può riprendere da qui.

## Come avviare il progetto in locale

> ### ⚠️ PRIMA DI TUTTO: il server di prova può far sembrare rotti i video
>
> **Il sintomo**: ogni pagina di riproduzione dice "Video non trovato".
> **Non è un bug del sito**: è il server di sviluppo. Su Vercel non succede.
> Ci abbiamo perso parecchio tempo, quindi:
>
> - **`python3 -m http.server` non supporta le richieste Range**: a una
>   richiesta `Range: bytes=0-99` risponde `200` con il file intero invece di
>   `206`. Sui video locali (`assets/video/`) lo spostamento sulla timeline non
>   funziona. Le pagine con i parametri invece funzionano.
> - **`npx serve` le Range le supporta** (risponde `206`), **ma di default
>   accorcia gli indirizzi**: `video-watch.html?v=1&cat=eventi` viene
>   rimandato con un 301 a `/video-watch` **senza la query string**, cioè
>   senza il dato che dice alla pagina quale video mostrare. Da qui "Video non
>   trovato".
> - **Comando giusto** (dalla root del progetto):
>
>   ```bash
>   echo '{"cleanUrls": false}' > /tmp/serve.json && npx serve -l 8000 -c /tmp/serve.json
>   ```
>
>   Verificato con `serve` 14.2.6: `video-watch.html?v=1&cat=eventi` risponde
>   `200` senza rinvii, e i video locali rispondono `206` alle richieste Range.
>   **`npx serve -l 8000 --no-clean-urls` NON funziona**: quell'opzione non
>   esiste e `serve` si ferma subito con "unknown or unexpected option". I clean
>   URL si spengono solo da `serve.json`. Il file sta fuori dal repo di
>   proposito, così non finisce online.
> - **Chrome memorizza quei rinvii in modo permanente** (è un 301): anche dopo
>   aver cambiato comando, il browser continua a rimandare `….html` all'indirizzo
>   corto. Con `cleanUrls: false` l'indirizzo corto dà addirittura 404 (è
>   successo anche con `streaming.html` → `/streaming`). **Se il sintomo
>   resta, prova in una finestra in incognito**, oppure svuota la cache del sito.

Nessun build step, nessuna dipendenza (eccetto Google Fonts caricati via CDN):

- **Opzione 1**: aprire direttamente `index.html` nel browser (doppio click).
- **Opzione 2** (consigliata): il comando `npx serve` qui sopra, e aprire
  `http://localhost:8000`. `python3 -m http.server 8000` va bene per tutto
  tranne lo scorrimento dei video locali (l'estensione Live Server di VS Code
  non è stata provata su questo punto).

## Stato attuale

- [x] Struttura file e cartelle (`css/`, `js/`, `assets/`)
- [x] CSS base con variabili di tema in `:root` (`css/style.css`)
- [x] Componente riutilizzabile "pannelli verticali" (`js/panels.js` → `initVerticalPanels()`)
- [x] Crossfade solo-hover tra le slide dei pannelli (sostituisce il precedente
  scorrimento a filmstrip)
- [x] `index.html` — landing con 3 pannelli + hero con nome
- [x] Sitemap con `lavoro.html` come hub (Foto / Streaming / Video) e `foto.html`
  con le 4 categorie fotografiche (vedi albero sotto)
- [x] Pagine di navigazione a pannelli: `index.html` (3), `lavoro.html` (3), `foto.html` (4), `celebrazioni.html` (2), `video.html` (2)
- [x] **Video a pannelli di categoria** (richiesta del cliente): `video.html` non è
  più una griglia unica con filtri a chip ma pannelli di categoria, identici a
  `foto.html`, che portano alle gallerie masonry — vedi "Video: da griglia con
  filtri a pannelli di categoria". Dal 5 dicembre 2026 i pannelli sono **due,
  Eventi e Sport** (`video-eventi.html`, `video-sport.html`): la categoria
  Matrimoni dei video è stata tolta — vedi "Video: tolta la categoria
  Matrimoni"
- [x] ~~Storie video in stile Instagram al posto di Streaming/Video~~ — **valutate e
  accantonate su richiesta del cliente**: la versione resta nel branch
  `ristrutturazione-storie` — vedi "Storie in stile Instagram: valutate e accantonate"
- [x] **Eventi semplificata a galleria diretta** (come Sport e Programmi TV)
- [x] **Sport semplificata a galleria diretta** (come Programmi TV): niente più
  sotto-categorie Rugby/Calcio/Pallavolo — vedi "Sport: da pannelli a galleria diretta"
- [x] Componente galleria masonry + hover zoom + lightbox (`js/main.js`)
- [x] 5 pagine galleria, tutte con foto reali — nessun riquadro segnaposto residuo
  nel sito dopo l'unificazione di Sport ed Eventi
- [x] `chi-sono.html` — bio con ritratto reale (rifatta: vedi le quattro varianti più sotto)
- [x] `contattami.html` — form mailto + contatti
- [x] Responsive: pannelli impilati su mobile, menu hamburger overlay
- [x] Splash screen di benvenuto sulla home (3 s, monogramma centrato, fade-out)
- [x] Transizione animata tra pagine a pannelli (espansione in uscita + split in ingresso)
- [x] Sezioni Streaming e Video in stile piattaforma (griglia + filtri + pagina di
  riproduzione) — eliminate per le storie e poi **ripristinate** da `a3d555d`;
  la griglia con filtri di Video è stata poi sostituita da pannelli + gallerie
- [x] Foto reali inserite per Foto/Celebrazioni/Eventi Aziendali/Programmi TV/Sport Rugby,
  logo reale in nav/splash/footer, ritratto reale in `chi-sono.html` (vedi sezione
  "Immagini reali inserite" più sotto)
- [x] 3 bugfix: dimensioni logo, click pannello bloccato dopo bfcache/back,
  filmstrip che partiva senza hover (vedi sezione "Bugfix" più sotto)
- [x] Logo ingrandito (nav/footer/splash, +~35%) e scorrimento a filmstrip
  sostituito da un crossfade solo-hover (vedi "Decisioni prese")
- [x] Logo ulteriormente ingrandito (nav/footer 46px) e prima versione
  dell'animazione "volo" FLIP dal logo dello splash a quello della nav;
  corretto anche il ritaglio del ritratto "Chi Sono" tagliato in testa
  durante l'hover (vedi "Bugfix")
- [x] Splash ridisegnato: riquadro smussato con logo, "ritaglio luminoso" del
  contorno (due punti che tracciano il perimetro) all'apertura, poi volo FLIP
  (via `transform`) verso il logo della nav — vedi "Decisioni prese", voce
  **Logo reale**
- [x] **Pannelli non più a tutta altezza + riga social** sulle 4 pagine a pannelli
  (index, lavoro, foto, celebrazioni): pannelli con altezza fluida e margini
  laterali, icone Instagram/LinkedIn sotto — vedi "Pannelli ridimensionati e riga social"
- [x] **Link social reali** (Instagram `@sc.fotoevideo`, LinkedIn), **pannelli come
  riquadri staccati ad angoli smussati** e **collage a scorrimento** sul pannello
  "Il Mio Lavoro" della home — vedi "Social reali, pannelli smussati, collage a
  scorrimento"
- [ ] Foto reali per Brand/Gala (Eventi) e Calcio/Pallavolo (Sport): nessun file
  disponibile in `immagini/`; quando arriveranno vanno aggiunte alle masonry di
  `eventi.html` e `sport.html`
- [x] **Video reali collegati** (22 file da `immagini/PORTFOLIO/VIDEO/`): griglia,
  filtri, pagine di riproduzione con `<video controls>` reale e miniature
  estratte dal video — vedi "Video reali inseriti" più sotto
- [x] ~~**Chi Sono in home**~~ e ~~**Contattami in home**~~: pannelli tolti
  il 24 novembre 2026 (branch `home-lavoro`), la home ha solo Il Mio Lavoro
  — vedi "Home: un solo pannello, Il Mio Lavoro"
- [x] **Home a un solo pannello** (Il Mio Lavoro a tutto schermo), "Chi sono"
  e "Contattami" nella barra accanto al logo (branch `home-lavoro`, non
  pushato) — vedi "Home: un solo pannello, Il Mio Lavoro"
- [x] **Favicon** in tutte le pagine — vedi "Favicon"
- [x] **Nuovo Instagram `@sc.fotoevideo`**, **nome in home come blocco unico** in
  Anton e **"Fotografo, Videomaker e Regia"** — vedi "Nuovo Instagram, nome in home
  a blocco unico, «Regia»"
- [x] **Streaming: scelta la variante B** (cinematografica), ora è
  `streaming.html`; A, C e D e la riga di confronto sono state rimosse — vedi
  "Streaming: scelta la variante B"
- [x] **Chi Sono: scelta la variante A** (editoriale), con il foglio che
  passa da carta a rosso a nero scorrendo; B, C, D, E e la riga di confronto
  rimosse (branch `chi-sono-varianti`, in pari con `main`, non pushato) —
  vedi "Chi Sono: scelta la variante A, il foglio cambia colore scorrendo"
- [x] **Chi Sono in quattro zone** (carta con i ritratti in studio, rosso con
  le foto di Verona, scuro con il video MIAR, contatti sul nero) — vedi
  "Chi Sono: quattro zone, video e contatti"
- [x] **Chi Sono: dissolvenze più morbide** (5 dicembre 2026) — vedi "Chi
  Sono: dissolvenze più morbide e foto rosse orizzontali"; le foto rosse
  orizzontali centrate sono state poi sostituite dal palco (sotto)
- [x] **Chi Sono: la zona rossa su un palco fermo** (5 dicembre 2026): i
  ritratti si dissolvono nella carta, mezzo schermo vuoto, la citazione nel
  passaggio al bordeaux, poi verona-1 e verona-3 a tutto schermo che si
  restringono e lasciano posto ai testi, su uno sfondo di luci fuori fuoco
  — vedi "Chi Sono: la zona rossa come sequenza su un palco fermo"; poi
  resa lunga circa la metà e con l'animazione che insegue lo scorrimento
  — vedi "Chi Sono: la sequenza più corta e più scorrevole"
- [x] **Video: tolta la categoria Matrimoni** (5 dicembre 2026), con il
  rinvio permanente del vecchio indirizzo in `vercel.json` — vedi "Video:
  tolta la categoria Matrimoni"
- [ ] **Consenso degli ospiti nel video MIAR** di Chi Sono: due persone sono
  riconoscibili — vedi "Chi Sono: quattro zone, video e contatti"
- [ ] **Testo di Chi Sono da far leggere a Samuele**: è una bozza scritta al
  posto suo, in prima persona — vedi "Chi Sono: quattro varianti…", "Il testo"
- [ ] Contenuti reali di Streaming (struttura pronta, ma
  `immagini/PORTFOLIO/STREAMING/` è ancora **vuota**: nessun file arrivato)
- [ ] **Video online**: i `.mp4` esistono solo in locale (esclusi dal repo), quindi
  **sul sito pubblicato le pagine `video-watch.html` non riproducono nulla**
  finché i video non vengono caricati altrove — vedi "Deploy"
- [ ] Email reale (ora segnaposto). Instagram e LinkedIn sono già reali, sia in
  `contattami.html` sia nella riga `.social-links` delle pagine a pannelli
- [ ] Deploy/hosting (fuori scope per questa fase)

## Sitemap

```
lavoro.html                     → 3 pannelli: Foto | Streaming | Video
├── foto.html                   → 4 pannelli: Celebrazioni | Eventi | Programmi TV | Sport
│   ├── celebrazioni.html       → 2 pannelli: Feste Private | Matrimoni
│   │   ├── celebrazioni-feste-private.html   → galleria
│   │   └── celebrazioni-matrimoni.html       → galleria
│   ├── eventi.html             → galleria diretta (come programmi-tv.html)
│   ├── programmi-tv.html       → galleria diretta
│   └── sport.html              → galleria diretta (come programmi-tv.html)
├── streaming.html               → i quattro ruoli, impaginazione cinematografica (ex variante B)
│   └── streaming-watch.html     → non collegata da nessuna pagina, oggi rotta (vedi "Streaming: scelta la variante B")
└── video.html                   → 2 pannelli: Eventi | Sport (come foto.html)
    ├── video-eventi.html        → galleria dei video 'eventi' (6)
    └── video-sport.html         → galleria dei video 'sport' (15)
        └── video-watch.html     → pagina di riproduzione (?v=ID&cat=CATEGORIA)
```

Ogni breadcrumb interno riflette questo albero (es. "Lavoro / Foto / Sport",
"Lavoro / Video / Sport", "Lavoro / Video / Sport / AU – Lecco").
`index.html` (il suo unico pannello) e `chi-sono.html` puntano a `lavoro.html` (invariato come
punto d'ingresso del "Mio Lavoro"). Il menu hamburger (`js/main.js`) riflette lo
stesso albero: Il Mio Lavoro → Foto (con le 4 categorie annidate) / Streaming /
Video (con le 2 categorie annidate).

> Una versione alternativa senza Foto/Streaming/Video, con i video come storie
> dentro le gallerie, è stata valutata e accantonata: vedi "Storie in stile
> Instagram: valutate e accantonate" e il branch `ristrutturazione-storie`.

## Struttura del progetto

| File | Descrizione |
|---|---|
| `index.html` | Landing: un solo pannello a tutto schermo, Il Mio Lavoro, con il collage a scorrimento continuo (`panel--scroll`, 3 colonne) e il nome sopra; nella barra logo, "Chi sono", "Contattami" e hamburger; social fissi in basso |
| `chi-sono.html` | Bio editoriale in quattro zone: carta (testata e due ritratti in gessato fusi con la carta, in colonne ferme ai bordi), rosso (la citazione, poi regia e camera: da 900px un palco fermo in cui le due foto di Verona a tutto schermo si restringono e lasciano posto ai testi, su un fondo bordeaux di luci fuori fuoco), scuro (video dietro le quinte MIAR), contatti sul nero. Il foglio cambia colore scorrendo. Stile in `css/chi-sono.css`, colore e video in `js/chi-sono.js` |
| `lavoro.html` | Hub, 3 pannelli tutti con crossfade: Foto (foto reali) / Streaming (foto di lavorazione dei ruoli) / Video (fotogrammi reali, si apre su AU vs Settimo Torinese) |
| `foto.html` | 4 pannelli, tutti con foto reali: Programmi TV / Celebrazioni / Eventi / Sport |
| `celebrazioni.html` | 2 pannelli con foto reali: Matrimoni / Feste Private |
| `eventi.html` | Galleria diretta — 50 foto reali (ex Aziendali/Brand/Gala unite) |
| `sport.html` | Galleria diretta — 54 foto reali (ex Rugby/Calcio/Pallavolo unite) |
| `programmi-tv.html` | Galleria — 17 foto reali |
| `celebrazioni-matrimoni.html` | Galleria — 47 foto reali |
| `celebrazioni-feste-private.html` | Galleria — 28 foto reali |
| `streaming.html` | I quattro ruoli di Streaming (Regia, Operatore Video, vMix, PTZ), impaginazione cinematografica: una fascia a tutto schermo per ruolo. Contenuti da `STREAM_DATA`, impaginati da `js/streaming.js`, stile in `css/streaming.css` |
| `streaming-watch.html` | Vecchia pagina di riproduzione streaming: **nessuna pagina ci punta** e legge da `STREAM_DATA` campi che non esistono più (`id`, `canale`, `durata`) — mostra "undefined · undefined". Da decidere se toglierla |
| `video.html` | 2 pannelli come `foto.html`: Eventi / Sport, con i fotogrammi di copertina di ogni categoria |
| `video-eventi.html` | Galleria masonry video — 6 video (generata da `VIDEO_DATA`) |
| `video-sport.html` | Galleria masonry video — 15 video (generata da `VIDEO_DATA`) |
| `video-watch.html` | Pagina di riproduzione video: **`<video controls>` reale** + correlati, legge `?v=ID&cat=CATEGORIA`; breadcrumb "Lavoro / Video / Categoria / Titolo" |
| `contattami.html` | Form contatti (mailto:) + email/Instagram/LinkedIn. Modulo e collegamenti li inserisce `initContatti()` di `js/main.js`, gli stessi del fondo di `chi-sono.html` |
| `css/style.css` | Tutto lo stile; variabili tema in `:root` in cima al file |
| `css/streaming.css` | Stile della sola pagina `streaming.html` (fasce dei ruoli, mirino, striscia di foto) |
| `css/chi-sono.css` | Stile della sola pagina `chi-sono.html`; i colori passano da sei variabili (`--fondo`, `--testo`, …) |
| `js/chi-sono.js` | Il racconto di `chi-sono.html` legato allo scorrimento: cambio di colore con il contrasto garantito a ogni fotogramma, luci della zona rossa, fasi del palco e restringimento delle foto; avvio e pausa del video |
| `js/streaming.js` | Impaginazione di `streaming.html` a partire da `STREAM_DATA` e `STREAM_INTRO` |
| `js/panels.js` | `initVerticalPanels()`: crossfade slide solo-hover, collage `panel--scroll`, inquadratura per foto e `data-src` in `data-images`, transizioni animate tra pagine a pannelli |
| `js/main.js` | Menu hamburger overlay, breadcrumb adattivo (`initBreadcrumb`), lightbox galleria, form mailto, gallerie video (`initVideoGallery`) — tutto in auto-init su DOMContentLoaded — + helper condivisi delle sezioni video (`escapeHtml`, `videoThumbHtml`, `videoPlayerHtml`) |
| `js/splash.js` | Splash screen di benvenuto (incluso solo in `index.html`); anima il logo dallo splash alla nav (FLIP) all'uscita |
| `js/video-data.js` | Dataset condiviso da `streaming.html`/`streaming-watch.html`, dalle 2 gallerie video e da `video-watch.html`: `VIDEO_DATA` con i 22 video reali, `VIDEO_CATEGORIE` (nome e pagina galleria di ogni categoria), `STREAM_DATA` ancora placeholder |
| `assets/favicon/` | Favicon generate da `assets/logo-sc.png` (16, 32, apple-touch 180, 512) — vedi "Favicon" |
| `assets/logo-sc.png` | Logo reale (ritagliato/ricolorato da `immagini/`), usato in nav/splash/footer |
| `assets/foto/` | Foto reali ottimizzate per il web (ridimensionate/compresse dagli originali in `immagini/`), organizzate per categoria — vedi "Immagini reali inserite"; `contattami/` contiene le due immagini del pannello Contattami |
| `assets/video/` | `poster/` con le miniature (nel repo) e il video breve di Chi Sono; i vecchi MP4 in `eventi/`, `matrimoni/`, `sport/` restano solo in locale, fuori dal repo — vedi "Video reali inseriti" |
| `vercel.json` | Solo il rinvio permanente di `/video-matrimoni.html` e `/video-matrimoni` a `/video.html` — vedi "Video: tolta la categoria Matrimoni" |
| `immagini/` | Cartella sorgente con gli originali a piena risoluzione ricevuti da Samuele (non referenziata direttamente dal sito, vedi sotto) |

## Immagini reali inserite

Le foto e il logo definitivi sono arrivati nella cartella `immagini/PORTFOLIO/`
(originali a piena risoluzione, alcuni oltre 20 MB). Struttura trovata:

```
immagini/PORTFOLIO/
├── FOTO/
│   ├── CELEBRAZIONI/FESTE/          (28 foto)
│   ├── CELEBRAZIONI/MATRIMONIO/     (47 foto)
│   ├── EVENTI/AZIENDALI/            (50 foto)
│   ├── PROGRAMMI TV/HOT ONES/       (17 foto)
│   └── SPORT/RUGBY/                 (54 foto)
├── SC + LOGO/                       (logo ufficiale + foto profilo/ritratti)
├── STREAMING/ e VIDEO/              (non toccate in questo passaggio, vedi sotto)
```

**Ambiguità segnalata (non risolta a caso)**: mancano del tutto le cartelle per
**Eventi → Brand**, **Eventi → Gala**, **Sport → Calcio**, **Sport → Pallavolo**.
Queste 4 categorie non hanno nessuna foto disponibile in `immagini/`: sono state
lasciate con i placeholder generati via JS/CSS esistenti (pannelli e gallerie),
segnalate nel codice con un commento `<!-- Nessuna foto disponibile in immagini/
per questa categoria (vedi PROGRESS.md): resta con placeholder -->` sopra i
pannelli corrispondenti in `eventi.html` e `sport.html`. *(Aggiornamento: i
pannelli di `sport.html` non esistono più, Sport è ora una galleria diretta —
vedi "Sport: da pannelli a galleria diretta".)* Di conseguenza, sulle
pagine `foto.html` (pannello "Eventi") e (pannello "Sport") le anteprime mostrano
solo le foto di Aziendali/Rugby, non un mix con Brand/Gala/Calcio/Pallavolo:
scelta di buon senso in attesa che arrivino le foto mancanti.

**Bug di rendering scoperto e corretto**: gli originali in `immagini/` sono
foto macchina fotografica a piena risoluzione (3000–5000 px, diversi MB
ciascuna). Usate direttamente come `<img>` dentro la galleria masonry
(`columns: 3`), Chrome le renderizza corrotte (strisce verticali "sbavate")
anche se il file scaricato è corretto (`img.complete`/`naturalWidth` a posto,
e l'immagine si apre perfettamente se visitata da sola) — un bug di
rasterizzazione del layout multi-colonna con immagini molto grandi. Verificato
riducendo una foto di prova a 1200 px: nello stesso layout masonry si vede
perfettamente. **Come `background-image` nei pannelli (filmstrip) lo stesso
bug non si presenta**, ma restava comunque il problema pratico di servire
file da svariati MB l'uno.

**Soluzione**: pipeline di ottimizzazione con Pillow (script usati, non salvati
nel repo — da rigenerare quando arrivano nuove foto, vedi comando sotto) che
per ogni foto usata dal sito:
1. applica la rotazione EXIF (`ImageOps.exif_transpose`) e la "cuoce" nei pixel;
2. ridimensiona al massimo a 1800 px sul lato lungo (`Image.thumbnail`, filtro
   Lanczos);
3. ricomprime in JPEG qualità 82;
4. rinomina ripulendo il nome file da spazi/caratteri speciali (niente più
   `%20` nei percorsi).

Risultato salvato in `assets/foto/<categoria>/<file>.jpg` (~57 MB totali contro
1,7 GB + 80 MB degli originali). **Tutte le pagine del sito (pannelli e
gallerie) referenziano solo `assets/foto/...`, mai `immagini/...` direttamente**
— `immagini/` resta la cartella sorgente/originali, non è collegata dal sito.
Mappatura cartella sorgente → cartella ottimizzata:

| Sorgente (`immagini/PORTFOLIO/FOTO/...`) | Ottimizzata (`assets/foto/...`) |
|---|---|
| `CELEBRAZIONI/FESTE/` | `celebrazioni-feste/` |
| `CELEBRAZIONI/MATRIMONIO/` | `celebrazioni-matrimonio/` |
| `EVENTI/AZIENDALI/` | `eventi-aziendali/` |
| `PROGRAMMI TV/HOT ONES/` | `programmi-tv/` |
| `SPORT/RUGBY/` | `sport-rugby/` |
| `SC + LOGO/` (4 foto scelte per Chi Sono) | `chi-sono/` (`profilo.jpg`, `verona-1/2/3.jpg`) |
| `contact me/` (2 immagini, fuori da `FOTO/`) | `contattami/` — vedi "Immagini del pannello Contattami" |

**Se arrivano nuove foto**: rifare lo stesso procedimento (exif-transpose +
thumbnail 1800px + JPEG q82 + nome ripulito) prima di metterle in `assets/foto/`
e referenziarle da lì — **non collegare mai gli originali di `immagini/`
direttamente in un `<img>` o in `data-images`**, per via del bug di rendering
sopra e per non appesantire il sito.

**Dove sono state usate le foto**:
- **Pannelli** (`data-images="assets/foto/.../file.jpg,..."`, 4–5 foto ciascuno):
  `index.html` (Chi Sono, Il Mio Lavoro), `lavoro.html` (Foto), `foto.html`
  (Programmi TV, Celebrazioni, Eventi, Sport), `celebrazioni.html` (Matrimoni,
  Feste Private), `eventi.html` (Aziendali), `sport.html` (Rugby — pannello poi
  rimosso, vedi "Sport: da pannelli a galleria diretta"). Le immagini
  scelte per ogni pannello sono un sottoinsieme rappresentativo della cartella
  corrispondente (non serve usarle tutte in un pannello, che mostra comunque
  solo un loop di poche foto).
- **Gallerie** (tutte le foto della cartella, nell'ordine alfabetico del
  filesystem): `programmi-tv.html`, `celebrazioni-matrimoni.html`,
  `celebrazioni-feste-private.html`, `eventi-aziendali.html`,
  `sport-rugby.html` (poi confluita in `sport.html`).
- **Ritratto**: `chi-sono.html` usa `assets/foto/chi-sono/profilo.jpg` (da
  `SC + LOGO/FOTO PROFILO.jpg`).
- **Logo**: vedi la voce dedicata in "Decisioni prese" più sotto.

**Streaming e Video non toccati**: come richiesto, `streaming.html`,
`video.html`, `streaming-watch.html`, `video-watch.html` e `js/video-data.js`
restano con i placeholder attuali — non ci sono ancora contenuti video reali,
solo le cartelle `immagini/PORTFOLIO/STREAMING/` e `VIDEO/` che contengono
altro materiale non pertinente a questo passaggio (foto, non i video stessi).

## Passaggio "nuovo materiale da Samuele" (foto aggiuntive + primi video reali)

Consegna successiva di materiale in `immagini/`, da smistare tra file già usati
e file nuovi.

### Foto nuove: nessuna

Verificato prima di toccare qualsiasi cosa, per non creare doppioni:

- le 5 cartelle sorgente in `immagini/PORTFOLIO/FOTO/` contengono **196 foto**
  (28 feste + 47 matrimonio + 50 aziendali + 17 programmi TV + 54 rugby), esattamente
  le stesse già ottimizzate in `assets/foto/` nel passaggio precedente — il
  confronto è stato fatto nome per nome applicando la regola di pulizia dei nomi
  (spazi → `-`), non solo sul conteggio;
- `assets/foto/` contiene 200 file (196 + 4 ritratti di `SC + LOGO/`) e **tutti e
  200 risultano referenziati** da un `<img>` o da un `data-images`; nessun file
  orfano, nessun riferimento rotto.

**Conclusione: in questa consegna non è arrivata nessuna foto nuova.** Gallerie e
`data-images` dei pannelli fotografici sono quindi rimasti invariati — non c'era
niente da integrare. Le 4 categorie ancora senza foto (Eventi → Brand/Gala,
Sport → Calcio/Pallavolo) restano con i placeholder, come già segnalato sopra.

### Video reali: 22 file inseriti

Prima consegna di video veri. La categoria di ogni video viene dalla sottocartella
di `immagini/PORTFOLIO/VIDEO/` in cui si trovava (`EVENTI ` — sì, con uno spazio
finale nel nome cartella —, `MATRIMONI`, `SPORT`), come indicato: nessuna
deduzione dai nomi dei singoli file.

| # | Titolo | Categoria | Durata | File sorgente |
|---|---|---|---|---|
| 1 | Miu Miu — 7 giugno 2024 | eventi | 0:47 | `EVENTI /MIU MIU 07-06-2024.mp4` |
| 2 | Video Evento 1 | eventi | 0:36 | `EVENTI /VIDEO 1.mp4` |
| 3 | Video Evento 2 | eventi | 0:35 | `EVENTI /VIDEO 2.mp4` |
| 4 | Video Emozionale | eventi | 1:42 | `EVENTI /video emozionale.mp4` |
| 5 | Festa 50 Anni Miar | eventi | 2:04 | `EVENTI /VIDEO FESTA 50 ANNI MIAR.mp4` |
| 6 | Videoriassunto Evento IKEA — 28 aprile 2026 | eventi | 1:26 | `EVENTI /VIDEORIASSUNTO Evento Ikea 28_4_2026_...mp4` |
| 7 | Matrimonio Claudia & Ivan — 14 settembre 2024 | matrimoni | 4:58 | `MATRIMONI/MATRIMONIO CLAUDIA e IVAN_14-09-2024.mp4` |
| 8 | AU – Alghero | sport | 1:39 | `SPORT/AU-ALGHERO_3.mp4` |
| 9 | AU – CUS — 30 marzo | sport | 1:38 | `SPORT/AU-CUS 30 MARZO.mp4` |
| 10 | AU – Lecco | sport | 1:45 | `SPORT/AU-LECCO_1.mp4` |
| 11 | AU – Parma — 2 febbraio 2025 | sport | 1:30 | `SPORT/AU-PARMA 02-02-2025.mp4` |
| 12 | AU – Piacenza — 13 ottobre 2024 | sport | 1:31 | `SPORT/AU-PIACENZA_13-10-2024.mp4` |
| 13 | AU – Settimo Torinese | sport | 1:30 | `SPORT/AU-SETTIMO TORINESE.mp4` |
| 14 | CUS vs AU — 8 dicembre 2024 | sport | 1:31 | `SPORT/CUS VS AU 08-12-2024.mp4` |
| 15–21 | Day 1 … Day 7 | sport | 0:45–1:31 | `SPORT/DAY 1.mp4` … `DAY 7.mp4` |
| 22 | Derby AU – CUS | sport | 0:59 | `SPORT/VIDEO DERBY AU-CUS 3.mp4` |

**Dove sono finiti**: tutti e 22 in **`video.html`** (griglia con filtri) e nelle
rispettive **`video-watch.html?v=ID&cat=CATEGORIA`**. Nessun video è stato messo
in Streaming.

**Pannello `lavoro.html` → Video**: aveva `data-images` vuoto perché non c'erano
contenuti; ora usa 5 fotogrammi di copertina reali, uno per categoria
(matrimonio, video emozionale, rugby Piacenza, Miu Miu, Day 1). Il pannello
Streaming resta senza immagini, con la nota "Contenuti in arrivo".

### Miniature dei video: primo fotogramma estratto davvero

`ffmpeg` non è installato su questa macchina, quindi l'estrazione è stata fatta
con gli strumenti nativi di macOS — **niente placeholder visivi, ogni card ha una
miniatura reale**:

1. `qlmanage -t -s 1280 -o <out> assets/video/*/*.mp4` → QuickLook genera un PNG
   con un fotogramma rappresentativo del video (per questi file, l'inizio della
   clip);
2. Pillow: `exif_transpose` → `thumbnail((1280, 1280), LANCZOS)` → JPEG qualità
   82, cioè la **stessa pipeline già usata per le foto**, per coerenza di peso e
   resa;
3. risultato in `assets/video/poster/<slug>.jpg` — 22 file, 58–200 KB l'uno,
   ~2,6 MB in totale.

Le durate in `VIDEO_DATA` non sono stimate: sono lette dall'atomo `mvhd` dei file
MP4 (parser di una ventina di righe, nessuna dipendenza). Inizialmente erano state
prese con `mdls`, ma Spotlight non aveva ancora indicizzato i file appena copiati e
restituiva `(null)` su alcuni — il parser diretto è deterministico.

### File video: dove stanno e quanto pesano

I 22 MP4 sono in `assets/video/<categoria>/<nome-ripulito>.mp4` (nomi minuscoli,
senza spazi né `%20` nei percorsi), coerentemente con la regola "il sito
referenzia solo `assets/`, mai `immagini/`".

Sono ~2,2 GB in totale e **non sono stati transcodificati** (senza `ffmpeg` non è
possibile): sono copie byte-identiche degli originali. Per non occupare 2,2 GB in
più su disco sono stati copiati con `cp -c`, cioè **clone APFS copy-on-write**:
file veri e indipendenti per qualsiasi web server, ma che condividono i blocchi
con gli originali finché nessuno dei due viene modificato (lo spazio libero del
disco non è cambiato dopo la copia). I permessi sono stati portati a 644 perché
gli originali erano `-r--------`.

> **Da fare quando ci sarà `ffmpeg`**: ricomprimere questi file per il web
> (es. H.264 720p/1080p CRF 23 + `-movflags +faststart`), che li porterebbe da
> decine di MB a pochi MB l'uno. Finché non succede, il sito è leggero da
> sfogliare (vedi sotto) ma il singolo video resta pesante da riprodurre.

### Come la pagina resta leggera nonostante i file pesanti

- **Griglia** (`video.html`): nessun tag `<video>`, solo `<img>` delle miniature
  con `loading="lazy"`. Verificato in Chrome: aprendo la pagina vengono scaricati
  **0 byte di MP4**, solo i poster.
- **Pagina di riproduzione**: un solo `<video controls preload="metadata"
  playsinline>` (niente `autoplay`), quindi parte solo l'intestazione del file e
  il resto si scarica al play. I correlati nella colonna a destra sono link con
  miniatura, non player.

### Scelte di implementazione

- Il commento `TODO: sostituire con player video reale` è stato rimosso da
  `video-watch.html`. In `streaming-watch.html` il player è ora generato dalla
  stessa funzione, che ricade sul segnaposto finché la voce non ha un `src`.
- I template ripetuti nelle 4 pagine sono stati sostituiti da 3 helper condivisi
  in `js/main.js` (già incluso ovunque): `escapeHtml`, `videoThumbHtml`,
  `videoPlayerHtml`. `escapeHtml` serve davvero: "Matrimonio Claudia **&** Ivan"
  dentro un `alt=""` rompeva il markup. *(Poi rimossi tutti e tre con le pagine
  video: le storie non costruiscono markup da stringhe, vedi "Codice rimasto
  senza uso, rimosso".)*
- I **video verticali** (9:16: tutti gli sport e Miu Miu) sono marcati con
  `verticale: true` nel dataset. In griglia restano interi dentro la card 16:9
  (`object-fit: contain` su fondo nero) invece di essere ritagliati fino a
  mostrare solo una striscia centrale *(superato: oggi in griglia hanno un
  riquadro 9:16 proprio, vedi "Mosaico anche su telefono, per foto e video")*; nel player il riquadro passa a 9:16
  centrato, con tetto in `vh` per non superare l'altezza della finestra.

### Streaming: ancora fermo, e perché

`immagini/PORTFOLIO/STREAMING/` **è vuota**: non è arrivato nessun file di
streaming. `streaming.html` e `streaming-watch.html` restano quindi con le 10 card
placeholder. Sono però già collegate agli stessi helper: quando arriveranno i
file basterà aggiungere `src` e `poster` alle voci di `STREAM_DATA` in
`js/video-data.js` e il player reale comparirà da solo, senza toccare HTML o CSS.

### Ambiguità segnalate (non indovinate)

Le **categorie** non sono ambigue: vengono dalle cartelle. I dubbi riguardano i
titoli e i contenuti, e vanno confermati con Samuele:

1. **`VIDEO 1.mp4` / `VIDEO 2.mp4`** — nomi senza nessuna informazione. Titolati
   "Video Evento 1" e "Video Evento 2" solo per non lasciarli anonimi; servono i
   titoli veri.
2. **`DAY 1.mp4` … `DAY 7.mp4`** — sono 7 giornate della stessa cosa (dalle
   miniature sembra un camp/raduno di rugby), ma non si sa di quale evento.
   Titolati "Day 1"…"Day 7": andrebbero prefissati col nome del camp.
3. **`AU`** — ricorre in quasi tutti gli sport (`AU-ALGHERO`, `CUS VS AU`, …) ed
   è quasi certamente la sigla di una squadra, lasciata così com'è invece di
   espanderla a caso. Anche `CUS` è lasciato tale.
4. **Suffissi `_3`, `_1`, ` 3`** (`AU-ALGHERO_3`, `AU-LECCO_1`,
   `VIDEO DERBY AU-CUS 3`) — sembrano numeri di versione/montaggio, non parte del
   titolo: rimossi. Se invece indicano "partita 3", vanno rimessi.
5. **`VIDEO FESTA 50 ANNI MIAR`** — sta in `VIDEO/EVENTI/`, quindi è categorizzato
   come **Eventi**, ma una festa di compleanno starebbe bene anche in
   Celebrazioni. Rispettata la cartella. ("MIAR" lasciato com'è: non è chiaro se
   sia un nome proprio o un'azienda.)
6. **`VIDEORIASSUNTO Evento Ikea 28_4_2026`** — dal nome file ho tenuto solo
   "Videoriassunto Evento IKEA — 28 aprile 2026", scartando la coda
   `_Versione musica Royalti Free`, che descrive il montaggio e non l'evento. Se
   invece serve distinguere più versioni dello stesso video, va rimessa.
7. **Descrizioni** — nessuna informazione reale disponibile, quindi sono testi
   generici per categoria ("Video di evento realizzato da Samuele Casabianca.").
   Da sostituire con descrizioni vere.

### Verifiche fatte in browser (Chrome, `python3 -m http.server`)

- `video.html`: 22 card, tutte con miniatura reale, **0 immagini rotte**.
- Filtri: Tutti 22 · Eventi 6 · Matrimoni 1 · Sport 15, e ogni filtro mostra solo
  la propria categoria.
- Click su una card → pagina giusta: card "Video Evento 2" → `?v=3&cat=eventi`,
  titolo, file (`video-evento-2.mp4`) e poster corrispondenti.
- Riproduzione reale: su "Matrimonio Claudia & Ivan" `play()` avanza
  (`currentTime` 1,45 s, `readyState` 4) e `duration` = 298 s = 4:58, cioè
  esattamente la durata nel dataset.
- Video verticale ("Day 4"): player 9:16 centrato, correlati della stessa
  categoria.
- Nessun errore in console; **316 riferimenti ad asset** (HTML + `data-images` +
  dataset) controllati uno per uno, **nessuno rotto**.
- Nessuna regressione sulle foto: pannelli di `foto.html` e `lavoro.html` intatti,
  galleria delle foto sportive (allora `sport-rugby.html`, oggi `sport.html`)
  con le sue 54 foto e lightbox ancora funzionante.
- `streaming.html`: 10 card, tutte ancora placeholder, nessun tag `<video>`.

> **Nota sul server di sviluppo**: `python3 -m http.server` non supporta le
> richieste `Range`, quindi restituisce il file intero a ogni richiesta e lo
> spostamento sulla timeline dei video può risultare lento o non funzionare. Non
> è un problema del sito: qualsiasi hosting reale (o `npx serve`) supporta i
> Range. Da tenere presente se si testa in locale.

## Sport: da pannelli a galleria diretta

Semplificazione della sezione Foto: **Sport ora si comporta esattamente come
Programmi TV** — dal menu Foto si clicca "Sport" e si apre subito la galleria,
senza il passaggio intermedio a pannelli.

### Prima / dopo

```
PRIMA                                      DOPO
foto.html                                  foto.html
└── sport.html      → 3 pannelli           └── sport.html   → galleria diretta
    ├── sport-rugby.html      → galleria       (54 foto)
    ├── sport-calcio.html     → galleria
    └── sport-pallavolo.html  → galleria
```

### Cosa è stato fatto

- **`sport.html` riscritta**: da pagina a pannelli a galleria masonry, sulla
  falsariga di `programmi-tv.html` (stessa struttura `.masonry` / `.masonry-item`,
  hover scale, `loading="lazy"`, lightbox via `js/main.js`). Non include più
  `js/panels.js` né la chiamata a `initVerticalPanels()`.
- **Breadcrumb**: da "Lavoro / Foto / Sport / Rugby" a **"Lavoro / Foto / Sport"**,
  con `Sport` come `aria-current="page"` — identico allo schema di Programmi TV.
  La nav passa a `site-nav--solid` come tutte le pagine galleria (la vecchia
  `sport.html` a pannelli usava la nav trasparente).
- **Pagine eliminate**: `sport-rugby.html`, `sport-calcio.html`,
  `sport-pallavolo.html`.
- **Link**: nessuna modifica necessaria. Il pannello "Sport" di `foto.html` e la
  voce "Sport" del menu hamburger (generato in `js/main.js`) puntavano già a
  `sport.html`: è cambiata la natura della pagina, non il suo indirizzo. Anche
  `js/panels.js` non ha richiesto interventi, perché legge l'`href` dal DOM e non
  ha nessuna lista di pagine cablata.
- **Cartella asset invariata**: le foto restano in `assets/foto/sport-rugby/`. È
  solo il nome della cartella sorgente, non è esposto all'utente, e rinominarla
  avrebbe richiesto di toccare anche i `data-images` di `foto.html` senza alcun
  vantaggio.

### Le foto unite sono 54, non 78

"Unire tutte le foto delle tre gallerie" in pratica significa unire **solo quelle
di Rugby**, perché erano le uniche reali:

| Galleria di partenza | Contenuto reale |
|---|---|
| `sport-rugby.html` | **54 foto vere** → tutte confluite in `sport.html`, nello stesso ordine |
| `sport-calcio.html` | 0 foto — solo 14 riquadri placeholder |
| `sport-pallavolo.html` | 0 foto — solo 10 riquadri placeholder |

I 24 placeholder di calcio e pallavolo **non sono stati riportati** nella nuova
galleria: erano segnaposto vuoti generati via CSS, e trascinarli dentro una
galleria di foto reali avrebbe prodotto 24 rettangoli grigi in mezzo alle
fotografie. Quando arriveranno foto di calcio o pallavolo basterà aggiungerle
alla masonry di `sport.html`, senza ricreare nessuna sotto-pagina.

Di conseguenza l'`alt` delle immagini è passato da "Rugby — foto N" a
"Sport — foto N", e il sottotitolo della pagina è stato generalizzato
("Lo sport dal bordo campo: la fisicità del gioco, l'attesa e l'istante
decisivo.") invece di restare sul lessico rugbistico di prima
("dal fango della mischia alla meta"), dato che la pagina ora copre lo sport in
generale.

### Verifiche fatte in browser

- Da `foto.html`, click sul pannello "Sport" → si apre direttamente
  `sport.html` con la galleria; **nessun passaggio intermedio a pannelli**
  (`document.querySelectorAll('.panel').length === 0`).
- Breadcrumb letto dalla pagina: `Lavoro / Foto / Sport`.
- 54 foto caricate, **0 immagini rotte**, 0 placeholder residui, lightbox che si
  apre al click.
- Le tre vecchie pagine rispondono **404**; crawl di tutti i link interni del sito
  (128 link, inclusi quelli iniettati da `js/main.js` nel menu hamburger):
  **nessun link rotto**.
- Nessun errore in console.
- Categorie non toccate, verificate intatte: `celebrazioni.html` (2 pannelli →
  Matrimoni/Feste Private), `eventi.html` (3 pannelli → Aziendali/Brand/Gala),
  `programmi-tv.html` invariata. Streaming e Video non toccati.

## Eventi: da pannelli a galleria diretta

Stessa semplificazione già applicata a Sport: **Eventi ora si comporta come
Programmi TV e Sport** — dal menu Foto si clicca "Eventi" e si apre subito la
galleria, senza il passaggio intermedio a pannelli.

```
PRIMA                                      DOPO
foto.html                                  foto.html
└── eventi.html     → 3 pannelli           └── eventi.html  → galleria diretta
    ├── eventi-aziendali.html → galleria       (50 foto)
    ├── eventi-brand.html     → galleria
    └── eventi-gala.html      → galleria
```

### Cosa è stato fatto

- **`eventi.html` riscritta**: da pagina a pannelli a galleria masonry, con la
  stessa identica struttura di `sport.html` (verificata per confronto:
  `.masonry` / `.masonry-item`, `loading="lazy"`, lightbox via `js/main.js`,
  nav `site-nav--solid`, footer standard). Non include più `js/panels.js`.
- **Breadcrumb**: da "Lavoro / Foto / Eventi / Aziendali" a
  **"Lavoro / Foto / Eventi"**, con `Eventi` come `aria-current="page"`.
- **Pagine rimosse**: `eventi-aziendali.html`, `eventi-brand.html`,
  `eventi-gala.html`.
- **Link**: nessuna modifica necessaria. Il pannello "Eventi" di `foto.html` e la
  voce del menu hamburger puntavano già a `eventi.html`.
- **Cartella asset invariata**: le foto restano in `assets/foto/eventi-aziendali/`.

### Le foto unite sono 50, non 74

Come per Sport, unire le tre gallerie significa in pratica unire **solo quelle
Aziendali**, le uniche reali: `eventi-brand.html` aveva 11 placeholder e
`eventi-gala.html` 13, riquadri grigi generati via CSS che non sono stati
riportati nella nuova galleria. L'`alt` delle immagini è passato da "Evento
aziendale — foto N" a "Eventi — foto N" e il sottotitolo è stato generalizzato,
dato che la pagina ora copre gli eventi in generale.

Quando arriveranno foto di Brand o Gala basterà aggiungerle alla masonry di
`eventi.html`, senza ricreare nessuna sotto-pagina.

## Pannelli ridimensionati e riga social

Le pagine a pannelli (`index.html`, `lavoro.html`, `foto.html`,
`celebrazioni.html`) non occupano più esattamente l'altezza della finestra: i
pannelli restano grandi ma lasciano spazio sotto per una riga di icone social
sempre visibile senza scorrere.

### Cosa è cambiato

- **`.panels` (desktop)**: non più `height: 100vh/100dvh`. Ora
  `margin: var(--nav-height) var(--space-md) 0` (partono sotto la nav, margine
  laterale di 2rem allineato al padding della nav; *poi*: niente più raggio sul
  contenitore, i pannelli sono riquadri smussati separati, vedi sezione successiva)
  e
  `height: clamp(22rem, calc(100dvh - var(--nav-height) - var(--social-row-height)), 60rem)`
  (con fallback `vh` sulla riga prima). A 1440x900: 900 − 64 − 88 = **748px**
  di pannelli, pagina alta esattamente 900, nessuno scroll. Il minimo evita
  pannelli schiacciati su finestre molto basse (lì si scorre), il massimo li
  ferma sui monitor molto alti.
- **Nuova variabile** `--social-row-height: 5.5rem` in `:root`: altezza della
  riga social, usata sia dalla riga sia dal calcolo dell'altezza dei pannelli —
  se si cambia, restano allineati da soli.
- **Riga social** `<nav class="social-links" aria-label="Profili social">`
  subito dopo `</main>` nelle 4 pagine, con due `<a class="social-link">`
  (Instagram, LinkedIn): SVG inline 24px a contorno (`stroke="currentColor"`,
  `aria-hidden`), `aria-label` descrittivo, `target="_blank" rel="noopener"`.
  Colore `--color-text-muted`, hover/focus `--color-accent`. Nessuna risorsa
  esterna (il sito continua a caricare solo Google Fonts). *(Link reali inseriti
  nel passaggio successivo, vedi sotto.)*
- **Uscita**: `.is-leaving .social-links` sfuma insieme a pannelli e nome.
- **Mobile (≤768px)**: pannelli sempre impilati, margini laterali
  `var(--space-sm)`, `min-height` del contenitore = finestra − nav − riga social,
  e `.panel { flex: 1 0 auto }` (prima `flex: none`) con `flex-grow: 1` anche in
  hover (quindi nessun allargamento, come prima). Effetto: con pochi pannelli
  (Celebrazioni, 2) riempiono lo schermo e la riga social si vede senza
  scorrere, invece di lasciare il vuoto che lasciava il vecchio
  `min-height: 100dvh` con pannelli `flex: none`; con 3–4 pannelli la pagina
  scorre e la riga social arriva subito dopo l'ultimo.
- `js/panels.js` **non è stato toccato**.

### Punti delicati controllati

- **Cover d'ingresso** (`.panels-cover`): resta a schermo pieno di proposito.
  La pagina precedente finisce con il clone espanso a tutto schermo, quindi la
  cover deve coprire tutto (anche margini e riga social) per dare continuità.
  La riga social non è posizionata, quindi resta sotto la cover e compare
  quando la cover sfuma.
- **Uscita** (`.panel-expander`): `panels.js` legge il rettangolo con
  `getBoundingClientRect()`, quindi segue da solo il nuovo layout. Verificato:
  il clone parte esattamente dal pannello (es. `left 331, top 64`, cioè sotto
  la nav) e arriva a tutto schermo.
- **Nome in home** (`.hero-name`, `top: clamp(4.5rem, 12vh, 8rem)`): a 1440x900
  sta a y=108, cioè 44px dentro i pannelli (che partono a 64): sovrapposto ai
  pannelli come prima, nessun buco sopra, niente sotto la nav.
- **Viso Chi Sono** (`background-position: center top`): visibile sia a riposo
  sia col pannello allargato in hover, su più foto del crossfade. Su mobile il
  nome copre la parte alta del primo pannello come già prima (la tagline passa
  sui capelli), ma il viso resta scoperto — anzi un po' più in basso di prima,
  perché ora il pannello parte sotto la nav.
- **`prefers-reduced-motion`**: il layout non dipende dalle classi delle
  animazioni; simulato sostituendo `matchMedia` prima di `panels.js`: nessun
  `.panel--closed`, nessuna cover, stesse misure della versione animata.

### Verifiche fatte in browser (Chrome, `python3 -m http.server 8000`)

Il viewport reale della finestra Chrome era 1360x617 (limitato dallo schermo),
quindi le misure a 1440x900 e 375x800 sono state prese caricando le pagine in
un iframe di quelle dimensioni esatte sulla stessa origine.

- **1440x900, tutte e 4 le pagine**: `scrollWidth` 1440, `scrollHeight` 900
  (nessuno scroll), pannelli 32,64 → 1376x748, icone 24x24 a y=844–868.
- **375x800**: nessuno scroll orizzontale in nessuna pagina; riga social subito
  sotto l'ultimo pannello (index 912, lavoro 784, foto 1024, celebrazioni 712),
  nessuna sovrapposizione; Celebrazioni sta tutta in 800px.
- **Hover** (finestra reale): il pannello passa a `flex-grow: 1.6` (479px contro
  299) e il crossfade cambia slide.
- **Navigazione**: foto → celebrazioni e home → lavoro con clone che si espande
  dal rettangolo giusto e ingresso a pannelli chiusi → aperti; nessun
  `.panel--closed`/cover/expander residuo.
- **Console**: nessun errore sulle 4 pagine.
- Non verificato: un monitor fisico a 1440x900 (solo iframe), Safari/Firefox,
  dispositivi touch reali.

## Social reali, pannelli smussati, collage a scorrimento

Tre modifiche nello stesso passaggio.

### 1. Link social reali

- Instagram: `https://www.instagram.com/sc.fotoevideo/?hl=it` *(indirizzo aggiornato
  in seguito, vedi "Nuovo Instagram, nome in home a blocco unico, «Regia»")*
- LinkedIn: `https://www.linkedin.com/in/samuele-casabianca-0387b7237/`

Inseriti nella riga `.social-links` delle 4 pagine a pannelli (rimosso il TODO)
e in `contattami.html`, dove era anche sbagliato il testo del link Instagram:
mostrava `@samuelecasabianca`, un nome inventato, ora `@sc.fotoevideo`. In
`contattami.html` resta un TODO solo per l'email, ancora segnaposto. Nel sito non
resta nessun `href="#"`.

### 2. Pannelli come riquadri staccati ad angoli smussati

- **Nuova variabile** `--radius-frame: 18px` in `:root`, condivisa: lo splash ora
  usa `--splash-frame-radius: var(--radius-frame)` (stesso valore di prima),
  così splash e pannelli non possono divergere.
- `.panel`: `border-radius: var(--radius-frame)` + `isolation: isolate` (su
  Safari, senza un nuovo contesto di impilamento, i figli animati via
  `transform` — il collage — possono uscire dagli angoli arrotondati).
  **Rimossi** il separatore `border-right` (e la regola `:last-child`) su desktop
  e `border-bottom` su mobile.
- `.panels`: `gap: var(--space-sm)` (16px) su desktop, `0.75rem` su mobile; tolti
  `border-radius`/`overflow: hidden` dal contenitore, ormai inutili. I margini
  verso i bordi della pagina restano quelli del passaggio precedente (2rem
  desktop, 1rem mobile, sotto la nav).
- `.panel-expander`: parte con `border-radius: var(--radius-frame)` e in
  `.is-full` va a `0`, con una transizione `border-radius` che ha la stessa
  durata e curva di top/left/width/height (0.55s). Nessuno stacco a inizio
  animazione: misurato 18px → ~12.6px a metà → 0px a schermo pieno.
- L'animazione di ingresso (scaleX/scaleY dei pannelli) non è stata toccata: gli
  angoli si deformano per il mezzo secondo dello split, non si nota.

### 3. Collage a scorrimento su "Il Mio Lavoro" (solo home)

- **Markup** (`index.html`): il pannello verso `lavoro.html` ha la classe
  `panel--scroll` e `data-images` con **12 foto**, 3 per categoria (celebrazioni
  — matrimonio/feste —, eventi, programmi TV, sport), ~3,2 MB in totale; 5 di
  queste erano già caricate dal crossfade precedente dello stesso pannello, quindi
  il peso nuovo per la home è circa 2 MB. L'ordine alterna le categorie e fa
  cadere le 3 foto verticali negli slot alti.
- **JS** (`js/panels.js`): nel ciclo che crea le slide, un pannello
  `panel--scroll` con foto chiama `buildMontage()` e salta tutto il resto (niente
  slide, niente `setInterval`, niente listener di hover/focus). Senza
  `data-images` ricade sul comportamento normale. Gli altri pannelli fanno il
  crossfade esattamente come prima (codice non toccato).
- **Struttura del collage**: `.panel-montage` (traccia) > **2 copie identiche**
  di `.panel-montage-group` > 2 `.panel-montage-col` > `.panel-montage-tile` (foto
  come `background-image`, cover, come le slide). Le foto si alternano fra le due
  colonne; le tessere seguono lo schema alta/bassa sfasato fra le colonne, così
  le due colonne hanno la stessa altezza (9 unità ciascuna) e il gruppo non ha
  buchi in fondo. Il gap è sotto ogni tessera (anche l'ultima), non fra i gruppi:
  i due gruppi hanno altezza identica.
- **Animazione** (CSS): `@keyframes panel-montage-scroll` da `translateY(-50%)` a
  `translateY(0)`, `50s linear infinite` — il contenuto scende; a fine ciclo la
  traccia mostra esattamente ciò che mostrava all'inizio, quindi il loop non ha
  stacchi. Solo `transform` (+ `will-change`), quindi resta sul compositor.
  L'unità di altezza è fissa (`--montage-unit: 9rem`): un gruppo è alto ~1332px,
  più di qualsiasi altezza del pannello (max 60rem), requisito perché la
  traccia copra sempre tutto il pannello. Velocità ~26px/s. Continua anche
  senza mouse; l'hover-expand (`flex-grow: 1.6`) resta come sugli altri pannelli.
- **Reduced motion**: `panels.js` aggiunge `.is-running` (la classe che attiva
  l'animazione) solo se l'utente non ha chiesto movimento ridotto, quindi il
  collage resta fermo. In più, nella media query `prefers-reduced-motion`,
  `.panel-montage.is-running { animation: none; }` come doppia sicurezza: la
  regola generale `animation-duration: 0.01ms !important` da sola non
  fermerebbe un'animazione `infinite`, la farebbe girare velocissima.
- **Uscita (punto critico)**: `setupPanelsExit()` copiava lo sfondo da
  `.panel-slide.is-active`, che un pannello a scorrimento non ha. Ora, se quella
  query dà `null` e il pannello è `panel--scroll`, usa
  `mostVisibleMontageTile(panel)`: la tessera con l'area visibile maggiore
  dentro il pannello nel momento del click (i rettangoli tengono conto del
  `transform` in corso). Il clone parte quindi da quella foto; il salvataggio del
  colore in `sessionStorage` segue la stessa logica di prima (una tessera con
  foto ha sfondo trasparente, quindi, come per le altre slide con foto, non si
  salva nulla e la cover usa il colore standard).

### Verifiche fatte in browser (Chrome, `python3 -m http.server 8000`)

Come nel passaggio precedente, la finestra reale era 1440x561 e le misure a
1440x900 e 375x800 sono state prese in un iframe di quelle dimensioni. Nota: il
browser teneva `panels.js` vecchio in cache, quindi JS/CSS sono stati ricaricati
forzando la cache prima dei test.

- **Home, 3 pannelli**: Chi Sono e Contattami con crossfade in hover (slide
  attiva cambiata, `flex-grow` 1.6); Il Mio Lavoro scorre **senza mouse sopra**
  (`transform` da −1190 a −1137px in 2 s). Loop: fotogramma a 49.999 s e a 0 s
  confrontati, **identici**. Gruppi alti uguali (1332/1332px), 24 tessere.
- **Click su "Il Mio Lavoro"**: clone con la foto `programmi-tv/_E7A6711.jpg`
  (la tessera più visibile), rettangolo di partenza uguale al pannello, raggio
  18px → 0, schermo pieno, arrivo su `lavoro.html`.
- **Altre uscite**: lavoro → foto, foto → celebrazioni, celebrazioni →
  celebrazioni-matrimoni: tutte partono dal rettangolo giusto con la foto della
  slide attiva, raggio 18 → 0.
- **1440x900**: tutte e 4 le pagine alte 900, `scrollWidth` 1440; pannelli a
  748px di altezza, 16px fra l'uno e l'altro, 32px dai bordi, raggio 18px, nessun
  `border-right`.
- **375x800**: nessuno scroll orizzontale; pannelli impilati con 12px fra l'uno e
  l'altro, riga social dopo l'ultimo; Celebrazioni sta in 800px; collage attivo
  anche su mobile e ritagliato dagli angoli smussati.
- **Reduced motion** (simulato sostituendo `matchMedia` prima di `panels.js`),
  1440x900 e 375x800: nessuna `.is-running`, 0 animazioni sul collage,
  `transform` fermo, layout invariato.
- **Social**: `href`, `target="_blank"` e `rel="noopener"` corretti nelle 4
  pagine e in `contattami.html`. Click reale sulle due icone: la pagina di
  partenza resta dov'è (quindi si apre una nuova scheda), ma le nuove schede si
  aprono fuori dal gruppo di schede controllato dallo strumento di test, quindi
  **l'URL effettivamente caricato su Instagram/LinkedIn non è stato letto**.
- **Console**: nessun errore su index, lavoro, foto, celebrazioni, contattami.
- Non verificato: Safari (il fix `isolation: isolate` è preventivo), Firefox,
  dispositivi touch reali, un monitor fisico 1440x900.

## Ristrutturazione: via Foto, Streaming e Video; storie nelle gallerie

> **ACCANTONATA** — questa sezione e le sottosezioni che seguono ("Componente
> storie", "Riquadro verticale e schermo intero") descrivono la versione con le
> storie in stile Instagram, **non più attiva**: il cliente ha chiesto di tornare
> alla divisione Foto / Streaming / Video. Restano come documentazione del branch
> `ristrutturazione-storie`. Le parti ancora valide qui dentro sono "Chi Sono:
> foto iniziale e inquadratura per foto" e "Immagini del pannello Contattami".
> Vedi "Storie in stile Instagram: valutate e accantonate".

Lavoro fatto sul branch locale `ristrutturazione-storie` (non su `main`, che
resta com'era; niente push). Commit:
`8234858` (lavoro dei passaggi precedenti: social, pannelli smussati, collage),
`1371934` (struttura), `3c4b639` (storie), `04d9cf0` (Chi Sono), `27d779c`
(documentazione), poi `bf3584a` (riquadro verticale + schermo intero delle storie,
immagini di Contattami) e il commit di documentazione che lo segue.

> Le sezioni storiche più sopra ("Video reali: 22 file inseriti", "Sport: da
> pannelli a galleria diretta", "Eventi: …", "Pannelli ridimensionati…")
> descrivono la struttura di allora e citano `foto.html`, `video.html` ecc.:
> restano come storico. Lo stato attuale è quello di "Sitemap" e di questa sezione.

### Prima / dopo

```
PRIMA                                        DOPO
index → lavoro (Foto | Streaming | Video)     index → lavoro (Programmi TV | Celebrazioni
        ├── foto (4 categorie)                                  | Eventi | Sport)
        │   └── gallerie                              └── gallerie con storie
        ├── streaming (+ streaming-watch)
        └── video (+ video-watch)
```

### Cosa è cambiato

- **`lavoro.html`** prende il posto di `foto.html`: stessi 4 pannelli e
  `data-images`, titolo "Il Mio Lavoro", breadcrumb "Lavoro".
- **Pagine eliminate**: `foto.html`, `streaming.html`, `streaming-watch.html`,
  `video.html`, `video-watch.html` (via `git rm`: restano nella storia git).
  Eliminato anche l'array `STREAM_DATA` di `js/video-data.js`.
- **Breadcrumb**: tolto il livello "Foto" da tutte le pagine
  (`Lavoro / Sport`, `Lavoro / Celebrazioni / Matrimoni`, …).
- **Menu hamburger** (`js/main.js`): tolte le voci Foto, Streaming e Video; le 4
  categorie sono risalite di un livello (`menu-sub` invece di `menu-sub2`, classe
  rimossa dal CSS).
- **Codice rimasto senza uso, rimosso**: tutta la sezione CSS "Sezioni Streaming e
  Video" (`.video-grid`, `.video-card`, `.video-thumb`, `.watch-*`, `.chip`,
  `.filter-chips`), `.panel-note` (serviva solo al pannello Streaming),
  `.menu-sub2`, e gli helper `escapeHtml`/`videoThumbHtml`/`videoPlayerHtml` di
  `js/main.js`.
  - **Perché anche `escapeHtml`** (decisione confermata con il committente):
    serviva perché le vecchie pagine video costruivano l'HTML concatenando
    stringhe, e un titolo come "Matrimonio Claudia & Ivan" dentro un `alt=""`
    rompeva il markup. `js/stories.js` non lo fa: crea gli elementi via DOM e
    scrive titoli ed `aria-label` con `textContent`/`setAttribute`, che non
    interpretano `&` e virgolette come markup. Il caso resta coperto senza la
    funzione (verificato: "Matrimonio Claudia & Ivan — 14 settembre 2024"
    compare intero sotto la pallina di `celebrazioni-matrimoni.html`). Se in
    futuro si costruirà markup da stringhe con dati del dataset, va reintrodotta.
- `README.md` e il commento in `.gitignore` aggiornati (non parlano più di
  YouTube/embed).
- **`js/panels.js` non ha richiesto modifiche per la ristrutturazione**:
  verificato che non contiene nessun nome di pagina (legge gli `href` dal DOM).
  È stato toccato solo per la foto di Chi Sono (vedi sotto).

### Componente storie (`js/stories.js`)

Sopra la masonry di ogni pagina foglia c'è una fila di palline in stile storie di
Instagram. La galleria sotto è invariata (masonry + lightbox).

- **Markup**: `<section class="stories" data-categoria="…">` fra il titolo della
  pagina e la masonry; `js/video-data.js` + `js/stories.js` inclusi solo nelle 5
  pagine galleria, prima di `js/main.js`. `data-categoria`: `sport` (15 video),
  `eventi` (6), `matrimoni` (1), `programmi-tv` e `feste-private` (0 →
  segnaposto "Video in arrivo" con anello tratteggiato, stesso ingombro; la fila
  è alta 128px in tutte le pagine).
- **Pallina**: miniatura circolare da `assets/video/poster/` (`loading="lazy"`),
  anello `--color-accent` con stacco del colore di fondo, titolo sotto (max 2
  righe, altezza fissa), fila scorrevole in orizzontale con scroll-snap. È un
  `<button>` con `aria-label` "Guarda il video: …".
- **Visore** (creato al primo click, `role="dialog"`): un'unica
  `<video preload="metadata" playsinline>` a cui si cambia `src` → si carica solo
  il video aperto. Barrette di avanzamento in alto (una per video; quella in
  corso aggiornata a ogni frame via `transform: scaleX`), titolo, X in alto a
  destra. Click/tap sulla metà destra dello schermo = successivo, sinistra =
  precedente (sul primo ricomincia da capo, come Instagram). A fine video parte il
  successivo; dopo l'ultimo si chiude. ESC chiude, frecce navigano, Tab resta
  dentro il visore. Alla chiusura il video viene fermato e il download
  interrotto (`removeAttribute('src')` + `load()`), il focus torna alla pallina.
- **Verticali / orizzontali**: vedi "Riquadro verticale e schermo intero" qui
  sotto (la prima versione dava agli orizzontali un palco a tutto schermo: è stata
  sostituita).
- **Nessun conflitto col lightbox**: con una storia aperta tutti gli altri figli
  di `<body>` sono `inert` e lo scroll è bloccato; il lightbox reagisce solo a
  click su `.masonry-item` e alla tastiera quando è aperto, quindi non può aprirsi
  sotto una storia.
- **Audio**: la storia parte al click (gesto dell'utente), quindi con l'audio. Se
  il browser rifiuta comunque (`NotAllowedError`), riparte senza audio.
- **Reduced motion**: il video aperto parte (è un'azione esplicita), ma a fine
  video non si passa da soli al successivo: si naviga solo a mano.

### Chi Sono: foto iniziale e inquadratura per foto

- `verona-3.jpg` (Samuele dietro le telecamere, luce rossa) è la prima voce di
  `data-images`, quindi la foto a riposo.
- Le 4 foto sono **1 verticale** (`profilo.jpg`, 1200x1800) e **3 orizzontali**
  (`verona-1/2/3.jpg`, 1800x1200, viso nel terzo sinistro). La vecchia regola
  unica `.panel[href="chi-sono.html"] .panel-slide { background-position: center
  top }` è stata **rimossa**: in un pannello stretto e verticale le orizzontali si
  ritagliano solo ai lati, quindi `center` mostrava i cavalletti.
- **Soluzione**: `data-images` accetta dopo ogni percorso la sua
  `background-position` (`"assets/foto/chi-sono/verona-3.jpg 25% center,…"`),
  applicata inline alla singola slide da `panels.js` e copiata anche nel clone
  dell'animazione di uscita. Valori: `verona-3` 25% center (viso centrato, sopra
  il titolo), `verona-1` 37% center e `verona-2` 30% center (il viso lì è
  all'altezza del titolo: viene tenuto alla sua sinistra, non sotto la scritta),
  `profilo` center 10% (ritratto verticale ancorato in alto: quando il pannello si
  allarga, o su mobile, il ritaglio toglie le gambe e non la testa). Il
  meccanismo è generico: vale per qualsiasi pannello.
- **Mobile**: il nome della home copriva la parte alta del primo pannello, cioè
  proprio il viso (con le orizzontali non c'è margine verticale per spostarlo).
  Sotto i 768px `.hero-name` è ora nel flusso della pagina, **sopra** i pannelli,
  invece che sovrapposto al pannello Chi Sono. Su desktop non cambia nulla (il
  nome sta sopra il pannello centrale).

### Verifiche fatte in browser (Chrome)

`python3 -m http.server 8000`, più — solo per i test di fine video — un piccolo
server di prova con supporto alle richieste Range (senza, il salto alla fine del
video viene ignorato). Misure a 1440x900 e 375x800 in iframe di quelle dimensioni
(la finestra reale era 1360x561).

- **Percorso completo con click veri**: home → Il Mio Lavoro → Programmi TV,
  Eventi, Sport, Celebrazioni → Matrimoni e Feste Private. Breadcrumb letti:
  "Lavoro", "Lavoro / Programmi TV", "Lavoro / Eventi", "Lavoro / Sport",
  "Lavoro / Celebrazioni", "Lavoro / Celebrazioni / Matrimoni",
  "Lavoro / Celebrazioni / Feste Private". Animazioni di uscita/ingresso intatte.
- **Chi Sono**: guardato con ciascuna delle 4 foto a pannello stretto e allargato
  (desktop) e a 375x800: viso sempre visibile. Il clone di uscita parte con
  `verona-3.jpg` e `25% center`.
- **sport.html**: 15 palline; apertura con click vero (video in riproduzione con
  audio, palco 9:16 a tutta altezza); metà destra → successivo, metà sinistra →
  precedente, frecce destra/sinistra; fine video → parte il successivo (Day 7 →
  Derby AU – CUS); fine dell'ultimo → chiusura, scroll e focus ripristinati; X ed
  ESC chiudono. Con una storia aperta un click dove sotto c'è una foto porta alla
  storia successiva, non apre il lightbox; a storie chiuse il lightbox funziona
  (1/54 → 2/54 con le frecce).
- **Orizzontale / verticale**: "Video Evento 1" (1920x1080) intero e centrato;
  Miu Miu (verticale) colonna 9:16. A 375x800 il verticale riempie lo schermo
  (375x800, `cover`), l'orizzontale resta intero al centro.
- **programmi-tv.html / celebrazioni-feste-private.html**: fila con il solo
  segnaposto, stessa altezza (128px) delle altre, nessun errore.
- **Nessun download di video aprendo una galleria**: 0 elementi `<video>` e 0
  richieste `.mp4` su tutte e 5 le pagine, a entrambe le dimensioni.
- **Reduced motion** (simulato sostituendo `matchMedia`): a fine video la storia
  resta ferma con la barretta piena; le frecce navigano. Controprova senza
  simulazione: avanza.
- **Link**: 217 riferimenti locali unici (tutte le pagine + menu generato)
  controllati via HTTP, nessuno rotto; le 5 pagine eliminate rispondono 404; nessun
  riferimento residuo nel codice.
- **Console**: nessun messaggio su tutte e 10 le pagine. **Scroll orizzontale**:
  nessuno, a 1440 e a 375.
- **Non verificato**: il test "reduced motion" a fine video è stato fatto con un
  evento `ended` simulato (la scheda risultava nascosta e Chrome rimandava il
  caricamento dei video; la stessa logica con un `ended` vero è verificata senza
  reduced motion); nessun test su Safari/Firefox o su telefono reale; le storie
  online (i video non sono pubblicati).

### Riquadro verticale e schermo intero

- **Il riquadro della storia è sempre verticale**, su telefono, tablet e
  desktop: alto quanto lo schermo, largo 9/16 (al massimo tutta la larghezza) →
  375x800 su un telefono (schermo pieno), 506x900 centrato a 1440x900.
- **Verticali** (`verticale: true`): il video riempie il riquadro (`cover`).
  **Orizzontali**: il video sta intero e centrato (`contain`) con le fasce scure
  sopra e sotto — mai tagliato per riempire.
- **Pulsante schermo intero** (`.story-fullscreen`, icona di espansione in basso
  a destra del riquadro), **solo sugli orizzontali** e solo se il browser offre
  almeno uno dei metodi sotto. `enterFullscreen()` prova, in ordine:
  `video.requestFullscreen()` (API standard), `video.webkitRequestFullscreen()`
  (Safari desktop meno recente), `video.webkitEnterFullscreen()` (Safari iOS, dove
  la Fullscreen API su un elemento qualsiasi non esiste: apre il player nativo).
  Lo stato è seguito sia con `fullscreenchange`/`webkitfullscreenchange` sia con
  gli eventi del player iOS `webkitbeginfullscreen`/`webkitendfullscreen`.
- **A schermo intero**: il `<video>` mostra i comandi nativi (`controls` acceso
  solo in quel momento); zone di tocco, frecce ed ESC delle storie non reagiscono
  (ESC è del browser ed esce dallo schermo intero, non chiude le storie); la fine
  del video non fa partire la storia successiva.
- **All'uscita**: comandi nativi spenti, riproduzione ripresa dal punto in cui si
  era (nessuno tocca `currentTime`), focus sul pulsante. Se il video è finito
  mentre era a schermo intero, si resta su quella storia, ferma alla fine: si
  prosegue con un tocco. Chiudendo le storie mentre si è a schermo intero, prima
  si esce dallo schermo intero.

### Immagini del pannello Contattami

Due immagini nuove arrivate in `immagini/PORTFOLIO/contact me/`, aggiunte al
pannello Contattami della home **accanto** alle tre foto già presenti (il
crossfade ora ne ha cinque, alternate: foto evento → reflex → mani → icone →
brindisi; a riposo resta la foto dell'evento).

| Sorgente | Ottimizzata | Dimensioni | Peso |
|---|---|---|---|
| `27ea25b6-e29c-4706-a847-8963692778ee.jpg` (render 3D di icone di contatto) | `assets/foto/contattami/27ea25b6-e29c-4706-a847-8963692778ee.jpg` | 1024x860 (già sotto i 1800px: non ingrandita) | 40 KB |
| `theregisti-HSXIp58yPyI-unsplash.jpg` (due reflex, 6000x4000, 5,5 MB) | `assets/foto/contattami/theregisti-HSXIp58yPyI-unsplash.jpg` | 1800x1200 | 189 KB |

- **Pipeline**: la stessa di tutte le altre foto (`ImageOps.exif_transpose` →
  `thumbnail` 1800px sul lato lungo, Lanczos → JPEG qualità 82 → nome ripulito da
  spazi e caratteri speciali). I due nomi non ne contenevano, quindi sono rimasti
  uguali (maiuscole comprese, come per le altre foto). Il sito referenzia solo
  `assets/`: nessuna pagina cita `immagini/` fuori dai commenti (verificato).
- **Nota sui toni reali**: solo il render di icone è chiaro (fondo grigio-azzurro
  chiarissimo, icone blu). La foto delle reflex è già scura, ma in luce al neon
  magenta/viola molto satura: fredda e fuori palette, non chiara.
- **Armonizzazione, solo CSS (i file non sono modificati)**, con regole
  `.panel-slide[data-src$="…"]` in `css/style.css`:
  - icone: `invert(1) sepia(0.2) saturate(1.3) brightness(0.9) contrast(1.2)`.
    L'inversione porta il fondo quasi al nero del sito e il blu delle icone al
    suo complementare, un crema/rame caldo vicino a `--color-accent`; seppia e
    contrasto lo scaldano e lo staccano dal fondo. Scelta fra diverse prove
    (seppia scura, oro scuro: davano un oliva spento);
  - reflex: `grayscale(1) sepia(0.8) brightness(1.35) contrast(1.1)` —
    monocromatica calda, niente magenta; schiarita perché sotto la velatura del
    pannello la foto, già scura, sparirebbe nel nero. Inquadratura `20% center`,
    sulla reflex di sinistra (obiettivo e logo), altrimenti il pannello stretto
    mostrerebbe lo spazio fra le due fotocamere.
  - Sopra resta la velatura scura comune a tutti i pannelli.
- **Supporto in `js/panels.js`**: ogni slide con foto riceve `data-src` (il
  percorso), a cui il CSS aggancia il filtro; il clone dell'animazione di uscita
  ora porta lo sfondo in un livello interno `.panel-expander-bg` che copia
  immagine, inquadratura e filtro della slide. Il filtro sul clone intero avrebbe
  alterato anche titolo e velatura.
- La foto delle reflex viene da Unsplash (licenza Unsplash: uso libero, anche
  commerciale, senza obbligo di attribuzione).

### Verifiche fatte in browser per questi due punti (Chrome)

- **Contattami**, guardato a 1440x900 e 375x800 accanto agli altri pannelli con
  ciascuna immagine nuova attiva: nessun rettangolo chiaro, toni scuri e caldi
  come Chi Sono e Il Mio Lavoro. Clone di uscita con le icone attive: filtro sul
  livello di sfondo, titolo bianco e velatura invariati.
- **Riquadro**: `sport.html` (verticale) 506x900 a 1440x900 e 375x800 a 375x800,
  `cover`, pulsante nascosto; `eventi.html` "Video Evento 1" (orizzontale,
  1920x1080) stesse dimensioni, `contain`, pulsante visibile. Guardato: il video
  orizzontale sta intero al centro con le fasce sopra e sotto.
- **Schermo intero**: click reale sul pulsante → il click arriva e il codice
  chiama `video.requestFullscreen()`, ma **Chrome ha rifiutato la richiesta
  ("not granted") perché la finestra di test risultava nascosta**
  (`visibilityState: hidden`, anche i video lì non partivano: si vedeva il
  poster). Il rifiuto è gestito e non produce errori. **Lo schermo intero vero,
  e il ritorno al punto giusto con un video che avanza davvero, non sono stati
  verificati**: va fatta una prova a mano (desktop e iPhone). Verificata invece
  la logica di stato, comune ai due percorsi, con gli eventi del player iOS
  simulati: a schermo intero comandi nativi attivi, tap destra/sinistra, frecce,
  ESC e fine video non cambiano storia né chiudono il visore; all'uscita comandi
  spenti, riproduzione ripresa, focus sul pulsante, tap di nuovo attivi.
- **Regressione storie** (`sport.html`): 15 palline, 0 `<video>` e 0 richieste
  `.mp4` all'apertura, apertura, tap e frecce, avanzamento a fine video, chiusura
  dopo l'ultimo, X, ESC, scroll bloccato/ripristinato, lightbox funzionante a
  storie chiuse.
- **Link**: 263 riferimenti locali unici (pagine, menu, 22 video e poster del
  dataset) controllati via HTTP, nessuno rotto. **Console**: nessun messaggio
  sulle 10 pagine.

## Favicon

Prima il sito non aveva favicon (icona generica del browser in ogni scheda).

### File generati (`assets/favicon/`, con Pillow da `assets/logo-sc.png`)

| File | Lato | Margine interno per lato | Collegato |
|---|---|---|---|
| `favicon-16.png` | 16 | 6% | `<link rel="icon" sizes="16x16">` |
| `favicon-32.png` | 32 | 8% | `<link rel="icon" sizes="32x32">` |
| `apple-touch-icon.png` | 180 | 12% | `<link rel="apple-touch-icon">` |
| `icon-512.png` | 512 | 12% | non collegato (per completezza: servirà a un eventuale manifest/PWA) |

- **Fondo pieno scuro**: il logo è bianco sporco (`#f2f2f0`) + "c" grigia
  (`#606060`) su trasparente, quindi su una barra delle schede chiara sparirebbe.
  Tutte le icone hanno fondo pieno `--color-bg` (`#0e0e10`), come un'icona di app:
  si vedono sia in tema chiaro sia in tema scuro, senza media query.
- **Ritaglio**: `logo-sc.png` (429x418) ha ~40px di trasparenza per lato e solo il
  ~10% di pixel opachi. Il marchio viene prima ritagliato al bounding box
  (`getchannel('A').getbbox()` → 349x338), poi ridimensionato (Lanczos) e
  centrato nel quadrato con il margine indicato. Margini più stretti sulle icone
  piccole, dove ogni pixel conta.
- **Collegamento**: 3 `<link>` subito dopo il foglio di stile, in **tutte** le
  pagine HTML (verificato pagina per pagina che siano dentro `<head>`; erano 10,
  dopo il ripristino di Foto/Streaming/Video sono 15 e le 5 ripristinate hanno
  ricevuto gli stessi `<link>`). Il 512
  non è collegato: Chrome sceglie l'icona più adatta fra quelle dichiarate e, con
  un 512 disponibile, potrebbe usare quello ridotto invece del 16/32 preparati.
- Non c'è un `favicon.ico` nella root: i browser attuali usano i `<link>`; solo
  strumenti datati lo cercano d'ufficio.

### Verifica e limite a 16px

La barra delle schede non è visibile allo strumento di automazione del browser
(e in quella sessione l'estensione non era nemmeno connessa), quindi la scheda è
stata ricostruita con Pillow alla dimensione reale e ingrandita, su barra chiara
e scura. File serviti correttamente (200, `image/png`).

- **Schermi ad alta densità** (Retina: Chrome usa il 32x32 nei 16px della
  scheda): marchio completo e leggibile (S, c, cornice a mirino, punto).
- **16px a densità normale**: si legge la "S" bianca su quadrato scuro, ma la
  "c" grigia e la cornice sottile si riducono a pochi pixel grigi e quasi
  spariscono — si riconosce un monogramma, non il logo intero. **Da decidere**:
  una versione semplificata solo per il 16px (es. "S" e "c" più grandi senza
  cornice, oppure "c" schiarita).
- **Non verificato** in una scheda vera di Chrome/Safari/Firefox, né l'icona
  aggiunta alla schermata Home su iOS.

## Storie in stile Instagram: valutate e accantonate

**Perché esiste il branch `ristrutturazione-storie`.** In un giro di lavoro la
divisione Foto / Streaming / Video era stata eliminata: `lavoro.html` mostrava
direttamente le 4 categorie e i video vivevano come storie in stile Instagram
(fila di palline + visore a schermo intero, `js/stories.js`) sopra le gallerie.
Il cliente ha visto il prototipo e **ha chiesto di tornare alla struttura con Foto,
Streaming e Video**; il lavoro estetico fatto nel frattempo invece resta.
La versione con le storie **non è stata cancellata**: è la punta del branch
locale `ristrutturazione-storie` (commit `7c0049a`), completa e funzionante, se
un giorno servisse di nuovo. Le sezioni "Ristrutturazione: …", "Componente
storie" e "Riquadro verticale e schermo intero" qui sopra la descrivono.

### Branch

```
main                           a3d555d   struttura vecchia, senza il lavoro estetico recente
ristrutturazione-storie        7c0049a   versione con le storie (accantonata) + estetica + favicon
ripristino-foto-streaming-video           struttura Foto/Streaming/Video + estetica + favicon (attuale)
```

Il ripristino è stato fatto su un branch nuovo, partito da
`ristrutturazione-storie`, proprio perché quel branch resti la versione con le
storie.

### Come è stato fatto il ripristino (niente riscritto a memoria)

- **Recuperati da `a3d555d`** (`git checkout a3d555d -- …`): `streaming.html`,
  `streaming-watch.html`, `video.html`, `video-watch.html`, `js/main.js`
  (menu con Foto/Streaming/Video e categorie annidate, `escapeHtml`,
  `videoThumbHtml`, `videoPlayerHtml`) e `js/video-data.js` (con `STREAM_DATA`;
  `VIDEO_DATA` era identico, verificato riga per riga). Per `main.js` e
  `video-data.js` verificato prima che le differenze fra `a3d555d` e la versione
  con le storie fossero solo quelle della ristrutturazione.
- **Recuperati da `8234858`** (il commit del lavoro estetico fatto *prima* della
  ristrutturazione): `foto.html`, `lavoro.html`, `celebrazioni.html` e le 5
  gallerie. Verificato con `git diff` che siano esattamente i file di `a3d555d`
  più la riga social sulle pagine a pannelli (`foto.html`, `lavoro.html`,
  `celebrazioni.html`) e i link social reali: breadcrumb con "Foto", gallerie
  senza storie.
- **CSS**: reinseriti testualmente da `8234858` la sezione "Sezioni Streaming e
  Video" (`.video-grid`, `.video-card`, `.video-thumb`, `.watch-*`, `.chip`,
  `.filter-chips`), `.panel-note` (badge "Contenuti in arrivo" del pannello
  Streaming) e `.mobile-menu a.menu-sub2`; rimossa tutta la sezione delle storie
  e del visore (pulsante schermo intero compreso). Confronto finale con
  `8234858`: le sole differenze rimaste sono il lavoro estetico successivo
  (inquadratura per foto di Chi Sono, filtri di Contattami, `.panel-expander-bg`,
  nome della home sopra i pannelli su mobile).
- **Rimosso**: `js/stories.js` e ogni riferimento (nessuna pagina lo include,
  nessun `.stories` nel markup).
- **Allineamento delle pagine ripristinate**: tutte ricevono i `<link>` della
  favicon; `foto.html` (pagina a pannelli) ha la riga social e l'aspetto nuovo
  dei riquadri come `lavoro.html` e `celebrazioni.html` (lo stile è tutto nel CSS
  condiviso); nav e footer sono gli stessi delle altre pagine.
- `README.md` e il commento in `.gitignore` ripresi da `a3d555d`, ma la frase
  "i video sono su YouTube via embed" è stata corretta: non era vera nemmeno
  allora, i video sono solo in locale.
- **Resta invariato**: pannelli ridimensionati e smussati, riga social, collage
  della home, Chi Sono con `verona-3.jpg`, immagini di Contattami, favicon;
  `eventi.html` e `sport.html` restano gallerie dirette.

### Verifiche fatte in browser (Chrome, `python3 -m http.server 8000`)

- **Percorso con click veri**: home → Il Mio Lavoro ("Lavoro": Foto / Streaming /
  Video) → Foto ("Lavoro / Foto") → Programmi TV, Eventi, Sport
  ("Lavoro / Foto / …") e Celebrazioni ("Lavoro / Foto / Celebrazioni") →
  Matrimoni e Feste Private ("Lavoro / Foto / Celebrazioni / …"). Animazioni di
  uscita e ingresso a ogni passaggio; lightbox funzionante (1/28 → 2/28, ESC).
- **Streaming**: 10 card segnaposto, click → `streaming-watch.html?v=3` con
  titolo, player segnaposto e 8 correlati. **Video**: 22 card, 0 miniature
  rotte, filtri Tutti 22 / Eventi 6 / Matrimoni 1 / Sport 15 (nessuna card fuori
  categoria), 0 `<video>` e 0 `.mp4` scaricati nella griglia;
  `video-watch.html?v=7` (Matrimonio Claudia & Ivan): titolo con `&` corretto,
  player reale con `preload="metadata"` (durata 4:58 letta), 8 correlati.
- **Nessuna traccia delle storie**: 0 pagine con `stories`, `js/stories.js`
  assente (404).
- **Pagine ripristinate come le altre**: favicon in tutte e 15; `foto.html` e
  `lavoro.html` con riquadri a 18px, spaziature e riga social identiche a
  `celebrazioni.html` (pannelli 64–812, social 812–900 a 1440x900); guardate a
  375px `foto.html`, `video.html`, `video-watch.html`.
- **Home**: collage che scorre, Chi Sono a riposo su `verona-3.jpg`.
- **Menu hamburger**: Home, Chi Sono, Il Mio Lavoro → Foto (→ Programmi TV,
  Celebrazioni, Eventi, Sport) / Streaming / Video, Contattami.
- **Link**: 268 riferimenti locali unici (15 pagine, menu, 22 video e poster)
  controllati via HTTP, nessuno rotto. **Console**: nessun messaggio sulle 15
  pagine. **Scroll orizzontale**: nessuno, a 1440 e a 375, su tutte le pagine.
- **Non verificato**: la riproduzione vera in `video-watch.html` oltre ai
  metadati (non è cambiata rispetto a `a3d555d`), Safari/Firefox, telefoni reali.

## Mosaico anche su telefono, per foto e video

Difetto corretto: su schermi piccoli il sito perdeva l'impaginazione irregolare
e diventava un elenco (gallerie a una colonna, griglie video di riquadri 16:9
tutti uguali). Principio: l'impaginazione resta riconoscibilmente la stessa dal
telefono al computer, cambia la densità (numero di colonne), non il carattere.

### Gallerie fotografiche (`.masonry`)

- Tolta la regola che sotto i 560px portava la masonry a **una colonna**: resta
  a 2 colonne (3 sopra i 900px). Sotto i 560px si stringono solo gli spazi
  (`column-gap` e `margin-bottom` a `--space-xs`), per lasciare più larghezza
  alle foto: a 375px ogni colonna è larga 168px.
- Toccabilità: la foto più piccola misura 112px sul lato corto (soglia comoda
  per il dito ~44px); il lightbox si apre al tocco, prev/next e chiudi sono
  pulsanti da 43–52 x 64px. Il lightbox non è stato modificato.

### Griglie video (`video.html`, `streaming.html`)

> *Superato per `video.html`*: la griglia unica con filtri è stata sostituita da
> pannelli + gallerie, vedi "Video: da griglia con filtri a pannelli di
> categoria". Il principio (forma del riquadro dal campo `verticale`) è rimasto.

- `.video-grid` passa da griglia uniforme (`grid`, card 16:9 identiche) a
  **mosaico a colonne come le gallerie** (`columns`, card con
  `break-inside: avoid`): 4 colonne, 3 sotto i 1100px, 2 sotto i 560px.
- **L'irregolarità viene dal contenuto, non da una casualità decorativa**: il
  riquadro di ogni miniatura ha la proporzione del suo video, dal campo
  `verticale` del dataset. `videoThumbHtml()` (in `js/main.js`) aggiunge
  `is-vertical` → `.video-thumb.is-vertical { aspect-ratio: 9 / 16 }`,
  altrimenti 16:9. Vale anche per i segnaposto senza poster.
- **Niente più fasce nere**: i poster hanno esattamente la proporzione del video
  (verificato: 720x1280 i 16 verticali, 1280x720 i 6 orizzontali), quindi in un
  riquadro della stessa proporzione riempiono la card (`cover`) senza fasce e
  senza tagli. Il vecchio `contain` sui verticali resta solo per i correlati
  della pagina di riproduzione, i cui riquadri sono sempre 16:9.
- **Filtri** di `video.html`: le card escluse ora escono dal mosaico
  (`display: none`) invece di restare trasparenti, che avrebbe lasciato buchi.
- Ordine di lettura: come nella masonry delle gallerie, le card riempiono le
  colonne dall'alto in basso (prima colonna, poi la seconda…), non per righe.
- **Streaming resta uniforme**: le 10 voci di `STREAM_DATA` sono segnaposto
  senza `verticale` né poster, quindi sono tutte 16:9. Non è stata data loro una
  forma a caso; il meccanismo è lo stesso di `video.html`, quindi quando
  arriveranno contenuti reali con `verticale` il mosaico comparirà da solo.

### Pannello Streaming di `lavoro.html`

Tolta la scritta "Foto 1" in basso: veniva da `js/panels.js`, che etichettava
"Foto N" le slide segnaposto dei pannelli senza `data-images` (oggi solo
Streaming, che ha già la sua nota "Contenuti in arrivo"). Le slide segnaposto
non hanno più etichetta; resta il bordo tratteggiato.

### Verifiche fatte in browser (Chrome, `python3 -m http.server 8000`, misure in iframe)

- **Gallerie**, tutte e 5: 3 colonne a 1440x900, **2 colonne a 375x800**
  (larghe 168px), con 2–4 proporzioni diverse per galleria (non una fila di foto
  uguali); guardato `sport.html` a 375: mosaico irregolare a 2 colonne.
  Lightbox a 375: apertura al tocco, avanti, chiusura.
- **`video.html`**: 22 card → 16 riquadri alti 9:16 e 6 larghi 16:9, 4 colonne a
  1440, 3 a 1024, 2 a 375; **0 miniature con fasce o tagli** (proporzione del
  poster = proporzione del riquadro, `cover`); guardato a 375 e a 1440. Filtri:
  Tutti 22 / Eventi 6 / Matrimoni 1 / Sport 15, nessuna card fuori categoria, la
  griglia si compatta (es. da 3149 a 604px di altezza con "Eventi").
- **`streaming.html`**: 10 card 16:9 (vedi sopra), 4/3/2 colonne.
- Correlati di `video-watch.html`: verticali ancora interi (`contain`).
- Pannello Streaming: 5 slide segnaposto, nessun testo, nota "Contenuti in
  arrivo" intatta.
- Nessuno scroll orizzontale (1440, 1024, 375); nessun errore in console su home,
  lavoro, video, streaming, pagine di riproduzione e le 5 gallerie.
- **Non verificato**: telefoni reali (tocco vero su schermo touch), Safari e
  Firefox.

## Video: da griglia con filtri a pannelli di categoria

> **5 dicembre 2026**: la categoria Matrimoni dei video è stata tolta, i
> pannelli sono due (Eventi, Sport) e `video-matrimoni.html` non esiste più —
> vedi "Video: tolta la categoria Matrimoni". Lo schema qui sotto è quello di
> allora.

**Richiesta del cliente**: la sezione Video deve avere la stessa struttura e lo
stesso stile di Foto. Niente più griglia unica con i filtri a chip
(Tutti / Eventi / Matrimoni / Sport): pannelli per categoria che portano a
gallerie.

```
PRIMA                                      DOPO
video.html  → griglia di 22 card           video.html  → 3 pannelli (come foto.html)
              + chip di filtro             ├── video-eventi.html     → galleria (6)
└── video-watch.html                       ├── video-matrimoni.html  → galleria (1)
                                           └── video-sport.html      → galleria (15)
                                               └── video-watch.html?v=ID&cat=CATEGORIA
```

### `video.html`: pagina a pannelli

- **Costruita da `foto.html`**, non riscritta: stesso file con titolo,
  breadcrumb ("Lavoro / Video") e pannelli cambiati — `diff foto.html
  video.html` mostra solo quelle righe. Stessa nav trasparente, stessa riga
  social, stessi script (`panels.js` + `initVerticalPanels()`), quindi
  crossfade in hover, ingresso a split e uscita a espansione sono gli stessi.
- **`data-images`**: solo fotogrammi di `assets/video/poster/` della categoria
  del pannello.
  - Eventi: Miu Miu (verticale, a riposo), Video Evento 2, Festa 50 Anni Miar,
    Video Evento 1, Video Emozionale. Escluso IKEA (vedi poster sotto, scelta
    fatta quando il suo poster aveva ancora le fasce nere).
  - Matrimoni: **un solo fotogramma**, perché c'è un solo video. Con una sola
    immagine `panels.js` non attiva il crossfade (serve più di una slide):
    resta l'allargamento in hover, come sugli altri pannelli.
  - Sport: Piacenza (a riposo), Day 1, Alghero, CUS vs AU, Day 7 (scartato
    Derby AU – CUS: fotogramma mosso).

### Le tre gallerie video

- **Pagine**: `video-eventi.html`, `video-matrimoni.html`, `video-sport.html`,
  costruite sul modello di `sport.html` (nav `site-nav--solid`, intestazione,
  footer). Breadcrumb **"Lavoro / Video / Eventi"** ecc., con "Video" cliccabile.
- **Card generate, non scritte a mano**: il contenitore è
  `<div class="masonry masonry--video" data-video-categoria="sport">` e
  `initVideoGallery()` (in `js/main.js`, auto-init come lightbox e menu) lo
  riempie con le voci di `VIDEO_DATA` di quella categoria. **Un video aggiunto
  al dataset compare da solo** nella galleria giusta. Categoria senza video →
  "Video in arrivo."; voce senza `poster` → segnaposto `.ph` col titolo.
- **Stesso stile delle foto**: è la stessa `.masonry` (CSS `columns`), e
  `.video-tile` condivide con `.masonry-item` margini, angoli, zoom e ombra in
  hover (stesse regole CSS, selettori raggruppati).
- **Forma dal contenuto**: ogni riquadro ha `aspect-ratio` 9:16 se il video è
  `verticale`, altrimenti 16:9 — la stessa proporzione del poster, quindi la
  miniatura (`object-fit: cover`) lo riempie senza fasce e senza tagli.
  Conseguenza: Eventi è irregolare (1 verticale + 5 orizzontali), **Sport è
  regolare perché tutti i 15 video sono verticali** — l'irregolarità nasce dal
  contenuto vero, non viene inventata.
- **Ogni riquadro**: miniatura, indicatore di riproduzione (cerchio con
  triangolo, dorato in hover/focus) e durata in basso a destra. È un
  `<a href="video-watch.html?v=ID&cat=CATEGORIA">`: nome accessibile = titolo
  (`alt`) + durata. Niente titolo visibile, come le foto.
- **Colonne**: 4, 3 sotto i 1100px, 2 sotto i 560px (le foto ne hanno 3/2).
  Una colonna in più perché a 3 colonne un 9:16 sarebbe alto ~800px, più dello
  schermo. Le regole responsive usano `.masonry.masonry--video` per non farsi
  portare a 2 colonne dalla regola `.masonry` dei 900px.
- **Un solo video** (Matrimoni): con 4 colonne starebbe in un quarto della
  pagina. `initVideoGallery()` aggiunge `.is-single` → una colonna, larghezza
  massima 960px (400px se verticale): 960x540 a 1440x900, 343x193 a 375x800.
- **Nessun lightbox**: i riquadri non sono `.masonry-item`, quindi
  `initLightbox()` non li vede e non inietta nemmeno il suo markup.
- **Nessun video scaricato**: nessun `<video>` nelle gallerie, solo `<img
  loading="lazy">` dei poster.

### `video-watch.html`

Invariata tranne il breadcrumb, che ora ha il livello della categoria:
**"Lavoro / Video / Sport / AU – Lecco"**, con "Sport" → `video-sport.html`. È
anche il link di ritorno: la pagina non aveva (e non ha) un altro link "torna
indietro", il ritorno alla vecchia griglia era il "Video" del breadcrumb. La
categoria viene dal dataset (`VIDEO_CATEGORIE[current.categoria]`, in
`js/video-data.js`), non da `?cat=`: un link con la categoria sbagliata non
porta alla galleria sbagliata.

### Menu hamburger

Sotto Video sono annidate Eventi / Matrimoni / Sport (`menu-sub menu-sub2`), come
le categorie sotto Foto. Con 14 voci il menu non stava più in altezza su
schermi bassi e la parte alta veniva tagliata senza poterci arrivare: ora
l'overlay scorre (vedi "Menu mobile" in "Decisioni prese").

### Poster di "Videoriassunto Evento IKEA" sostituito

Il poster (estratto a suo tempo con QuickLook, che prende l'inizio della clip)
aveva **fasce nere sopra e sotto** (72 + 71 px su 720): il video comincia con
un'apertura in formato cinema. Campionato il video in più punti: a 5 s le fasce
ci sono, a 25/45/65/80 s no — il resto del video è a tutto quadro. Il poster è
stato rigenerato da un fotogramma a **30 s** (palco con relatori e pubblico),
estratto con AVFoundation (`AVAssetImageGenerator`, script Swift usa e getta:
`ffmpeg` non c'è) e passato per la stessa pipeline degli altri (thumbnail 1280px
Lanczos, JPEG q82): 1280x720, 114 KB, stesso nome file. Gli altri 21 poster sono
stati controllati riga per riga: nessuna fascia.

### Pulizia

- CSS rimasto senza uso, rimosso: `.filter-chips`, `.chip`,
  `.video-card.is-filtered-out`. `.video-grid`/`.video-card`/`.video-thumb`
  restano (li usano `streaming.html` e i correlati di `video-watch.html`).
- Commenti di `js/video-data.js` e `js/main.js` aggiornati; `README.md`
  aggiornato.
- Breadcrumb: la voce corrente, se non c'è spazio, si accorcia con i puntini
  invece di essere tagliata a metà lettera. Verificato confrontando le stesse
  pagine con e senza la regola: lo spazio occupato è identico, cambia solo il
  "…".

### Verifiche fatte in browser (Chrome, `npx serve -l 8000` senza clean URL)

La finestra reale era 1360x561 (poi bloccata a 400x474 dallo strumento): il
percorso a click è stato fatto nella finestra reale, le misure a 1440x900 e
375x800 in iframe di quelle dimensioni sulla stessa origine.

- **Percorso con click veri**: home → Il Mio Lavoro ("Lavoro") → Video
  ("Lavoro / Video") → Sport ("Lavoro / Video / Sport") → un riquadro →
  `video-watch.html?v=12&cat=sport` ("Lavoro / Video / Sport / AU – Piacenza —
  13 ottobre 2024"), video avviato con un click sul comando play: avanza
  (`currentTime` 2,94 s dopo 3 s, `readyState` 4), durata 90,6 s = 1:31 come nel
  dataset. Click su "Sport" nel breadcrumb → torna a `video-sport.html`.
  Breadcrumb anche per v=7 (Matrimoni) e v=6 (Eventi); `?v=3&cat=sport` mostra
  comunque "Eventi" (la categoria vera).
- **Animazioni di `video.html`**: uscita da `lavoro.html` (clone che si espande
  dal pannello Video) e da `video.html` verso Sport; ingresso a split con
  stagger visto a schermo, poi 0 `.panel--closed`, 0 cover, nessun
  `panels--entering` residuo. Crossfade: in hover su Eventi la slide cambia
  (Miu Miu → Video Evento 2) e il pannello va a `flex-grow` 1.6; uscito il
  mouse si ferma sulla slide corrente; idem su Sport.
- **`video.html` = `foto.html`** (misurato): stessa nav, contenitore
  32,64 → 1376x748 a 1440x900 (pagina alta 900, nessuno scroll), raggio 18px,
  titoli 31,68px, riga social a 812–900; a 375x800 stessi margini (16px),
  pannelli 343x240, riga social subito dopo l'ultimo. Unica differenza: 3
  pannelli larghi 448 invece di 4 da 332.
- **Gallerie**: Eventi 6 (1 verticale 322x572 + 5 orizzontali 322x181 a 1440;
  168x298 / 168x94 a 375), Matrimoni 1 (960x540 / 343x193), Sport 15 (tutti
  verticali). 4 colonne a 1440, 2 a 375. **0 riquadri con proporzione diversa
  dal poster**, 0 immagini rotte, durate corrette, 15/15 `loading="lazy"`.
- **Nessun MP4 scaricato** (scheda Network, tutte e 3 le gallerie): solo HTML,
  CSS, JS, logo, font e poster (15 / 6 / 1); 0 `<video>` nel DOM.
- **Lightbox foto non toccato**: `celebrazioni-feste-private.html`, click →
  3/28, avanti → 4/28, ESC chiude; nelle gallerie video 0 lightbox iniettati.
- **Menu**: albero letto dal DOM (Video → Eventi/Matrimoni/Sport → pagine
  giuste); a 561px di altezza scorre e "Home" è raggiungibile.
- **Link**: 295 riferimenti locali unici (tutte le pagine, menu, `VIDEO_DATA`,
  `VIDEO_CATEGORIE`) + i 22 `video-watch.html?v=…&cat=…` generati, controllati
  via HTTP: **nessuno rotto**.
- **Console**: nessun messaggio sulle 20 pagine (sonda `console.error` usata
  per confermare che il tracciamento funzionasse).
- **Scroll orizzontale**: nessuno, a 1440 e a 375, su tutte le 20 pagine.
- Fallback provati modificando il dataset solo in memoria: voce senza poster
  (segnaposto che riempie il riquadro) e categoria vuota ("Video in arrivo.").
- **Non verificato**: Safari/Firefox, telefoni reali (tocco), uno schermo
  fisico a 1440x900; screenshot a 375 solo a bassa risoluzione (forma e
  impaginazione visibili, dettagli fini no).

### Problemi trovati e risolti nel passaggio successivo

Due difetti preesistenti emersi durante le verifiche, corretti subito dopo su
richiesta.

**1. Il menu hamburger non si chiudeva con la X.**
- *Causa*: `.nav-burger` aveva già `z-index: 210` per stare sopra l'overlay
  (`.mobile-menu`, 200), ma è dentro `.site-nav`, che è `position: fixed` con
  `z-index: 100` e quindi crea un contesto di impilamento: il 210 valeva solo
  dentro la nav, e l'intera nav restava sotto l'overlay. La X si vedeva in
  trasparenza ma non riceveva il click; il menu si chiudeva solo con ESC o
  scegliendo una voce (su telefono, di fatto, solo scegliendo una voce).
- *Soluzione*: `toggle()` in `js/main.js` mette `menu-open` su `<body>` e
  `body.menu-open .site-nav { z-index: 210 }` porta tutta la nav sopra
  l'overlay finché il menu è aperto (logo, breadcrumb e X restano visibili,
  come un'intestazione del menu). Tolto lo `z-index` inutile dall'hamburger.
  In più: `aria-label` passa da "Apri il menu" a "Chiudi il menu" e viceversa;
  `overscroll-behavior: contain` sull'overlay, così scorrendo il menu non si
  trascina la pagina sotto.
- *Verificato*: click veri sull'hamburger e poi sulla X (finestra reale);
  in iframe 375x800 su `video-sport.html` (nav piena), `index.html` (dopo lo
  splash) e `celebrazioni-matrimoni.html`: la X è l'elemento in cima nel suo
  punto, chiude il menu, `menu-open` e `z-index` della nav tornano a posto; ESC
  continua a chiudere; la prima voce resta sotto la nav.

**2. Breadcrumb troppo lungo su telefono.**
- *Causa*: a 375px il breadcrumb ha ~208px. "Lavoro / Foto / Celebrazioni /
  Matrimoni" ne occupa ~320: la voce corrente spariva del tutto e anche i
  livelli superiori venivano tagliati; in `video-watch.html` del titolo restava
  l'iniziale.
- *Soluzione*: `initBreadcrumb()` in `js/main.js`. Se il percorso non sta, i
  livelli più esterni vengono raccolti in un "…" partendo da sinistra, solo
  quanti ne servono. Il livello genitore viene raccolto solo se così il nome
  della pagina corrente entra intero (sui titoli lunghi di `video-watch.html`
  non basterebbe, quindi lì resta il link alla categoria e il titolo si
  accorcia con i puntini — il titolo intero è l'`<h1>` sotto il player). Il
  "…" è un link al livello raccolto più vicino (`aria-label` "Torna a …"), così
  si può sempre risalire. Ricalcolo all'arrivo dei Google Fonts
  (`document.fonts.ready`) e al ridimensionamento della finestra. Quando il
  percorso sta — sempre, su desktop — non cambia nulla.
- *Risultato a 375x800*:

  | Pagina | Prima | Dopo |
  |---|---|---|
  | `programmi-tv.html` | Lavoro / Foto / Programmi T… | … / Foto / Programmi TV |
  | `celebrazioni.html` | Lavoro / Foto / Celebrazio… | … / Foto / Celebrazioni |
  | `celebrazioni-matrimoni.html` | Lavoro / Foto / Celebrazio… (corrente invisibile) | … / Matrimoni (… → `celebrazioni.html`) |
  | `celebrazioni-feste-private.html` | idem | … / Feste Private |
  | `video-watch.html?v=12` | Lavoro / Video / Sport / A… | … / Sport / AU – Piacenza — 1… |
  | `streaming-watch.html?v=3` | Lavoro / Streaming / Strea… | … / Streaming / Streaming plac… |

  Le altre pagine (es. "Lavoro / Video / Sport") stavano già e restano intere.
- *Verificato*: tutte le 17 pagine con breadcrumb a 375 e a 1440 (a 1440 il
  percorso è sempre completo, nessuna voce accorciata); nessuno scroll
  orizzontale; click sul "…" di `celebrazioni-matrimoni.html` →
  `celebrazioni.html`. **Ridimensionamento**: la finestra di Chrome usata per i
  test risultava nascosta (`visibilityState: hidden`), e Chrome in quello stato
  non consegna l'evento `resize` né esegue `requestAnimationFrame`; il ricalcolo
  è stato quindi provato inviando `resize` a mano nell'iframe (1440 → 375 → 560
  → 1440 → 375: percorso completo / "… / Matrimoni" / completo / completo / "… /
  Matrimoni"). Non verificato con un vero trascinamento della finestra.

Console: nessun messaggio su tutte le 20 pagine dopo le due modifiche.

## Nuovo Instagram, nome in home a blocco unico, «Regia»

Tre richieste del cliente nello stesso passaggio.

### 1. Nuovo profilo Instagram

Il vecchio profilo è stato sostituito da `https://www.instagram.com/sc.fotoevideo/?hl=it`
nei 6 file che lo contengono: la riga social di `index.html`, `lavoro.html`,
`foto.html`, `celebrazioni.html`, `video.html` e il contatto in
`contattami.html`, dove anche il testo visibile è passato dal vecchio nome utente a
`@sc.fotoevideo`. Il vecchio indirizzo non compare più da nessuna parte nel
repo, questo file incluso (le menzioni nelle sezioni precedenti sono state
aggiornate).

### 2. Il nome in home è un blocco unico

Prima: "Samuele" in Caveat corsivo (5.5rem) e "CASABIANCA" in Anton maiuscolo
spaziato (3rem). Ora entrambe le righe sono **Anton, maiuscolo, stessa
`letter-spacing` 0.25em**, e si leggono come un unico marchio.

- **Proporzione**: "SAMUELE" è **1.39 volte** il cognome (66,7px contro 48px a
  1440; 35,6px contro 25,6px a 375). È il rapporto per cui le due righe hanno
  **la stessa larghezza**: in Anton SAMUELE misura 3.39em su 7 lettere,
  CASABIANCA 4.55em su 10, quindi con la stessa spaziatura
  `(3.39 + 6·0.25) / (4.55 + 9·0.25) = 1.39`. Il nome resta più grande del
  cognome (come prima la gerarchia era nome > cognome) e il blocco viene
  giustificato, con bordi sinistro e destro allineati.
- **Scartata** la variante con "SAMUELE" più grande (1.76×) e spaziatura
  stretta (0.08em) per ottenere la stessa larghezza: più d'impatto ma le due
  righe avevano trame diverse (una compatta, una ariosa) e tornavano a leggersi
  come due stili.
- **Implementazione** (`css/style.css`, solo `.hero-name …`): nuova variabile
  locale `--hero-name-size: clamp(1.6rem, 4.5vw, 3rem)` su `.hero-name`; il
  cognome la usa direttamente, `.hero-name .script` usa
  `calc(var(--hero-name-size) * 1.39)`, così il rapporto vale a tutte le
  larghezze (anche quando scattano i limiti del `clamp`). Tolto il
  `font-weight: 600` (Anton ha solo il 400: sarebbe stato un grassetto finto).
- **Centratura**: `letter-spacing` aggiunge spazio anche dopo l'ultima lettera,
  quindi le righe centrate erano spostate a sinistra di mezza spaziatura (6px
  sul cognome, già prima). Un `text-indent` pari alla spaziatura lo compensa,
  su nome, cognome e tagline (0.35em, 0.18em sotto i 768px).
- **Non toccati**: la variabile `--font-script` e `.about-text h1 .script` —
  il titolo "Piacere, mi chiamo Samuele!" di `chi-sono.html` resta in Caveat
  corsivo color oro. La classe `.script` nell'HTML della home è rimasta (ora è
  solo un nome: lo stile lo dà `.hero-name .script`). Caveat è ancora caricato
  anche da `index.html` come da tutte le pagine (head comune), anche se in home
  non è più usato.

### 3. Da "Regista" a "Regia"

La riga di presentazione "Fotografo, Videomaker e Regista" → "Fotografo,
Videomaker e Regia". La riga compare in **14 file, non 17**: la hero di
`index.html` più i footer delle 13 pagine che hanno un footer. Le 5 pagine a
pannelli (`index`, `lavoro`, `foto`, `celebrazioni`, `video`) non hanno footer.
Oltre a queste, nella stessa forma di riga di presentazione:

- `<title>` di `index.html` → "Samuele Casabianca — Fotografo, Videomaker e
  Regia" (è la stessa riga, coerente con la hero);
- la seconda riga del titolo di `chi-sono.html` (sotto "Piacere, mi chiamo
  Samuele!") → "Fotografo, Videomaker e Regia".

**Lasciati con "regista"**, perché lì la parola descrive la persona dentro una
frase e "regia" la renderebbe sgrammaticata:

- `chi-sono.html`, primo paragrafo: "Sono un fotografo, videomaker e regista con
  sede a Milano." — invariato;
- meta description di `index.html`: "Portfolio di Samuele Casabianca, fotografo,
  videomaker e regista con sede a Milano." — invariata;
- `README.md` (stessa frase) — invariato.

### Verifiche fatte in browser (Chrome, `npx serve -l 8000`)

Misure prese in iframe di 1440x900 e 375x800 sulla stessa origine.

- **Hero della home**: Anton 400 maiuscolo su entrambe le righe; larghezza
  visibile SAMUELE 326,1px / CASABIANCA 326,6px a 1440 (bordo sinistro 557 /
  556,7) e 173,9 / 174,2px a 375 (100,5 / 100,4); tagline "FOTOGRAFO,
  VIDEOMAKER E REGIA" su una riga a entrambe le larghezze. A 1440 la home resta
  alta 900 (nessuno scroll); a 375 il blocco nome è un po' più basso di prima
  (la prima riga è passata da 48 a 35,6px) e i pannelli partono a y=180.
  Screenshot guardati a entrambe le larghezze.
- **`chi-sono.html`**: `.about-text h1 .script` ancora Caveat, 54,4px a 1440 e
  38,4px a 375, colore oro, nessun maiuscolo; il paragrafo dice ancora
  "fotografo, videomaker e regista".
- **18 pagine**: i 13 footer dicono "… E REGIA"; i 6 link Instagram puntano al
  nuovo profilo con `target="_blank"`; nessuno scroll orizzontale a 1440 e a
  375. Click reale sull'icona di `lavoro.html`: si apre una nuova scheda su
  `https://www.instagram.com/sc.fotoevideo/?hl=it`.
- `grep`: nessuna occorrenza del vecchio profilo nel repo; "regista" solo nei 3 punti voluti
  sopra (più il nome file `theregisti-…jpg`, che non c'entra).
- **Non verificato**: Safari/Firefox, telefoni reali, console delle pagine
  (la modifica è solo CSS e testo, nessun JS toccato).

## Deploy

Il sito è **online su https://samuelecasabianca.com**.

- **Repository**: `github.com/Inve14/samu-web`, branch `main`.
- **Hosting**: Vercel, progetto `samu-web`, collegato al repository — **ogni push
  su `main` ridistribuisce automaticamente**, non serve nessun comando.
- **Dominio**: registrato su Namecheap, DNS gestito da Namecheap BasicDNS con un
  record `A` su `@` e un `CNAME` su `www` che puntano a Vercel. Certificato
  HTTPS emesso da Vercel.
- **Cosa non sta nel repo** (vedi `.gitignore`): gli originali di `immagini/`,
  tutti i file `.mp4` e i PDF. Non è più un problema: **tutti i video sono su
  YouTube** e il sito li mostra via embed, quindi la sezione video funziona per
  intero anche online — vedi "Tutti i video su YouTube". I `.mp4` in
  `assets/video/` non servono più al sito.
- **Dove caricarli**: `video-watch.html` usa un `<video controls>` HTML, quindi
  basta un hosting di file MP4 diretti con supporto alle richieste Range (es.
  Vercel Blob, Cloudflare R2, Bunny). In alternativa un embed YouTube, ma
  richiederebbe di cambiare `videoPlayerHtml()` in `js/main.js`. Prima conviene
  ricomprimerli (vedi "Da fare quando ci sarà `ffmpeg`"): oggi vanno da ~45 a
  ~300 MB l'uno.

## Tutti i video su YouTube

**Il dataset è stato azzerato e ricostruito**: da 22 voci che puntavano a file
`.mp4` locali a **13 voci, tutte con il campo `youtube`**. È il passaggio che
rende la sezione video davvero funzionante sul sito pubblicato — prima le
gallerie si vedevano ma il player restava vuoto, perché i file non entrano nel
repository.

Scelta del cliente: invece di aggiungere i nuovi video a quelli esistenti, si
riparte dalla lista che ha fornito lui, così il sito contiene esattamente i
video che vuole pubblicare e nient'altro.

### I 13 video

| Categoria | Titolo | YouTube | Forma |
|---|---|---|---|
| eventi | Festa 50 Anni Miar | `--_EgvYigjA` | 16:9 |
| eventi | Video Emozionale — Miar | `gMEN3C5hZ-M` | 16:9 |
| eventi | Samec Cremona | `K96zFyIWVV8` | 16:9 |
| eventi | Samec x SRT Cuneo | `4KUC6pT8ID0` | 16:9 |
| eventi | Mura Festival — Lidia Cao | `PhGkrl7YK8E` | Short 9:16 |
| matrimoni | Matrimonio Claudia & Ivan — 14 settembre 2024 | `EWtwaJ0knOQ` | 16:9 |
| sport | AU – Piacenza — 13 ottobre 2024 | `-2qaXyOJheM` | Short 9:16 |
| sport | AU – CUS — 30 marzo | `j4ac9Vh25Q0` | Short 9:16 |
| sport | AU – Lecco | `mAFzy_zPfL8` | Short 9:16 |
| sport | CUS – AU — 8 dicembre 2024 | `BF8hiFUey-Y` | Short 9:16 |
| sport | AU – Settimo Torinese | `19W51NMPBBY` | Short 9:16 |
| sport | Education and Sport 2026 — Day 1 | `NkFm30vPViY` | Short 9:16 |
| sport | Education and Sport 2026 — Day 2 | `NTZT6TC8wmw` | Short 9:16 |

Ogni id è stato verificato con l'endpoint oEmbed di YouTube prima di inserirlo:
tutti e 13 rispondono, sono pubblici e riportano `author_name` "Samuele
Casabianca". Un id sbagliato avrebbe prodotto un riquadro nero sul sito.

### Come funziona

Campo **`youtube`** nelle voci di `VIDEO_DATA`. `videoPlayerHtml()` in
`js/main.js` ha tre rami, in quest'ordine: `youtube` → embed; `src` → `<video>`
locale; nessuno dei due → segnaposto. Il ramo `src` **non è più usato da
nessuna voce** ma resta disponibile, se un domani servisse un video che non può
stare su YouTube.

L'embed usa **youtube-nocookie.com**, che non scrive cookie finché non si preme
play, con `loading="lazy"`: aprendo la pagina non parte nessun download. In CSS
`.watch-player--real iframe` sta accanto alla regola gemella per `video` (su un
iframe `object-fit` non ha effetto, le fasce le gestisce YouTube).

### Miniature: 10 locali, 3 da YouTube

I titoli su YouTube combaciano con i nomi dei file locali **date comprese**
(`AU vs PIACENZA 13 10 2024` ↔ `au-piacenza-13-10-2024.mp4`, `CUS VS AU 08 12
2024` ↔ `cus-vs-au-08-12-2024.mp4`, …): sono gli stessi montaggi, quindi dieci
voci riusano i fotogrammi già estratti in `assets/video/poster/`, che sono
locali, leggeri e passati dalla pipeline del progetto.

Fanno eccezione **Samec Cremona**, **Samec x SRT Cuneo** e **Mura Festival —
Lidia Cao**: non sono mai passati da `assets/video/`, quindi non esiste un
fotogramma locale e `i.ytimg.com` non è raggiungibile da qui per scaricarlo. Le
loro miniature puntano a `https://i.ytimg.com/vi/<id>/hqdefault.jpg` — le
uniche immagini esterne del sito. Funzionano, e per il Short verticale la
miniatura 4:3 con il contenuto centrato viene ritagliata a 9:16 con `cover`,
che elimina le bande laterali. **Se arrivano i fotogrammi locali, sostituirli**
passandoli per la solita pipeline (exif-transpose → 1800px → JPEG q82).

### Durate: solo dove sono vere

Le durate dei 10 video con corrispondenza locale vengono dai rispettivi file
`.mp4`, lette a suo tempo dall'atomo `mvhd`. Per gli altri tre YouTube non
espone la durata, e inventarla sarebbe stato peggio che ometterla: il campo
`durata` è quindi **facoltativo**, e galleria, meta della pagina di
riproduzione e video correlati lo mostrano solo quando c'è.

### Cosa è sparito

Non sono più sul sito i 9 video che non comparivano nella lista del cliente:
Miu Miu, Video Evento 1 e 2, Videoriassunto IKEA, AU – Alghero, AU – Parma,
Derby AU – CUS, e i Day da 3 a 7 di Education and Sport. I loro 12 fotogrammi
di copertina sono stati tolti dal repository (spostati in
`_to_delete/poster-non-usati/`, recuperabili comunque dalla storia di git). I
file `.mp4` restano sul disco di sviluppo, ormai inutilizzati dal sito.

Di conseguenza sono stati aggiornati anche i `data-images` dei pannelli di
`video.html` e `lavoro.html`, che anteprimavano video non più presenti.

### Un'ambiguità risolta

I file `DAY 1.mp4` … `DAY 7.mp4`, su cui questo documento segnalava "sono 7
giornate della stessa cosa, ma non si sa di quale evento", sono
**Education and Sport 2026**: lo confermano i titoli su YouTube.


## Streaming: una pagina per i quattro ruoli

Sostituisce il prototipo a mosaico filtrato (che resta sul branch
`streaming-filtri`). La direzione è cambiata quando il cliente ha mandato
struttura e materiali veri: **la sezione non elenca contenuti, elenca
competenze**.

Quattro ruoli — **Regia**, **Operatore Video**, **Operatore vMix**, **Operatore
PTZ** — ognuno con descrizione, esempi di produzione e foto di lavorazione.
Impaginazione come nello schema proposto da Samuele: testo da una parte, foto
dall'altra, invertiti a righe alterne per non fare una colonna monotona. Sotto
i 900px si impila e il testo torna sempre sopra le foto.

Tutto è generato da `STREAM_DATA` in `js/video-data.js` tramite
`initStreaming()`: per cambiare un testo o aggiungere una foto non si tocca né
HTML né CSS.

### Le foto

14 foto dalle cartelle Drive del cliente, passate per la pipeline del progetto
(exif-transpose → 1800px → JPEG q82, nomi ripuliti): **da 39 MB a 4,1 MB**. Le
HEIC — più della metà — sono state convertite con `pillow-heif`. Stanno in
`assets/foto/streaming/<slug>/`.

Gli originali **non** sono in `immagini/`, a differenza del resto del progetto:
arrivano dalla cartella Drive condivisa, collegata direttamente come cartella
di lavoro. Se un domani quel collegamento sparisse, gli originali sarebbero
solo su Drive.

### Due cose aperte

**Le descrizioni di Regia e Operatore vMix sono bozze.** Nel documento del
cliente il campo DESCRIZIONE era vuoto per tutti e quattro i ruoli; per
Operatore Video e Operatore PTZ il testo è stato ripreso dallo schema grafico
di Samuele, dove era scritto, mentre per gli altri due è stato scritto
partendo dagli esempi citati. Quelle due voci hanno `bozza: true` nel dataset:
**vanno fatte correggere a Samuele prima di pubblicare**.

**~~Operatore PTZ non ha foto.~~** Risolto il 15 novembre 2026: vedi
"Streaming: le foto di Operatore PTZ".


## Streaming: quattro varianti di impaginazione da ridurre a una

> **CHIUSO il 5 novembre 2026**: Samuele ha scelto la **B**. Le altre sono
> state rimosse, vedi "Streaming: scelta la variante B" subito sotto. Questa
> sezione resta come storia della scelta: i file che nomina non esistono più
> (recuperabili dalla storia di git, commit precedenti a quello della scelta).

> **PROTOTIPI.** `streaming-b.html`, `streaming-c.html` e `streaming-d.html`
> esistono solo per scegliere, guardandole una dopo l'altra, come impaginare
> la pagina Streaming. Scelta fatta, **ne resta una sola** e si toglie la riga
> di confronto (vedi sotto, "Come si chiude il prototipo").

La pagina `streaming.html` di prima resta intatta ed è la **variante A**, il
riferimento approvato dal cliente. Accanto ce ne sono tre che fanno leggere la
pagina in modo diverso, non tre colori della stessa idea:

| | Pagina | Idea | Cosa la distingue |
|---|---|---|---|
| **A** | `streaming.html` | Alternata (approvata) | Testo da una parte e griglia di foto dall'altra, lati alternati. Sobria e compatta |
| **B** | `streaming-b.html` | Cinematografica | Apertura come i titoli di testa; ogni ruolo è una fascia **alta quanto lo schermo** con la prima foto come sfondo, titolo enorme sovrapposto, testo in una colonna stretta, e un **mirino** disegnato (angoli, spia oro). Le altre foto scorrono in una striscia sotto, come una pellicola. È la più d'impatto, ma la più lunga da scorrere |
| **C** | `streaming-c.html` | Indice fisso | A sinistra i quattro ruoli **restano fermi** mentre si scorre: si accende quello che si sta leggendo e una barra oro ne segna l'avanzamento. A destra ogni ruolo è una scheda tecnica (descrizione, produzioni, materiale su filetti) con una griglia di foto composta. Sotto i 900px l'indice diventa una barra fissa sotto il menu. La più "da studio", la più ordinata |
| **D** | `streaming-d.html` | Editoriale | Testata da rivista con sommario; ogni ruolo si apre con il **numero enorme 01-04** a contorno oro su cui si appoggia il titolo, capolettera, produzioni come crediti; foto in un **collage sfalsato** su due colonne di larghezza diversa, specchiato a ruoli alterni. La più tipografica |

### Regole comuni

- **Un solo dataset.** Tutte leggono `STREAM_DATA` in `js/video-data.js`;
  nell'HTML non c'è nessun testo dei ruoli. Campi aggiunti per le varianti:
  `breve` (nome corto per l'indice di C su telefono), e per ogni foto
  `verticale: true` e `fuoco` (il punto da tenere quando la foto viene
  ritagliata, valore di `object-position`, scelto guardando le foto una per
  una). La frase sotto il titolo è diventata `STREAM_INTRO`, letta anche da A.
- **Ogni variante ha i suoi tre file**: `streaming-x.html`,
  `css/streaming-x.css`, `js/streaming-x.js`, un commit ciascuna. `style.css` e
  `main.js` non sono toccati, se non per `STREAM_INTRO` in `initStreaming()`.
- **Ruolo senza foto (oggi Operatore PTZ)**: A lo mette a tutta larghezza; B
  ne fa una fascia scura con il mirino e la griglia dei terzi; C mostra solo
  la scheda di testo; D fa un'apertura solo tipografica chiusa da un filetto.
  Nessuna lascia un buco. Quando arrivano le 5 foto, basta il dataset.
- **Foto verticali (2 su 14)**: B e D non ritagliano mai (B: striscia ad
  altezza fissa e larghezza naturale; D: proporzione naturale, verticali nella
  colonna stretta). C le mette accanto alla foto d'apertura a tutta altezza,
  ritagliate sul `fuoco`. B e D dichiarano la proporzione (16:9 o 9:16, quella
  vera delle foto) perché il caricamento differito non sposti la pagina —
  altrimenti i salti dal sommario finivano nel punto sbagliato.
- **Movimento**: B (comparsa e zoom lento dello sfondo) e D (comparsa) animano
  solo se `prefers-reduced-motion` non è `reduce`; il JS non aggiunge nemmeno
  le classi. C non ha animazioni, solo lo stato dell'indice.
- Le tre varianti hanno `<meta name="robots" content="noindex">`.

### Bozze in evidenza

Le descrizioni di **Regia** e **Operatore vMix** restano bozze
(`bozza: true`), non riscritte. Pesano di più in **D**, dove la descrizione è
il testo più grande dopo i titoli, con il capolettera, e in **B**, dove è
l'unico testo sopra la foto a tutto schermo. Se si sceglie una delle due, vanno
fatte correggere a Samuele prima di pubblicare.

### Come si chiude il prototipo

1. Si tiene la variante scelta. Se non è A, il suo HTML prende il posto di
   `streaming.html` (link del menu, pannello di `lavoro.html` e breadcrumb
   puntano lì) e si toglie il suo `noindex`.
2. Si cancellano le altre: i loro tre file ciascuna (e, se A non è la scelta,
   le regole `.ruolo*` in `style.css` e `initStreaming()` in `main.js`).
3. Si toglie l'impalcatura: `css/varianti-prototipo.css`, il `<link>` che lo
   carica e il blocco `<nav class="varianti-proto">`, tutti marcati con un
   commento "PROTOTIPO — DA TOGLIERE".

### Verifiche fatte in browser (Chrome, `npx serve -l 8000`)

Misure esatte con iframe di 1440×900 e 375×800 (la finestra di Chrome su
questo schermo non arriva a 1440×900).

- **Link fra varianti**: giro completo A → B → C → D → A con click veri; in
  ognuna è evidenziata la lettera giusta.
- **Console**: nessun errore al caricamento in nessuna delle quattro (il
  lettore della console è stato provato con un errore finto, che ha catturato).
- **Immagini**: 14 foto per pagina, caricate tutte, nessuna rotta.
- **Scroll orizzontale**: nessuno a 1440 e a 375 (C anche a 820 e 700, dove la
  barra dell'indice esce dai margini della pagina).
- **Ruolo senza foto**: guardato in tutte e quattro, a entrambe le misure.
- **C**: l'indice accende il ruolo giusto scorrendo e dopo un click (anche
  sull'ultimo, che è corto: verso il fondo la linea di lettura scende).
- **Movimento ridotto**: simulato sostituendo `matchMedia` nella pagina — in B
  e D niente classi di animazione e nessun elemento trasparente; senza la
  simulazione le animazioni partono (controprova).
- **Non verificato**: Safari e Firefox, un telefono vero, la preferenza di
  movimento ridotto impostata davvero dal sistema (solo simulata).

**Nota sul server di sviluppo**: vedi l'avviso in cima, "Come avviare il
progetto in locale" — è lo stesso rinvio permanente memorizzato da Chrome.

## Streaming: scelta la variante B (5 novembre 2026)

Samuele ha scelto la **variante B, cinematografica**. Il prototipo è chiuso
come previsto in "Come si chiude il prototipo":

- **`streaming-b.html` è diventata `streaming.html`**, stesso nome di prima
  perché menu, pannello di `lavoro.html` e breadcrumb puntano lì. Tolti il
  `noindex` e i commenti "PROTOTIPO". I suoi file sono stati rinominati senza
  lettera: `css/streaming.css` e `js/streaming.js`.
- **Rimosse con `git rm`** (recuperabili dalla storia): la vecchia
  `streaming.html` (variante A), `streaming-c.html`, `streaming-d.html`,
  `css/streaming-c.css`, `css/streaming-d.css`, `js/streaming-c.js`,
  `js/streaming-d.js` e `css/varianti-prototipo.css`, con il suo `<link>` e la
  riga `<nav class="varianti-proto">` (anche le due regole
  `.cine > .varianti-proto` dentro il CSS di B).
- **Codice della variante A rimosso**: le regole `.ruolo*` in `style.css` e
  `initStreaming()` in `main.js` (con la sua chiamata all'avvio).
  `streaming-watch.html` non le usava: non ha `#stream-ruoli` né classi
  `.ruolo`. B imposta da sola la frase `STREAM_INTRO`.
- **Pannello Streaming di `lavoro.html` con le foto**: 5 foto orizzontali di
  lavorazione (2 Regia, 1 Operatore Video, 2 Operatore vMix) in `data-images`,
  crossfade come gli altri pannelli. Tolti la nota "Contenuti in arrivo", il
  commento "sezione in costruzione" e la regola `.panel-note` in `style.css`,
  rimasta senza uso. Il ripiego a slide grigie di `panels.js` resta, per un
  pannello nuovo ancora senza foto.
- **Pannello Video di `lavoro.html`**: ora si apre su una sportiva,
  `au-settimo-torinese.jpg`, poi matrimonio Claudia e Ivan, video emozionale,
  festa 50 anni MIAR, Day 1. AU vs Piacenza è uscito dalla rotazione per
  tenerne cinque. Il poster di Settimo è verticale (720×1280): il ritaglio
  centrato andava bene su desktop, ma nella striscia bassa del telefono
  (343×180) tagliava le teste dei giocatori. Ha quindi l'inquadratura
  `center 40%` in `data-images`, la stessa sintassi del pannello Chi Sono:
  così le teste restano dentro sia su telefono sia su desktop. Le alternative
  `au-cus-30-marzo.jpg` e `cus-vs-au-08-12-2024.jpg` non sono servite.

### Da sapere: `streaming-watch.html` è rotta, ma da prima

Nessuna pagina ci punta più e legge da `STREAM_DATA` i campi `id`, `canale` e
`durata`, che non ci sono più da quando il dataset contiene i ruoli. Aperta
direttamente mostra il ruolo "Regia" con il sottotitolo "undefined · undefined"
e nessun correlato. Non dipende dalla rimozione di `initStreaming()`. Va
deciso se toglierla o rifarla per i ruoli.

### Verifiche fatte (Chrome, `python3 -m http.server 8001`)

- `grep` su tutto il progetto: nessun riferimento residuo a `streaming-b`,
  `streaming-c`, `streaming-d` o `varianti-prototipo` (escluso questo file e
  `_to_delete/`). Tutti i `src`, `href` e `data-images` locali delle pagine
  puntano a file esistenti.
- **`lavoro.html`**: tre pannelli con foto, nessuna slide grigia; in hover
  Streaming fa il giro di tutte e 5 le foto. Ritaglio del poster di Settimo
  controllato a 1360 (normale e in hover), a 1280×720 e a 375 di larghezza.
- **Home**: Chi Sono (4 foto) e Contattami (5) in dissolvenza; Il Mio Lavoro
  resta il collage a scorrimento (24 riquadri), come da progetto.
- **Click sul pannello Streaming** → `streaming.html`: 4 ruoli, 4 voci nel
  cartello d'apertura, 16 immagini tutte caricate, nessun errore in console,
  nessuno scroll orizzontale, niente `noindex` e niente riga delle varianti.
- **Video**: i 17 link delle tre gallerie aprono `video-watch.html` con il
  player YouTube e nessun "Video non trovato". I cinque "BLOCCATO" restano
  bloccati da YouTube, come prima.

## Chi Sono: quattro varianti di impaginazione da ridurre a una (14 novembre 2026)

> **PROTOTIPI, branch `chi-sono-varianti` (non pushato).** `chi-sono.html`,
> `chi-sono-b.html`, `chi-sono-c.html` e `chi-sono-d.html` esistono per
> scegliere, guardandole una dopo l'altra, come presentare Samuele.
> **Dal 15 novembre le varianti sono cinque (c'è anche la E, `chi-sono-e.html`).**
> **Scelta fatta, ne resta una sola: le altre quattro si tolgono con `git rm`,
> insieme alla riga di confronto e al suo CSS.** I passi esatti sono qui
> sotto, in "Come si chiude il prototipo" — scritti subito, perché con
> Streaming ce ne siamo accorti dopo.

La pagina di prima (foto a sinistra, tre paragrafi generici, due pulsanti) è
stata rifatta da zero, **testo compreso**. Non nominava nessun lavoro vero:
ora ogni variante è costruita sulle credenziali reali, e i nomi dei lavori
sono collegamenti dentro le frasi, non un elenco in fondo.

| | Pagina | Idea | Cosa la distingue |
|---|---|---|---|
| **A** | `chi-sono.html` | Editoriale | Un **foglio chiaro** da rivista dentro il sito scuro. Titolo in serif (Fraunces, caricato solo qui), ritratto in studio **fuso con la carta** (`mix-blend-mode: multiply`: il fondo bianco sparisce), etichette a margine, capolettera, citazione, una Verona a tutta giustezza, firma in corsivo. È quella col testo più lungo |
| **B** | `chi-sono-b.html` | Cinematografica | Si apre su **`verona-3.jpg` a piena pagina** con il mirino della pagina Streaming e il titolo nell'angolo in basso a destra. Poi poche frasi grandi, una "scena" numerata per volta, con una fascia in formato cinema (`verona-1`) e l'attrezzatura come fondale. La più d'impatto, parente stretta di Streaming |
| **C** | `chi-sono-c.html` | Scaletta | La "timeline" chiesta, ma **non cronologica**: nei dati non ci sono le date dei lavori e non si inventano. È la scaletta di una produzione: una linea verticale con i **posti che occupa** (in regia, dietro la camera, al vMix, alle PTZ, al montaggio, con la macchina fotografica) e per ognuno per chi ci è già stato. La foto col gimbal resta ferma a sinistra mentre la linea scorre. La più utile a chi deve ingaggiarlo |
| **D** | `chi-sono-d.html` | Mosaico asimmetrico | Una parete di riquadri di misure diverse su 12 colonne, foto e parole mescolate, quasi niente testo corrente: ogni riquadro è un mestiere e i **nomi dei lavori in grande** sono i collegamenti. Regia è il riquadro oro. Si legge in dieci secondi |

### Il testo

- **Solo fatti che stanno nei dati del sito** (`STREAM_DATA` e `VIDEO_DATA`):
  regia di Engage, Webboh Awards, eventi ODCEC Milano, Pallavolo Serie A
  maschile e femminile; operatore video nello studio Champions League per
  Prime; vMix per la Kings League; PTZ per Corriere della Sera, Corriere della
  Salute e un evento Bracco; video per i 50 anni di MIAR, recap del Mura
  Festival, live di Lidia Cao, Samec a Cremona, SRT a Cuneo, matrimoni, i
  montaggi di rugby dell'Amatori Union. Dalla pagina vecchia restano "Milano"
  e "da più di cinque anni". Niente date, niente studi, niente marche.
- **AC Milan NON compare, in nessuna variante.** I tre video sul canale del
  Milan restano fuori finché il ruolo di Samuele non è confermato (in
  `VIDEO_DATA` c'è ancora "RUOLO DA CONFERMARE"). Da sapere: "Amatori Union"
  porta a `video-sport.html`, dove quei tre video compaiono nel gruppo Calcio
  — è la galleria com'è oggi, non un'affermazione del testo.
- **Quattro titoli diversi**, uno per variante: A "Se la diretta fila liscia,
  non mi nota nessuno." · B "Di solito sto da questa parte della camera." ·
  C "Dimmi che produzione è, ti dico dove mi metto." · D "Fotografo, giro,
  monto. E nelle dirette sto in regia." Il saluto "Piacere, mi chiamo
  Samuele!" resta in tutte, in corsivo oro sopra il titolo.
- **È una bozza scritta al posto suo, in prima persona: va fatta leggere a
  Samuele.** In particolare le frasi che gli attribuiscono un'opinione o un
  modo di lavorare (A: "non per indecisione: chi ha montato sa cosa servirà…",
  "In diretta non esiste la seconda ripresa. È il motivo per cui mi piace.";
  C: "senza farmi notare troppo") e le descrizioni brevi dei ruoli in C, che
  riprendono quelle di `STREAM_DATA` (due delle quali sono a loro volta bozze).

### I collegamenti

| Nome nel testo | Porta a |
|---|---|
| Engage, Webboh Awards, ODCEC, Pallavolo Serie A | `streaming.html#regia` |
| Studio Champions League per Prime | `streaming.html#operatore-video` |
| Kings League | `streaming.html#operatore-vmix` |
| Corriere della Sera, Corriere della Salute, Bracco | `streaming.html#operatore-ptz` |
| 50 anni di MIAR | `video-watch.html?v=1&cat=eventi` |
| Recap Mura Festival / live di Lidia Cao | `video-watch.html?v=14&cat=eventi` / `?v=5&cat=eventi` |
| Samec a Cremona / SRT a Cuneo | `video-watch.html?v=3&cat=eventi` / `?v=4&cat=eventi` |
| Amatori Union | `video-sport.html` (il collegamento ai video dei matrimoni è stato tolto il 5 dicembre 2026, con la categoria) |
| Matrimoni, feste private, eventi, sport, programmi TV (foto) | `celebrazioni-matrimoni.html`, `celebrazioni-feste-private.html`, `eventi.html`, `sport.html`, `programmi-tv.html` |

Gli `#slug` di Streaming funzionano perché `js/streaming.js` dà a ogni fascia
`id="<slug>"`: se cambiano gli slug in `STREAM_DATA`, vanno cambiati anche qui.
Gli `id` dei video sono scritti a mano nell'HTML: se un video viene tolto o
rinumerato in `VIDEO_DATA`, il collegamento va aggiornato.

### Le foto e i ritagli

Tutte in `assets/foto/chi-sono/`. Quattro sono nuove e vengono aggiunte al
repo con questo lavoro: `ritratto-studio.jpg`, `al-lavoro-evento.jpg`,
`attrezzatura.jpg`, `regia-live.jpg`. `profilo.jpg` (il ritratto di prima)
non è più usato da nessuna variante, ma resta: lo usa il pannello della home.

- **`al-lavoro-evento.jpg`**: sul bordo destro entra il braccio di un'altra
  persona. Ovunque è usata (B, C, D) l'immagine è larga il 122% del riquadro e
  ancorata a sinistra, così il 18% destro resta fuori; viso e mani dentro.
- **`regia-live.jpg`** è uno screenshot da telefono, qualità bassa: usata
  **solo come miniatura** (A: nota a margine di 136px; C: 104px accanto a "In
  regia"), ritagliata sul centro per togliere le bande nere. B e D non la
  usano. Mai grande.
- **Verona**: `object-position` scelto foto per foto perché restino dentro le
  cuffie in alto e le mani sul cavalletto in basso (i commenti nei CSS dicono
  quale valore tiene cosa).
- **B, apertura**: a piena pagina solo su schermi orizzontali larghi più di
  1000px. Su tablet e telefono la foto non può riempire lo schermo senza
  tagliare viso o mani e il titolo finirebbe sopra la mano: lì la foto resta
  un riquadro (3:2 intero, 4:5 su telefono) e il titolo scende sotto.
- **Attenzione agli attributi `width`/`height` sulle `<img>`**: servono a non
  far saltare la pagina mentre carica, ma se il CSS imposta `aspect-ratio`
  bisogna aggiungere `height: auto`, altrimenti vince l'attributo e la foto
  viene altissima (successo qui con la miniatura della regia).

### File

- `chi-sono.html` + `css/chi-sono-a.css`, e `chi-sono-b/c/d.html` con
  `css/chi-sono-b/c/d.css`. **Nessun JavaScript nuovo**: solo `js/main.js`
  come tutte le pagine. In B la comparsa delle frasi allo scorrimento è CSS
  (`animation-timeline: view()`), attiva solo dove il browser la supporta e
  se `prefers-reduced-motion` non è `reduce`; altrove è tutto già visibile.
- `css/varianti-prototipo.css`: la riga di confronto A/B/C/D, rifatta uguale
  a quella usata per Streaming.
- B, C e D hanno `<meta name="robots" content="noindex">`.
- `style.css` e `main.js` non sono toccati. Le regole `.about*` di `style.css`
  (la pagina di prima) non sono più usate da nessuna pagina.
- Nav, breadcrumb e footer identici alle altre pagine.

### Variante E: scaletta in due atti, luce e buio (15 novembre 2026)

`chi-sono-e.html` + `css/chi-sono-e.css` (classi `cse-`), **nata dalla C**: stessi
titolo, testi, collegamenti e scaletta dei sette posti; la C non è cambiata.
La pagina è in due atti con due luci diverse:

| | Cosa | Foto ferma | Dietro il testo | Scritte |
|---|---|---|---|---|
| Testata | saluto, titolo, introduzione; a destra il logo in filigrana | — | fondo del sito | stile del sito |
| Fascia 1 | `verona-1.jpg` a tutta larghezza | — | — | — |
| **Atto 1, LUCE** | posti 01-04 | `ritratto-studio.jpg`, a sinistra | `miar-fotografo-sfondo.jpg` su tutto l'atto, velata di chiaro | **scure** |
| Fascia 2, lo stacco | `verona-3.jpg` a tutta larghezza | — | — | — |
| **Atto 2, BUIO** | posti 05-07 | `al-lavoro-evento.jpg` (gimbal), a destra | `attrezzatura.jpg` dietro la colonna di testo | chiare, stile del sito |

- **Foto ferme.** Ognuna è `position: sticky` dentro il proprio atto, e fra i
  due atti c'è la fascia: non sono mai a schermo insieme. Il ritratto è
  sempre intero (4:5, mai ritagliato); il gimbal è ritagliato dal lato
  destro, dove c'è il braccio di un'altra persona.
- **Logo in filigrana.** Nella testata, nello spazio vuoto a destra del
  titolo, `assets/logo-sc-filigrana.png` (1000×972, bianco su trasparente) a
  opacità 8%: alto quasi quanto la testata, decorativo (`alt` vuoto,
  `aria-hidden`, `pointer-events: none`). È largo al massimo il 26% della
  testata, così resta sempre a destra della fine del titolo (misurato da 700
  a 1920 px: mai sovrapposto al testo). **Sotto i 768px è nascosto**: il
  titolo occupa tutta la larghezza, e nell'unico angolo libero verrebbe
  grande come il logo della barra subito sopra, un doppione.
- **Fasce.** Hanno `width: 100%` esplicita: comanda la larghezza, e quando lo
  schermo è basso `max-height` accorcia l'altezza e la foto si ritaglia in
  verticale. Prima, senza `width`, toccato il massimo in altezza il browser
  stringeva la fascia per salvare la proporzione (su 1350×640 restava larga
  1040-1200 px, con il nero a destra). La prima (`verona-1`) è 21:9.
  **Lo stacco è `verona-3.jpg`, solo in questa pagina**, in 16:9 e può
  arrivare all'altezza intera dello schermo: nella foto la parte che conta va
  dalla cima della cuffia (circa 150 px dall'alto su 1200) alla mano destra
  sul cavalletto (circa 1050 px), tre quarti dell'altezza, che in 21:9 non ci
  starebbero. `object-position: 50% 35%`: se lo schermo è basso si perde
  prima il fondo della foto, mai la testa (a 1350×640 la fascia è 1350×640 e
  la mano sul cavalletto arriva al bordo in basso).
- **Atto di luce.** Fondo bianco caldo `#f0ece3` con sopra la scena MIAR al
  30% di opacità (variabile `--cse-scena-opacita`). Il file
  `assets/foto/chi-sono/miar-fotografo-sfondo.jpg` (86 KB) è **specchiato in
  orizzontale e appena ammorbidito**: nessun `transform` e nessun
  `filter: blur` in CSS. La scena resta riconoscibile, il fotografo di spalle
  a destra e il photo wall a sinistra. Scritte scure: testo `#141416`,
  secondario `#303036`. **L'oro del sito sul chiaro non si legge (1,5:1)**:
  nell'atto di luce diventa bronzo scuro `#4a3006` per i numeretti e bronzo
  medio `#6a470f` per sottolineature e spie. Linea della scaletta e filetti
  sono neri trasparenti.
- **L'originale della scena NON è nel repository.** `miar-fotografo.jpg`, la
  versione nitida, è stato tolto con `git rm` e sta in
  `immagini/chi-sono/miar-fotografo.jpg` (`immagini/` è esclusa da git): non
  deve finire online. **Attenzione**: resta nella storia del branch
  `chi-sono-varianti` (commit `eca7c2d`), che non è mai stato pushato; se
  questo branch venisse pushato così com'è, il file nitido andrebbe online
  con la storia. Prima del push va deciso se riscrivere la storia del branch.
  Per rigenerare lo sfondo (Python con Pillow, dalla cartella del progetto):

  ```python
  from PIL import Image, ImageFilter, ImageOps
  src = Image.open('immagini/chi-sono/miar-fotografo.jpg').convert('RGB')
  src = ImageOps.mirror(src).resize((1400, 788), Image.LANCZOS)
  src.filter(ImageFilter.GaussianBlur(2)).save(
      'assets/foto/chi-sono/miar-fotografo-sfondo.jpg',
      quality=76, optimize=True, progressive=True)
  ```

  Il raggio 2 è la scelta attuale. Storia: prima versione raggio 5, poi una
  prova a raggio 45 (irriconoscibile, scartata), poi questa.
- **Atto buio.** Lo stile di prima: `attrezzatura.jpg` al 12% dietro la
  colonna di testo, sfumata ai bordi, oro del sito, grigio secondario
  `#aaaab2`.
- **Come cambiano i colori.** Tutte le regole della scaletta usano variabili
  (`--cse-testo`, `--cse-secondario`, `--cse-dettaglio`, `--cse-tratto`,
  `--cse-linea`, …) definite in `.cse` per il buio e ridefinite in
  `.cse-atto--luce`: le regole sono le stesse, cambia solo la tavolozza.
- **Lo stacco come passaggio luce-buio.** Sopra tocca il chiaro con un taglio
  netto; nell'ultimo 18% in basso la foto scende appena verso il nero della
  pagina (sfumatura fino al 40%: lì c'è la mano sul cavalletto, che deve
  restare visibile). Le due fasce rosse fanno lo stesso lavoro: testata scura
  → rosso → luce → rosso → buio.
- **Fondi fermi.** Scena e attrezzatura restano ferme con un riquadro
  `sticky`, **non** con `background-attachment: fixed` (rotto su Safari per
  iPhone).
- **Sotto i 900px** tutto si impila nell'ordine del racconto (fascia,
  ritratto, 01-04, fascia, gimbal, 05-07) e niente resta fermo: le fasce
  tornano 3:2, intere; la scena di luce sta in cima all'atto e sfuma nel
  fondo chiaro, che continua da solo.
- La riga di confronto in cima alle cinque pagine ha anche la E.

**Contrasto, sul punto peggiore e non sulla media.** Nell'atto di luce il
punto peggiore è dove la scena è nera (il corpo della macchina fotografica):
lì il fondo risultante è `#a8a59f`. Calcolato sui pixel del file: testo e
titoli 7,5:1, testo secondario 5,3:1, numeretti bronzo 5,0:1, tutti sopra
4,5:1. Sul fondo chiaro senza scena sotto si arriva a 15:1. Nell'atto buio
valgono i conti di prima (testo ≥ 14:1, grigio secondario ≥ 7:1 sopra la
camera). **Se si alza l'opacità della scena il contrasto scende**: a 0,36 il
secondario è già a 4,5:1.

**Verificato** (Chrome, `python3 -m http.server 8001`) a 1440×900, 1350×640,
1100×800, 820×1000 e 375×740, più 1920×700, a video e con uno script che
scorre tutta la pagina a passi di 30px: le due fasce vanno da 0 alla
larghezza intera a ogni misura (a 1350×640: 1350×548 e 1350×640); nessuno
scroll orizzontale; le due foto ferme mai a schermo insieme e mai sopra la
fascia; da 1100 in su si fermano sotto la nav e ripartono con il loro atto,
a 820 e 375 niente resta fermo e l'ordine è quello detto sopra; teste e mani
dentro l'inquadratura in tutte le foto; nessun errore in console.
Le misure sono state provate in un riquadro della dimensione giusta, perché
la finestra di Chrome non si lascia ridimensionare.

Dopo le ultime modifiche (logo in filigrana, scena meno sfocata, stacco con
`verona-3`) ricontrollato a 1440×900, 1350×640 e 375×740: testata col logo,
sfondo del primo atto, stacco con testa e mani dentro, fasce da bordo a
bordo, nessuno scroll orizzontale, nessun errore in console.

**DA FARE**: provare i fondi fermi su un iPhone vero (su telefono comunque
scorrono).

**DA CHIEDERE A SAMUELE, prima di pubblicare**: nella scena MIAR dietro il
primo atto le persone sono **riconoscibili** anche se velate: una famiglia
con un bambino davanti al photo wall. Serve il loro consenso per usarla come
sfondo; altrimenti va cambiata la foto o aumentata molto la sfocatura.

### Come si chiude il prototipo

> **Fatto il 24 novembre 2026** (scelta la A): vedi "Chi Sono: scelta la
> variante A, il foglio cambia colore scorrendo". Le istruzioni restano qui
> per memoria.

Le varianti sono **cinque** (A, B, C, D, E): scelta fatta, quelle da
eliminare sono **quattro**. La E dipende dalla C solo per storia, non per
file: si può tenere l'una e cancellare l'altra.

1. **Si tiene la variante scelta.** Se non è A, il suo HTML prende il posto
   di `chi-sono.html` (`git mv`, perché menu e pannello della home puntano
   lì), si toglie il suo `noindex` e il suo CSS si può rinominare
   `css/chi-sono.css` aggiornando il `<link>`.
2. **Si cancellano le altre quattro con `git rm`**: i loro `chi-sono-x.html` e
   `css/chi-sono-x.css` (per A: `css/chi-sono-a.css`).
3. **Si toglie l'impalcatura**, tutta marcata "PROTOTIPO — DA TOGLIERE":
   `git rm css/varianti-prototipo.css`, il `<link>` che lo carica e il blocco
   `<nav class="varianti-proto">` in cima al `<main>`.
4. **Pulizia collegata**: in `style.css` si tolgono le regole `.about*`
   (sezione "Pagina Chi Sono" e le due nel blocco `max-width: 768px`), **non**
   `.btn`, che serve altrove. Se resta B, in `css/chi-sono-b.css` si toglie
   il `- 4rem` dalle altezze di `.csb-apertura` (era lo spazio della riga di
   confronto). Se A non è la scelta, il `<link>` dei font non deve più
   caricare Fraunces. Le foto di `assets/foto/chi-sono/` non usate dalla
   variante scelta si possono togliere, **tranne `profilo.jpg` e le tre
   Verona**, usate dal pannello della home.
5. `grep -rn "chi-sono-[abcde]\|varianti-proto" --include='*.html' --include='*.css' --include='*.js' .`
   non deve trovare più niente (esclusi `_to_delete/` e questo file).

### Verifiche fatte (Chrome headless, `python3 -m http.server 8001`)

Server avviato con `python3 -m http.server`, non `npx serve`, che di default
perde la query string dei video. Chrome pilotato con uno script (puppeteer,
fuori dal repo) a 1440×900, 1100×800, 820×1100 e 375×800.

- **Console**: nessun errore né avviso, nessuna richiesta fallita, in nessuna
  variante a nessuna larghezza.
- **Immagini**: tutte caricate (A 5, B 6, C 4, D 6, contando i due loghi di barra e footer), anche
  quelle a caricamento differito, dopo aver scorso tutta la pagina.
- **Scroll orizzontale**: nessuno.
- **Ritagli**: guardati uno per uno sulle schermate di ogni larghezza — viso
  e mani dentro in tutte le foto; il braccio estraneo di
  `al-lavoro-evento.jpg` è fuori. Corretti durante la verifica: miniatura
  della regia gigante in A (l'attributo `height`), titolo di B sopra la mano
  su tablet, celle vuote nel mosaico di D su tablet e telefono.
- **Collegamenti**: aperte una per una tutte le 28 destinazioni distinte delle
  quattro pagine. Tutte rispondono 200 senza rinvii; i cinque
  `video-watch.html` mostrano il titolo giusto e il player YouTube, nessun
  "Video non trovato"; i quattro `streaming.html#slug` trovano la fascia e la
  pagina ci si ferma sopra (titolo del ruolo sotto la barra).
- **Riga di confronto**: giro A → B → C → D → A con click veri, lettera
  giusta evidenziata in ognuna.
- **Non verificato**: Safari e Firefox (in particolare `mix-blend-mode` e
  `mask-image` del ritratto in A), un telefono vero, l'animazione di B con il
  movimento ridotto impostato davvero dal sistema.

## Chi Sono: scelta la variante A, il foglio cambia colore scorrendo (24 novembre 2026)

Samuele ha scelto la **variante A, editoriale** (carta chiara). Branch
`chi-sono-varianti`, **non pushato**.

### Allineamento con `main`

Prima di tutto `git merge main`: sono arrivati i video di novembre (Vimeo,
voci nascoste), le foto di Operatore PTZ e i rugby di nuovo visibili. Il
merge non ha avuto conflitti, nemmeno in PROGRESS.md: le sezioni di `main`
("Video di novembre: Vimeo e voci nascoste", "Streaming: le foto di
Operatore PTZ", la nota barrata su PTZ in "Streaming: una pagina per i
quattro ruoli") sono entrate intere accanto a quelle di questo branch.
Ora il branch contiene tutto `main` (`git log HEAD..main` è vuoto), quindi
l'unione su `main` sarà un fast-forward. Rivisti dopo il merge:
`streaming.html` (21 immagini caricate, le 5 di PTZ comprese, nessuno scroll
orizzontale) e `video-sport.html` (Rugby e Calcio, 10 video, copertine tutte
caricate; `video-watch.html?v=9` apre il player YouTube).

### Pulizia del prototipo

Fatta come da "Come si chiude il prototipo":

- **`git rm`**: `chi-sono-b/c/d/e.html`, `css/chi-sono-b/c/d/e.css`,
  `css/varianti-prototipo.css`. Tolti da `chi-sono.html` il `<link>` del
  prototipo, la riga `<nav class="varianti-proto">` e il commento PROTOTIPO.
- **`css/chi-sono-a.css` rinominato `css/chi-sono.css`** (`git mv`), come per
  Streaming: è l'unico rimasto, e la ricerca finale `chi-sono-[abcde]`
  altrimenti lo trovava.
- **`style.css`**: tolte le regole `.about*` (sezione "Pagina Chi Sono" e le
  due del blocco `max-width: 768px`). `.btn` resta.
- **Immagini tolte** perché non le usa più nessuna pagina (verificato con
  una ricerca su tutto il progetto, esclusi `_to_delete/` e `immagini/`):
  `al-lavoro-evento.jpg`, `attrezzatura.jpg`, `miar-fotografo-sfondo.jpg`
  (in `assets/foto/chi-sono/`) e `assets/logo-sc-filigrana.png`.
- **Immagini tenute**: `ritratto-studio.jpg` e `regia-live.jpg` (la pagina),
  `profilo.jpg` e **tutte e tre le Verona**: `verona-2.jpg` è nella pagina e
  `verona-1/2/3.jpg` sono nel pannello Chi Sono della home (`index.html`).
  `immagini/chi-sono/miar-fotografo.jpg` resta dov'è (cartella esclusa da git).
- In `avvia.sh` (escluso da git con `.git/info/exclude`) l'esempio
  `./avvia.sh chi-sono-e` è diventato `./avvia.sh chi-sono`.
- Ricerca finale di `chi-sono-[abcde]`, `varianti-proto`, `.about` e dei nomi
  delle immagini tolte in HTML, CSS, JS e script: **nessun risultato** fuori
  da `_to_delete/` e da questo file.

### Tre stati: carta, rosso, nero

| Stato | Fondo | Testo | Tenue (didascalie, occhiello) | Accento (saluto, capolettera, firma, sottolineature) |
|---|---|---|---|---|
| **Carta** | `#ece8df` | `#17171b` (14,6:1) | `#5d5b57` (5,5:1) | `#8a5e22` (4,6:1) |
| **Rosso** | `#5a1813` | `#f7efe3` (11,7:1) | `#e6cfc0` (8,9:1) | `#c9a26b`, l'oro del sito (5,6:1) |
| **Nero** | `#0e0e10`, il fondo del sito | `#f2f2f0` (17,2:1) | `#9a9aa2` (6,9:1) | `#c9a26b` (8,1:1) |

- **Il rosso** viene dalle luci di `verona-2.jpg`: misurati i pixel rossi
  della foto (i più scuri sono intorno a `#3f131b`, viola; i medi a
  `#793031`), scelto un rosso scuro e caldo fra i due.
- **L'oro chiaro del sito sul rosso regge** (5,6:1), quindi è rimasto quello
  e non è servito il crema.
- **Oro scuro sulla carta ritoccato**: era `#8f6426`, 4,3:1. Va bene per
  saluto, capolettera e firma (grandi), ma è anche il fondo del pulsante al
  passaggio del mouse, con testo piccolo: ora `#8a5e22`, 4,6:1, a occhio
  identico.
- Il pulsante pieno usa il colore del testo come fondo e il colore del fondo
  come testo, quindi si inverte da solo; idem i collegamenti al passaggio.
- **Footer**: in fondo il foglio è esattamente `#0e0e10`, come il `body`
  sotto il footer, e su questa pagina il filetto sopra il footer è
  trasparente: nessuno stacco.

### Come funziona (`js/chi-sono.js`)

Il colore è legato allo scorrimento, **senza animazioni né transition**: a
ogni fotogramma (scroll → `requestAnimationFrame`) lo script calcola un
avanzamento da 0 (carta) a 1 (rosso) a 2 (nero) e scrive sei variabili CSS
sul tag `.csa`. `css/chi-sono.css` non ha più nessun colore scritto a mano:
usa solo quelle variabili, e i loro valori iniziali sono lo stato carta (è
quello che si vede senza JavaScript).

- **Perché non le animazioni CSS guidate dallo scroll**
  (`animation-timeline`): su Safari ci sono solo dalla 26, e soprattutto una
  dissolvenza CSS fra carta e rosso **non può** rispettare il contrasto a
  metà strada. In mezzo il fondo è un rosa-grigio medio (luminanza ~0,18) su
  cui né l'inchiostro né il crema arrivano a 4,5:1: ci arrivano solo il nero
  e il bianco puri, e appena (4,58:1). Lo script quindi, a ogni fotogramma:
  1. mescola il fondo fra i due stati vicini (con una curva morbida dentro
     ogni tratto);
  2. per ogni scritta prende il colore di progetto del lato giusto: scuro
     finché il fondo ha luminanza sopra 0,179, chiaro sotto. 0,179 è il
     punto in cui nero e bianco hanno lo stesso contrasto col fondo: lì le
     scritte cambiano **in un colpo solo**, nello stesso fotogramma del fondo;
  3. se quel colore non arriva al minimo contro quel fondo, lo spinge verso
     il nero (o il bianco) solo quanto basta. Lontano dalla soglia non
     interviene: si vedono i colori di progetto.
  I colori sono arrotondati agli interi prima di calcolare il contrasto (con
  i decimali, a cavallo della soglia, si scendeva a 4,47:1).
- **Minimo 4,5:1 per tutte le scritte**, titoli compresi (per loro
  basterebbe 3:1). Il filetto è decorazione: minimo 1,4:1.
- **Funziona su Safari per iPhone**: usa solo `getBoundingClientRect`,
  `requestAnimationFrame`, `style.setProperty` e `matchMedia`. Non serve
  IntersectionObserver: le posizioni si rileggono a ogni fotogramma (tre
  elementi), così caricamento dei font, immagini e rotazione del telefono
  non lasciano punti vecchi.
- **Movimento ridotto**: niente sfumatura, ogni tratto scatta a metà
  (carta → rosso, poi rosso → nero) con i colori pieni degli stati.
  `css/chi-sono.css` toglie anche le transition dentro `.csa` con
  `!important`: la regola generale di `style.css` per il movimento ridotto dà
  a tutto `transition-duration: 0.01ms`, e collegamenti e pulsanti
  arrivavano un fotogramma dopo il fondo (scuri sul rosso, 1,3:1: misurato).
  Per lo stesso motivo il collegamento non ha più la sua transition al
  passaggio del mouse.
- Sul tag `.csa` l'attributo `data-stato` (`carta`, `rosso`, `nero`) dice lo
  stato più vicino; oggi non lo usa nessuna regola, serve per le verifiche.

### Dove avvengono i cambi

> **Superato** dalla struttura in quattro zone: i punti di oggi sono in
> "Chi Sono: quattro zone, video e contatti". Questi valevano per la pagina
> con la foto di Verona a tutta larghezza.

| Tratto | Comincia | Finisce |
|---|---|---|
| **Carta → rosso** | quando la **citazione** entra dal basso dello schermo, ma mai prima che il **ritratto** sia uscito del tutto dall'alto (non solo sotto la barra, che è trasparente all'8%) | quando il bordo alto della **foto di Verona** arriva a **metà schermo** |
| **Rosso pieno** | | finché il bordo alto della foto non arriva alla **barra di navigazione** |
| **Rosso → nero** | quando la foto comincia a passare sotto la barra | quando il **footer** entra dal basso (o in fondo alla pagina, se il footer si vede già prima); almeno 150px di scorrimento |

Le scritte passano da scure a chiare a circa il 45% del primo tratto, quando
la citazione è più o meno a metà schermo. Nel secondo tratto restano chiare.

Misurato (scorrimento in px; posizioni nello schermo):

| Finestra | Carta fino a | Scritte chiare da | Rosso pieno | Rosso fino a | Nero pieno da (pagina finisce a) |
|---|---|---|---|---|---|
| 1440×900 | 804 (ritratto appena uscito) | 1170 (citazione a 478) | 1448–1848 | 1848 (foto alla barra) | 2294 (2464) |
| 1350×640 | 902 (citazione entra) | 1216 (citazione a 308) | 1452–1732 | 1732 | 2388 (2569) |
| 375×800 | 1362 (citazione entra) | 1648 (citazione a 499) | 1862–2206 | 2206 | 2576 (2762) |
| 1100×800 | 630 (ritratto appena uscito) | 934 | 1164–1508 | 1508 | 1906 (2073) |
| 820×1100 | 552 (ritratto appena uscito) | 788 | 966–1442 | 1442 | 1578 (1625) |

### Verifiche fatte (Chrome headless, `python3 -m http.server 8001`)

Chrome pilotato con puppeteer (script fuori dal repo) a 1440×900, 1350×640,
375×800, più 1100×800 e 820×1100; il movimento ridotto emulato a 1440 e 375.

- **Contrasto a ogni passo**: pagina scorsa dall'alto in basso a passi di
  8px, e a ogni passo misurato il colore vero (calcolato dal browser) di
  titolo, saluto, sommario, occhiello, etichette, testo, capolettera
  (`::first-letter`), collegamenti, citazione, didascalie, firma e pulsanti
  contro il fondo di quel momento (il pulsante pieno contro il suo fondo).
  **Minimo trovato 4,50:1, a tutte le larghezze, anche a metà delle
  transizioni**; con il movimento ridotto il minimo è 4,64:1.
- **Ritratto**: in nessun passo il ritratto è sullo schermo con il fondo
  diverso dalla carta.
- **Schermate** a ogni stato e a metà di ogni tratto, a 1440, 1350×640 e 375:
  viso e mani dentro nel ritratto, nella foto di Verona (2:1 su desktop,
  3:2 su telefono) e nella miniatura della regia.
- **In fondo** il foglio è `rgb(14, 14, 16)`, come il `body`: il footer si
  salda.
- **Collegamenti**: aperte tutte le 25 destinazioni distinte della pagina
  (testo, pulsanti, menu): nessun 404, i quattro `streaming.html#…` trovano
  la fascia, i cinque `video-watch.html` mostrano il video giusto.
- **Console e rete**: nessun errore né avviso, nessuna richiesta fallita.
- **Scroll orizzontale**: nessuno.
- **Non verificato**: Safari (Mac e iPhone) e Firefox, un telefono vero, il
  movimento ridotto impostato davvero dal sistema (solo emulato). Sul
  telefono vero va guardato soprattutto lo scorrimento a inerzia di iOS:
  gli eventi di scroll arrivano anche durante l'inerzia, quindi il colore
  dovrebbe seguire, ma non è stato provato.

## Chi Sono: quattro zone, video e contatti (24 novembre 2026)

Branch `chi-sono-varianti`, **non pushato**. La pagina diventa un racconto
in quattro zone, con gli stessi passaggi di colore legati allo scorrimento
della sezione precedente (stessa tecnica, stesso controllo del contrasto).

### Le quattro zone

| Zona | Fondo | Cosa c'è |
|---|---|---|
| 1. **Carta** | `#ece8df` | Testata con il ritratto in studio; poi "Tre mestieri" e "Con la macchina fotografica" (solo il primo paragrafo), con le colonne di foto ai bordi (vedi "colonne di foto ai bordi dello schermo") |
| cerniera | carta → rosso | La **citazione**, da sola su uno schermo intero: il fondo cambia mentre c'è solo lei |
| 2. **Rosso** | `#5a1813` | "In regia", "Da operatore" e "Al montaggio", con `verona-1.jpg` e `verona-3.jpg` nelle colonne ai bordi; la miniatura della regia è stata tolta il 26 novembre |
| 3. **Scuro** | rosso → `#0e0e10` | Il video `dietro-le-quinte-miar.mp4` e il pulsante "Guarda il mio lavoro" |
| 4. **Contatti** | `#0e0e10` | Etichetta "Contattami", il paragrafo di chiusura ("Se hai una diretta…") con la firma, poi modulo e collegamenti; si salda al footer |

- **Testi non riscritti**, solo spostati. "Con la macchina fotografica" è
  salito nella zona carta (i ritratti in studio hanno la macchina
  fotografica in mano). Il suo secondo paragrafo, l'invito a scrivere, e la
  firma sono scesi nella sezione contatti, sopra il modulo: il collegamento
  "scrivimi" ora porta al modulo (`#contatti-modulo`) invece che a
  `contattami.html`. Il pulsante "Contattami" è stato tolto (il modulo è
  subito sotto); "Guarda il mio lavoro" è sotto il video.
- **verona-1 non è usata** in pagina: ha più persone sullo sfondo e un
  uomo in primo piano in basso a destra; verona-2 e verona-3 rendono meglio
  e bastano le due chieste.
- **Ritratti in gessato**: fondo bianco pieno, `mix-blend-mode: multiply`
  come il ritratto della testata. Le gambe sono tagliate dal bordo basso
  della foto: una sfumatura (`mask-image` dal 72% al 98% dell'altezza) le
  scioglie nella carta, così non si vede la riga dritta. Larghi al massimo
  17rem (superato: vedi "Chi Sono: foto alternate" sotto). Portano `data-solo-carta`, come il ritratto della testata: lo script
  non comincia il rosso finché uno di loro è sullo schermo.
- **Verona a lato**: ritagliate in 4:5 (`object-position` 26% per verona-2,
  36% per verona-3, scelti perché restino dentro cuffie, viso e le due
  mani). Disposizione su desktop e telefono: vedi "Chi Sono: foto alternate".

### ⚠️ Tre ritratti in fila: ripetitivo

Con il ritratto della testata sono **tre figure intere in studio, in fila,
con la macchina fotografica in mano**, e le due in gessato sono quasi la
stessa foto (stesso completo, stessa posa con la macchina alzata). Su
desktop si regge, perché stanno a destra con il testo accanto; **su
telefono, dove si impilano, l'effetto è ripetitivo**. Non ne è stata tolta
nessuna, come chiesto: va deciso con Samuele. Le strade più semplici:
tenerne una sola in gessato, oppure usarne una solo su desktop.

### Chi Sono: colonne di foto ai bordi dello schermo (26 novembre 2026)

> **Superato** da "Chi Sono: racconto a scorrimento" qui sotto: le colonne
> restano, ma ferme, con le foto che si scambiano in dissolvenza. Misure e
> punti di scorrimento di questa sezione non valgono più.

Sostituisce due prove precedenti dello stesso giorno (foto alternate
destra-sinistra, poi foto | testo | foto in una cornice), entrambe
annullate. La miniatura della regia resta tolta (`regia-live.jpg`
eliminata).

- **Struttura**: la testata resta nella misura del foglio (1240px). Sotto,
  `.csa-colonne` va da bordo a bordo dello schermo: due colonne del 25%,
  attaccate ai bordi, senza margini né angoli arrotondati, e il testo in
  mezzo (colonna di lettura di 36rem al massimo). Colonna sinistra:
  `ritratto-gessato-2.jpg` sopra, `verona-1.jpg` sotto. Destra:
  `ritratto-gessato-1.jpg` sopra, `verona-3.jpg` sotto. Le colonne finiscono
  con la zona rossa; video e contatti tornano nella misura del foglio.
  Le colonne cominciano sotto la testata, non accanto: con il titolo e il
  ritratto in studio compressi nella metà centrale la testata non stava.
- **Griglia**: righe = testo della zona bianca, citazione, zona rossa. Le
  foto bianche stanno nella prima riga, le rosse nelle altre due; le
  immagini non contano nell'altezza delle righe, che decide solo il testo
  (la bianca è assoluta e riempie la sua parte; la rossa è ferma, vedi
  sotto).
- **Spazio vuoto fra le due foto** (correzione dello stesso giorno: prima
  erano attaccate, con un taglio netto, e il cambio di colore si notava
  poco). In ogni colonna fra la foto bianca e la rossa c'è uno spazio alto
  **50vh**, alla stessa quota nelle due colonne, al centro della
  citazione: la foto bianca scende nella citazione di `--su` (25vh meno
  mezza barra), la rossa comincia a `--giu` (75vh meno mezza barra).
- **Il passaggio carta → rosso coincide con lo spazio** (`js/chi-sono.js`,
  solo quando ci sono le colonne): comincia quando il fondo della foto
  bianca arriva a metà schermo e finisce, rosso pieno, quando ci arriva
  l'inizio della foto rossa. Mentre lo spazio attraversa lo schermo, lì
  dentro si vede il fondo cambiare. Il tratto è quindi lungo mezzo schermo
  (prima circa il 90%). Sotto i 900px restano le regole di prima.

  | Finestra | Spazio | Carta fino a | Rosso pieno da | Nero pieno da (fine pagina) |
  |---|---|---|---|---|
  | 1440×900 | 1447–1897 (450px) | 1010 | 1440 | 2700 (4120) |
  | 1350×640 | 1234–1554 (320px) | 920 | 1230 | 2320 (3666) |
  | 1920×1080 | 1508–2048 (540px) | 980 | 1500 | 2880 (4185) |
  | 820×1100 | — | 1100 | 2340 | 3110 (4088) |
  | 375×800 | — | 1220 | 2190 | 3210 (4207) |

  Misurato a passi di 10px; i valori attesi dalle foto (fondo della bianca
  e inizio della rossa meno mezzo schermo) sono 997→1447 a 1440×900 e
  914→1234 a 1350×640.
- **Ritratti**: fondo in multiply con il foglio come prima; tolta la
  sfumatura in basso sulle colonne (avrebbe confuso l'inizio dello spazio
  vuoto), resta su telefono. Non sono "solo carta" quando sono colonne:
  lo script ignora le foto `data-solo-carta` che finiscono dentro la
  citazione (finiscono dove comincia il passaggio, per scelta); resta il
  ritratto della testata, e su telefono i gessati.
- **Foto rosse ferme**: la loro parte va dallo spazio alla fine della zona
  rossa, troppo alta per una colonna stretta. L'immagine è alta al massimo
  uno schermo meno la barra (e al massimo 9/4 della larghezza), resta ferma
  (sticky) sotto la barra mentre la zona rossa scorre, le due insieme, e si
  sganciano alla fine della zona. Le foto bianche riempiono la loro parte
  come prima.
- **Ritagli** (parte della larghezza originale che si vede):

  | Finestra | gessato-2 | gessato-1 | verona-1 | verona-3 |
  |---|---|---|---|---|
  | 1440×900 | 6–87% | 4–86% | 22–51% | 19–49% |
  | 1350×640 | 2–95% | 2–94% | 18–59% | 16–57% |
  | 1920×1080 | intera | intera | 21–53% | 18–51% |
  | 820, 375 (3:4) | intera | intera | 20–70% | 20–70% |

  verona-1 ora tiene dentro tutta la testa, cuffia compresa, e la mano
  sulla camera (non serve verona-2); verona-3 testa e mano sulla camera.
- **Sotto i 900px**: niente colonne. Le due foto bianche affiancate in cima
  alla zona bianca, le due rosse in cima alla zona rossa (dopo la
  citazione), uguali, 3:4; il testo sotto a tutta larghezza.
- **verona-1** era stata tolta da `home-lavoro` (commit Home) perché non
  usata: nel merge è stata rimessa. La didascalia "In cuffia la regia, in
  mano la camera" era di verona-2, che non è più in pagina: tolta.
- **Verifica** a 1440, 1350×640, 820 e 375 (più 1920×1080 e 1024×768):
  colonne a 0px dai bordi e larghe uguali, spazio alla stessa quota nelle
  due colonne, foto rosse sempre allineate fra loro mentre sono ferme e mai
  oltre la fine della zona rossa, testo mai coperto, nessuno scroll
  orizzontale, nessun errore in console.

### Chi Sono: racconto a scorrimento (26 novembre 2026)

> **In parte superato** da "Chi Sono: dissolvenze più morbide e foto rosse
> orizzontali" (5 dicembre 2026): la zona bianca resta com'è descritta qui,
> ma le foto rosse non stanno più nelle colonne, e tratti di scorrimento e
> lunghezze della pagina sono cambiati.

Rifacimento del comportamento allo scorrimento, sul modello delle pagine
prodotto di Apple. Prima le colonne salivano con la pagina: si vedevano le
gambe tagliate delle foto bianche, lo spazio vuoto, poi le rosse.

- **Colonne ferme** (da 901px, movimento non ridotto): ogni foto è
  `position: sticky` dalla barra al fondo dello schermo per tutta la zona
  bianca e la zona rossa; la bianca e la rossa di ogni colonna stanno nello
  stesso punto (la rossa sopra, partendo invisibile). Il bordo basso delle
  foto è il fondo dello schermo, quindi non si vede mai. Ritagli fissi:
  gessati in alto (testa intera), verona-1 al 31% e verona-3 al 27% (testa
  con la cuffia e mano sulla camera).
- **Dissolvenza incrociata**: mentre la frase della citazione è ferma al
  centro e il fondo va dalla carta al rosso, le bianche sfumano (zoom da 1
  a 1,05) e le rosse compaiono (zoom da 1,05 a 1), con lo stesso
  avanzamento del colore. Alla fine della zona rossa c'è uno schermo vuoto:
  lì il fondo va al nero e le rosse si dissolvono, e le colonne si
  sganciano quando sono già invisibili. Il video entra ingrandendosi da 0,9
  a 1.
- **Tutto legato allo scorrimento** (`js/chi-sono.js`): a ogni fotogramma
  solo conti e scritture di `transform` e `opacity`, solo se il valore
  cambia; le misure si prendono solo quando cambia l'impaginazione
  (resize, load, font, ResizeObserver). Il **fondo** non è più un
  `background-color` che cambia: è un livello fisso (`.csa-sfondo`, carta
  con sopra un rosso e un nero) di cui cambia l'opacità. Le scritte
  cambiano colore come prima, puntando ora a 4,6:1 per stare sopra 4,5
  anche con l'arrotondamento della mescolanza degli strati. Tornando su,
  tutto torna indietro uguale (scarto misurato fra andata e ritorno: al
  più 0,0005 di opacità).
- **Aria**: ogni blocco di testo sta al centro di una sezione alta almeno il
  90% dello schermo, con almeno il 60% di schermo fra un blocco e l'altro:
  ce n'è sempre uno solo sopra metà opacità. Un quarto di schermo in più
  fra la testata e la zona bianca, uno schermo vuoto alla fine della zona
  rossa e un quarto di schermo prima del video. La citazione è alta due
  schermi e mezzo e la frase resta ferma al centro per uno schermo e mezzo:
  il cambio carta → rosso dura esattamente quel tratto, e in quel tratto
  non c'è nessun altro blocco sullo schermo.
- **Testo che entra**: ogni blocco compare salendo di 48px quando il suo
  bordo alto passa dal fondo al 75% dello schermo, e si attenua salendo di
  24px quando il bordo basso scende verso la barra. In mezzo è pieno: lì
  vale il contrasto minimo (le scritte in dissolvenza sono per forza meno
  contrastate mentre compaiono o spariscono ai bordi dello schermo).
- **Sotto i 901px**: niente colonne; foto bianche affiancate in cima alla
  zona bianca, rosse in cima alla zona rossa, che entrano in dissolvenza
  come i blocchi; stessa aria e stessa citazione ferma.
- **Movimento ridotto**: pagina normale (foto affiancate, niente sticky,
  niente animazioni, nessuno stile scritto dallo script), il fondo scatta
  per sezione: carta → rosso quando la citazione riempie lo schermo, rosso
  → nero a metà dell'ingresso del video.
- Tolto `data-solo-carta` dai gessati (con le colonne ferme sono sullo
  schermo per tutto il cambio, per scelta); resta sul ritratto della
  testata. Il footer ha di nuovo il fondo del sito.

| Finestra | Lunghezza pagina | Carta → rosso | Rosso → nero | Video (ingrandimento) |
|---|---|---|---|---|
| 1440×900 | 10325 px | 2538 → 3980 (1,6 schermi) | 6680 → 7310 | 7430 → 7970 |
| 1350×640 | 7875 px | 1937 → 2989 (1,64 schermi) | 4909 → 5357 | 5477 → 5861 |
| 820×1100 | 11022 px | 3078 → 4820 (1,58 schermi) | 8237 → 8970 | 8237 → 8897 |
| 375×800 | 8847 px | 2771 → 4063 (1,61 schermi) | 6533 → 7066 | 6533 → 7013 |

Prima (giro precedente) a 1440×900 la pagina era di circa 5000 px e il
cambio carta → rosso durava 430 px. Con il movimento ridotto: 5776 px a
1440×900, 5071 a 375×800.

**Verifica** (scorrendo a passi di 20px in giù e poi in su, a 1440×900,
1350×640, 820×1100, 375×800): bordo basso di una foto visibile 0 volte,
foto bianca e rossa sempre nello stesso punto, testo coperto 0 volte,
contrasto minimo del testo pieno 4,58:1, nessuno scroll orizzontale, nessun
errore. Fotogrammi a 1440×900 scorrendo 12px per fotogramma: mediana
8,3ms, massimo 17ms, nessun task lungo. Il movimento ridotto è stato
simulato (matchMedia e regole CSS), non con l'impostazione di sistema.

### Il video (zona scura)

- `assets/video/dietro-le-quinte-miar.mp4`: 6,6 s, 1280×720, senza audio,
  1,8 MB; copertina `assets/video/poster/dietro-le-quinte-miar.jpg`.
- **Nel repo nonostante `*.mp4`**: `.gitignore` ha l'eccezione
  `!assets/video/dietro-le-quinte-miar.mp4` (dopo `*.mp4` e `*.MP4`; su Mac
  `*.MP4` prende anche i minuscoli). Verificato: `git check-ignore -q` dà 1
  (non ignorato) e `git add --dry-run` lo aggiunge, mentre gli altri MP4 di
  `assets/video/eventi/` restano esclusi. Aggiornato anche il commento, che
  parlava ancora dei 22 MP4 letti in locale.
- **Comportamento** (`js/chi-sono.js`): muto, in loop, `playsinline`,
  `preload="none"` (il file si scarica solo quando serve). Un
  IntersectionObserver lo fa partire quando almeno un quarto è sullo schermo
  e lo mette in pausa quando esce. Con il **movimento ridotto** non parte:
  copertina con un pulsante play tondo; dopo il click compaiono i controlli
  del browser. Se il browser rifiuta l'avvio automatico (per esempio iOS in
  risparmio energetico) compare lo stesso pulsante. Senza JavaScript restano
  i controlli del browser.
- Altezza: non supera mai lo schermo sotto la barra (larghezza massima
  calcolata da `100svh`), così su 1350×640 si vede intero.

### ⚠️ Consenso: nel video due ospiti sono riconoscibili

Nel video MIAR **la coppia in posa davanti al photo wall è riconoscibile**
in volto (e si vedono anche due uomini sulla destra e una ragazza
accovacciata). Prima di pubblicare serve il loro consenso, oppure va
scelto un altro spezzone. Era già stato segnalato per la foto della scena
MIAR della variante E.

### Contatti: una sola fonte

`contattami.html` resta. Modulo e collegamenti non sono più scritti
nell'HTML: `initContatti()` in `js/main.js` li inserisce in ogni elemento
`[data-contatti]`, come già succede per il menu. Così `contattami.html` e il
fondo di Chi Sono mostrano lo stesso modulo, e una modifica si fa in un
punto solo. `initContactForm()` ora aggancia ogni `.contact-form` della
pagina e legge i campi per `name`; l'indirizzo è nella costante
`CONTATTI_EMAIL` (con il TODO dell'email reale). Su Chi Sono il modulo usa i
colori del foglio (etichette tenui, link chiari, "Invia" in oro) invece di
quelli fissi del sito. Da sapere: senza JavaScript il modulo non c'è, ma
anche prima senza JavaScript non funzionava (il mailto lo compone lo script).

### Dove avvengono i cambi

| Tratto | Comincia | Finisce |
|---|---|---|
| **Carta → rosso** | quando **tutte** le foto `data-solo-carta` sono uscite dall'alto (in pratica il secondo ritratto in gessato; la citazione è allora sola, al centro dello schermo) e la citazione è entrata | quando "In regia" arriva a metà schermo, e comunque dopo almeno mezzo schermo di scorrimento |
| **Rosso → nero** | quando il **video** entra dal basso | quando il bordo alto del video arriva a un terzo dello schermo; contatti e footer sono già sul nero |

Le scritte passano da scure a chiare a circa metà del primo tratto, mentre
la citazione sale verso l'alto. Misurato (scorrimento in px):

| Finestra | Carta fino a | Scritte chiare da | Rosso pieno | Nero pieno da (pagina finisce a) |
|---|---|---|---|---|
| 1440×900 | 1726 | 1968 | 2150–2980 | 3522 (4945) |
| 1350×640 | 1620 | 1792 | 1922–2882 | 3268 (4618) |
| 820×1100 | 1432 | 1728 | 1950–2534 | 3198 (4182) |
| 375×800 | 2248 | 2464 | 2626–3886 | 4368 (5372) |

Durante la verifica la prima versione faceva **scattare** il rosso: il
secondo ritratto finiva troppo vicino a "In regia", e lo script anticipava
l'inizio del tratto (con il ritratto ancora sullo schermo, già sul rosa).
Ora la citazione occupa uno schermo intero e lo script, se serve, allunga il
tratto invece di anticiparlo.

### Verifiche fatte (Chrome headless, `python3 -m http.server 8001`)

A 1440×900, 1350×640, 820×1100 e 375×800; movimento ridotto emulato a 1440
e 375.

- **Contrasto a ogni passo di 8px**, contro il fondo di quel momento: titoli,
  saluto, sommario, occhiello, etichette, testo, capolettera, collegamenti,
  citazione, didascalie, firma, pulsante sotto il video, etichette del
  modulo, testo e collegamenti dei contatti, "Invia". **Minimo 4,50:1 in
  ogni momento** (bronzo sulla carta 4,64, oro sul rosso 5,6, oro sul nero
  8,1); nessun valore sotto soglia a nessuna larghezza.
- **Ritratti**: in nessun passo uno dei tre è sullo schermo con il fondo
  diverso dalla carta.
- **Video**: in cima alla pagina è fermo e il file non è stato scaricato;
  sullo schermo parte (tempo che avanza), fuori si ferma, tornando riparte.
  Con il movimento ridotto resta fermo con il pulsante; dopo il click parte
  con i controlli.
- **Modulo**: compilato e inviato su `chi-sono.html` e su `contattami.html`:
  in entrambi apre `mailto:` con oggetto "Richiesta dal sito — Nome" e il
  corpo con nome, email e messaggio; i tre collegamenti sono quelli di
  prima. `contattami.html` è identica a prima a vista.
- **Schermate** a ogni larghezza dall'alto in basso: teste e mani dentro in
  tutte le foto; ritratti in gessato senza rettangolo né riga in basso.
- **Immagini**: tutte caricate; nessuna immagine del repo senza pagina che
  la usi (verona-1 e `profilo.jpg` servono ancora al pannello Chi Sono della
  home).
- **Scroll orizzontale**: nessuno. **Console e rete**: nessun errore.
- **Non verificato**: Safari, un iPhone vero (in particolare l'avvio
  automatico del video), il movimento ridotto impostato davvero dal sistema.

## Home: un solo pannello, Il Mio Lavoro (24 novembre 2026)

Branch **`home-lavoro`**, creato da `chi-sono-varianti` dopo il commit delle
quattro zone di Chi Sono. **Non pushato.**

### Cosa è cambiato

- **Un solo pannello**, Il Mio Lavoro (`.panels--solo`), che occupa tutto lo
  spazio sotto la barra (`100dvh` meno la barra), senza margini né angoli
  smussati, su desktop e su telefono, e porta a `lavoro.html`. Tolti i
  pannelli Chi Sono e Contattami.
- **Collage su tre colonne** (`data-colonne="3"`, letto da `buildMontage()`;
  senza l'attributo restano 2): con 12 foto ogni colonna ne ha 4, alternate
  alta/bassa, quindi le colonne hanno la stessa altezza e il giro si
  richiude senza buchi (con 4 colonne da 3 non funzionerebbe). Le foto sono
  state riordinate: le tre verticali negli slot alti, una per colonna, e
  nessuna categoria accanto a sé, né in riga né in colonna. Tessere più alte
  (`--montage-unit`: almeno 1/5,5 dello schermo), così il gruppo è sempre
  più alto del pannello.
- **Barra**: subito dopo il logo, "Chi sono" e "Contattami" (classi
  `nav-menu nav-menu--home`, stesso stile delle voci delle altre pagine,
  spinti a sinistra con `margin-right: auto`). L'hamburger resta a destra.
  Sotto i 560px le altre pagine nascondono `.nav-menu`: queste due voci
  restano, a 0,64rem.
- **Nome** (`.hero-name`) sopra il collage, in alto, anche su telefono
  (prima su telefono stava nel flusso, sopra i pannelli). Velatura del
  pannello più scura in alto e in basso e riga "Fotografo, videomaker e
  regia" più chiara, perché sopra le foto chiare si perdeva.
- **Social**: fissi in basso al centro, sopra il collage, in tono tenue con
  un'ombra; solo le icone ricevono i click.
- **`panels.js` con un pannello solo**: nessun allargamento, nessuna
  schiarita e nessun ingrandimento del titolo al passaggio del mouse (il
  cursore è quasi sempre sopra il pannello: scatterebbero appena entra nella
  finestra); resta la sottolineatura del titolo. **Niente animazione
  d'uscita**: il pannello è già a tutto schermo, l'espansione sarebbe stata
  solo 600 ms d'attesa prima di cambiare pagina; ora il click è un link
  normale. L'animazione d'ingresso (dopo lo splash) resta.
- **Tolti**: le regole CSS dei filtri del pannello Contattami e quelle che
  su telefono mettevano il nome nel flusso.

### Immagini tolte (`git rm`)

Usate solo dai due pannelli tolti, verificato con una ricerca su tutto il
progetto: `assets/foto/chi-sono/profilo.jpg`,
`assets/foto/chi-sono/verona-1.jpg`, e le due di `assets/foto/contattami/`
(la cartella non c'è più). **Restano** `verona-2.jpg` e `verona-3.jpg`
(Chi Sono) e le foto delle gallerie che il pannello Contattami prendeva in
prestito (`1_20.jpg`, `12595.jpg`, `1_104.jpg`), usate dalle gallerie.

### Verifiche fatte (Chrome headless)

A 1440×900, 1350×640, 820×1100 e 375×800.

- **Logo fermo**: posizione del logo misurata sulla home di prima (estratta
  da `chi-sono-varianti` e servita a parte) e su quella nuova: **identica**
  a tutte e quattro le larghezze (40, 9, 47×46).
- **Splash**: seguito il volo fotogramma per fotogramma: l'ultimo punto del
  logo in volo coincide con il logo della barra, al primo caricamento e
  ricaricando, a tutte e quattro le larghezze.
- **Barra su telefono** (375): "Chi sono" 111–170px, "Contattami" 183–258,
  hamburger da 303: una riga, niente contatti. I due collegamenti portano a
  `chi-sono.html` e `contattami.html`; il menu dell'hamburger si apre.
- **Nome e titolo** non si toccano: fine del nome 263/232/253/188px, inizio
  del titolo 443/314/557/407px.
- **Pannello**: passando il mouse non cambia niente (larghezza, titolo); il
  click arriva su `lavoro.html` in circa 30 ms; tornando indietro la pagina
  è ripresa dalla bfcache (`pageshow` con `persisted`), il collage scorre e
  il pannello si può cliccare di nuovo.
- **`lavoro.html` e `video.html` identiche**: posizione, misure, colore e
  raggio di pannelli, titoli, barra e social confrontati con la versione di
  prima alle quattro larghezze, nessuna differenza. Allargamento al
  passaggio, riquadro che si espande (~630 ms) e ritorno indietro dalla
  bfcache come prima.
- **Nessuno scroll** (la home sta in uno schermo) e nessuno scroll
  orizzontale; nessun errore in console né richiesta fallita su home,
  Chi Sono, Il Mio Lavoro, Video, Streaming (5 foto PTZ), Video Sport (Rugby
  e Calcio, 10 video) e Contattami.

**Da sapere sul server di sviluppo**: `avvia.sh` manda `Cache-Control:
no-store`, e con quell'intestazione Chrome **non usa la bfcache**: tornando
indietro la home si ricarica e lo splash riparte. Non è un errore del sito
(Vercel non la manda): il ritorno dalla bfcache è stato provato con un
`python3 -m http.server` semplice sulla 8003.

## Chi Sono: dissolvenze più morbide e foto rosse orizzontali (5 dicembre 2026)

> **Superato** per la fine della zona bianca e per la zona rossa da "Chi
> Sono: la zona rossa come sequenza su un palco fermo" (stesso giorno): le
> foto rosse orizzontali centrate non ci sono più. Restano valide le curve
> morbide, lo spazio prima del video e la dissolvenza della citazione al
> cambio di lato. Misure e punti di scorrimento qui sotto non valgono più.

Branch `chi-sono-varianti`, poi unito in `home-lavoro`. Parte dalla versione
"colonne ferme e foto in dissolvenza" (`a0ad783`), che per la zona bianca
resta valida; zona rossa, tratti di scorrimento e lunghezze qui sotto la
sostituiscono.

### Cosa è cambiato

- **Zona bianca invariata**: le due colonne con i ritratti in gessato restano
  ferme ai bordi. Ora però le colonne (`.csa-colonne`) contengono solo il
  testo della zona bianca e la citazione: **finiscono con la citazione**.
  Mentre il fondo passa dalla carta al rosso i ritratti si dissolvono (e si
  avvicinano appena, zoom da 1 a 1,05) con lo stesso avanzamento del colore;
  quando le colonne si sganciano, alla fine della citazione, sono a opacità
  zero.
- **Zona rossa nuova** (`.csa-rossa`, fuori dalle colonne): "In regia", poi
  `verona-1.jpg` seguita da "Da operatore", poi `verona-3.jpg` seguita da
  "Al montaggio". Le foto sono **orizzontali (3:2) e intere**: niente
  `object-fit: cover`, è l'immagine a dare l'altezza alla figura. Da 901px
  sono larghe il **76% della pagina** e centrate, ma mai più alte dello
  schermo sotto la barra meno il 6%: su uno schermo basso si stringono per
  restare intere sullo schermo (a 1350×640 sono larghe 764px, il 57%).
  Sotto i 900px sono a tutta larghezza della colonna (576px a 820, 343px a
  375). Il testo resta nella colonna di lettura (36rem) e non va mai sopra
  le foto: le foto scorrono con la pagina, niente sticky.
- **Ingresso delle foto rosse**: legato allo scorrimento, entrando dal basso
  compaiono in dissolvenza e crescono da 0,96 a 1 (la scala è sulla figura
  intera, quindi la foto resta intera); uscendo in alto si dissolvono. Il
  tratto è il 60% della foto, almeno il 35% dello schermo e al più metà
  dello schermo sotto la barra. Il blocco di testo della foto la segue a
  8vh e entra subito dopo; prima di ogni foto c'è almeno il 60% di schermo
  vuoto (30% in fondo al blocco precedente più 30% sopra la foto), così ce
  n'è una alla volta.
- **Curve morbide**: tutti i passaggi usano la stessa curva ease-in-out
  (`morbida()`, smoothstep: pendenza zero all'inizio e alla fine) sul
  progresso dello scorrimento. I tratti sono più lunghi: la citazione è alta
  **tre schermi** (prima due e mezzo), quindi il passaggio carta → rosso dura
  due schermi più la barra; prima della zona scura c'è quasi uno schermo
  vuoto (65vh più il 30% in fondo all'ultimo blocco, prima 30% e basta: il
  margine di 25vh del giro precedente non si applicava, perché la regola base
  di `.csa-video` veniva dopo nel file e vinceva), e il passaggio rosso →
  nero comincia quando "Al montaggio" è al centro dello schermo e finisce
  quando il video è a un terzo. Ingresso e uscita dei blocchi di testo su un
  tratto del 35% di schermo (prima 25%), salendo di 40px (prima 48).
- **Nessuno scatto nel testo**: nel punto in cui il fondo scende sotto la
  luminanza 0,179 le scritte passano da scure a chiare in un colpo solo (è
  l'unico modo di tenere 4,5:1 da entrambi i lati). Prima la frase della
  citazione, ferma al centro, cambiava colore lì sotto gli occhi. Ora in quel
  punto la frase è in dissolvenza: si attenua per circa un terzo di schermo,
  è a opacità zero esattamente nel punto del cambio (calcolato dai colori,
  `CAMBIO` in `js/chi-sono.js`) e ricompare chiara. Quando è piena il
  contrasto è sempre almeno 4,5:1.
- **Movimento ridotto**: nessuna animazione, niente colonne; foto bianche
  affiancate, foto rosse intere prima del loro testo (grandi da 901px), il
  fondo scatta per sezione.

### Dove avvengono i cambi (px di scorrimento)

| Finestra | Pagina | Carta → rosso | Frase a zero (cambio di lato) | Rosso → nero | Video (ingrandimento) |
|---|---|---|---|---|---|
| 1440×900 | 11806 | 2538 → 4430 (1892, 2,1 schermi) | 3606 | 8359 → 9511 (1152, 1,3 schermi) | 8911 → 9451 |
| 1350×640 | 8941 | 1937 → 3309 (1372, 2,1 schermi) | 2713 | 6129 → 6971 (842, 1,3 schermi) | 6544 → 6928 |
| 820×1100 | 12463 | 3078 → 5370 (2292, 2,1 schermi) | 4374 | 9060 → 10412 (1352, 1,2 schermi) | 9679 → 10339 |
| 375×800 | 10069 | 2771 → 4463 (1692, 2,1 schermi) | 3727 | 7230 → 8289 (1059, 1,3 schermi) | 7756 → 8236 |

Prima (`a0ad783`), a 1440×900: pagina 10325 px, carta → rosso 2538 → 3980
(1442 px), rosso → nero 6680 → 7310 (630 px). Le colonne bianche si
dissolvono sullo stesso tratto della carta → rosso e si sganciano alla sua
fine.

Foto rosse (compare → piena, piena → sparita):

| Finestra | Misura | verona-1 | verona-3 |
|---|---|---|---|
| 1440×900 | 1094×730 | 5510 → 5914, 6644 → 7048 | 7053 → 7457, 8187 → 8591 |
| 1350×640 | 764×510 | 4077 → 4351, 4861 → 5135 | 5213 → 5487, 5997 → 6271 |
| 820×1100 | 576×384 | 6690 → 7075, 7697 → 8082 | 8006 → 8391, 9013 → 9398 |
| 375×800 | 343×229 | 5423 → 5703, 6080 → 6360 | 6464 → 6744, 7121 → 7401 |

Con il movimento ridotto la pagina è lunga 6895 px a 1440×900 e 5345 a
375×800.

### Verifiche fatte (Chrome headless via DevTools, server `python3` sulla 8001)

A 1440×900, 1350×640, 820×1100 e 375×800, scorrendo a passi di 20px in giù
e poi in su; movimento ridotto emulato a 1440 e 375.

- **Contrasto** del testo pieno (opacità 1) contro il fondo di quel momento,
  a ogni passo: minimo **4,63:1** (il saluto in oro sulla carta), nessun
  valore sotto 4,5 nemmeno a metà dei passaggi.
- **Morbidezza**: variazione massima di opacità in 20px di scorrimento, a
  1440×900: strato rosso 0,016, strato nero 0,026, colonne bianche 0,016,
  foto rosse 0,075, frase 0,095 (a 375×800: 0,018 / 0,028 / foto 0,107).
- **Colonne bianche**: bordo basso visibile 0 volte (quando si sganciano sono
  a opacità zero). **Foto rosse**: sempre 3:2, immagine uguale alla figura
  (nessun ritaglio), mai fuori dallo schermo in larghezza. **Testo sopra una
  foto**: 0 volte. **Scroll orizzontale**: nessuno.
- **Reversibile**: fra andata e ritorno, alla stessa posizione, opacità
  uguali entro 0,0005.
- **Prestazioni**: scorrendo 12px per fotogramma su tutta la pagina a
  1440×900, fotogrammi a 16,7ms (60 al secondo) anche al 95° percentile,
  nessun task lungo. Durante lo scorrimento lo script scrive solo
  `transform` e `opacity`.
- **Console**: nessun errore.
- **Non verificato**: Safari e un iPhone veri, il movimento ridotto
  impostato davvero dal sistema (è stato emulato).

## Video: tolta la categoria Matrimoni (5 dicembre 2026)

Decisione di Samuele: nella sezione Video restano solo **Eventi e Sport**.
Riguarda solo i video: le **foto** dei matrimoni
(`celebrazioni-matrimoni.html`, il pannello in `celebrazioni.html`, il
collegamento in Chi Sono nel blocco sulla fotografia) restano.

- Tolta la pagina `video-matrimoni.html` (`git rm`).
- `js/video-data.js`: tolta la voce 6, "Matrimonio Claudia & Ivan — 14
  settembre 2024", e la categoria `matrimoni` da `VIDEO_CATEGORIE`;
  aggiornati i commenti. L'id 6 resta libero: un vecchio link
  `video-watch.html?v=6…` mostra "Video non trovato" con il collegamento a
  `video.html` (comportamento già previsto per gli id che non esistono, che
  lascia apposta un errore in console).
- `js/main.js`: tolta la voce "Matrimoni" sotto Video nel menu, aggiornati i
  commenti sulle gallerie. `css/style.css`: aggiornati due commenti.
- `video.html`: due pannelli, Eventi e Sport. `js/panels.js` non dipende dal
  numero di pannelli (`celebrazioni.html` ne ha già due): verificato
  l'allargamento al passaggio del mouse (680 → 837px il pannello sotto il
  cursore, 523 l'altro), il click che espande e apre la galleria, il ritorno
  con il tasto indietro (pannelli di nuovo a riposo, click di nuovo attivi),
  e su telefono i due pannelli impilati.
- `lavoro.html`, pannello Video: al posto della copertina del matrimonio c'è
  quella di **Mura Festival — Recap** (Eventi). Le due copertine locali di
  Eventi erano già nel pannello, e le altre erano solo miniature di YouTube
  4:3 con le bande nere, che nel pannello verticale si sarebbero viste:
  scaricato il fotogramma grande da YouTube (`maxresdefault`, 1280×720, senza
  bande) e salvato come `assets/video/poster/mura-festival-recap.jpg`
  (JPEG q82, 93 KB). La stessa copertina è ora il `poster` della voce 14 in
  `VIDEO_DATA`, al posto della miniatura remota.
- `chi-sono.html`, blocco "Al montaggio": tolta la frase "I matrimoni." con
  il collegamento alla galleria video.
- Tolta `assets/video/poster/matrimonio-claudia-ivan-14-09-2024.jpg`: nessuna
  pagina la usava più. Il vecchio MP4 in `assets/video/matrimoni/` è solo in
  locale e fuori dal repo: non toccato.
- **`vercel.json`** nuovo, con solo due rinvii permanenti (308):
  `/video-matrimoni.html` e `/video-matrimoni` → `/video.html`. Il server
  locale (`python3`) non lo legge: lì quell'indirizzo dà 404.
- `README.md`: albero aggiornato.
- **Ricerca finale**: `video-matrimoni` compare solo in `vercel.json` (il
  rinvio) e in questo file (la storia); nessun `categoria: 'matrimoni'`,
  `cat=matrimoni` o riferimento alla copertina tolta. Verificato anche nelle
  pagine aperte (menu compreso): nessun collegamento a `video-matrimoni`, e
  nessuna immagine o sfondo che non si carica su index, lavoro, video,
  video-eventi, video-sport, video-watch, chi-sono, foto, celebrazioni e
  celebrazioni-matrimoni, a 1440 e a 375.

## Chi Sono: la zona rossa come sequenza su un palco fermo (5 dicembre 2026)

> **Tempi superati** da "Chi Sono: la sequenza più corta e più scorrevole"
> (stesso giorno): contenuto e ordine delle fasi restano questi, ma
> durate, punti di scorrimento e lunghezze della pagina qui sotto non
> valgono più.

Branch `chi-sono-varianti`, poi unito in `home-lavoro`. Riscrive la fine
della zona bianca e tutta la zona rossa; sostituisce le foto rosse
orizzontali centrate del giro precedente (il loro codice è stato tolto,
senza interruttori né varianti). Restano le curve ease-in-out, lo spazio
prima del video e la rimozione dei video dei matrimoni.

### Da 900px (movimento non ridotto): il palco

La classe `.csa--palco` sul foglio la mette `js/chi-sono.js` quando vale
`(min-width: 900px) and (prefers-reduced-motion: no-preference)`: senza
JavaScript resta la pagina in colonna. Le fasi, in ordine:

1. I testi della zona bianca fra le due colonne di ritratti in gessato,
   ferme ai bordi, come prima.
2. Finito l'ultimo testo, i ritratti si **dissolvono nella carta** (zoom da
   1 a 1,04). La griglia delle colonne ha una seconda riga vuota alta
   `150vh` meno la barra: lì avviene la dissolvenza, e le colonne si
   sganciano quando la griglia finisce, a opacità zero.
3. **Mezzo schermo vuoto**, solo carta.
4. **Carta → bordeaux** in due schermi; il palco si ferma subito dopo
   l'inizio e la citazione compare da sola al centro. Nel punto in cui le
   scritte passano da scure a chiare è a opacità zero e ricompare chiara;
   a passaggio finito sfuma.
5. **La scena** (`.csa-scena`): una sezione alta `1090vh` meno la barra,
   con dentro il palco (`.csa-palco`), sticky a tutta altezza sotto la
   barra. La scena sale di `40vh` meno la barra sulle colonne (nella loro
   riga vuota), così il palco si ferma mezzo schermo dopo lo sgancio.
   Dentro, sovrapposti: la citazione, verona-1, i testi della diretta (In
   regia, Da operatore), verona-3, il montaggio. verona-1 entra in
   dissolvenza a tutto schermo; si restringe verso sinistra fino a metà
   schermo (con un margine intorno, dove si vede lo sfondo); a destra
   entrano In regia e poi Da operatore; pausa; i testi escono e verona-3
   entra a tutto schermo al posto di verona-1; si restringe verso destra;
   a sinistra entra il montaggio; pausa; poi foto e testo si dissolvono
   mentre il fondo va al nero, il palco riparte vuoto e arriva il video.
   Il testo entra solo a restringimento finito ed esce prima che entri
   l'altra foto: non sta mai sopra una foto.
6. **Restringere senza clip-path**: la cornice (`.csa-quadro`, overflow
   hidden) si restringe con `translate` + `scale` non uniforme, e la foto
   dentro ha la scala inversa, quindi non si deforma. Solo transform.
7. **Samuele sempre inquadrato**: ogni foto ha `data-soggetto`, il riquadro
   con testa e mani in frazioni della foto (verona-1 `0.2 0.32 0.6 0.86`,
   verona-3 `0.21 0.13 0.68 0.84`), e `data-verso`. A ogni fotogramma lo
   script sposta la foto dentro la cornice perché il riquadro stia al
   centro della parte visibile; se non ci sta tutto, tiene dentro la testa
   (il lato sinistro e alto del riquadro); e non lascia mai scoperto un
   bordo della cornice. La foto ha la misura che copre il palco (scritta
   dallo script alle misure, non durante lo scorrimento). Alla fine del
   restringimento la scala della foto è quella che fa stare il riquadro con
   l'8% d'aria, al più 1,05.

### Le fasi a 1440×900 (px di scorrimento)

| Fase | Da | A |
|---|---|---|
| Testi della zona bianca (l'ultimo esce) | | 2186 |
| Ritratti che si dissolvono nella carta (poi le colonne si sganciano) | 2186 | 2988 |
| Respiro vuoto, solo carta | 2988 | 3438 |
| Carta → bordeaux | 3438 | 5238 |
| Palco fermo | 3528 | 12438 |
| Citazione: entra / a zero al cambio di lato / esce | 3528 → 3843 | 4377 (±324) / 5238 → 5598 |
| verona-1 entra a tutto schermo | 5688 | 6228 |
| verona-1 si restringe a sinistra | 6498 | 7398 |
| In regia entra / Da operatore entra | 7398 → 7713 | 7623 → 7938 |
| Pausa di lettura | 7938 | 8658 |
| Testi della diretta escono | 8658 | 8973 |
| verona-1 esce, verona-3 entra a tutto schermo | 8973 | 9693 |
| verona-3 si restringe a destra | 9963 | 10863 |
| Il montaggio entra | 10863 | 11178 |
| Pausa di lettura | 11178 | 11898 |
| verona-3 e il montaggio escono | 11898 | 12438 |
| Bordeaux → nero | 11898 | 13623 |
| Video (ingrandimento) | 13023 | 13563 |

**Lunghezza della pagina**: 15917 px a 1440×900 (prima 11806); 11790 a
1350×640, 13617 a 820×1100, 10716 a 375×800. Con il movimento ridotto 6831
a 1440×900 e 5416 a 375×800.

### Sotto i 900px: in colonna

Zona bianca: i testi, poi i due ritratti affiancati, che entrano e si
dissolvono nella carta uscendo in alto; un breve tratto vuoto (la
citazione ha 75vh sopra di sé: circa un quarto di schermo vuoto); la
citazione alta tre schermi, ferma al centro mentre il fondo passa al
bordeaux, con lo stesso passaggio da scura a chiara. Zona rossa: verona-1
nel suo formato 3:2 a tutta larghezza dello schermo, che entra in
dissolvenza e si riduce appena (fino a 0,92) mentre sotto entra In regia;
poi Da operatore; verona-3 allo stesso modo con il montaggio. Stesso
sfondo. Niente palco.

### Lo sfondo della zona rossa

- **Base**: `#240b10` (lo strato `.csa-sfondo-rosso`), al posto del rosso a
  tinta unita `#5a1813`.
- **Luci** (`.csa-luci`, dentro lo strato): 12 macchie, definite in `LUCI`
  in `js/chi-sono.js` (colore, opacità, centro, diametro, movimento,
  durata, ritardo). Sei masse grandi (80-115vmax) nelle ombre e nei rossi
  vino e mattone (`#2d121d`, `#400c11`, `#571a22`, `#6a2926`, `#7c3a36`,
  `#982429`, opacità 0,35-0,9); tre macchie corallo (`#ad5456`, `#bd6154`,
  `#e6604e`, 32-50vmax, opacità 0,08-0,16); tre punti pesca (`#fdd6c2`,
  `#e0bcaf`, 4-7vmax, opacità 0,04-0,06).
- **Come sono fatte**: ogni macchia è una piccola immagine (128px, un
  gradiente radiale quasi gaussiano che arriva a zero sul bordo) disegnata
  dallo script su un canvas una volta sola e messa in un `<img>`; il
  browser la ingrandisce, quindi la sfocatura non costa niente (nessun
  `filter: blur`) e in memoria resta piccola. Si muovono con tre
  `@keyframes` (`csa-deriva-1/2/3`: spostamento di 4-8vmax e scala fra 0,9
  e 1,12), avanti e indietro, con durate da 21 a 38 secondi e ritardi
  negativi diversi, quindi sfasate. Solo transform.
- **Opacità legata allo scorrimento**: lo strato bordeaux segue il
  passaggio dalla carta; le luci restano a zero fino al cambio di lato
  delle scritte e sono piene a fine passaggio; nel passaggio finale le
  copre il nero. **In pausa** (`.is-ferma`: `animation-play-state: paused`
  e `visibility: hidden`) quando non si vedono: prima del bordeaux e sotto
  il nero pieno. Con il movimento ridotto sono ferme (`animation: none`,
  esplicito perché la regola generale di `style.css` le accorcerebbe a
  0,01ms ripetute all'infinito), con gli stessi colori.
- **Contrasto**: `CHIARO` è il colore più chiaro che le luci possono dare
  in un punto, con tutte le macchie al loro massimo sovrapposte (canale per
  canale, un limite superiore): `rgb(158, 79, 74)`. Le scritte chiare sono
  calcolate contro quello, quindi reggono anche se una macchia passa
  dietro al testo: in quel caso peggiore il testo crema è a 5,0:1. Le
  opacità delle macchie sono state tarate per questo.

### Altre cose

- **Tastiera**: se il fuoco arriva con il Tab su un collegamento di un testo
  del palco, la pagina scorre fino al punto in cui quel testo è pieno. Solo
  con la tastiera (`:focus-visible`): un clic del mouse non fa saltare la
  pagina. Nel palco i livelli non prendono i click; i blocchi di testo li
  riprendono quando sono visibili.
- **Finestre molto basse** (sotto i 560px di altezza): il testo del palco
  scende a 1rem, perché i due testi della diretta stiano insieme.
- Tolti: le regole `.csa-rossa` e `.csa-foto--rossa`, le misure del 76% e la
  funzione `fotoRossa()`; tolta anche la vecchia rientranza a sinistra della
  citazione (`padding-left` di 13rem), che non serviva più. La soglia del
  palco è ora 900px (prima 901).

### Verifiche fatte (Chrome headless via DevTools, server sulla 8001)

A 1440×900, 1350×640, 820×1100 e 375×800 scorrendo a passi di 20px in giù e
in su; anche 1920×1080, 900×600 e 1100×520 (passi di 40px); movimento
ridotto emulato a 1440 e 375.

- **Ordine delle fasi** controllato con le schermate a ogni larghezza.
- **Contrasto** del testo pieno contro il fondo più scuro e contro il più
  chiaro possibile (con `CHIARO`): minimo 4,63:1 (il saluto sulla carta),
  nessun valore sotto 4,5 in nessun punto. In più, **sui pixel veri**:
  nascosto il testo, luci portate in 10 posizioni casuali per punto,
  misurato lo sfondo più chiaro dietro ogni blocco pieno: minimo 7,5:1
  (1350×640), 8,9 (1440×900), 9,8 (375), 12,1 (820).
- **Testo sopra una foto**: 0 volte. **Bordo dei ritratti visibile**: 0
  volte. **Cornice scoperta**: 0 volte. **Testa di Samuele fuori dalla
  cornice**: 0 volte; il riquadro testa+mani è sempre intero a 1440, 820,
  375, 1920 e 900×600, al minimo al 79% a 1350×640 e al 76% a 1100×520
  (verona-3 a tutto schermo: su uno schermo così largo e basso la mano
  destra in fondo resta tagliata).
- **Luci**: in pausa esattamente quando non si vedono (0 incoerenze). A
  pagina ferma, con le luci accese il thread principale lavora 5ms in 4
  secondi (le anima il compositore); con le luci in pausa 0,5ms.
- **Fluidità**: scorrendo 12px per fotogramma su tutta la pagina a
  1440×900, fotogrammi a 16,7ms anche al 95° percentile, nessun task lungo.
- **Reversibile**: fra andata e ritorno opacità uguali entro 0,0005.
- **Scroll orizzontale**: nessuno. **Console**: nessun errore.
- **Non verificato**: Safari e un iPhone veri (in particolare il costo
  delle luci sulla GPU del telefono), il movimento ridotto impostato dal
  sistema (è stato emulato).

## Chi Sono: la sequenza più corta e più scorrevole (5 dicembre 2026)

Stessa sequenza del giro precedente (foto, testi, sfondo e ordine delle
fasi invariati), resa circa della metà e legata allo scorrimento con un
leggero inseguimento. Le fasi e le lunghezze della sezione precedente non
valgono più.

### Le durate, in schermi

Definite in `DURATE` (`js/chi-sono.js`) in altezze della finestra, quindi
la sequenza scala con la finestra. Ogni fase parte quando la precedente è
all'80% (`SOVRAPPOSIZIONE`); non si muove niente solo nel respiro color
carta e nelle due pause di lettura.

| Fase | Schermi |
|---|---|
| Ritratti che si dissolvono (partono all'80% dell'uscita dell'ultimo testo bianco) | 0,5 |
| Respiro vuoto color carta | 0,25 |
| Carta → bordeaux con la citazione (piena per circa mezzo schermo: 0,25 scura + 0,26 chiara) | 1,0 |
| verona-1 entra a tutto schermo | 0,35 |
| Restringimento verso sinistra; i testi entrano appena la cornice libera il loro spazio (calcolato, circa all'80%) | 0,5 |
| Testi della diretta: un blocco ogni 0,12 schermi, 0,25 ciascuno | |
| Pausa di lettura | 0,4 |
| Testi che escono (0,16) e verona-1 → verona-3 (0,44) | 0,6 |
| Restringimento verso destra; il montaggio entra mentre finisce | 0,5 |
| Pausa di lettura | 0,4 |
| verona-3 e il montaggio escono; il fondo va al nero e il video entra | circa 1,1 |

Il testo non va mai sopra una foto, quindi due passaggi restano in fila
invece di sovrapporsi: verona-1 entra quando la citazione è uscita, e
verona-3 quando i testi della diretta sono usciti.

### Le fasi a 1440×900 (px di scorrimento)

| Fase | Da → a |
|---|---|
| L'ultimo testo della zona bianca finisce di uscire | 2186 |
| I ritratti si dissolvono nella carta | 2123 → 2573 |
| Respiro vuoto, solo carta | 2573 → 2798 |
| Palco fermo | 2588 → 6930 |
| Le colonne si sganciano (ritratti a zero) | 2783 |
| Carta → bordeaux | 2798 → 3698 |
| Citazione: entra, a zero al cambio di lato (3268 ±108), esce | 2798 → 3788 |
| verona-1 entra a tutto schermo | 3788 → 4103 |
| verona-1 si restringe a sinistra | 4040 → 4490 |
| In regia entra / Da operatore entra | 4394 → 4619 / 4502 → 4727 |
| Pausa di lettura | 4727 → 5087 |
| Testi della diretta escono | 5087 → 5231 |
| verona-1 esce, verona-3 entra a tutto schermo | 5231 → 5627 |
| verona-3 si restringe a destra | 5548 → 5998 |
| Il montaggio entra | 5901 → 6126 |
| Pausa di lettura | 6126 → 6486 |
| verona-3 e il montaggio escono | 6486 → 6720 |
| Bordeaux → nero | 6486 → 7530 |
| Video (entra ingrandendosi) | 6930 → 7470 |

Dalla fine dell'ultimo testo bianco all'inizio del video: 4744 px, **5,3
schermi** (prima circa 11.400 px, quasi 13 schermi); al video in
posizione, 5,9 schermi.

**Lunghezza della pagina**: 9825 px a 1440×900 (prima 15917), 7560 a
1350×640 (prima 11790), 11571 a 820×1100 (prima 13617), 9260 a 375×800
(prima 10716). Con il movimento ridotto invariata (6831 a 1440×900, 5416 a
375×800).

### Due altezze calcolate dallo script

- **La riga vuota delle colonne** (`--coda`): alta quanto serve perché le
  colonne si sgancino poco dopo la fine della dissolvenza dei ritratti,
  che dipende da dove finisce l'ultimo testo. Prima era fissa in CSS e
  lasciava tratti vuoti.
- **La scena**: altezza (la durata delle fasi) e margine in alto (quanto
  sale sulle colonne, perché il palco sia fermo poco prima che entri la
  citazione; può fermarsi mentre le colonne sono ancora ferme: è vuoto).
  Nel palco niente spazio prima del video: arriva subito sotto il palco
  che si svuota.
- Il CSS tiene valori di partenza, usati finché lo script non misura;
  cambiando modo (sotto i 900px, movimento ridotto) lo script li toglie.

### L'inseguimento

- Tutte le animazioni (opacità, scale, restringimenti, colore, luci)
  seguono un progresso che a ogni fotogramma copre il 16% della distanza
  dallo scorrimento vero (corretto per il tempo fra un fotogramma e
  l'altro, quindi uguale a 60 o 120 Hz). Un passo di rotellina di 100px si
  distribuisce su circa 20 fotogrammi: misurato a metà dell'entrata di
  verona-1, l'opacità sale da 0,34 a 0,72 in passi da 0,06, 0,05, 0,05,
  0,04… invece di un salto unico.
- Oltre 0,15 schermi di distanza (almeno 150px, più di un passo di
  rotellina) recupera anche il 35% dell'eccesso a ogni fotogramma, senza
  salti; il limite rigido, toccato solo con i lanci, è 0,4 schermi.
- La posizione della pagina e lo sticky del palco restano quelli veri.
  Le fasi vicine a uno sgancio (colonne che si sganciano, palco che si
  ferma o riparte) finiscono almeno 210px prima (il ritardo normale più
  60px), e una guardia sulla posizione vera azzera ritratti e contenuto del
  palco negli ultimi 30px prima di uno sgancio: serve solo con i lanci.
- Il ciclo si ferma quando il progresso ha raggiunto lo scorrimento: circa
  mezzo secondo dopo l'ultimo scatto, poi nessun fotogramma richiesto.
- Con il movimento ridotto niente inseguimento.

### Sotto i 900px

Stesso comportamento, più corto: la citazione è alta due schermi (prima
tre: il passaggio al bordeaux dura uno schermo più la barra, come sul
palco), meno aria fra i testi rossi (righe da 70vh con 22vh sopra e sotto,
prima 90 e 30), 20vh prima di ogni foto (prima 30), 35vh prima del video
(prima 65). La zona bianca è invariata. Dalla fine dell'ultimo testo bianco
al video: 5,9 schermi a 375×800 e a 820×1100 (prima circa 7,7).

### Verifiche fatte (Chrome headless via DevTools, server sulla 8001)

Un pilota dentro la pagina scorre e, a ogni fotogramma disegnato, controlla
lo stato: rotellina lenta (100px ogni 250 ms) e veloce (100px ogni 90 ms),
trackpad (10px a fotogramma) e lancio (300px a fotogramma), in giù e in su,
a 1440×900, 1350×640, 820×1100 e 375×800; movimento ridotto a 1440 e 375.

- **Testo sopra una foto, bordo di un ritratto visibile, palco che si
  muove con qualcosa di visibile dentro, testa di Samuele fuori dalla
  cornice, cornice scoperta, scroll orizzontale, errori in console**: 0 in
  tutte le 32 corse.
- **Contrasto** del testo pieno contro il fondo più scuro e il più chiaro
  possibile: minimo 4,63:1 in ogni fotogramma.
- **Scatti**: con il trackpad la variazione massima di opacità in un
  fotogramma è 0,10-0,20; con la rotellina lenta 0,17-0,33, con quella
  veloce 0,24-0,38. Le variazioni
  più grandi sono tutte della citazione nel punto del cambio di colore,
  la dissolvenza più corta della sequenza (±0,12 schermi), e crescono con
  la velocità di scorrimento, non per salti dell'inseguimento.
- **Ritardo** dell'animazione: al massimo 0,05-0,08 schermi con il
  trackpad, 0,08-0,14 con la rotellina lenta, 0,12-0,2 con quella veloce,
  0,4 (il limite) solo con i lanci.
- **Tratti morti** (cercati sulla curva registrata con il trackpad, a
  passi di 10px): fra la fine dell'ultimo testo bianco e il video solo il
  respiro (230px) e le due pause di lettura (360px ciascuna) a 1440×900;
  lo stesso a 1350×640 (170, 251, 251).
- **A pagina ferma**: nessun fotogramma richiesto dallo script e 0ms di
  script in 4 secondi; con le luci accese 4ms di lavoro in 4 secondi (le
  anima il compositore).
- **Non verificato**: Safari e un iPhone veri, una rotellina e un trackpad
  veri (sono stati simulati), il movimento ridotto impostato dal sistema.

## Video e ruoli: verifica sul documento del cliente (4 novembre 2026)

### VIDEO_DATA corrisponde alla lista ufficiale

Confronto voce per voce, fatto con uno script, fra `VIDEO_DATA` e la lista
del cliente: **17 video su 17**, stessi id YouTube, stesse categorie e
sottogruppi (Eventi Aziendali 4 e Pubblici 2, Rugby 7, Calcio 3, Matrimoni 1),
verticali dove il documento dice Short. Nessuno manca, nessuno è di troppo,
nessun id è doppio. I tre di calcio hanno `canale: 'AC Milan'` e la
descrizione col segnaposto "RUOLO DA CONFERMARE", che resta.

Le **uniche differenze sono nei titoli**: il dataset è più ricco del documento
(date, risultati, "Hellas"). Vengono dai titoli su YouTube, controllati con
l'oEmbed pubblico: per esempio "AU vs PIACENZA 13 10 2024", "AC Milan 3-0
Hellas Verona". Non è stato cambiato nulla.

### I cinque video "BLOCCATO" non si vedono, neanche su YouTube

AU vs Piacenza (`-2qaXyOJheM`), AU vs Lecco (`mAFzy_zPfL8`), CUS vs AU
(`BF8hiFUey-Y`), Education and Sport Day 1 (`NkFm30vPViY`) e Day 2
(`NTZT6TC8wmw`) restano nel dataset, come chiesto dal cliente. Ma, provato in
Chrome il 4 novembre:

- nella pagina di riproduzione l'embed mostra **"Video unavailable — This
  video is not available"**;
- **anche aprendoli direttamente su youtube.com** la pagina dice "Video
  unavailable". Sono tutti "Non in elenco";
- per controllo, AU vs CUS e AU vs Settimo Torinese, stesso canale e stesso
  tipo, si caricano regolarmente.

YouTube non dice il motivo. L'oEmbed risponde normalmente, quindi i video non
sono stati cancellati né resi privati. La riproduzione è bloccata, almeno
dall'Italia e con l'account usato per la prova. **Un link "guardalo su
YouTube" non risolverebbe**: porta a una pagina che non parte nemmeno lei.
Per questo il riquadro **non è stato cambiato**. Va deciso cosa mostrare (vedi
"Prossimi passi") e va chiesto a Samuele perché YouTube li blocca.

### Esempi dei ruoli: nomi veri al posto delle categorie

In `STREAM_DATA` gli `esempi` di Operatore Video e Operatore PTZ venivano dallo
schema grafico ed erano categorie generiche. Ora sono quelli del documento:

- **Operatore Video**: Studio Champions League Prime, Eventi
- **Operatore PTZ**: Corriere della Sera / Corriere della Salute, Evento Bracco

Le categorie generiche non sono sparite: sono nel nuovo campo **`competenze`**
(Operatore Video: camere broadcast e da studio, produzione TV e show, live
event e corporate; Operatore PTZ: setup IP / Visca, produzioni live, eventi e
sport). Tutte e quattro le varianti mostrano i due elenchi separati, ognuno con
la sua etichetta, "Produzioni" e "Competenze": mescolati, i nomi veri
perderebbero peso. Per questo A ha ora le due etichette sopra gli elenchi. Regia e
Operatore vMix non hanno `competenze`, quindi mostrano solo "Produzioni".

Da sapere: per **Operatore Video le competenze ripetono quasi alla lettera la
descrizione** ("camere broadcast", "produzioni in studio e broadcast TV",
"eventi live"). Per Operatore PTZ invece aggiungono informazioni (IP / Visca)
che la descrizione non ha. Se la ripetizione disturba, basta togliere il campo
`competenze` da Operatore Video.

## Video di novembre: Vimeo e voci nascoste (15 novembre 2026)

Branch `video-novembre`, creato da `main`. **Non pubblicato**: il push lo
autorizza Carlo dopo aver visto il risultato.

Samuele ha aggiornato la lista: nel gruppo Rugby cinque video passano da
YouTube a Vimeo e ne arrivano cinque nuovi (Education and Sport, Day 3-7),
solo su Vimeo.

### Stato dei dieci video: bloccati su YouTube, privati su Vimeo

**Su Vimeo tutti e dieci sono PRIVATI.** Controllati uno per uno il 15
novembre, senza login, sia senza referer sia con `samuelecasabianca.com` come
referer (per escludere un embed limitato al dominio):
`https://player.vimeo.com/video/<id>` risponde sempre con la pagina "Private
Video on Vimeo", e l'oEmbed di Vimeo dà 404.

**Su YouTube i cinque esistenti sono bloccati**, non solo nell'embed: anche
su youtube.com il player dice "Video unavailable", come già il 4 novembre.
Provato in Chrome con un account collegato e senza login da riga di comando
(`playabilityStatus: UNPLAYABLE`); AU – CUS, stesso canale, risponde `OK`. È
probabile che Samuele li veda perché è collegato come proprietario.

### Cosa mostra il sito

- **Voci 7, 9, 10, 12, 13: VISIBILI, per scelta di Samuele, anche se non si
  riproducono.** Si comportano esattamente come sul sito pubblicato: stanno
  in galleria e la loro pagina ha il player di YouTube, che dice "Video
  unavailable". Per questo **non hanno il campo `vimeo`** (il player
  passerebbe a Vimeo e mostrerebbe la richiesta di login): l'id Vimeo è in un
  commento a fine riga, `// vimeo: '<id>'`, pronto da rimettere.
- **Voci 18-22 (Day 3-7): `nascosto: true`.** Esistono solo su Vimeo, non
  hanno copertina né durata; restano nel dataset ma il sito non le mostra.

| Voce | Video | Vimeo | YouTube | Sul sito |
|---|---|---|---|---|
| 7 | AU – Piacenza | `1244894479` (commento) | `-2qaXyOJheM`, bloccato | visibile, non parte |
| 9 | AU – Lecco | `1244895011` (commento) | `mAFzy_zPfL8`, bloccato | visibile, non parte |
| 10 | CUS – AU | `1244896106` (commento) | `BF8hiFUey-Y`, bloccato | visibile, non parte |
| 12 | Education and Sport — Day 1 | `1244896584` (commento) | `NkFm30vPViY`, bloccato | visibile, non parte |
| 13 | Education and Sport — Day 2 | `1244897029` (commento) | `NTZT6TC8wmw`, bloccato | visibile, non parte |
| 18 | Education and Sport — Day 3 | `1244897089` | — | nascosta |
| 19 | Education and Sport — Day 4 | `1244897581` | — | nascosta |
| 20 | Education and Sport — Day 5 | `1244897676` | — | nascosta |
| 21 | Education and Sport — Day 6 | `1244898070` | — | nascosta |
| 22 | Education and Sport — Day 7 | `1244898106` | — | nascosta |

Il dataset ha 22 voci, di cui **17 visibili**: Eventi 6, Matrimoni 1, Sport 10
(Rugby 7, Calcio 3).

**Pannelli**: il pannello Sport di `video.html` scorre solo le copertine di
AU – CUS e AU – Settimo Torinese (`center 40%`), e nel pannello Video di
`lavoro.html` `day-1.jpg` è stata sostituita da `au-cus-30-marzo.jpg`: sono i
due rugby che si riproducono davvero. Restano così anche ora che gli altri
cinque sono tornati visibili.

### Cosa è cambiato nel codice

- **`videoPlayerHtml()`** (`js/main.js`), quattro casi in quest'ordine:
  `vimeo` → embed `player.vimeo.com/video/<id>?dnt=1`; `youtube` → embed come
  prima; `src`; segnaposto. `verticale` dà il 9:16 in tutti i casi. Vimeo
  vince su YouTube, così `youtube` può restare nella voce come riferimento.
- **`videoVisibili()`** (`js/main.js`): `VIDEO_DATA` senza le voci
  `nascosto: true`. La usano la galleria (`initVideoGallery`) e
  `video-watch.html`, sia per cercare il video sia per i correlati: l'indirizzo
  diretto di una voce nascosta dà "Video non trovato". **Chi in futuro legge
  `VIDEO_DATA` per mostrare qualcosa deve passare da qui.**
- Commento in testa a `js/video-data.js`: documentati `vimeo` e `nascosto`;
  corretto il paragrafo su `STREAM_DATA`, che parlava ancora di segnaposto e
  cartella vuota.
- Una prima versione aveva anche un'opzione `soloLink` (copertina con pulsante
  "Guarda su YouTube"): **tolta del tutto**, perché il pulsante portava a una
  pagina di YouTube che non parte.

### Quando Samuele rende pubblici i video su Vimeo

1. Ricontrollare `https://player.vimeo.com/video/<id>` per ogni id (il titolo
   della pagina non deve essere "Private Video").
2. **Voci 7, 9, 10, 12, 13**: rimettere l'id del commento come campo,
   `vimeo: '<id>'` dopo `youtube`. Parte il player Vimeo al posto di quello
   di YouTube.
3. **Voci 18-22**: togliere `nascosto`.
4. **Aggiungere le copertine dalle miniature di Vimeo** (campo
   `thumbnail_url` di `https://vimeo.com/api/oembed.json?url=https://vimeo.com/<id>`,
   disponibile solo a video pubblico), scaricate e passate per la solita
   pipeline in `assets/video/poster/`. Alle voci 18-22 la copertina manca del
   tutto (e manca anche `durata`): senza, in galleria avrebbero il segnaposto.
   **Non usare i file in `_to_delete/poster-non-usati/`** (`day-3.jpg` …
   `day-7.jpg`): vengono dai vecchi file locali e non sappiamo se
   corrispondono ai montaggi nuovi.

Il ramo `vimeo` del player non si è potuto provare sui video di Samuele
(privati): è stato provato con un video pubblico di esempio di Vimeo, che si
carica nel riquadro 9:16.

### Verifiche fatte (Chrome, `python3 -m http.server 8001`)

- **Galleria Sport**: Rugby 7 (voci 7-13), Calcio 3 (15, 16, 17), tutte le
  copertine caricate. Eventi 6, Matrimoni 1. Nessuna voce 18-22.
- **I 17 video visibili**: embed YouTube con l'id della voce; nei correlati
  nessuna voce nascosta. Le voci 7, 9, 10, 12, 13 mostrano "Video
  unavailable" dentro il player di YouTube, come online.
- **Voci 18-22**: indirizzo diretto → "Video non trovato", nessun player.
- **Console**: nessun errore, a parte l'eccezione "video non trovato" che la
  pagina lancia apposta per gli id inesistenti o nascosti (c'era già).
- Nessun riferimento residuo a `soloLink` in JS, CSS e HTML.

## Streaming: le foto di Operatore PTZ (15 novembre 2026)

La cartella `assets/foto/streaming/operatore-ptz/` è arrivata con le 5 foto
(1800×1013, come le altre) e la voce `operatore-ptz` di `STREAM_DATA` ora le
elenca. La prima, il multiview del Bracco Innovation Day, è la copertina
della fascia; le altre quattro stanno nella striscia con la didascalia. Come
per gli altri ruoli, la didascalia della copertina è nel dataset ma la pagina
non la mostra.

Finora il ruolo, senza foto, riceveva la classe `cine-ruolo--senza-foto`
(fascia scura con il mirino disegnato). Ora ha `cine-ruolo` come gli altri
tre. **La classe e il suo CSS restano** in `js/streaming.js` e
`css/streaming.css` come ripiego per un ruolo nuovo ancora senza foto, ma oggi
nessun ruolo li usa.

I valori di `fuoco` proposti sono rimasti invariati: conta solo quello della
copertina (`40% 45%`), perché la striscia non ritaglia. Controllato a 1360 px
e a 390 px: il riquadro "Bracco Innovation Day" resta intero in entrambi.

Verifiche (Chrome, stesso server): le 5 immagini caricate, 4 didascalie nella
striscia, nessuno scroll orizzontale a 390 px, nessun errore in console; gli
altri tre ruoli invariati (4, 5 e 5 foto).

## Barra di navigazione nuova (tutte le pagine)

Sostituisce la vecchia barra su **tutte e 18 le pagine**, seguendo lo schema
proposto dal cliente: una riga in alto con il marchio e il nome a sinistra e il
menu principale a destra (Home / Chi Sono / Il Mio Lavoro / Contattami), e
sotto la riga del percorso.

**Tranne la home.** Lì il menu non c'è: il nome lo porta già l'intestazione
grande sopra i pannelli, e metterlo anche nella barra lo faceva comparire due
volte nella stessa schermata. I tre pannelli sono già la navigazione. La home
tiene quindi la barra di prima — logo e hamburger — riconoscibile da
`.site-nav--semplice`, e il `<body>` ha la classe `.pagina-home` che riporta
`--nav-height` a una riga sola (64px invece di 92), altrimenti sotto la barra
resterebbe una striscia vuota.

La voce della sezione corrente è sottolineata: `aria-current="page"` sul link,
assegnato per pagina — `index` → Home, `chi-sono` → Chi Sono, `contattami` →
Contattami, **tutto il resto** → Il Mio Lavoro.

### Dettagli che non si vedono ma contano

- `--nav-height` è passata da 64px a **92px**: la barra ha due righe e quella
  variabile è ciò che tiene il contenuto delle pagine sotto la barra fissa. Se
  si cambia l'altezza della barra, va aggiornata lì.
- **Il simbolo SC resta nella barra**, anche se nello schema del cliente non
  c'era: `js/splash.js` ci fa atterrare il logo alla fine dello splash della
  home (cerca `.site-nav .logo-sc img`). Toglierlo romperebbe quell'animazione.
  Se lo si vuole eliminare davvero, va prima cambiato il bersaglio del volo.
- **Il menu resta visibile fino a 560px**, non 768px. Nella prima stesura
  spariva già a 768px lasciando solo l'hamburger: su una finestra di computer
  anche di poco stretta il menu non c'era più, dando l'impressione che fosse
  solo sulla home. Ora fra 768 e 560px si stringe (voci più piccole, meno
  spazio fra loro) e sparisce il sottotitolo del marchio, che rubava
  larghezza; sotto i 560px, dove davvero non ci sta, resta l'hamburger con lo
  stesso overlay di sempre. Il padding verticale della barra va conservato
  anche lì, altrimenti nome e percorso si schiacciano sui bordi.
- La vecchia `.nav-contact` (il link Contattami isolato a destra) non è più
  usata da nessuna pagina: il menu la contiene.

## Bugfix: la pagina di riproduzione mostrava un video a caso

**Sintomo**: dalla galleria Sport, cliccando un video di calcio si apriva un
video di eventi.

**Causa**: `video-watch.html` faceva
`VIDEO_DATA.find((v) => v.id === id) || VIDEO_DATA[0]`. Se l'id non si trovava,
ripiegava **silenziosamente sul primo video dell'elenco** — che è un evento. La
navigazione sembrava rotta invece di segnalare il problema. Succede con un link
vecchio o, molto più spesso, con un `js/video-data.js` ancora in cache nel
browser: gli id dei video di calcio (15-17) non esistevano nella versione
precedente del dataset.

**Correzione**: niente più ripiego. Se l'id non esiste, la pagina dice "Video
non trovato" e offre il ritorno alla galleria della categoria, ricavata dal
parametro `cat`. Un dato sbagliato ora si vede, invece di mascherarsi da
contenuto plausibile.

## Bugfix

Tre problemi emersi testando il sito dopo l'inserimento delle foto reali,
corretti in questa sessione (verificati uno per uno in browser prima di
passare al successivo).

**1. Logo troppo grande/fuori scala in alcuni punti**
- *Causa*: `.logo-sc img`/`.splash-logo img` avevano solo `height` + `width:
  auto` — corretto in condizioni normali, ma senza un limite esplicito
  indipendente (`max-width`/`max-height`), qualunque regola che in futuro
  tocchi `height` (o un mismatch di cache tra HTML e CSS durante lo sviluppo)
  fa tornare l'immagine alla sua dimensione intrinseca (429×418 px), enorme
  rispetto allo spazio della nav (64px) — da cui l'effetto "sovrapposto ai
  pannelli sottostanti" nell'angolo in alto a sinistra.
- *Soluzione*: aggiunto `max-width`/`max-height` espliciti + `object-fit:
  contain` sia su `.logo-sc img` (nav e footer: 28px, `max-width: 40px`) sia
  su `.splash-logo img` (splash: `clamp(4rem,12vw,6rem)`, `max-width: 60vw`)
  — ora la dimensione è vincolata "in doppio" (dimensione dichiarata +
  tetto massimo) e non può mai crescere oltre lo spazio del vecchio
  monogramma testuale che sostituisce. Verificato che non ci fosse markup
  testuale "S C" residuo insieme al tag `<img>` in nessuna pagina (nessuno
  trovato — il markup era già pulito).

**2. Click su un pannello richiedeva refresh dopo un back/bfcache**
- *Causa*: `setupPanelsExit()` in `js/panels.js` usa un flag di chiusura
  `leaving` per evitare doppie navigazioni durante l'animazione di uscita,
  impostato a `true` al click ma **mai resettato**. Quando si torna a una
  pagina con il tasto "indietro" del browser e la pagina viene ripristinata
  dalla **bfcache** (back/forward cache: il motore congela l'intera pagina,
  JS incluso, invece di ricaricarla da zero), quella closure resta viva
  esattamente com'era al momento del freeze — se `leaving` era `true` quando
  si è navigato via, resta `true` per sempre, e ogni click successivo su
  qualunque pannello viene silenziosamente ignorato (`if (leaving) return;`)
  finché non si ricarica manualmente la pagina.
- *Soluzione*: `setupPanelsExit()` ora ritorna una funzione `reset()` che
  rimette `leaving = false`; `initVerticalPanels()` la richiama dentro il
  listener `pageshow` già esistente, insieme al resto della pulizia (già
  presente) dello stato "in uscita". Verificato **con un vero ripristino
  bfcache** (non la semplice navigazione "indietro" del browser, che in
  alcuni contesti automatizzati ricarica la pagina da zero invece di
  restituire l'istanza congelata): pagina A → click su un pannello → pagina
  B → `history.back()` → istanza JS di A confermata come la stessa
  (`pageshow` con `persisted: true`) → click su un pannello diverso →
  naviga correttamente, senza refresh.

**3. Le immagini dei pannelli scorrevano anche senza hover**
- *Causa*: lo scorrimento del filmstrip era legato a `.panel:hover
  .panel-filmstrip, .panel:focus-visible .panel-filmstrip` in CSS. Il
  problema non era un `setInterval` residuo (verificato: non ce n'era
  nessuno, l'unico meccanismo era già il CSS `:hover`/`:focus-visible`), ma
  proprio `:focus-visible`: cliccare un pannello (un `<a>`) spesso lo lascia
  focused anche dopo `preventDefault()` sul click (il focus avviene nella
  fase di "activation" del browser, prima che il gestore del click possa
  intervenire), quindi il filmstrip continuava a scorrere per il pannello
  appena cliccato anche senza hover — ed essendo lo stato del DOM ripristinato
  intatto dalla bfcache, uno stato "focused"/"in scorrimento" ereditato da
  prima poteva restare visibile anche tornando indietro col browser.
- *Soluzione*: il trigger non è più CSS `:hover`/`:focus-visible` ma una
  classe `.is-scrolling` sul filmstrip, aggiunta/rimossa esclusivamente da
  `panels.js` in risposta a `mouseenter`/`mouseleave` (+ `focus`/`blur` per
  l'accessibilità da tastiera, così non si perde la possibilità di attivarlo
  via Tab) — mai da un pseudo-classe CSS che può restare "vera" più a lungo
  del previsto. In più, il listener `pageshow` (bfcache) ora rimuove
  esplicitamente `.is-scrolling` da qualunque filmstrip, così anche un
  hover/focus "congelato" al momento del freeze non sopravvive al ripristino.
  Verificato: 0 filmstrip con `.is-scrolling` a riposo, esattamente 1 (quello
  hover-ato) durante l'hover, torna a 0 non appena il cursore esce.

**4. Ritratto "Chi Sono" tagliato in testa durante l'hover**
- *Causa*: `.panel-slide` usa `background-size: cover; background-position:
  center;` per adattare le foto al pannello. Le foto di `assets/foto/chi-sono/`
  sono ritratti verticali (persona intera), mentre il pannello in hover-expand
  diventa molto più largo che alto — con la posizione centrata, il ritaglio
  "cover" restava centrato sul busto/braccia incrociate e tagliava via la
  testa.
- *Soluzione*: aggiunta una regola più specifica `.panel[href="chi-sono.html"]
  .panel-slide { background-position: center top; }` che ancora l'inquadratura
  in alto (dove si trova il viso) invece che al centro verticale della foto,
  sacrificando la parte inferiore (gambe) invece della testa. Verificato su
  tutte e 4 le foto del pannello Chi Sono (`profilo.jpg` + `verona-1/2/3.jpg`):
  viso sempre visibile durante l'hover.
  *(Superato: la regola unica partiva dal presupposto che le 4 foto fossero tutte
  ritratti verticali, ma solo `profilo.jpg` lo è — le `verona-*` sono orizzontali.
  Ora ogni foto ha la propria inquadratura, vedi "Chi Sono: foto iniziale e
  inquadratura per foto".)*

## Decisioni prese

- **Font (Google Fonts)**: `Anton` per i titoli strutturali (display, condensed
  bold, anche per il nome in home, "Samuele" compreso), `Caveat` per il titolo
  corsivo di `chi-sono.html`, `Archivo` per il testo
  corrente. Cambiabili dalle variabili `--font-display`, `--font-script`,
  `--font-body` in `:root`.
- **Colori**: tema scuro. Variabili principali: `--color-bg` (#0e0e10),
  `--color-placeholder` (#232328), `--color-accent` (#c9a26b, oro caldo per
  hover/dettagli). Tutte in `:root` in `css/style.css`.
- **Logo reale** (`assets/logo-sc.png`, sostituisce il monogramma testuale "S C"
  in nav/splash/footer): il file originale (`immagini/PORTFOLIO/SC + LOGO/LOGO
  SC UFFICIALE.png`, 2084×2084) è quasi tutto trasparenza attorno al marchio
  vero e proprio, e il marchio è disegnato in nero pieno (`rgb(0,0,0)`) — su
  sfondo scuro sarebbe stato pressoché invisibile. Il file in `assets/` è stato
  ritagliato al bounding box del contenuto (con margine, via
  `Image.getbbox()`) e ricolorato: solo i pixel neri sono stati sostituiti col
  colore testo del sito (`#f2f2f0`), lasciando invariata la "c" grigia
  (`rgb(96,96,96)`, già leggibile su sfondo scuro, nella stessa famiglia di
  `--color-text-muted`). La cornice ad angoli aperti che prima disegnavamo via
  `::before`/`::after` su `.logo-sc` è già disegnata dentro il file, quindi
  quelle regole CSS sono state rimosse; `.logo-sc img` (nav/footer) è
  dimensionata via `height: 46px; width: auto;` **più** `max-width: 64px` /
  `max-height: 46px` + `object-fit: contain` come tetto esplicito di
  sicurezza (vedi bug #1 in "Bugfix": senza un limite indipendente da
  `height`, l'immagine poteva tornare alla sua dimensione intrinseca
  429×418px ed essere renderizzata enorme). Hover: solo un lieve
  `opacity: 0.8` (il colore non può più cambiare in hover come faceva il
  testo).
  - **Presentazione nello splash — riquadro + ritaglio luminoso + volo FLIP**
    (solo `index.html`, markup in `index.html`, logica in `js/splash.js`,
    stili in `css/style.css` sezione `/* === Splash screen === */`):
    sostituisce la precedente versione (logo "nudo" ingrandito con semplice
    fade) con una sequenza in tre tempi. Il logo vive dentro `.splash-stage`
    (168px di lato, 128px sotto i 768px — dimensione **fissa in px**, non
    fluida con `clamp()`/`vw`, perché i keyframe dei due punti di luce sotto
    sono in percentuale relativa a questo box e un ridimensionamento fluido
    a metà animazione li disallineerebbe dal riquadro), un quadrato
    `.splash-frame` con angoli smussati (`--splash-frame-radius: 18px`),
    sfondo `--color-surface` (leggermente più chiaro del `--color-bg` dello
    splash, altrimenti un quadrato nero su sfondo nero non si vedrebbe) e
    bordo/ombra sottili.
    1. **Ritaglio luminoso** (~1.2s, solo CSS, nessun JS): il riquadro parte
       mascherato da un `clip-path: inset(0 0 100% 0 round …)` (non un
       semplice `opacity: 0` — deve sembrare buio da cui il logo emerge) e
       si rivela dall'alto verso il basso (`@keyframes splash-frame-reveal`,
       l'inset dal basso passa da 100% a 0%) mentre due `.splash-dot` (piccoli
       cerchi con `box-shadow` diffuso, quindi "luminosi") percorrono il
       perimetro del riquadro partendo insieme dal centro del lato superiore
       e muovendosi in direzioni opposte (`@keyframes splash-dot-cw` /
       `splash-dot-ccw`, coordinate `left`/`top` in **percentuale** — così
       restano corrette a qualunque dimensione del box, incluso dopo un
       resize), fino a incontrarsi al centro del lato inferiore (dove
       svaniscono, `opacity` a 0 nell'ultimo tratto del keyframe). Il
       riquadro e i punti condividono la stessa durata/easing per restare
       percepiti come sincronizzati, anche se la geometria del "sipario"
       (una fascia orizzontale che cresce dall'alto) è un'approssimazione
       pulita del percorso reale dei due punti lungo un perimetro rettangolare
       (angoli smussati inclusi), non un `clip-path` poligonale che ne segue
       il tracciato esatto — scelta deliberata per restare implementabile con
       poche regole CSS mantenendo il risultato visivo voluto.
    2. **Pausa**: il riquadro resta fermo e visibile per il resto di
       `DURATION_MS` (3s totali fra ritaglio e pausa).
    3. **Volo verso la nav** (tecnica FLIP, in `js/splash.js`): allo scadere
       di `DURATION_MS`, si misurano con `getBoundingClientRect()` — calcolato
       **al momento dell'animazione, non in anticipo** — sia il logo dentro
       lo splash sia quello reale nella nav (già nel DOM, solo coperto dallo
       splash); si clona l'`<img>` dello splash in un elemento
       `position: fixed` (classe `.logo-fly`, z-index sopra lo splash),
       dimensionato con `width`/`height` fissi pari al rettangolo di partenza
       e `transform-origin: top left`; si nasconde l'originale
       (`visibility: hidden`, niente doppia immagine) e si aggiunge al
       riquadro la classe `.splash-frame.is-dismissing` (sfondo/bordo/ombra
       verso `transparent`, cornice che sparisce mentre il logo vola). Al
       frame successivo il `transform` del clone passa da
       `translate(fromRect.left, fromRect.top)` a
       `translate(toRect.left, toRect.top) scale(toRect.width/fromRect.width,
       toRect.height/fromRect.height)` — **mai** animando `top`/`left`/
       `width`/`height` direttamente (restano fissi, solo il `transform`
       cambia, per stare sul compositor) — con `transition: transform 0.8s
       cubic-bezier(0.65,0,0.35,1)`. Il clone viene rimosso a transizione
       conclusa, mentre l'intero overlay sfuma in parallelo (`.is-hidden`,
       comportamento preesistente): alla fine resta solo il logo nudo della
       nav, senza cornice residua.
    Con `prefers-reduced-motion: reduce`: il riquadro appare già completo
    (`.splash-frame { animation: none; clip-path: none; }` nella media query
    dedicata) e i due punti restano nascosti del tutto (`display: none`,
    non semplicemente "veloci"); in JS il volo non parte affatto
    (`flyLogoToNav()` non viene chiamata), quindi lo splash si limita al
    fade-out esistente. Tutte le costanti di durata (`DURATION_MS`,
    `FADE_MS`, `FLY_MS` in `js/splash.js`) devono restare allineate alle
    rispettive `transition`/`animation` CSS.
- **Componente pannelli verticali**: markup minimo in HTML
  (`<a class="panel" data-title>` dentro `.panels`), le slide di sfondo sono
  **generate da JS** (`initVerticalPanels()` in `js/panels.js`) per non
  duplicare markup. Hover-expand via CSS (`flex-grow: 1.6` con transizione).
  - **Crossfade solo in hover** (sostituisce il precedente scorrimento a
    filmstrip): `panels.js` genera una `.panel-slides` con dentro N
    `.panel-slide` sovrapposte (`position: absolute; inset: 0`, non più una
    riga flex — niente più sequenza duplicata, non serve per un crossfade).
    Da fermo si vede solo la prima slide (classe `.is-active`, `opacity: 1`),
    nessuna transizione. Il cambio slide parte/si ferma esclusivamente in
    risposta a `mouseenter`/`mouseleave` (+ `focus`/`blur` per
    l'accessibilità da tastiera) gestiti in JS — **non** CSS `:hover`/
    `:focus-visible` diretto sull'animazione (vedi bug #3 in "Bugfix": quei
    pseudo-stati possono restare "veri" più a lungo del previsto, es. un
    pannello che resta focused dopo un click, o lo stato ereditato dalla
    bfcache). Su mouseenter/focus parte un `setInterval` (`crossfadeInterval`,
    default 1.8s) che ogni tick toglie `.is-active` dalla slide corrente e la
    aggiunge alla successiva; il crossfade vero e proprio è CSS
    (`.panel-slide { transition: opacity 0.7s ease-in-out; }`). Su
    mouseleave/blur l'interval viene distrutto (`clearInterval` +
    rimosso da una `Map` pannello→id) e la dissolvenza si ferma **sulla slide
    corrente**, senza tornare alla prima. Con `prefers-reduced-motion: reduce`
    `panels.js` non aggiunge nemmeno i listener mouseenter/mouseleave/focus/blur
    (nessun interval può partire). Il listener `pageshow` (bfcache) svuota la
    `Map` chiamando `clearInterval` su ogni id rimasto: se il crossfade era
    attivo quando si è navigato via, l'interval resterebbe agganciato in
    memoria dalla bfcache e continuerebbe a cambiare slide anche senza hover.
  - **Meccanismo `panel--static`** (oggi non usato da nessun pannello):
    `panels.js` riconosce la classe `panel--static`
    (`panel.classList.contains('panel--static')`) e genera per quel pannello una
    sola `.panel-slide`, senza aggiungere i listener
    mouseenter/mouseleave/focus/blur — quindi nessun crossfade può partire, in
    nessuna circostanza; resta solo l'hover-expand comune a tutti i pannelli.
    Serviva per il pannello "Contattami" finché non aveva foto reali; ora che ne
    ha tre in crossfade la classe è stata rimossa, ma il meccanismo resta
    disponibile per qualsiasi pannello debba restare fermo.
  - **Meccanismo `panel--scroll`** (usato da "Il Mio Lavoro" in `index.html`):
    al posto delle slide `panels.js` costruisce un collage delle foto di
    `data-images` che scorre da solo (`buildMontage()`), senza crossfade e senza
    listener di hover. Dettagli in "Social reali, pannelli smussati, collage a
    scorrimento".
  - **Per usare foto reali nei pannelli**: aggiungere al pannello
    `data-images="assets/foto/categoria/a.jpg,assets/foto/categoria/b.jpg"` —
    il JS le usa come background al posto dei placeholder. Nessun'altra
    modifica necessaria. Già fatto per la maggior parte dei pannelli, vedi
    "Immagini reali inserite" per l'elenco completo e per la pipeline di
    ottimizzazione da seguire con le foto nuove.
- **Galleria**: masonry con CSS `columns` (niente JS per il layout): 3 colonne,
  2 sotto i 900px e **mai una sola** (vedi "Mosaico anche su telefono"). Le
  proporzioni dei placeholder variano tramite classi `ph--tall`, `ph--wide`,
  `ph--square`, `ph--panorama` per simulare il ritmo masonry.
- **Lightbox**: markup iniettato da `js/main.js`; prev/next, ESC, frecce
  tastiera, click sullo sfondo per chiudere. Se un `.masonry-item` contiene un
  `<img>`, il lightbox mostra l'immagine (supporta `data-full` per la versione
  ad alta risoluzione); altrimenti replica il placeholder.
- **Menu mobile**: overlay a schermo intero iniettato da `js/main.js` (per non
  duplicare il markup in tutte le pagine), aperto dall'hamburger presente in ogni nav.
  Con 14 voci (categorie di Foto e di Video annidate) può essere più alto dello
  schermo: l'overlay scorre e il centraggio è fatto con i margini automatici di
  prima e ultima voce, non con `justify-content: center` (che taglierebbe la
  parte alta senza poterci arrivare). Con il menu aperto `<body>` ha
  `menu-open` e la nav sale sopra l'overlay, così la X chiude il menu (vedi
  "Problemi trovati e risolti").
- **Breadcrumb**: nella nav fissa di ogni pagina interna, con link ai livelli
  superiori (es. "Lavoro / Foto / Celebrazioni / Matrimoni"; vedi "Sitemap").
  Se non sta (su telefono), `initBreadcrumb()` in `js/main.js` raccoglie i
  livelli più esterni in un "…" cliccabile, dando priorità al nome intero della
  pagina corrente; se nemmeno così basta, la voce corrente si accorcia con i
  puntini (`text-overflow: ellipsis`). Vedi "Problemi trovati e risolti".
- **Pagine galleria generate da template**: le 9 pagine foglia condividono la
  stessa struttura (cambiano titolo, breadcrumb, descrizione e numero di
  placeholder). Se serve modificarle tutte, conviene farlo con un
  trova-e-sostituisci coerente o rigenerarle.
- **Splash screen (solo home)**: all'apertura di `index.html` compare per 3 s
  (totali fra ritaglio luminoso e pausa) un overlay a schermo pieno
  (`.splash`, markup direttamente in `index.html`) col riquadro/logo descritto
  nella voce **Logo reale** più sopra (ritaglio luminoso → pausa → volo FLIP
  verso la nav). La logica è in `js/splash.js` (incluso solo in `index.html`):
  blocca lo scroll di html/body, allo scadere di `DURATION_MS` avvia il volo
  FLIP e aggiunge `.is-hidden` (fade-out CSS 0.7 s su opacity) e a transizione
  finita rimuove l'overlay dal DOM e sblocca lo scroll (con fallback a
  timeout se `transitionend` non scatta). Gli stili sono in `css/style.css`,
  sezione `/* === Splash screen === */`. Si ripete a ogni caricamento della
  home (scelta voluta, nessun sessionStorage). Durata/fade/volo regolabili
  con le costanti `DURATION_MS`, `FADE_MS` e `FLY_MS` in `js/splash.js` (devono
  corrispondere alle rispettive `transition`/`animation` CSS).
- **Transizione tra pagine a pannelli**: gestita da `initVerticalPanels()` in
  `js/panels.js`, quindi attiva automaticamente su tutte le pagine a pannelli
  (index, lavoro, foto, celebrazioni, video — eventi e sport sono diventate gallerie). Stili nella sezione
  `/* === Transizioni pannelli === */` di `css/style.css`. Due metà:
  - **Uscita**: al click su un pannello il JS fa `preventDefault()`, crea un
    clone visivo (`.panel-expander`, `position: fixed` sul rettangolo del
    pannello, stesso sfondo della slide attiva e stesso titolo) che si espande
    a tutto schermo con transizione CSS (~0.55 s, cubic-bezier 0.65,0,0.35,1)
    mentre il resto sfuma (classe `is-leaving` sul body); a fine espansione
    naviga davvero (`window.location.href`). Il colore di sfondo del pannello
    viene salvato in `sessionStorage` (chiave `sc-panel-bg`).
  - **Ingresso**: a ogni caricamento di una pagina a pannelli, i pannelli
    partono chiusi (`.panel--closed`, `transform: scaleX(0)`; `scaleY` su
    mobile dove sono impilati) dietro una cover a schermo pieno
    (`.panels-cover`) che usa il colore salvato in `sessionStorage` (o il
    colore di sfondo standard), poi si aprono in sequenza con stagger di 70 ms
    (~0.5 s a pannello). Sulla home lo split parte in sincrono col fade-out
    dello splash (evento `sc:splash-hiding` emesso da `js/splash.js`).
  - Cmd/Ctrl-click e click col tasto centrale mantengono il comportamento
    nativo (nuova scheda); il ritorno con back/forward cache viene ripulito e
    rigioca lo split (`pageshow` con `persisted`). Con
    `prefers-reduced-motion: reduce` entrambe le metà sono disattivate e la
    navigazione è immediata. Le pagine galleria (foglie) non hanno animazione
    d'ingresso: ricevono la normale navigazione dopo l'espansione del pannello
    genitore.
- **Sezioni Streaming e Video**: `streaming.html` è un mosaico a colonne di
  card (`.video-grid` / `.video-card`), con riquadro 9:16 o 16:9 secondo il
  campo `verticale` e titolo/canale/durata sotto (vedi "Mosaico anche su
  telefono, per foto e video"). **Video** invece è organizzato come Foto:
  `video.html` a pannelli e tre gallerie masonry (`.masonry--video` /
  `.video-tile`), vedi "Video: da griglia con filtri a pannelli di categoria".
  - **Dataset condiviso**: `js/video-data.js` espone due array globali,
    `STREAM_DATA` e `VIDEO_DATA` (oggetti `{ id, titolo, categoria, canale,
    durata, descrizione }`, `categoria` solo sui video). Le quattro pagine lo
    includono e leggono solo da lì — **quando arriveranno i contenuti reali,
    basta sostituire questi due array** (e collegare l'url/embed del player al
    posto del placeholder), nessun'altra modifica a HTML necessaria.
  - **Griglia** (`streaming.html`): generata da uno script inline che mappa il
    dataset in card `<a class="video-card" href="streaming-watch.html?v=ID">`.
  - **Gallerie video** (`video-eventi/matrimoni/sport.html`): generate da
    `initVideoGallery()` in `js/main.js`, che filtra `VIDEO_DATA` per il
    `data-video-categoria` del contenitore.
  - ~~**Filtro categoria** con chip `.chip` in `video.html`~~ — **rimosso**: su
    richiesta del cliente la separazione per categoria ora la fanno i pannelli
    di `video.html`. CSS `.filter-chips`, `.chip` e `.video-card.is-filtered-out`
    eliminato.
  - **Pagine di riproduzione** (`streaming-watch.html`/`video-watch.html`):
    layout a due colonne `.watch-layout` (player + info a sinistra, correlati
    `.watch-related-list` a destra; a una colonna sotto i 900px). Leggono
    `v` (e `cat`) dalla query string con `URLSearchParams`, cercano il record
    corrispondente nel dataset e popolano titolo/meta/descrizione/breadcrumb
    via JS; i correlati sono le altre voci del dataset (in `video-watch.html`
    prima quelle della stessa categoria, poi le altre), max 8. Il player
    (`.watch-player`) è un placeholder cliccabile senza azione reale, marcato
    con `<!-- TODO: sostituire con player video reale -->`.
  - Il pannello "Streaming" su `lavoro.html` porta un badge
    `.panel-note` ("Contenuti in arrivo"): la pagina è già funzionante, manca
    solo il contenuto video reale.
- **Classi CSS principali**: `.panels`/`.panel`/`.panel-title`/`.panel-slides`/
  `.panel-slide`, `.panel-montage` (collage a scorrimento), `.social-links`/`.social-link`, `.masonry`/`.masonry-item`,
  `.masonry--video`/`.video-tile` (gallerie video), `.video-grid`/`.video-card`, `.watch-layout`, `.ph` (placeholder foto generico), `.site-nav`,
  `.lightbox`, `.mobile-menu`, `.btn`.

## Placeholder ancora da sostituire

**Foto mancanti** (nessun file disponibile in `immagini/`, vedi "Immagini reali
inserite" — quando arriveranno, seguire la stessa pipeline di ottimizzazione
descritta lì prima di collegarle):
- Foto di Brand e Gala: non esistono più pannelli/gallerie dedicati (Eventi è
  una galleria unica), quindi quando arriveranno andranno semplicemente aggiunte
  alla masonry di `eventi.html`
- Foto di calcio e pallavolo: non esistono più pannelli/gallerie dedicati (Sport
  è una galleria unica), quindi quando arriveranno andranno semplicemente
  aggiunte alla masonry di `sport.html`

**Streaming** (sostituire l'array `STREAM_DATA` in `js/video-data.js`):
- 10 voci placeholder per `streaming.html`/`streaming-watch.html`; la cartella
  sorgente `immagini/PORTFOLIO/STREAMING/` è ancora vuota

> *Nota*: `VIDEO_DATA` **non** è più un placeholder — contiene i 22 video reali
> con `src` e `poster`. Vedi "Video reali: 22 file inseriti".

**Altri**: nessuno. I contatti sono tutti reali — email
`sc.samuelecasabianca@gmail.com` (in `contattami.html` e nel `mailto:` di
`initContactForm`), Instagram `https://www.instagram.com/sc.fotoevideo/?hl=it`
e LinkedIn `https://www.linkedin.com/in/samuele-casabianca-0387b7237/`, anche
nella riga social delle pagine a pannelli.

## Prossimi passi

0. **Video rugby su Vimeo**: le voci 7, 9, 10, 12, 13 sono visibili ma non si
   riproducono (bloccate su YouTube), le nuove 18-22 sono nascoste; il 15
   novembre erano tutte private su Vimeo. Chiedere a Samuele di renderle
   pubbliche, poi seguire "Quando Samuele rende pubblici i video su Vimeo" in
   "Video di novembre".
1. Ricevere le foto mancanti (Brand, Gala, Calcio, Pallavolo) e inserirle con la
   stessa pipeline usata per le altre categorie (vedi "Immagini reali inserite").
2. ~~Pubblicare i video~~ — fatto: tutti e 13 su YouTube. Per aggiungerne
   altri basta una riga nel dataset con il campo `youtube`. Streaming resta
   l'unica sezione senza contenuti. Streaming: ricevere i
   contenuti e sostituire `STREAM_DATA`.
3. ~~Email e social reali~~ — fatto.
4. Rifiniture su testi bio e descrizioni categorie (ora testi provvisori).
5. ~~Favicon~~ — fatta, vedi "Favicon". Resta da valutare una versione semplificata
   per il 16px (vedi lì) e l'immagine Open Graph per la condivisione.
6. Deploy (hosting statico: GitHub Pages, Netlify, ecc.) — fuori scope attuale.
