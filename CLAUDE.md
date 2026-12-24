# Accordatore — regole del progetto

PWA in un unico file (`index.html`), pubblicata su GitHub Pages.
Repository pubblico: Carlettoh87/Accordatore.

## Regole vincolanti

- **Mai chiavi nel repository.** La chiave Google/Gemini dell'utente vive solo
  in `localStorage` sul suo telefono (chiave `accordatore_gemini_key`), si
  inserisce a mano una sola volta ed è rimovibile dall'app. Nessuna chiave in
  codice, commit, README o chat.
- **Modello Gemini con fallback.** Predefinito `gemini-3.5-flash-lite`
  (il precedente `gemini-2.5-flash-lite` è stato ritirato da Google per i
  nuovi utenti, errore 404 riportato da Carlo il 2026-12-24). Se un modello
  risponde 404/non disponibile, `callGemini` prova in sequenza gli altri
  modelli in `AI_MODELS` e ricorda in `localStorage`
  (`accordatore_gemini_model`) quello che ha funzionato; chiave nuova o
  rimossa azzera la memoria del modello. Errori 400/403/429 non fanno
  fallback e restano messaggi italiani chiari.
- **Ultimate Guitar solo come link di ricerca**: pulsante che apre la
  ricerca pubblica UG (`search.php?search_type=title&value=...`) già
  compilata con titolo+artista. Nessun scraping, nessuna lettura di
  contenuti UG nell'app; gli accordi si copiano e incollano a mano.
- **Sezione chiave a tendina**: chiusa di default quando la chiave è già
  salvata (riga «Chiave Gemini salvata» + Apri), aperta se manca, dopo
  rimozione o quando serve inserirla; salvataggio la richiude.
- **Niente testi di canzoni né tablature copiate** nelle risposte AI: solo
  progressioni di accordi e consigli di esecuzione. La trasposizione è sempre
  deterministica in-app, mai delegata all'AI.
- **Privacy audio**: il microfono si ascolta solo in locale per rilevare la
  nota; nessuna registrazione, nessun invio.
- **Test prima di pubblicare**: sintassi JS, test di trasposizione
  (diesis/bemolle/minori/settime/slash/notazione italiana), frequenze corde,
  rilevamento nota su segnali sintetici, coerenza manifest/service worker,
  grep per segreti nel repo.
- **Service worker**: network-first con timeout, shell in cache. Se cambia la
  lista dei file in shell, aumentare il numero in `CACHE` in `sw.js`.
- **Pubblicazione**: push su `main` solo con autorizzazione esplicita di Carlo
  per quella release; dopo il push verificare i file remoti e l'URL pubblico.
- **Identità visiva propria**, diversa da Svuotafrigo (niente porcellana/
  bordeaux/oro editoriale): fondo scuro caldo da palco, ambra/legno, verde
  intonazione, tipografia grande di sistema (bella anche offline).
- **Usabilità one-hand/one-finger** (chitarra sulle gambe) vincolo principale:
  prima schermata con nota, ago, sei corde grandi e microfono; schede in
  barra fissa in basso; bersagli frequenti 62-88px; schermo verde a tutto
  schermo + vibrazione quando intonata (±5 cent). Mobile-first iPhone,
  interfaccia in italiano.
- **Icone senza PNG nel repo**: il connettore GitHub usato per i push
  accetta solo file di testo, quindi l'icona è `icon.svg` e l'
  `apple-touch-icon` per iOS è un data URI PNG base64 dentro `index.html`
  (decodifica identica a `icon.png` locale, verificata via hash). Non
  referenziare file PNG inesistenti in manifest, service worker o HTML.
  Aggiungere i PNG in futuro è facoltativo, non necessario.
