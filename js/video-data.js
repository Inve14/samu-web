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
     youtube      id del video su YouTube: il player usa l'embed (se la voce
                  non ha anche `vimeo`, che ha la precedenza)
     vimeo        id numerico del video su Vimeo: il player incorpora
                  https://player.vimeo.com/video/<id>. Ha la precedenza su
                  `youtube`, che può restare nella voce come riferimento.
                  ATTENZIONE: funziona solo se il video su Vimeo è pubblico
                  (o incorporabile); se è privato l'embed chiede il login
     nascosto     true: la voce resta nel dataset ma il sito la ignora. Non
                  compare nelle gallerie, nei video correlati né nei
                  conteggi, e il suo indirizzo diretto (video-watch.html?v=ID)
                  dà "Video non trovato" come un id inesistente. Serve per
                  preparare una voce prima che il video sia pubblicabile:
                  per mostrarla basta togliere il campo
     durata       'M:SS'. Facoltativo: YouTube non espone la durata degli
                  Short, e dove manca il riquadro semplicemente non la mostra
     src          percorso di un file video locale. Nessuna voce lo usa più,
                  ma il player lo supporta ancora; se mancano `vimeo`,
                  `youtube` e `src` si vede il placeholder
     poster       fotogramma di copertina; se manca, si vede il placeholder
     descrizione  testo sotto al player

   STREAM_DATA non è un elenco di video ma dei quattro ruoli della pagina
   Streaming (Regia, Operatore Video, Operatore vMix, Operatore PTZ), con
   testi, esempi e foto reali in assets/foto/streaming/<slug>/: i suoi campi
   sono descritti nel commento subito sopra l'array. Restano da far
   correggere a Samuele solo le due descrizioni segnate `bozza: true`.
   ========================================================================== */

/* STREAM_DATA — i ruoli della sezione Streaming.

   Diversa dalle altre sezioni: non è un elenco di contenuti ma di *competenze*,
   ognuna con una descrizione, qualche esempio di produzione e alcune foto di
   lavorazione. Struttura e testi vengono dal documento del cliente; la pagina
   streaming.html li impagina con js/streaming.js (una fascia a tutto schermo
   per ruolo, la prima foto come sfondo e le altre in una striscia sotto).

   Campi:
     slug         usato per la cartella delle foto in assets/foto/streaming/
     titolo       nome del ruolo
     descrizione  testo lungo. ATTENZIONE: per Regia e Operatore VMIX nel
                  documento era vuota — quelle due sono BOZZE scritte partendo
                  dagli esempi, da far correggere a Samuele
     esempi       produzioni REALI citate nel documento del cliente (nomi di
                  programmi, eventi, clienti), mostrate come elenco
     competenze   facoltativo: cosa sa fare nel ruolo (attrezzature, tipi di
                  produzione). Sono le voci generiche che stavano in `esempi`
                  prese dallo schema grafico; le pagine le mostrano a parte,
                  con la loro etichetta, per non confonderle con i nomi veri
     breve        nome corto del ruolo, per indici stretti (es. su telefono)
     foto         [{file, alt, didascalia}] in assets/foto/streaming/<slug>/;
                  la didascalia compare sotto la foto, come nello schema.
                  `verticale: true` sulle foto in verticale; `fuoco` è il
                  punto da tenere nell'inquadratura quando la foto viene
                  ritagliata (valore di object-position, es. '65% 50%')   */
/* Frase di apertura della pagina Streaming, sotto il titolo, letta da
   js/streaming.js: così tutti i testi della pagina stanno nel dataset. */
const STREAM_INTRO = 'Produzioni live: regia, riprese multicamera e invio del segnale, dall\'evento aziendale allo sport.';

