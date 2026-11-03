/* ==========================================================================
   video-data.js — dataset condiviso dalle pagine Streaming e Video
   (streaming.html, streaming-watch.html, le gallerie video-eventi.html,
   video-matrimoni.html, video-sport.html e video-watch.html).

   Le pagine leggono solo questi array: per aggiungere o togliere un
   contenuto non serve nessun'altra modifica a HTML o JS (un video nuovo
   compare da solo nella galleria della sua categoria).

   Campi di ogni voce:
     id           numero univoco (dentro il proprio array), usato in ?v=ID
     titolo       titolo leggibile mostrato nella griglia e nel player
     categoria    solo VIDEO_DATA: 'eventi' | 'matrimoni' | 'sport'
                  (deve essere una chiave di VIDEO_CATEGORIE, in fondo al file)
     canale       etichetta mostrata nei meta
     durata       'M:SS', letta dall'atomo mvhd del file MP4
     verticale    true se il file è girato in verticale (9:16): il player e la
                  miniatura si adattano invece di deformare l'immagine
     gruppo       facoltativo: sotto-categoria mostrata come titoletto dentro
                  la galleria (Aziendali/Pubblici per gli eventi,
                  Rugby/Calcio per lo sport). Le voci senza `gruppo` si
                  elencano prima, senza intestazione
     canale       chi pubblica il video. NON e' sempre Samuele: i video di
                  calcio sono sul canale ufficiale di AC Milan
     youtube      id del video su YouTube: il player usa l'embed. OGGI TUTTE LE
                  VOCI USANO QUESTO CAMPO, quindi la sezione video funziona
                  per intero anche sul sito pubblicato
     durata       'M:SS'. Facoltativo: YouTube non espone la durata degli
                  Short, e dove manca il riquadro semplicemente non la mostra
     src          percorso di un file video locale, alternativa a `youtube`.
                  Nessuna voce lo usa più, ma il player lo supporta ancora; se
                  mancano sia `youtube` sia `src` si vede il placeholder
     poster       fotogramma di copertina; se manca, si vede il placeholder
     descrizione  testo sotto al player

   STREAM_DATA è ancora un placeholder: la cartella sorgente
   `immagini/PORTFOLIO/STREAMING/` è vuota, non è arrivato nessun file di
   streaming. Le voci qui sotto non hanno `src` né `poster`, quindi
   streaming.html e streaming-watch.html continuano a mostrare i segnaposto.
   Quando arriveranno i file, basterà aggiungere `src` e `poster` a ogni voce
   (stessa forma di VIDEO_DATA) perché il player reale compaia da solo.
   ========================================================================== */

/* STREAM_DATA — PROTOTIPO, contenuti ancora da ricevere.

   `immagini/PORTFOLIO/STREAMING/` è tuttora vuota: queste voci sono segnaposto
   che servono solo a far vedere come si comporta la pagina. Ogni voce ha:
     tipo     'foto' | 'video' — decide se il riquadro mostra l'indicatore di
              riproduzione e la durata
     opzione  '1' | '2' | '3' — a cosa risponde il menu di selezione in cima
              alla pagina. Le etichette sono provvisorie: i nomi veri delle
              categorie li decideranno Carlo e Samuele guardando la pagina
     forma    'alto' | 'largo' | 'quadrato' — solo per il prototipo, dà al
              mosaico proporzioni varie come se i contenuti fossero reali.
              Con i file veri la forma verrà dal contenuto, come nelle altre
              gallerie
   Quando arriveranno i contenuti: sostituire queste voci con quelle reali
   (aggiungendo `poster` e, per i video, `youtube`) e togliere `forma`. */
const STREAM_FILTRI = [
  { valore: 'tutto', etichetta: 'Tutto' },
  { valore: '1', etichetta: 'Opzione 1' },
  { valore: '2', etichetta: 'Opzione 2' },
  { valore: '3', etichetta: 'Opzione 3' },
];

