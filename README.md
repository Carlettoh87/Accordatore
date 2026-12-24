# Accordatore

Web app (PWA) in un unico file: accordatore cromatico per chitarra, ricerca
accordi con trasposizione di tonalità e consigli AI su come suonare le
canzoni. Identità visiva propria da strumento musicale (fondo scuro caldo,
ambra/legno, verde intonazione), progettata per l'uso a una mano e un dito
con la chitarra sulle gambe: controlli grandi in basso, nota enorme, schermo
verde quando la corda è intonata.

**Apri l'app:** https://carlettoh87.github.io/Accordatore/

## Installarla su iPhone come un'app, con la sua icona

1. Apri il link qui sopra con **Safari** (deve essere Safari, non un altro browser).
2. Tocca il pulsante **Condividi** (il quadrato con la freccia in su).
3. Scorri e tocca **«Aggiungi a schermata Home»**.
4. Conferma con **Aggiungi**: sulla schermata Home comparirà l'icona
   «Accordatore», e l'app si aprirà a tutto schermo come un'app vera.

Al primo uso l'app chiederà il permesso per il **microfono**: concedilo,
serve solo ad ascoltare le corde sul telefono. Nessun audio viene registrato
o inviato.

## Funzioni

- **Accordatore cromatico** dal microfono: nota, frequenza, scostamento in
  cent e ago visivo; le sei corde con la più vicina evidenziata; toni di
  riferimento toccando le corde; accordature Standard, Drop D, mezzo tono
  sotto e Open G; riferimento La4 regolabile (440 Hz di default).
- **Accordi**: inserisci titolo e artista, cerca nelle fonti pubbliche o
  direttamente su Ultimate Guitar (si apre già compilato con titolo e
  artista; nessun contenuto viene letto o copiato nell'app),
  incolla accordi trovati altrove e **trasponili** di mezzo tono, un tono e
  oltre, con suggerimento del capotasto. Notazione italiana o internazionale.
- **AI (Gemini)**: con la tua chiave Google/Gemini puoi chiedere la
  progressione di accordi di una canzone e **come suonarla** (pennata,
  espressività, dinamica, tecnica, capotasto, difficoltà). La chiave si
  inserisce a mano una sola volta e resta salvata solo sul telefono; la
  sezione della chiave è comprimibile a tendina e resta chiusa quando la
  chiave è già salvata. Non è
  nel codice e non va mai condivisa. Le risposte AI vanno verificate a
  orecchio; la trasposizione è calcolata dall'app. Il modello predefinito è
  `gemini-3.5-flash-lite`: se Google lo ritira per i nuovi utenti (errore
  404), l'app prova automaticamente i modelli alternativi previsti e
  ricorda sul telefono quello che ha funzionato, senza chiedere nulla.
- **Offline**: accordatore, toni e trasposizione funzionano senza rete;
  ricerca e AI richiedono la connessione.

## Privacy

Nessun dato viene raccolto. L'audio del microfono resta sul telefono. La
chiave Gemini, se inserita, è salvata solo nella memoria locale del browser
sul telefono e viene inviata solo a Google per le richieste AI.

## Nota tecnica sulle icone

L'icona è `icon.svg` (file di testo, nel repository) e l'icona per la
schermata Home di iPhone è incorporata in `index.html` come immagine PNG
in base64 (`apple-touch-icon`): così non servono file PNG nel repository.
In futuro si possono aggiungere anche `icon.png` e `icon-512.png` per
completezza, ma non sono necessari per installare e usare l'app.