const STREAM_DATA = [
  {
    slug: 'regia',
    titolo: 'Regia',
    breve: 'Regia',
    bozza: true,
    descrizione: 'Direzione della produzione live: scelta delle inquadrature in tempo reale, coordinamento degli operatori e gestione del mix video che va in onda.',
    esempi: ['Engage', 'Webboh Awards', 'ODCEC Milano', 'Pallavolo Serie A maschile e femminile'],
    foto: [
      { file: '20261006-094414.jpg', fuoco: '55% 40%', alt: 'Postazione di regia con parete di monitor e mixer video', didascalia: 'Regia multicamera' },
      { file: '20260908-182132.jpg', fuoco: '45% 45%', alt: 'Regia mobile durante una produzione live', didascalia: 'Regia mobile' },
      { file: '20260929-113901.jpg', fuoco: '45% 45%', alt: 'Monitor di regia con i segnali delle diverse camere', didascalia: 'Monitor di regia' },
      { file: '20251026-163952.jpg', fuoco: '50% 35%', alt: 'Regia di una partita di pallavolo con le inquadrature multicamera', didascalia: 'Pallavolo Serie A' },
    ],
  },
  {
    slug: 'operatore-video',
    titolo: 'Operatore Video',
    breve: 'Video',
    bozza: false,
    descrizione: 'Riprese multicamera e gestione di camere broadcast per eventi live, produzioni in studio e broadcast TV. Operatività con camere spallate, da studio e cinematografiche, garantendo inquadrature stabili, dinamiche e un costante coordinamento con la regia.',
    esempi: ['Studio Champions League Prime', 'Eventi'],
    competenze: ['Camere broadcast e da studio', 'Produzione TV e show', 'Live event e corporate'],
    foto: [
      { file: '20261021-194344.jpg', fuoco: '68% 50%', alt: 'Set televisivo illuminato con camera broadcast in postazione', didascalia: 'Studio TV' },
      { file: '20251003-191000.jpg', fuoco: '35% 40%', alt: 'Ripresa di un\'intervista con camera a spalla', didascalia: 'Reporter e interviste' },
      { file: '20260918-183055.jpg', fuoco: '65% 50%', alt: 'Camera broadcast in una sala eventi durante una serata', didascalia: 'Eventi e convention' },
      { file: '20250923-131549.jpg', fuoco: '35% 55%', alt: 'Camera e monitor di servizio in una produzione in studio', didascalia: 'Produzioni in studio' },
      { file: '20260511-192447-0.jpg', verticale: true, fuoco: '50% 60%', alt: 'Camera su cavalletto a bordo campo prima di una diretta', didascalia: 'Sport a bordo campo' },
    ],
  },
  {
    slug: 'operatore-vmix',
    titolo: 'Operatore vMix',
    breve: 'vMix',
    bozza: true,
    descrizione: 'Gestione della produzione live da software: mix delle sorgenti, grafiche, replay e invio del segnale in streaming, direttamente a bordo campo o in postazione dedicata.',
    esempi: ['Kings League'],
    foto: [
      { file: '20251103-223015.jpg', fuoco: '30% 40%', alt: 'Interfaccia vMix con le sorgenti video di una diretta', didascalia: 'Mix e grafiche live' },
      { file: '20261019-221721.jpg', fuoco: '28% 45%', alt: 'Operatore vMix in postazione a bordo campo', didascalia: 'Postazione a bordo campo' },
      { file: '20250923-111128.jpg', fuoco: '60% 45%', alt: 'Postazione di produzione con monitor multipli', didascalia: 'Controllo multi-sorgente' },
      { file: '20260726-191952.jpg', fuoco: '55% 50%', alt: 'Postazione a bordo campo durante una partita', didascalia: 'Produzione live sportiva' },
      { file: '20251027-145618.jpg', verticale: true, fuoco: '45% 50%', alt: 'Vista sul campo dalla postazione di produzione', didascalia: 'Kings League' },
    ],
  },
  {
    slug: 'operatore-ptz',
    titolo: 'Operatore PTZ',
    breve: 'PTZ',
    bozza: false,
    descrizione: 'Gestione multicamera di camere PTZ controllate da remoto.',
    esempi: ['Corriere della Sera / Corriere della Salute', 'Evento Bracco'],
    competenze: ['Setup IP / Visca', 'Produzioni live, eventi e sport'],
    foto: [
      { file: '20261006-081359.jpg', fuoco: '40% 45%', alt: 'Multiview di regia durante il Bracco Innovation Day', didascalia: 'Bracco Innovation Day' },
      { file: '20260507-180202.jpg', fuoco: '45% 55%', alt: 'Controller per camere PTZ con joystick e Stream Deck', didascalia: 'Controllo camere PTZ' },
      { file: '20251105-111525.jpg', fuoco: '50% 55%', alt: 'Postazione di produzione davanti a una parete di monitor', didascalia: 'Postazione multicamera' },
      { file: '20261006-082018.jpg', fuoco: '50% 50%', alt: 'Regia mobile allestita in un auditorium', didascalia: 'Regia in auditorium' },
      { file: '20261006-082032.jpg', fuoco: '55% 45%', alt: 'Controller PTZ con cuffia intercom pronta per la diretta', didascalia: 'In attesa della diretta' },
    ],
  },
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

  // ---- Sport / Rugby (tutti verticali) ----
  // Le voci 7, 9, 10, 12 e 13 sono visibili per scelta di Samuele anche se NON
  // SI RIPRODUCONO: YouTube ne blocca la riproduzione (embed e youtube.com) e
  // il player mostra "Video unavailable", come sul sito pubblicato. La copia su
  // Vimeo il 15 novembre 2026 era ancora PRIVATA: l'id è nel commento a fine
  // riga. Quando Samuele la rende pubblica, rimetterlo come campo
  // (`vimeo: '<id>'`, dopo `youtube`): parte il player Vimeo.
  { id: 7, titolo: 'AU – Piacenza — 13 ottobre 2024', categoria: 'sport', gruppo: 'Rugby', canale: 'Samuele Casabianca', durata: '1:31', verticale: true, youtube: '-2qaXyOJheM', poster: 'assets/video/poster/au-piacenza-13-10-2024.jpg', descrizione: 'Video sportivo realizzato da Samuele Casabianca.' }, // vimeo: '1244894479'
  { id: 8, titolo: 'AU – CUS — 30 marzo', categoria: 'sport', gruppo: 'Rugby', canale: 'Samuele Casabianca', durata: '1:38', verticale: true, youtube: 'j4ac9Vh25Q0', poster: 'assets/video/poster/au-cus-30-marzo.jpg', descrizione: 'Video sportivo realizzato da Samuele Casabianca.' },
  { id: 9, titolo: 'AU – Lecco', categoria: 'sport', gruppo: 'Rugby', canale: 'Samuele Casabianca', durata: '1:45', verticale: true, youtube: 'mAFzy_zPfL8', poster: 'assets/video/poster/au-lecco.jpg', descrizione: 'Video sportivo realizzato da Samuele Casabianca.' }, // vimeo: '1244895011'
  { id: 10, titolo: 'CUS – AU — 8 dicembre 2024', categoria: 'sport', gruppo: 'Rugby', canale: 'Samuele Casabianca', durata: '1:31', verticale: true, youtube: 'BF8hiFUey-Y', poster: 'assets/video/poster/cus-vs-au-08-12-2024.jpg', descrizione: 'Video sportivo realizzato da Samuele Casabianca.' }, // vimeo: '1244896106'
  { id: 11, titolo: 'AU – Settimo Torinese', categoria: 'sport', gruppo: 'Rugby', canale: 'Samuele Casabianca', durata: '1:30', verticale: true, youtube: '19W51NMPBBY', poster: 'assets/video/poster/au-settimo-torinese.jpg', descrizione: 'Video sportivo realizzato da Samuele Casabianca.' },
  { id: 12, titolo: 'Education and Sport 2026 — Day 1', categoria: 'sport', gruppo: 'Rugby', canale: 'Samuele Casabianca', durata: '1:31', verticale: true, youtube: 'NkFm30vPViY', poster: 'assets/video/poster/day-1.jpg', descrizione: 'Video sportivo realizzato da Samuele Casabianca.' }, // vimeo: '1244896584'
  { id: 13, titolo: 'Education and Sport 2026 — Day 2', categoria: 'sport', gruppo: 'Rugby', canale: 'Samuele Casabianca', durata: '1:28', verticale: true, youtube: 'NTZT6TC8wmw', poster: 'assets/video/poster/day-2.jpg', descrizione: 'Video sportivo realizzato da Samuele Casabianca.' }, // vimeo: '1244897029'
  // Day 3-7: esistono solo su Vimeo e il 15 novembre 2026 erano ancora PRIVATI,
  // quindi `nascosto: true`. Quando Samuele li rende pubblici: togliere
  // `nascosto` e aggiungere `poster` (dalla miniatura di Vimeo) e `durata`.
  { id: 18, titolo: 'Education and Sport 2026 — Day 3', categoria: 'sport', gruppo: 'Rugby', canale: 'Samuele Casabianca', verticale: true, vimeo: '1244897089', nascosto: true, descrizione: 'Video sportivo realizzato da Samuele Casabianca.' },
  { id: 19, titolo: 'Education and Sport 2026 — Day 4', categoria: 'sport', gruppo: 'Rugby', canale: 'Samuele Casabianca', verticale: true, vimeo: '1244897581', nascosto: true, descrizione: 'Video sportivo realizzato da Samuele Casabianca.' },
  { id: 20, titolo: 'Education and Sport 2026 — Day 5', categoria: 'sport', gruppo: 'Rugby', canale: 'Samuele Casabianca', verticale: true, vimeo: '1244897676', nascosto: true, descrizione: 'Video sportivo realizzato da Samuele Casabianca.' },
  { id: 21, titolo: 'Education and Sport 2026 — Day 6', categoria: 'sport', gruppo: 'Rugby', canale: 'Samuele Casabianca', verticale: true, vimeo: '1244898070', nascosto: true, descrizione: 'Video sportivo realizzato da Samuele Casabianca.' },
  { id: 22, titolo: 'Education and Sport 2026 — Day 7', categoria: 'sport', gruppo: 'Rugby', canale: 'Samuele Casabianca', verticale: true, vimeo: '1244898106', nascosto: true, descrizione: 'Video sportivo realizzato da Samuele Casabianca.' },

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