const STREAM_DATA = [
  { id: 1,  titolo: 'Contenuto 1',  tipo: 'video', opzione: '1', forma: 'largo',    durata: '2:14' },
  { id: 2,  titolo: 'Contenuto 2',  tipo: 'foto',  opzione: '1', forma: 'alto' },
  { id: 3,  titolo: 'Contenuto 3',  tipo: 'foto',  opzione: '2', forma: 'quadrato' },
  { id: 4,  titolo: 'Contenuto 4',  tipo: 'video', opzione: '2', forma: 'alto',     durata: '0:48' },
  { id: 5,  titolo: 'Contenuto 5',  tipo: 'foto',  opzione: '3', forma: 'largo' },
  { id: 6,  titolo: 'Contenuto 6',  tipo: 'video', opzione: '1', forma: 'alto',     durata: '1:02' },
  { id: 7,  titolo: 'Contenuto 7',  tipo: 'foto',  opzione: '2', forma: 'alto' },
  { id: 8,  titolo: 'Contenuto 8',  tipo: 'video', opzione: '3', forma: 'largo',    durata: '3:27' },
  { id: 9,  titolo: 'Contenuto 9',  tipo: 'foto',  opzione: '1', forma: 'quadrato' },
  { id: 10, titolo: 'Contenuto 10', tipo: 'video', opzione: '2', forma: 'largo',    durata: '1:35' },
  { id: 11, titolo: 'Contenuto 11', tipo: 'foto',  opzione: '3', forma: 'alto' },
  { id: 12, titolo: 'Contenuto 12', tipo: 'video', opzione: '3', forma: 'alto',     durata: '0:52' },
  { id: 13, titolo: 'Contenuto 13', tipo: 'foto',  opzione: '2', forma: 'largo' },
  { id: 14, titolo: 'Contenuto 14', tipo: 'foto',  opzione: '1', forma: 'largo' },
];

/* Video reali, da `immagini/PORTFOLIO/VIDEO/<CATEGORIA>/` (vedi PROGRESS.md):
   la categoria di ogni video viene dalla sottocartella in cui si trovava. */
const VIDEO_DATA = [
  // ---- Eventi / Aziendali ----
  { id: 1, titolo: 'Festa 50 Anni Miar', categoria: 'eventi', gruppo: 'Aziendali', canale: 'Samuele Casabianca', durata: '2:04', verticale: false, youtube: '--_EgvYigjA', poster: 'assets/video/poster/festa-50-anni-miar.jpg', descrizione: 'Video di evento realizzato da Samuele Casabianca.' },
  { id: 2, titolo: 'Video Emozionale — Miar', categoria: 'eventi', gruppo: 'Aziendali', canale: 'Samuele Casabianca', durata: '1:42', verticale: false, youtube: 'gMEN3C5hZ-M', poster: 'assets/video/poster/video-emozionale.jpg', descrizione: 'Video di evento realizzato da Samuele Casabianca.' },
  { id: 3, titolo: 'Samec Cremona', categoria: 'eventi', gruppo: 'Aziendali', canale: 'Samuele Casabianca', verticale: false, youtube: 'K96zFyIWVV8', poster: 'https://i.ytimg.com/vi/K96zFyIWVV8/hqdefault.jpg', descrizione: 'Video di evento realizzato da Samuele Casabianca.' },
  { id: 4, titolo: 'Samec x SRT Cuneo', categoria: 'eventi', gruppo: 'Aziendali', canale: 'Samuele Casabianca', verticale: false, youtube: '4KUC6pT8ID0', poster: 'https://i.ytimg.com/vi/4KUC6pT8ID0/hqdefault.jpg', descrizione: 'Video di evento realizzato da Samuele Casabianca.' },

  // ---- Eventi / Pubblici ----
  { id: 5, titolo: 'Mura Festival — Lidia Cao', categoria: 'eventi', gruppo: 'Pubblici', canale: 'Samuele Casabianca', verticale: true, youtube: 'PhGkrl7YK8E', poster: 'https://i.ytimg.com/vi/PhGkrl7YK8E/hqdefault.jpg', descrizione: 'Video di evento realizzato da Samuele Casabianca.' },
  { id: 14, titolo: 'Mura Festival — Recap', categoria: 'eventi', gruppo: 'Pubblici', canale: 'Samuele Casabianca', verticale: false, youtube: 'LNJjocx08tE', poster: 'https://i.ytimg.com/vi/LNJjocx08tE/hqdefault.jpg', descrizione: 'Video di evento realizzato da Samuele Casabianca.' },

  // ---- Matrimoni ----
  { id: 6, titolo: 'Matrimonio Claudia & Ivan — 14 settembre 2024', categoria: 'matrimoni', canale: 'Samuele Casabianca', durata: '4:58', verticale: false, youtube: 'EWtwaJ0knOQ', poster: 'assets/video/poster/matrimonio-claudia-ivan-14-09-2024.jpg', descrizione: 'Video di matrimonio realizzato da Samuele Casabianca.' },

  // ---- Sport / Rugby (tutti Short verticali) ----
  { id: 7, titolo: 'AU – Piacenza — 13 ottobre 2024', categoria: 'sport', gruppo: 'Rugby', canale: 'Samuele Casabianca', durata: '1:31', verticale: true, youtube: '-2qaXyOJheM', poster: 'assets/video/poster/au-piacenza-13-10-2024.jpg', descrizione: 'Video sportivo realizzato da Samuele Casabianca.' },
  { id: 8, titolo: 'AU – CUS — 30 marzo', categoria: 'sport', gruppo: 'Rugby', canale: 'Samuele Casabianca', durata: '1:38', verticale: true, youtube: 'j4ac9Vh25Q0', poster: 'assets/video/poster/au-cus-30-marzo.jpg', descrizione: 'Video sportivo realizzato da Samuele Casabianca.' },
  { id: 9, titolo: 'AU – Lecco', categoria: 'sport', gruppo: 'Rugby', canale: 'Samuele Casabianca', durata: '1:45', verticale: true, youtube: 'mAFzy_zPfL8', poster: 'assets/video/poster/au-lecco.jpg', descrizione: 'Video sportivo realizzato da Samuele Casabianca.' },
  { id: 10, titolo: 'CUS – AU — 8 dicembre 2024', categoria: 'sport', gruppo: 'Rugby', canale: 'Samuele Casabianca', durata: '1:31', verticale: true, youtube: 'BF8hiFUey-Y', poster: 'assets/video/poster/cus-vs-au-08-12-2024.jpg', descrizione: 'Video sportivo realizzato da Samuele Casabianca.' },
  { id: 11, titolo: 'AU – Settimo Torinese', categoria: 'sport', gruppo: 'Rugby', canale: 'Samuele Casabianca', durata: '1:30', verticale: true, youtube: '19W51NMPBBY', poster: 'assets/video/poster/au-settimo-torinese.jpg', descrizione: 'Video sportivo realizzato da Samuele Casabianca.' },
  { id: 12, titolo: 'Education and Sport 2026 — Day 1', categoria: 'sport', gruppo: 'Rugby', canale: 'Samuele Casabianca', durata: '1:31', verticale: true, youtube: 'NkFm30vPViY', poster: 'assets/video/poster/day-1.jpg', descrizione: 'Video sportivo realizzato da Samuele Casabianca.' },
  { id: 13, titolo: 'Education and Sport 2026 — Day 2', categoria: 'sport', gruppo: 'Rugby', canale: 'Samuele Casabianca', durata: '1:28', verticale: true, youtube: 'NTZT6TC8wmw', poster: 'assets/video/poster/day-2.jpg', descrizione: 'Video sportivo realizzato da Samuele Casabianca.' },

  // ---- Sport / Calcio ----
  // ATTENZIONE: questi tre sono sul canale UFFICIALE di AC Milan, non su quello
  // di Samuele. Il campo `canale` lo dice, e la descrizione NON deve attribuirgli
  // la paternità del montaggio: lui ha partecipato alle riprese.
  // DA COMPLETARE: il ruolo esatto (operatore di che cosa) è ancora da
  // confermare con Samuele — vedi il segnaposto nelle descrizioni.
  { id: 15, titolo: 'Milan – Hellas Verona 3-0 — Serie A 2025/26', categoria: 'sport', gruppo: 'Calcio', canale: 'AC Milan', verticale: false, youtube: 'eAhf8ztRmtw', poster: 'https://i.ytimg.com/vi/eAhf8ztRmtw/hqdefault.jpg', descrizione: 'Ripresa per AC Milan. RUOLO DA CONFERMARE.' },
  { id: 16, titolo: 'Rabiot Cam — il primo allenamento di Adrien', categoria: 'sport', gruppo: 'Calcio', canale: 'AC Milan', verticale: false, youtube: 'QkCuB5cYAcI', poster: 'https://i.ytimg.com/vi/QkCuB5cYAcI/hqdefault.jpg', descrizione: 'Ripresa per AC Milan. RUOLO DA CONFERMARE.' },
  { id: 17, titolo: 'Atalanta – Milan 1-1 — Serie A 2025/26', categoria: 'sport', gruppo: 'Calcio', canale: 'AC Milan', verticale: false, youtube: 'oIN7drG86Oo', poster: 'https://i.ytimg.com/vi/oIN7drG86Oo/hqdefault.jpg', descrizione: 'Ripresa per AC Milan. RUOLO DA CONFERMARE.' },
];

/* Categorie di VIDEO_DATA: nome mostrato e pagina galleria della categoria
   (usati dal breadcrumb di video-watch.html). Una categoria nuova richiede
   la sua voce qui, una pagina galleria con data-video-categoria uguale alla
   chiave e un pannello in video.html. */
const VIDEO_CATEGORIE = {
  eventi: { nome: 'Eventi', pagina: 'video-eventi.html' },
  matrimoni: { nome: 'Matrimoni', pagina: 'video-matrimoni.html' },
  sport: { nome: 'Sport', pagina: 'video-sport.html' },
};
