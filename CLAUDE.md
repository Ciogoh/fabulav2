# Fabula — guida al progetto

Piattaforma di prestito degli oggetti dell'associazione **Material Matters**
(mamabz.com, Bolzano). Chiunque vede il catalogo e la disponibilità, chi ha un
account chiede in prestito, il prestatore approva: team admin per Material
Matters, proprietario per gli oggetti dei soci.

Specifica completa e ragionata:
https://claude.ai/code/artifact/aec1d912-adc8-48d2-b327-87a8bdd4d1b3

**Parla italiano con l'utente.** Commenti e documentazione del codice in
italiano; identificatori e stringhe dell'interfaccia in inglese.

---

## Perché esiste (non riaprire questa decisione)

Prima c'era un fork di [Shelf](https://shelf.nu) in `../shelfnostro/`, abbandonato
perché ingestibile: piattaforma multi-tenant da azienda di cui si usava il 15%.

**Snipe-IT è stato valutato e scartato**: non ha prenotazioni con date — la
richiesta è aperta dal 2015 con quattro segnalazioni duplicate e non è mai stata
implementata. Partire da lì avrebbe significato riscrivere in PHP proprio la
parte difficile. Non riproporlo.

---

## A che punto siamo

**Il ciclo intero funziona da capo a fondo — dal catalogo alla riconsegna —
verificato dal vivo, non solo compilato:**

- Catalogo pubblico senza account, dove il badge risponde a «lo prendo
  adesso?» — Libero o In uso — e la prenotazione in arrivo sta nella riga
  piccola accanto (vedi *Un pulsante solo, un guscio solo*)
- Kit, che si sciolgono nei loro pezzi dentro al carrello
- Interfaccia in inglese, italiano e tedesco
- Accesso: codice via email (principale), password, Google e **Microsoft**
  (entrambi spenti finché mancano le chiavi nel `.env`)
- Email da Resend, dominio `fabulabz.com` verificato
- Calendario a righe-oggetto per colonne-giorno, con esportazione iCal
  **personale e solo personale**: `/cal/<token>.ics` dal profilo, i propri
  prestiti — approvati e in attesa, questi ultimi provvisori — con posizione
  e un avviso il giorno prima della scadenza. Deliberatamente **nessuna
  esportazione globale**: un indirizzo solo con le occupazioni di tutti
  avrebbe fatto vedere a ognuno l'agenda di chiunque altro invece della
  propria. Vedi *Sicurezza* per la regola del token.
- Intestazioni di sicurezza e limite di frequenza sull'accesso, provati
- Profilo personale: foto, nome, cognome e alias, da `/account` (ci si arriva
  premendo il proprio nome in cima). **La foto si cambia premendo la foto** —
  bollino della fotocamera sempre visibile, anteprima immediata, controllo di
  misura e formato prima di spedire (`AvatarPicker`, in fondo a `account.tsx`)
- **Le date si scelgono al momento di richiedere, non in cima al catalogo**
  (`components/date-range-fields.tsx`). Fino a `MAX_ORDINARY_SPAN_DAYS` (sette
  giorni) senza altro; oltre, la spunta «richiesta speciale» sale fino a
  `MAX_SPECIAL_SPAN_DAYS`. I due tetti stanno in `availability.shared.ts` —
  vedi *Struttura*.

  **Il campo «a cosa serve» c'è sempre, ed è la spunta a renderlo
  obbligatorio — non a farlo esistere.** Prima viveva dentro alla spunta, e
  chi chiedeva tre giorni non aveva nessun posto dove scrivere «mi serve anche
  il carrello» o «passo a ritirarlo di sabato»: l'unico canale era la chat,
  che però nasce *dopo* l'invio, quando l'admin ha già letto una richiesta
  nuda. Da qui anche l'ordine dei campi — date, avviso, campo, spunta — e il
  fatto che la riga della spunta si accenda finché il tetto è superato.
- **Invio della richiesta** (`routes/requests.tsx`, azione POST): il carrello
  manda a `/requests`, che ricontrolla disponibilità e prestabilità lato
  server — il carrello vive nel browser e può essere vecchio di settimane, un
  oggetto archiviato nel frattempo va rifiutato qui, non solo nascosto nel
  catalogo. Un'email avvisa gli admin (`notifyAdminsNewRequest`); se
  l'invio fallisce la richiesta resta comunque scritta.
- **Dettaglio di una richiesta** (`routes/request-detail.tsx`), due pubblici
  sullo stesso URL:
  - chi l'ha fatta: modifica le date (una richiesta già **approvata torna in
    `PENDING`** — l'approvazione manuale non ha scorciatoie), annulla (bloccato
    appena un pezzo è stato ritirato), scrive nella chat
  - admin: vede chi è davvero (nome ed email, non solo l'alias), approva o
    rifiuta, segna ritiro e riconsegna **per singolo oggetto** (regola 2),
    scrive una nota interna mai vista da chi ha chiesto, manda un promemoria a
    mano
  - la chat (`Message`) è aperta a entrambi: è lì che ci si accorda su un
    ritiro, non solo un canale per l'admin
- **Il Centro** (`/admin`): tutto quello che aspetta un admin in una schermata
  sola — da approvare, messaggi non letti, oggi e domani, in ritardo. Prima
  erano tre posti (`/admin/requests`, `/admin/overdue`, e la chat, che non
  aveva **nessuna** superficie propria: una risposta di un socio non compariva
  da nessuna parte finché non si apriva quella richiesta). I due indirizzi
  vecchi restano e rimandano qui, perché un segnalibro non deve smettere di
  funzionare per una riorganizzazione nostra.

  **Tre blocchi, e nessuno si disegna se è vuoto.** La prima versione tagliava
  lo stesso lavoro in quattro elenchi con quattro pastiglie per filtrarli, e
  in una giornata tranquilla spendeva metà schermo in intestazioni vuote per
  mostrare una riga. Adesso: **Messaggi da leggere**, **Da fare**, e sotto
  l'**agenda** di «oggi e domani». Quando è tutto vuoto, una riga sola lo dice
  una volta per tutte.

  **L'agenda non si fonde con le altre due, e non è una sfumatura**: le prime
  due si svuotano, l'agenda si legge. Un ritiro di domani non aspetta niente
  da te adesso, e metterlo in una lista che stai cercando di finire vuol dire
  metterci una riga che non si può finire.

  **Una riga per richiesta, non per motivo.** I motivi sono marcatori sulla
  riga: una richiesta da approvare *che* ha anche un messaggio compare **una
  volta con due marcatori** — prima erano due righe in due sezioni, cioè due
  cose da fare per una sola da aprire. Il ritardo è l'unico marcatore pieno
  (`Pill tone="alarm"`): è l'unica cosa lì dentro che è già andata storta, e
  un lavoro normale che grida quanto un problema toglie forza al problema.
  A destra dei marcatori c'è **una** data sola, scelta dal motivo più urgente:
  tre indicazioni di tempo sulla stessa riga non si leggono, si scavalcano.

  **Il taglio fra i due blocchi è «c'è un messaggio da leggere», non «di che
  tipo è».** In *Messaggi* ci finisce **tutto** ciò che ha una riga di chat non
  letta, anche se è pure da approvare o in ritardo: una sezione «Messaggi» che
  ne contiene solo una parte è peggio che non averla — si risponde a una
  conversazione su tre e ci si crede a posto. La conseguenza è anche la
  ragione: **si legge prima di agire**, perché quel messaggio è spesso la
  risposta alla cosa che stavi per fare, e sollecitare qualcuno che ti ha
  appena scritto è il modo più veloce per far smettere di scrivere.

  **L'ordine non è per gravità ma per chi sta aspettando te.** Messaggi prima,
  poi Da fare; dentro a ogni blocco, prima le approvazioni, poi i ritardi, e a
  parità chi aspetta da più tempo. Unica eccezione, dichiarata: un ritardo
  oltre la settimana fa passare *Da fare* davanti a tutto.

  **L'indirizzo email sparisce sotto ai 640px.** Non è la regola 6 che si
  allenta — quella parla di nomi, e `PersonInline` porta nome e cognome per
  esteso anche a un lettore di schermo. Su un telefono l'indirizzo si prendeva
  una riga intera per ogni voce dell'elenco.

  **Nessuna azione qui dentro**: ogni riga porta al dettaglio. Approvare da un
  elenco significa approvare senza aver letto.

  «Non letto» sono due segnalibri (`Request.adminSeenAt`, `userSeenAt`)
  confrontati con la data dell'ultimo messaggio, scritti da `markSeen()` nel
  loader del dettaglio. Lo stesso meccanismo dà a chi chiede in prestito il
  segnale che gli è sempre mancato — «ti hanno risposto» — su `/requests` e
  come pallino nel menu.

- **Le pagine si aggiornano da sole** (`lib/events.server.ts`,
  `routes/api.stream.tsx`, `lib/use-live.ts`): la chat di una richiesta e il
  Centro. Vedi *Il canale dal vivo*.

- **Promemoria automatici, quattro** (`lib/reminders.server.ts`, uno
  spazzatore orario in-process avviato dal loader radice), più il pulsante a
  mano nel dettaglio: `PICKUP` il giorno prima del ritiro, `RETURN_SOON` il
  giorno prima della scadenza, `RETURN_DUE` il giorno stesso, `OVERDUE` a 1, 3
  e 7 giorni di ritardo — e poi basta, perché un promemoria che continua per
  sempre smette di essere letto e a quel punto ci vuole una telefonata. Ai
  ritardi si aggiunge **un riassunto solo al giorno** per gli admin: dieci
  avvisi di fila sono dieci avvisi che si cestinano insieme.

  **Tutti dicono anche dove**: gli oggetti sono raggruppati per
  `Asset.location`, perché una richiesta con pezzi in due magazzini riassunta
  in un indirizzo solo manda qualcuno a cercare una cosa dove non c'è. La
  posizione sta **solo nelle email** — nelle notifiche push non vanno luoghi.

  **La finestra 8–20 ora di Roma non è una rifinitura ma una correzione.**
  Tutto ragiona in giorni UTC e il giro parte al primo passaggio dopo la
  mezzanotte UTC, cioè all'una o alle due di notte in Italia. Finché erano
  email passava inosservato; con le notifiche push è una suoneria alle 2, cioè
  il modo più rapido per farle spegnere a tutti. Fuori dalla finestra il giro
  esce subito e riprova l'ora dopo, perché il guardiano sta sul **giorno**.

  **Il guardiano è `ReminderLog`, non un timestamp.**
  `Request.reminderSentAt` sapeva dire *se* era partito qualcosa, non *quale*
  dei quattro. La chiave unica `[requestId, kind, dayKey]` rende lo spazzatore
  ripetibile: il processo può ripartire tre volte nello stesso pomeriggio
  senza mandare due volte lo stesso avviso. E **la riga si scrive dopo
  l'invio, solo se è arrivato qualcosa** (`deliver` restituisce `false` invece
  di sollevare): un promemoria mai partito che risulta fatto è peggio di un
  promemoria in ritardo di un'ora.

  Tutti gli avvisi di una richiesta — nuova, decisa, annullata, i quattro
  promemoria, il riassunto — vivono in un posto solo,
  `lib/notifications.server.ts`.
- **Fabula si installa.** Icona sulla schermata Home, finestra senza barra
  del browser. Vedi *L'app installabile e le notifiche*.
  **Le notifiche push sono `EXPERIMENTAL` e spente apposta** (`push.server.ts`,
  `PUSH_NOTIFICATIONS_ENABLED = false`): l'iscrizione riesce e il server manda
  senza errori, ma su desktop (macOS + Brave, verificato il 28 agosto 2026)
  non compare mai a schermo, e la causa non è stata isolata da remoto. Finché
  resta spenta, ogni avviso di prestito va per email — che è il ripiego
  sempre esistito, non una funzione degradata.
- **Pannello admin: oggetti, categorie e kit** (`/admin/assets`, tre schede),
  con ricerca, filtro, gruppi per categoria e spostamento in blocco. Una
  categoria si crea anche dal menu a tendina della scheda di un oggetto, senza
  uscire. Un oggetto si elimina se non è mai stato prestato e si archivia se
  lo è stato (regola 1).
- **Soci** (`/admin/members`): promuovere o rimuovere un admin (non su se
  stessi, mai l'ultimo admin rimasto) e mandare un link di reset password
  (`/reset-password`) — è anche il modo in cui chi è entrato solo col codice
  via email si aggiunge una password.
  La sezione **Destinatari email degli oggetti** seleziona gli admin che
  ricevono nuove richieste e riepilogo dei ritardi, senza cambiare i ruoli.
  `User.receivesAdminNotifications` è indipendente da `notifyChannel` e dagli
  avvisi personali. Le nuove nomine richiedono una selezione esplicita.
- Caricamento delle foto, con anteprima prima di spedire, tipo vero validato
  sui byte (non sull'estensione) e ridimensionamento in JPEG — oggetti e
  avatar.
- Ottimizzazione per telefono: il calendario sotto ai 640px è un elenco
  oggetto per oggetto invece di una timeline, sopra la colonna dei nomi è
  `sticky`, e il `<nav>` va a capo invece di far scorrere la pagina intera in
  orizzontale.

- **Registro delle azioni admin** (`/admin/log`, `lib/audit.server.ts`): chi
  ha fatto cosa fra le azioni che toccano la fiducia o lo stato di un
  prestito. Sola lettura, senza nemmeno un modo di cancellare una riga — un
  registro che si può modificare non è un registro.
- **Storico dei prestiti** nella scheda admin di un oggetto: chi l'ha avuto e
  quando, sotto ai campi e sopra al pulsante di archiviazione, che è il
  momento in cui la domanda «vale lo spazio che occupa?» si fa davvero.
- **QR, scanner e consegna diretta** — vedi il capitolo *Il QR e la consegna
  diretta*.
- **Una seconda pelle, scelta dall'utente**: `classic` (di serie) e `riso`,
  dal menu impostazioni in cima o da «Aspetto» in `/account` — vedi *Le pelli*
  nel capitolo *Aspetto*. Tema, pelle e lingua stanno insieme in quel menu.

**Manca**, in ordine di priorità:

1. **Allineamento visivo a Material Matters** (vedi *Aspetto*) — resta il
   pezzo grosso, ma è quasi solo una sostituzione di valori: i token sono già
   tutti in `app.css`.
2. **La prova su dispositivi veri della PWA.** Il codice è finito e provato in
   locale, ma un iPhone e un Android in mano non li ha ancora visti nessuno —
   ed è il passo che trova più difetti di tutti gli altri messi insieme. Vedi
   *L'app installabile e le notifiche*, in fondo al capitolo.
3. **Le notifiche push, `EXPERIMENTAL` e spente.** Il pacchetto arriva
   davvero al browser (verificato dai log del server), ma su desktop non
   compare mai a schermo — permesso concesso, servizi push di Google attivi
   in Brave, nessun errore da nessuna parte. Prima di riaccenderle
   (`PUSH_NOTIFICATIONS_ENABLED` in `push.server.ts`) vale la pena provarle
   direttamente su un telefono vero, che è comunque il punto 2 qui sopra.
4. **I pesi veri di VG5000** per la pelle `riso` (oggi solo 400) — vedi *Le
   pelli* nel capitolo *Aspetto*.

La storia di come ci siamo arrivati sta in [`CHANGELOG.md`](./CHANGELOG.md), i
ragionamenti dietro a ogni passo in [`docs/piani/`](./docs/piani/).

---

## Marketplace P2P — 0.12.0

Il flusso completo è in [`docs/marketplace-p2p.md`](docs/marketplace-p2p.md),
con le prove in [`docs/verifiche/2026-10-09-marketplace-p2p.md`](docs/verifiche/2026-10-09-marketplace-p2p.md).
I nuovi percorsi sono `/presta`, `/account/items`, `/account/lending`,
`/admin/proposals` e `/requests/batches/:id`. Su telefono Presta sta nel menu
profilo, per non allungare la barra dei controlli.

Regole aggiuntive da mantenere:

- `Asset.status` descrive **pubblicazione**, mai disponibilità. Il criterio
  condiviso è `APPROVED` e non archiviato; pausa significa `isBookable=false`.
  Le nuove righe sono `DRAFT`; creazione istituzionale admin e seed sono
  esplicitamente `APPROVED`. I kit accettano soltanto asset istituzionali.
- Nel pubblico il prestatore personale è «Un socio». Non serializzare
  proprietario, alias, avatar, email, location o note interne per costruire
  le schede. Foto di proposte non pubblicate: owner/admin anche conoscendo
  l'URL. Foto personali e documenti con sessione sono `private, no-store`.
- `Request.lenderId` conserva il responsabile della pratica; proprietario e
  prestatore hanno relazione `Restrict`, non si trasformano in Material
  Matters cancellando una persona. Non trasferire proprietà nella prima versione.
- Carrello atomico: una pratica per prestatore, `RequestBatch` senza stato
  aggregato, chiave d'invio unica per utente e impronta del contenuto.
  Ritentare lo stesso invio recupera le pratiche e non rinotifica.
- Tutte le scritture che possono impegnare un asset usano `lockAssets`
  nell'ordine condiviso, rileggono dentro la transazione e ricontrollano
  disponibilità. Vale per approvazione, nuove richieste, modifica date e
  consegna diretta. Non introdurre un percorso che aggiri questi lock.
- Permessi e non letti dipendono dall'identità: borrower, lender, operatore
  admin. Un admin richiedente non approva la propria pratica. I segnalibri
  personali restano distinti dal segnalibro del team; i messaggi propri
  non sono nuovi. Leggere `AssetMessage` **non cambia `Asset.updatedAt`**:
  quel valore protegge la revisione dei contenuti.
- Modifiche del socio dopo pubblicazione: ritorno in bozza e nuova revisione,
  soltanto senza pratiche aperte. La pausa mantiene i prestiti esistenti.
  L'assistenza admin e l'archiviazione eccezionale rimangono disponibili,
  tracciate e comunicate. Nessuna cancellazione con storico di `RequestItem`.
- Gli switch email admin non limitano gli avvisi personali. Le richieste
  P2P vanno al prestatore; la revisione agli admin selezionati. Digest
  personali separati e guardiano chat persistente per conversazione/persona.
  L'invio resta best effort dopo il commit; non c'è una coda di consegna.

---

## Comandi

```bash
pnpm setup                # da zero: installa, .env, SESSION_SECRET, db, migrazioni, seed
pnpm dev                  # http://localhost:5173
pnpm typecheck            # tipi + traduzioni mancanti
pnpm test                 # Vitest, solo funzioni pure — vedi sotto
pnpm icons                # rigenera le icone della PWA dal logo (scripts/icons.ts)
```

`pnpm setup` (`scripts/setup.sh`) è la somma di `pnpm install` + `cp
.env.example .env` (con `SESSION_SECRET` generata al volo) + `pnpm db:up` +
`pnpm db:migrate` + `pnpm db:seed` — vedi "Partire da zero" in README.md per i
comandi singoli. Rieseguibile: se il `.env` esiste già salta il seed, che
altrimenti cancellerebbe i dati presenti.

`pnpm db:studio` per sfogliare il database, `pnpm db:reset` per ripartire da
zero (distruttivo).

### Test

Vitest (`vitest.config.ts`), su funzioni pure soltanto: `lib/person.ts`,
`lib/availability.shared.ts`, `pickRearCamera`/`handoverPathFrom` in
`routes/admin.scan.tsx`. Niente database, niente rendering — l'obiettivo è
coprire la logica che è facile rompere per sbaglio (parsing di nomi arrivati
da fuori, il confronto d'origine sul QR), non fare integration test.

**`vitest.setup.ts` carica il `.env`** (`import "dotenv/config"`, stesso
schema di `prisma/seed.ts`), perché importare `admin.scan.tsx` tira dentro a
cascata `session.server.ts` → `db.server.ts`, che rifiuta di partire senza
`DATABASE_URL` anche se nessun test esegue una query vera. Chi aggiunge un
test su un file che importa un modulo `.server.ts` eredita questo vincolo:
serve un `.env` locale, come per `pnpm dev`.

---

## Versione, changelog e piani

Tre pezzi della stessa storia: **il piano dice cosa vogliamo fare, il
`CHANGELOG.md` dice cosa è uscito, la versione dice quando.**

### La riga

```
Fabula 0.9.0 · build 41 · 2026-08-29
```

Si vede in fondo a `/admin/log` e nella schermata di errore — dove sapere quale
copia si è rotta è la prima domanda di chi riceve una segnalazione. Il piè di
pagina vero non esiste ancora: quando arriverà col rebrand, spostarla è una
riga, perché `versionLabel()` (`lib/version.ts`) è un posto solo.

I tre valori fanno **mestieri diversi**, ed è per questo che sono tre:

| | da dove | chi lo alza |
| --- | --- | --- |
| `0.5.1` | `package.json` | a mano, quando finisce un pezzo di lavoro |
| `build 27` | `git rev-list --count HEAD` | da solo, a ogni commit |
| `2026-08-24` | la data di costruzione | da sola |

`build` risponde a «**cosa sta girando davvero?**» ed è un'impronta digitale:
sale anche per un refuso, e non misura niente. La versione risponde a «**quanto
è cresciuta?**» ed è un giudizio. Chi prova a farne fare uno solo a entrambi
ottiene un contatore che non racconta niente.

I valori arrivano dal `define` di `vite.config.ts`, ognuno con il suo ripiego a
`"?"`: **la costruzione non deve mai fallire per colpa del numero di versione**.
Per questo `.dockerignore` **non** esclude più `.git` e il `Dockerfile`
installa `git` nello stadio di costruzione — vedi i commenti in quei due file,
compreso il perché non è in contraddizione con l'esclusione del `.env`.

### Cosa significano i numeri qui

Il semver da libreria non si applica: Fabula ha un'installazione sola e nessuno
che dipenda da lei. MAJOR non vuol dire «rottura di compatibilità».

- **MINOR** (0.5 → 0.6): una capacità nuova che si vede usando — la PWA, il
  registro admin, il QR.
- **PATCH** (0.5.0 → 0.5.1): correzioni e rifiniture.
- **MAJOR**: **la 1.0.0 è la consegna ai soci.** Dopo, solo ciò che obbliga
  qualcuno a cambiare abitudine.

**Alla 1.0 si riapre la domanda, e solo lì.** Per le applicazioni si consiglia
spesso il versionamento a calendario (`2026.08`) invece del semver: nessun
giudizio da dare, nessun numero da dimenticare. Qui non è stato scelto perché
un calendario avanza anche nei mesi in cui non succede niente, e finché la
consegna è davanti la domanda vera è «quanto manca» — a cui `0.5.0` risponde e
`2026.08` no. Quando il traguardo sarà passato quel vantaggio sparisce, e
tanto vale riguardarla. **Cambiare costa una riga**: niente nel codice dipende
dalla forma di quella stringa, `versionLabel()` continua a funzionare identico.
Fino ad allora, non riaprire la discussione.

### Il rito, quando un piano è finito

1. si alza il MINOR in `package.json`;
2. si scrive la sezione nel `CHANGELOG.md` — il **perché**, non solo il cosa;
3. si segna ✅ il piano in `docs/piani/README.md`;
4. `git tag v0.6.0`, da cui `git describe` dà gratis «v0.6.0-3-gae38553».

### I piani

Stanno in [`docs/piani/`](./docs/piani/), dentro al repo: versionati, nel
backup, leggibili da chiunque apra il progetto.

**Claude Code però li scrive in `~/.claude/plans/`**, fuori di qui e con un
nome generato a caso (`rosy-seeking-kazoo.md`). Alla fine di una sessione di
pianificazione il file va spostato in `docs/piani/` e rinominato
`AAAA-MM-GG-argomento.md`, con la riga nell'indice. È un gesto manuale: non
c'è un modo di far scrivere Claude Code direttamente lì.

---

## Le regole che non vanno rotte

### 1. Gli stati non si salvano mai

Libero, Prenotato e In uso si **calcolano** dalle prenotazioni attive
(`app/lib/availability.server.ts`). Aggiungere un campo `stato` sull'oggetto
crea un dato che prima o poi mentirà. Vale anche per lo stato della richiesta.

**`Asset.archivedAt` non è un'eccezione a questa regola**, ed è utile capire
perché. Non è uno stato di disponibilità: non si ricava da nessun'altra riga
del database, è una decisione di chi amministra — «questa cosa non è più
nostra», venduta, persa, rotta per sempre. Un campo qui non può mentire,
perché non c'è nessuna verità altrove con cui possa andare fuori sincrono.

Non va confuso con `isBookable`, che è temporaneo e lascia l'oggetto in
vetrina: «in riparazione» si vede nel catalogo, «archiviato» no.

Il filtro degli archiviati sta in **un posto solo per i tre calcoli**
(`NOT_ARCHIVED` in `availability.server.ts`), e non è pignoleria: una di
quelle query alimenta il feed iCal, che è pubblico per costruzione. Se il
filtro vivesse nelle rotte, prima o poi una lo dimenticherebbe e il nome di un
oggetto tolto dal catalogo continuerebbe a uscire da lì.

**Archiviare toglie l'oggetto anche da tutti i kit.** Un kit che continuasse a
contenerlo mostrerebbe un pezzo che nel selettore non esiste più, e al primo
salvataggio lo perderebbe in silenzio. Rimettere in catalogo non lo rimette
nei kit: quello si fa a mano, e la scheda lo dice.

### 2. Il ritiro sta sugli oggetti, non sulla richiesta

`RequestStatus` ha **solo** gli stati decisionali (`PENDING`, `APPROVED`,
`REJECTED`, `CANCELLED`). Il passaggio di mano vive su `RequestItem` come
`pickedUpAt` / `returnedAt`. Così **una riconsegna parziale libera subito i
pezzi tornati** invece di tenerli bloccati fino all'ultimo.

### 3. I kit non entrano nella disponibilità

`Kit` e `KitAsset` servono solo al catalogo per riempire il carrello in un
colpo. Il controllo di sovrapposizione guarda **solo** `RequestItem`. Se ti
ritrovi a interrogare `Kit` per sapere se qualcosa è libero, hai sbagliato
strada.

### 4. Niente quantità

Dieci sedie identiche sono dieci oggetti. Escluse di proposito: con le quantità
la disponibilità smette di essere sì/no e non esiste modo semplice di dire
«dal 5 al 7 ne hai 3, ma il 6 solo 1». Rimandarle non costa niente — due
colonne banali più la riscrittura del motore, che costa uguale oggi o fra due
anni.

### 5. Le traduzioni sono tipizzate

`app/i18n/dictionaries.ts`, chiavi piatte. L'inglese è la lingua di
riferimento: se manca una chiave in italiano o tedesco, `pnpm typecheck`
fallisce. Niente librerie. **I nomi degli oggetti non si traducono.**

### 6. Come si chiama una persona lo decide un posto solo

Si vede **sempre l'alias**; nome e cognome stanno nel suggerimento del
passaggio del mouse. Le funzioni sono in `lib/person.ts` e i componenti in
`components/person.tsx` — `<PersonName>` e `<Avatar>`. Non scrivere
`user.name` in una schermata: quel campo esiste solo perché lo pretende
Better Auth, e mostra il nome di Better Auth, non quello che la persona ha
scelto.

- `displayNameOf` → quello che si legge a schermo (alias, o nome e cognome).
- `fullNameOf` → «Mario Rossi».
- `fullLabelOf` → «Vale (Mario Rossi)». **Questo va nelle email e nelle
  superfici admin**: chi consegna un oggetto di persona deve sapere chi è
  davvero, non solo come si fa chiamare.
- `name` resta allineato a «nome cognome» a ogni salvataggio del profilo.

Il suggerimento del mouse non esiste sul telefono e non esiste da tastiera:
per questo `<PersonName>` ripete il nome per esteso anche in un pezzo di
testo per soli lettori di schermo. Se ne scrivi uno a mano, fai lo stesso.

**La foto del profilo può venire da fuori.** Chi entra con Google ha in
`image` un indirizzo `lh3.googleusercontent.com`, non un percorso nostro:
`isUploadedAvatar` è la guardia da usare prima di toccare il disco.
**`<Avatar>` quella foto non la carica affatto** (`isDisplayableAvatar`:
solo `/uploads/` o `data:image/`), e mostra le iniziali: caricarla manderebbe
a Google l'IP di chiunque guardi la pagina, cioè la richiesta a terzi che la
Cookie Policy (`lib/legal.ts`) dichiara di non fare. Chi vuole la foto la
carica da `/account`.

### 7. Un pulsante solo, un guscio solo

Erano quattro fatture di pulsante scritte a mano e sei larghezze di pagina, e
ogni schermata nuova ne inventava una in più: passando da una pagina all'altra
il bordo sinistro del contenuto saltava, e il difetto di contrasto del
pulsante primario andava corretto in dodici punti.

- I pulsanti si prendono da `components/button.tsx` (`Button`, `ButtonLink`,
  o `buttonClass()` quando serve la sola classe su un elemento esistente).
  **Sei** varianti, due misure: se ne serve una settima, si aggiunge lì.
  `danger` è il distruttivo **quieto**, quello che sta in mezzo a una pagina;
  `destructive` è pieno e serve solo dentro alla finestra di conferma, dove
  quel pulsante è l'azione principale del dialogo.
  `<Button busy>` mette cerchietto e `aria-busy` e spegne il pulsante: usalo
  ovunque l'invio faccia un giro di rete, perché **spento da solo non è
  un'attesa** — vuol dire anche «non si può premere», che è il contrario, e
  non promette che finirà.
- **Nessuna misura di carattere si scrive a mano.** La scala sta in `app.css`
  (`--text-2xs` 11px e `--text-md` 15px sopra a quella di Tailwind) e **11px
  è il pavimento**: sotto, un maiuscoletto spaziato non si legge a braccio
  teso. Se ti ritrovi a scrivere `text-[0.64rem]`, la misura giusta è già lì.
- L'etichetta in maiuscoletto — mono, minuscola, spaziata, `--muted` — è
  `eyebrow` (`@utility` in `app.css`), non quattro classi in fila. Il tessuto
  di un campo è `field`, e `field-area` per i textarea, che non hanno altezza
  minima perché crescono con `rows`.
- Le pagine si avvolgono in `components/page.tsx`. `wide` per griglie e
  calendario, `narrow` per elenchi e dettagli — che è un **tetto di misura
  dentro** alla colonna larga, non un secondo contenitore centrato, così il
  bordo sinistro cade sempre sotto la «F» di Fabula. `form` è l'eccezione
  dichiarata per accesso, benvenuto e reimposta password.
- Ogni rotta ha il suo `meta`, costruito con `pageTitle()` di `i18n/meta.ts`.
  Restituivano tutte `{ title: "Fabula" }`: schede, cronologia, segnalibri e
  lettori di schermo non distinguevano una pagina dall'altra.
- **Un dialogo modale è `components/dialog.tsx`**, non una trappola del fuoco
  riscritta: fuoco che entra, ci resta e torna da dove era partito, Escape,
  click sul velo, pagina dietro che non scorre. Il velo si scrive
  `bg-black/60` e mai `bg-ink/50` — nel tema scuro `--ink` è chiaro e quel
  velo *schiarisce* la pagina invece di spegnerla.
- **Mai `window.confirm`.** Non traduce i suoi due pulsanti, «OK» non dice
  cosa sta per succedere, e blocca il processo. Si usa `useConfirm()`
  (`components/confirm.tsx`): il modulo resta quello di prima, cambia solo
  chi decide se l'invio parte, e il pulsante di conferma **porta il verbo
  dell'azione**. Due domande in fila non fanno leggere di più: se c'è una
  conseguenza da dire, va nel corpo della stessa finestra.
- I menu a tendina si prendono da `components/select.tsx`. Un `<select>` nudo
  si porta dietro la freccia del sistema operativo, che accanto a un campo
  disegnato da noi si vede che viene da un altro mondo: `Select` la sostituisce
  con la nostra e lascia nativo l'elenco che si apre, l'unica versione che
  funziona col dito, da tastiera e con un lettore di schermo.
- Avatar e nome insieme si prendono da `PersonInline`
  (`components/person.tsx`), e **la misura del testo si dichiara sulla riga,
  non sui pezzi**. Lo stesso sfasamento è tornato tre volte — registro, chat,
  coda di approvazione — sempre per due motivi che si sommavano. Il primo: un
  `<span className="flex items-center gap-2">` intorno ad avatar e nome. Un
  contenitore flex prende come propria linea di base quella del suo primo
  elemento, e la linea di base di un'immagine è il suo bordo inferiore: dentro
  a una riga con `items-baseline` il nome finiva sette pixel più in alto di
  tutto il resto. Il secondo: `text-sm` scritto sui fratelli ma non sul nome,
  che ereditava i 16px del documento e restava il più grande della riga.
  `PersonInline` non è un flex e non dichiara nessuna misura, quindi va bene
  in una frase come dentro a un `items-baseline`.

  Quando invece l'avatar sta in una colonna sua — il registro — l'allineamento
  si scrive con le misure e non a occhio: `text-sm/7` è una linea di 28px, cioè
  esattamente `h-7`, l'altezza dell'avatar `sm`. Con `items-start` i pezzi
  cadono al posto giusto da soli, e non resta nessun `pt-1.5` da ritoccare la
  prossima volta che cambia una misura.

- Lo stato di un oggetto passa sempre da `StateBadge`. Il colore non è mai
  l'unico portatore: parola, **forma** e, quando c'è, data.

  **Due toni.** `tone="solid"` per il catalogo e la scheda di un oggetto, dove
  la domanda si legge da lontano: su una griglia di venti schede tre velature
  hanno lo stesso peso visivo e si distinguono solo leggendole una per una.
  `tone="soft"` per gli elenchi fitti dell'admin, dove dodici pastiglie piene
  di fila diventano una coperta. La scheda del catalogo porta anche una fascia
  di stato in cima, del colore che decide `visualStateOf` — la stessa
  funzione del badge, o la scheda direbbe una cosa e la pastiglia dentro
  un'altra.

  **La forma** (`●` libero, `▪` bloccato, `◇` non prestabile) porta lo stesso
  significato senza colore: circa un uomo su dodici non distingue verde e
  rosso, e su un elenco stampato non li distingue nessuno. `NOT_BOOKABLE`
  resta un contorno anche nel tono pieno — un grigio pieno griderebbe quanto
  il rosso, mentre i segnali forti sono due (si può, non si può) e quello è
  assenza di gioco.

  Il badge riceve lo stato **di dominio** (tre più «non prestabile») e ne
  mostra uno **visivo**, perché il colore deve rispondere a una domanda sola:
  *lo prendo adesso?* `RESERVED` ne porta due opposte — con `from` la
  prenotazione deve ancora cominciare e oggi l'oggetto è libero, senza è già
  cominciata e l'oggetto non c'è. Erano lo stesso arancione, e su un oggetto
  prenotato per la settimana dopo la gente passava oltre credendolo occupato.
  Oggi il primo caso è verde con la data della prenotazione in `--muted`
  accanto (solo entro `UPCOMING_NOTE_DAYS`), il secondo è rosso come il
  ritirato. L'arancione resta sul calendario, dove la barra è appoggiata sul
  giorno a cui si riferisce e non può essere letta come «adesso».

---

## Sicurezza

Questo è il capitolo su cui l'utente ha insistito. Le regole valgono per ogni
riga nuova.

### Le regole

**Ogni action che scrive comincia con `requireUser` o `requireAdmin`**
(`app/lib/session.server.ts`). Nascondere un pulsante nell'interfaccia non
protegge niente: l'indirizzo resta raggiungibile da chiunque con `curl`.
`requireAdmin` risponde **404 e non 403**, così a chi non è admin il pannello
non risulta nemmeno esistere.

**Niente dati riservati nei loader pubblici.** `Asset.location` e
`Asset.adminNotes` non devono mai finire in una risposta senza login. I `select`
di Prisma vanno scritti a mano campo per campo: mai `include: true`, che un
giorno porterà fuori una colonna aggiunta dopo.

**Il service worker non mette mai in cache una pagina né una risposta di
loader.** Solo `/assets/*` — che Vite firma con l'impronta del contenuto nel
nome, quindi non può servire una versione vecchia — più le icone e
`offline.html`. È la regola qui sopra vista dall'altro lato: una pagina di
Fabula contiene `Asset.location`, `adminNotes` e i nomi di chi ha in prestito
cosa, e metterla in cache vuol dire lasciarla **sul disco del telefono**,
leggibile dopo l'uscita e dopo che a quella persona è stato tolto il ruolo di
admin. Sarebbe la regola dei loader aggirata dal basso, dal browser stesso,
senza che nessuna riga di codice nostro sembri sbagliata. Il prezzo — senza
rete si vede `offline.html` e non il catalogo — è il prezzo giusto.

**Nel corpo di una notifica push non vanno nomi di persona, luoghi né nomi di
oggetti.** Una notifica si legge a schermo bloccato, sul tavolo di un bar, in
mezzo alla gente: è una superficie semi-pubblica, e chi guarda quello schermo
non ha fatto l'accesso. «3 items · 2026-08-20 → 2026-08-25» basta a far capire
di cosa si tratta; il resto si vede aprendo, cioè dopo aver sbloccato. Gli
oggetti restano fuori anche se il catalogo è pubblico: il catalogo dice che
una certa attrezzatura *esiste*, una notifica direbbe a chi passa che ce
l'hai **tu, adesso, in casa**. Le email invece i nomi ce li hanno: si leggono
in una casella, non su una vetrina. Il posto in cui la regola va rispettata è
`lib/notifications.server.ts`.

**Nessun nome di persona nelle superfici pubbliche.** Il catalogo dice che un
oggetto è occupato, non chi ce l'ha. `getOccupancy` ha `withHolders`, spento di
serie: accendilo solo dopo `requireAdmin`. Per la stessa ragione lo storico
dei prestiti di un oggetto sta nella sua scheda **admin** e non in quella
pubblica: dice chi ha avuto cosa, ed è esattamente ciò che il catalogo tace.

**Le foto caricate stanno su un indirizzo pubblico**, avatar comprese:
`/uploads/*` non chiede chi sei, come per le foto del catalogo. Il nome del
file è un UUID casuale generato al caricamento e mai derivato da quello
mandato dal browser, quindi non si indovina — ma chi ha l'indirizzo lo apre.
Se un giorno servisse una foto davvero riservata, quella rotta va protetta,
non basta un nome difficile.

**Il feed iCal non ha una versione globale, apposta.** Un indirizzo `.ics`
non può chiedere chi sei — i programmi di calendario lo scaricano e basta —
quindi tutto ciò che contiene è di fatto pubblico. Un feed con le occupazioni
di tutti sarebbe stato comunque innocuo (solo nome dell'oggetto e date), ma
avrebbe risposto alla domanda sbagliata: ognuno vuole i **propri** impegni,
non doversi cercare in mezzo a quelli di chiunque altro. Da qui **un feed per
persona**, non uno condiviso.

**`User.calendarToken` è una credenziale, non un id.** Il feed personale
(`/cal/<token>.ics`, `routes/cal.$token[.]ics.tsx`) mostra posizioni e stato
dei propri prestiti a chiunque abbia quell'indirizzo, senza login — così
funziona un indirizzo iCal, e qui il contenuto non è innocuo come lo sarebbe
stato in un feed globale. Da qui: `Cache-Control: private, no-store`,
`X-Robots-Tag: noindex`, **404 muto** per un token sbagliato (la stessa
risposta per «non è mai esistito» e per «è stato revocato»), mai loggare il
token, e la rigenerazione a un clic dal profilo — che invalida il vecchio
collegamento nello stesso istante in cui ne crea uno nuovo.

**Ogni `redirect` verso un percorso che arriva dall'utente va filtrato**
(`next`, `redirectTo`). Deve cominciare per `/` e **non** per `//`, altrimenti è
un redirect aperto verso un altro sito. Vedi `signin.tsx`, `welcome.tsx`,
`language.tsx`.

**Nome e cognome non passano da `mapProfileToUser`.** Da un conto esterno il
nome arriva in una stringa sola e i campi del profilo sono due, ma scriverli
dall'accesso vorrebbe dire dichiararli a Better Auth come campi utente — e un
campo dichiarato senza `input: false` si può impostare dal corpo della
richiesta di registrazione, mentre uno *con* `input: false` fa fallire la
creazione se qualcuno prova a valorizzarlo. Il taglio si fa invece in
`/welcome`, dove c'è già la validazione delle lunghezze e dove la persona
conferma: `newUserCallbackURL` ci manda chi si registra adesso, e solo lui.

**I campi di ruolo hanno `input: false`** nella configurazione di Better Auth.
Senza, il corpo della richiesta di registrazione può contenere `role: "ADMIN"` e
chiunque si nomina amministratore da solo.

**Quello che arriva dalla fotocamera è dato, non un indirizzo.** Un adesivo QR
è un oggetto fisico: chiunque entri in magazzino può sostituirlo con uno
stampato in casa. Il testo decodificato non si passa mai a `navigate()` così
com'è — si valida che sia della nostra origine e col percorso atteso, e si
**ricostruisce** il percorso dall'identificativo catturato
(`handoverPathFrom`, in `admin.scan.tsx`). È la stessa regola del redirect
filtrato, applicata a una superficie nuova.

**Mai `dangerouslySetInnerHTML`, mai `$queryRawUnsafe`.** Al momento non ce n'è
nessuno: tienilo così. Se serve SQL grezzo, usa `Prisma.sql` con i parametri.

**I segreti stanno solo nel `.env`**, che è in `.gitignore`. Prima di un
commit, controlla cosa stai includendo.

### Cosa è già stato messo e provato

| Difesa | Dove | Verificato |
| --- | --- | --- |
| Limite di frequenza sull'accesso | `auth.server.ts` | 3 codici al minuto, poi 429 |
| IP reale dietro Cloudflare | `advanced.ipAddress` | vedi sotto |
| `SESSION_SECRET` obbligatoria in produzione | `auth.server.ts` | l'avvio fallisce se manca |
| `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors`, `Permissions-Policy` | `root.tsx` `headers()` | presenti nella risposta — su `Permissions-Policy` vedi la trappola della fotocamera |
| HSTS un anno | `root.tsx`, solo produzione | — |
| Password minimo 10 caratteri | `auth.server.ts` | — |
| Collegamento account solo a parità di indirizzo | `account.accountLinking` | `allowDifferentEmails` spento |
| Postgres esposto solo su `127.0.0.1` | `docker-compose.yml` | — |

**`advanced.ipAddress.ipAddressHeaders` non va tolto.** Dietro al tunnel
Cloudflare tutte le richieste arrivano dallo stesso indirizzo: senza quella
riga, Better Auth mette tutti in un unico secchio condiviso, il limite diventa
tre codici al minuto *per l'intera associazione*, e chiunque può bloccare
l'accesso a tutti consumandoli. Better Auth stesso lo segnala nei log.

### Cosa resta aperto

- **Nessuna `Content-Security-Policy` completa.** React Router mette in pagina
  uno script in linea con i dati dei loader, quindi una politica seria richiede
  i «nonce» generati a ogni risposta. C'è solo `frame-ancestors`, che è la parte
  utile contro il clickjacking e non rompe nulla.
- **Il limite di frequenza sta in memoria**, quindi si azzera a ogni riavvio e
  non si condivide fra processi. Con un processo solo va bene; se un giorno se
  ne mettono due, va spostato su database.
- **L'emettitore del canale dal vivo ha lo stesso limite** e per la stessa
  ragione (`lib/events.server.ts`): vive dentro al processo. Con due processi,
  un messaggio scritto su A non sveglia una scheda collegata a B, e la
  sostituzione è `LISTEN/NOTIFY` di Postgres — una ventina di righe, stessa
  forma. **Le due cose vanno spostate insieme**: sono la stessa assunzione.
- **Il registro degli admin non copre le modifiche di campo.** Rinominare un
  oggetto, cambiarne la descrizione o la categoria non lascia traccia: è una
  scelta, non una dimenticanza (sono azioni reversibili e a basso rischio, e
  registrarle riempirebbe il registro di rumore). Se un giorno servisse,
  `logAdminAction` è già generico abbastanza.
- **Un `AdminAction` non ha una chiave esterna verso il suo bersaglio**, e non
  è un difetto da correggere: un vincolo cancellerebbe in cascata proprio la
  riga che dice «questo oggetto è stato eliminato». `targetId` che punta al
  vuoto è normale, e `detail` è il testo che sopravvive.
- **`AdminAction.actor` invece è `onDelete: Cascade`, e va cambiato il giorno
  in cui si potrà cancellare un account.** Oggi non si può — `/admin/members`
  fa solo ruolo e reset, e il plugin `deleteUser` di Better Auth è spento —
  quindi il caso non esiste. Ma cancellare una persona cancellerebbe tutte le
  sue righe di registro, cioè proprio la traccia di chi ha più motivo di
  volerla sparire. Correzione minima quando servirà: `actorId` opzionale con
  `SetNull`, e il nome dell'attore scritto dentro `detail` come si fa già per
  il bersaglio.

---

## Aspetto

**Va allineato al sito dell'associazione, e oggi non lo è.** L'attuale palette
blu-inchiostro è stata scelta prima di conoscere mamabz.com.

La direzione giusta: **monocromatica** (bianco, nero, grigi) con **accento
rosso** (il cuore del logo), carattere **Mattone** di Nunzio Mazzaferro e
Collletttivo. Layout minimale, contenuto prima della decorazione.

Mattone **non sta su Google Fonts**: va scaricato e servito da `public/fonts/`.
Non inventare un accento diverso dal rosso.

### I token, il tema, e le due regole che li tengono in piedi

I colori sono tutti in `app/app.css`, quindi il cambio è quasi solo una
sostituzione di valori. **Ogni token dichiara le due tinte sulla stessa riga**
con `light-dark(chiaro, scuro)`: non ci sono più due elenchi da tenere
allineati, e il rapporto di contrasto annotato accanto vale per tutti e due i
valori perché li vede tutti e due.

*(La vecchia regola era «ogni colore va definito anche fuori dal blocco del
tema scuro, o sparisce nel tema chiaro». Non serve più, ed è sparita con i due
elenchi che la rendevano necessaria — se la trovi citata da qualche parte,
quella citazione è vecchia.)*

**Il tema si può anche scegliere**, dal profilo: chiaro, scuro o automatico
(`lib/theme.ts`, `lib/theme.server.ts`, `routes/theme.tsx`). È una preferenza
del **dispositivo** e non della persona — solo cookie, nessuna colonna, nessuna
migrazione — perché nessuno la legge lato server e volere lo scuro sul telefono
e il chiaro sul portatile è il caso normale. Il cookie si legge nel loader di
`root.tsx` e diventa `data-theme` sull'`<html>` **prima che la pagina parta**:
con la scelta in `localStorage` chi apre Fabula al buio si prende un lampo
bianco a ogni caricamento. `auto` non mette nessun attributo — l'automatico è
l'assenza di `data-theme`, non un terzo caso da tenere allineato.

**Il rosso del marchio e il rosso «occupato» si scontreranno**, ed è la sola
cosa da sapere prima di iniziare il rebrand. La difesa è già in piedi e va
solo rispettata: gli stati usano **token propri** (`--out`, `--free`,
`--idle`, più le versioni `-solid`) e **mai `--accent`**. Quando arriverà il
rosso di Material Matters, `--out` potrà scendere verso un bordeaux profondo
o verso l'inchiostro pieno **senza toccare una riga di componente**. Chi
cambia quei valori ricalcola i rapporti e li riscrive accanto.

### Le pelli — `data-skin`, un secondo stile scelto dall'utente

Oltre al tema c'è una seconda preferenza, gemella nel meccanismo:
`data-skin` sull'`<html>`, letto dal cookie `skin` nel loader di `root.tsx`,
`classic` come assenza di attributo. `classic` è quello di sempre; `riso` è
il primo stile alternativo, ispirato al mockup «Magenta protagonista»
(VG5000 + Departure Mono, bordi da 2px, intestazione e piè di pagina a
fascia). Si sceglie dal menu impostazioni (`SettingsMenu` in
`site-header.tsx`) o da «Aspetto» in `/account`, esattamente come il tema.

**React non sa mai quale pelle è attiva.** Colori, caratteri, spessore dei
bordi e persino i glifi di stato (`StateBadge`, `content: var(--glyph)` in
CSS) sono tutti token letti da `app.css` — nessun componente fa `if (skin ===
…)`. L'unica eccezione dichiarata è lo spessore dei bordi: Tailwind scrive
`border-width: 1px` letterale dentro alla classe `border*`, quindi
`[data-skin="riso"] :where(.border) { border-width: var(--rule-width) }`
(e le varianti `-t/-r/-b/-l/-y`) sono l'unico posto che aggira una utility di
Tailwind invece di limitarsi a ridefinire una variabile.

**Per aggiungere una pelle nuova**: un blocco `:root[data-skin="nome"]` in
`app.css` che ridichiara gli stessi token di `:root` (colori con
`light-dark()`, `--rule-width`, `--btn-*`, `--glyph-*`, `--chrome-*`,
`--brand`), più `SKINS` in `lib/skin.ts`. Se serve un carattere non su Google
Fonts, va in `app/fonts/` (non `public/fonts/`): da lì Vite lo firma con
l'impronta del contenuto e lo serve da `/assets/*`, l'unico percorso che il
service worker ha il permesso di mettere in cache — vedi *Sicurezza*. Un
`@font-face` dichiarato ma non usato da nessun testo attivo non scarica
niente: chi resta su un'altra pelle non paga il peso del carattere.

**Il telaio** (intestazione e piè di pagina) legge `--chrome-bg` /
`--chrome-ink` / `--chrome-muted` / `--chrome-rule`, non `--card` /`--ink` /
`--muted` / `--rule` direttamente — così una pelle può dargli un fondo pieno
senza toccare `site-header.tsx` o `site-footer.tsx`. **La barra
dell'amministrazione fa eccezione apposta**: resta sempre `--admin-bg` /
`--admin-rule`, neutra in ogni pelle, perché gli unici testi che ci stanno
sopra (`LINK_ADMIN` in `site-header.tsx`) sono pensati per un fondo chiaro e
non per una fascia colorata. `LINK_CHROME` è la coppia per la barra pubblica.
Chi introduce un elemento nuovo nell'intestazione deve scegliere la coppia
giusta in base a dove sta per finire, non dare per scontato `--ink`/`--muted`.

VG5000 nel bundle originale porta **solo il peso 400**: l'interfaccia chiede
anche 500 e 600, e `font-synthesis: none` nel blocco `riso` impedisce il
grassetto finto invece di lasciarlo storto. Prendere i pesi veri da
velvetyne.fr (OFL) resta da fare.

**1. Ogni token semantico dice una cosa sola.** `--out` significa
«indisponibile o guasto». Quando è servito un fondo per la modalità admin è
stato preso in prestito `--out-bg`, e per mesi l'intestazione ha detto
«errore» a chiunque avesse i permessi — rosa pallido nel tema chiaro. Se serve
un colore nuovo si aggiunge un token nuovo: da qui `--admin-bg` /
`--admin-rule` per la barra dell'admin e `--idle` / `--idle-bg` per «non
prestabile», che non è un guasto. Questa regola è anche ciò che rende
possibile il passaggio al rosso: finché il rosso significa «rotto», non può
diventare l'accento del marchio.

**2. Sopra un fondo pieno di accento ci va `--on-accent`, mai `white`.** Nel
tema scuro l'accento è chiaro: bianco su `#86a4ee` fa 2,45:1 e non si legge.
Il difetto era in dodici pulsanti primari su otto file, cioè in ogni schermata
con un'azione principale. Oggi `--on-accent` vale bianco nel tema chiaro e
inchiostro in quello scuro, 7,58:1 in tutti e due.

Stessa trappola con le velature: `bg-ink/50` su un modale *schiarisce* la
pagina nel tema scuro, perché `--ink` lì è chiaro. Un velo si scrive
`bg-black/60`.

Tutte le coppie testo/fondo dei token stanno sopra 4,5:1 in entrambi i temi, e
i rapporti sono annotati accanto ai valori in `app.css`. Se ne cambi uno,
ricalcola: `--muted` porta tutte le etichette piccole, `--faint` è solo
decorazione (monogrammi segnaposto) e non va usato per testo che informa.

**Il telefono conta.** L'associazione consegna oggetti di persona, quindi la
piattaforma verrà usata in magazzino col telefono in mano. Le altezze minime
dei pulsanti (44px, 36px nelle tabelle admin) nascono da lì, non da un
capriccio: vedi `components/button.tsx`.

---

## Struttura

```
app/
  routes/ — pubblico
    catalogue.tsx       il catalogo pubblico, con ricerca
    item.tsx            la scheda di un oggetto (pubblica)
    availability.tsx    sole risorse: «liberi in queste date?»
    calendar.tsx        la timeline oggetti × giorni, elenco sul telefono
    cal.$token[.]ics.tsx  il feed iCal, uno per persona — il token è la
      credenziale, niente esportazione globale
    info.tsx            chi c'è dietro Fabula: collettivo, persone, partner
    uploads.tsx         serve le foto caricate, pubblico apposta (vedi Sicurezza)
    h.$code.tsx         l'indirizzo corto stampato sugli adesivi: rimanda alla consegna

  routes/ — accesso e profilo
    signin.tsx          accesso: codice, password, Google, Microsoft
    welcome.tsx         il nome, chiesto una volta al primo accesso
    reset-password.tsx  imposta una password da un link — anche il primo utilizzo
    account.tsx         il proprio profilo: foto, nome, alias, lingua
    api.auth.$.tsx      gestore unico di Better Auth
    api.stream.tsx      il canale dal vivo: colpetti, mai contenuti
    language.tsx        cambio lingua (scrive il cookie)

  routes/ — richieste (chi prende in prestito)
    requests.tsx        «le mie richieste»: elenco (GET) + crea dal carrello (POST)
    request-detail.tsx  il dettaglio: date, annulla, chat — e, per l'admin, approva/rifiuta,
      ritiro/riconsegna per oggetto, nota, promemoria

  routes/ — solo admin
    admin.tsx                  il Centro: coda, messaggi, oggi, ritardi
    admin.requests.tsx         rimanda al Centro (segnalibri vecchi)
    admin.members.tsx          i soci: ruolo e link di reset password
    admin.assets.tsx           gli oggetti: ricerca, filtro, gruppi per categoria
    admin.assets.$id.tsx       scheda di un oggetto: modifica, foto, QR, storico, archivia/elimina
    admin.assets.new.tsx       nuovo oggetto
    admin.categories.tsx       le categorie: crea, rinomina, riordina, elimina
    admin.kits.tsx             i kit, con i pezzi in chiaro su ogni riga
    admin.kits.$id.tsx         scheda di un kit
    admin.kits.new.tsx         nuovo kit
    admin.scan.tsx             lo scanner: la fotocamera che legge gli adesivi
    admin.handover.$assetId.tsx  la consegna diretta — l'indirizzo dentro al QR
    admin.log.tsx              il registro: chi ha fatto cosa

  components/
    button.tsx             l'unico pulsante
    page.tsx               l'unico guscio di pagina
    select.tsx             l'unico menu a tendina
    state-badge.tsx        i quattro stati, mai solo colore
    admin-badge.tsx        l'etichetta ADMIN, ovunque serva
    person.tsx             <PersonName> e <Avatar>
    site-header.tsx        intestazione, menu profilo, menu impostazioni
    site-footer.tsx        il piè di pagina: collegamenti e versione
    partners.tsx           i marchi dei partner, pagina iniziale e /info
    cart-bar.tsx           il carrello e il foglio della richiesta
    date-range-fields.tsx  le date, condivise fra foglio e dettaglio
    photo-picker.tsx       le foto: quelle che ci sono e quelle in arrivo
    asset-fields.tsx       il modulo di un oggetto (nome, categoria, foto, note)
    kit-fields.tsx         il modulo di un kit e il selettore dei pezzi
    person-picker.tsx      scegliere una persona: il fratello a scelta singola di AssetPicker
    admin-tabs.tsx         oggetti · kit · categorie, le tre schede admin

  lib/
    availability.server.ts   il motore di disponibilità
    availability.shared.ts   i tetti di durata, anche per il browser
    db.server.ts             il client Prisma, uno solo per tutta l'applicazione
    session.server.ts        getUser / requireUser / requireAdmin
    auth.server.ts           configurazione dell'accesso (Better Auth)
    auth-client.ts           il client di Better Auth, lato browser
    audit.server.ts          logAdminAction: il registro, una funzione sola
    inbox.server.ts          le domande del Centro (l'unico SQL grezzo, col perché)
    events.server.ts         la campanella del canale dal vivo
    use-live.ts              l'aggancio nel browser: apre, ricarica, ripiega
    qr.server.ts             il QR di un oggetto, e l'indirizzo che ci sta dentro
    notifications.server.ts  tutte le email di una richiesta, in un posto solo
    reminders.server.ts      lo spazzatore orario del promemoria automatico
    email.server.ts          Resend, con ripiego a terminale
    ical.server.ts           generazione iCalendar
    calendar-token.server.ts il token del calendario personale: crea, rigenera
    uploads.server.ts        foto degli oggetti (due file) e avatar (uno)
    person.ts                alias, nome per esteso, etichetta per gli admin
    request-status.ts        le etichette dei quattro stati, in un posto solo
    categories.ts            slug e nome ripulito, anche per il browser
    categories.server.ts     la categoria creata dalla scheda di un oggetto
    kits.server.ts           gli oggetti da spuntare, e la riscrittura dei pezzi
    initials.ts              le iniziali per i segnaposto
    use-cart.ts              il carrello, prima dell'invio
    version.ts               versionLabel(): versione, build e data in un posto solo

  i18n/    tre lingue, tipizzate + i titoli delle pagine
  app.css  i token, con i rapporti di contrasto annotati

prisma/schema.prisma    dieci tabelle nostre + tre di Better Auth (Session, Account, Verification)
```

`availability.shared.ts` esiste per una ragione sola: `availability.server.ts`
importa il database, quindi un componente che ne prendesse `MAX_ORDINARY_SPAN_DAYS`
si porterebbe Prisma dentro al pacchetto del browser. I due tetti di durata
servono da entrambe le parti e devono restare **lo stesso numero**.

### Il canale dal vivo

La chat di una richiesta e il Centro si aggiornano da soli. Tre file:
`lib/events.server.ts` (la campanella), `routes/api.stream.tsx` (il canale),
`lib/use-live.ts` (l'aggancio nel browser).

**La regola che rende la cosa difendibile, e che non va rotta:**

> **Sul canale non passa mai un contenuto.** Il server manda un colpetto — «la
> richiesta X è cambiata» — e il browser ricarica il loader che esisteva già,
> con `loadAuthorized` e i suoi `select` scritti a mano. Nessun campo può
> uscire da una strada nuova, perché **non c'è una strada nuova**: c'è una
> campanella.

Da qui il resto: `api.stream.tsx` non sceglie campi perché non ne manda
nessuno, e ripete comunque la stessa autorizzazione del dettaglio — 404 a chi
non c'entra, perché «tanto l'id è difficile da indovinare» non è una difesa.

**Server-Sent Events e non WebSocket.** Il canale serve in una direzione sola
(il browser scrive già con i moduli), passa da Cloudflare e da Traefik senza
configurazione, e non obbliga a sostituire `react-router-serve` con un Express
scritto a mano. Nessuna dipendenza in più.

Le cose che si scoprono solo sbattendoci:

- **Il battito ogni 25 secondi non è un vezzo.** Sotto al timeout più corto
  che si incontra fra proxy e reti mobili: senza, la connessione viene
  tagliata, il ripiego entra in funzione e sembra che il canale non funzioni.
  La riga che comincia per `:` è un commento del protocollo — tiene viva la
  connessione e non innesca niente.
- **La pulizia sull'`abort` è obbligatoria.** Senza, ogni scheda chiusa lascia
  un ascoltatore attaccato all'emettitore e un intervallo acceso: la memoria
  del processo sale e non scende mai. Non si vede finché il server non è su da
  una settimana. C'è anche un tetto di cinque flussi per persona.
- **Il canale si apre solo a scheda visibile**, e tornando in primo piano
  ricarica subito: quello è il momento in cui può essere cambiato qualcosa
  mentre non si guardava. Una scheda dimenticata in fondo alla finestra non
  deve tenere una connessione occupata.
- **Dopo tre errori di fila si passa a un giro ogni quindici secondi.** Ci
  sono reti a cui le connessioni lunghe non sopravvivono, e lì un canale che
  si riapre in continuazione è peggio del sondaggio. Senza il ripiego la
  funzione sarebbe «di solito funziona», che per un messaggio atteso non
  basta.
- **In sviluppo il canale si apre due volte e la prima si chiude subito**:
  React monta e rimonta ogni componente, la pulizia dell'effetto fa il suo
  lavoro. Nel pannello Rete si vede un `ERR_ABORTED` che non è un guasto.
- **Chi aggiunge un intento a `request-detail.tsx` deve rispondere con
  `changed()`**, non con un `return` scritto a mano: era ripetuto sette volte,
  e dimenticarne uno dà una pagina che si aggiorna *quasi* sempre — il difetto
  che nessuno segnala e per cui tutti smettono di fidarsi.
- **Un service worker non deve intercettare `/api/stream`.** Un flusso
  trattato come una richiesta normale si rompe in modo difficile da
  diagnosticare: la connessione sembra aperta e non arriva mai niente.

Il limite del processo unico è scritto in *Sicurezza → Cosa resta aperto*,
accanto a quello del limite di frequenza: sono la stessa assunzione e si
spostano insieme.

### L'app installabile e le notifiche

Due metà indipendenti, e conviene tenerle separate anche mentalmente: **il
guscio** (Fabula si installa) e **il canale** (ogni persona sceglie da dove
essere avvisata). La seconda funziona anche senza la prima, tranne che su
iPhone — vedi più sotto, è il vincolo che decide tutto.

**Il guscio.** `public/manifest.webmanifest`, `public/sw.js`,
`public/offline.html`, `public/icons/`, più `components/pwa.tsx` che registra
il service worker e cattura l'evento di installazione. In `root.tsx` ci sono i
`links()`, i `<meta>` che iOS legge al posto del manifesto, e i **due**
`theme-color` per tema chiaro e scuro: il manifesto ne accetta uno solo, che
sarebbe per forza sbagliato per metà delle persone.

**Le icone non si disegnano, si generano.** `pnpm icons`
(`scripts/icons.ts`). Il logo consegnato è un lettering largo 3,86:1 e dentro
a un quadrato da 48 pixel non si legge, quindi l'icona è la sola **F**, che è
già quasi quadrata. Il colore del marchio (`#ec008c`) sta scritto in due posti
soli — quello script e `components/logo.tsx` — ed è deliberato: le icone
vivono **fuori** da Fabula, sulla schermata Home e dentro a una notifica, dove
i token di `app.css` non arrivano e il tema chiaro/scuro non esiste. Nota per
il rebrand: quel magenta non è il rosso di Material Matters (vedi *Aspetto*).
È il file che ci è stato dato, quindi vince, ma è la prima cosa da rivedere.

**La cache è una regola di sicurezza**, ed è scritta per intero in
*Sicurezza → Le regole*. Riassunta: mai una pagina, mai un `.data`, solo
`/assets/*` e le icone. E `/api/stream` si lascia passare senza toccarlo.

**Il canale.** `lib/push.server.ts` è il gemello di `email.server.ts`: stessa
forma, stessa promessa che un errore non faccia mai fallire l'azione che l'ha
innescato. Qui però una libreria (`web-push`) si paga da sola — una notifica
va cifrata da capo a fondo con ECDH e `aes128gcm` e la chiave del server
firmata come JWT VAPID, cioè crittografia vera, non una POST con un token.

**`EXPERIMENTAL` — spento apposta, non per chiavi mancanti.** Il 28 agosto
2026 le chiavi VAPID sono state impostate ovunque e il giro provato per
intero: l'iscrizione arriva al server, il server la salva, `web-push` la
manda senza sollevare errori — ma su desktop (macOS + Brave, il caso
provato) non compare mai a schermo. Permesso del sito concesso, servizi
push di Google riattivati in Brave, niente nei log: la causa non si è fatta
trovare da remoto. `PUSH_NOTIFICATIONS_ENABLED` in `push.server.ts` la
spegne con una bandiera sola, senza toccare il resto del giro — riportarla
a `true` quando si riprende in mano, magari direttamente su un telefono
vero.

`lib/notifications.server.ts` è **l'unico posto che legge
`User.notifyChannel`**, e quella singolarità è ciò che tiene in piedi il
confine più importante:

> La preferenza vale **solo** per gli avvisi di prestito. Codice di accesso,
> reimpostazione della password e comunicazioni sulla piattaforma restano
> email, sempre, per chiunque.

Una notifica che non arriva è un fastidio; un codice di accesso che non arriva
chiude fuori una persona dalla piattaforma. Per questo `notifyChannel` non sta
in `CurrentUser`: chi volesse consultarlo altrove deve andarselo a prendere, e
accorgersi di quello che sta facendo.

**Tre difese contro il modo in cui le notifiche falliscono, cioè in silenzio.**
Un'iscrizione push muore senza dirlo a nessuno — dati del browser puliti,
icona tolta dalla schermata Home, mesi di inattività su iOS:

1. chi ha scelto `PUSH` ma non ha nessun dispositivo vivo **riceve comunque
   l'email**, sempre (`deliver`);
2. le iscrizioni morte **si cancellano da sole** sul 404 o 410 del servizio
   push, e solo su quelli — ogni altro errore non cancella niente, o un guasto
   temporaneo di Google disiscriverebbe tutti;
3. `deliver` **restituisce se è arrivato qualcosa** invece di `void`, ed è il
   valore su cui lo spazzatore decide se scrivere la riga in `ReminderLog`.

**I destinatari degli avvisi admin vengono dal database** (ruolo `ADMIN`),
ciascuno sul proprio canale. `ADMIN_EMAILS` resta per chi non ha un account —
la casella condivisa dell'associazione — ma gli indirizzi che coincidono con
un admin registrato **vengono scartati** (`extraAdminEmails`), o chi ha scelto
«solo notifiche» continuerebbe a ricevere la posta dalla porta di servizio,
che è esattamente il problema che la preferenza doveva risolvere.

**Un'iscrizione è del dispositivo, la preferenza è della persona.** Telefono e
portatile sono due righe in `PushSubscription` e due righe nel profilo. Chi
non lo capisce accende le notifiche sul portatile, esce dall'ufficio e
conclude che non funzionano: è per questo che la schermata mostra l'elenco dei
dispositivi con la data e la marca «questo», invece di un interruttore solo.

**iPhone, ed è il vincolo che decide tutto.** Le notifiche web su iOS esistono
dal 16.4, ma **solo** se Fabula è stata aggiunta alla schermata Home. Non c'è
nessun evento da intercettare e nessun pulsante «installa» da mostrare: la
persona deve toccare Condividi → Aggiungi alla schermata Home, e va spiegato a
voce le prime volte. Per gli admin con iPhone la PWA non è un'opzione fra le
altre, è **il prerequisito** — ed è la ragione per cui l'invito a installare
vive dentro alla sezione delle notifiche in `/account` e non in una barra che
galleggia. Se il permesso viene negato una volta, dal sito non si può più
chiedere: si passa dalle impostazioni del sistema, e il testo lo dice, o si
preme un pulsante che non fa niente e si conclude che è rotto.

**Le chiavi VAPID sono un segreto con memoria.** Vedi *Backup automatico*.

**Cosa non si ottiene, e non è una svista:** presenza sull'App Store (servirebbe
un involucro, 99 $/anno e una revisione a ogni versione — e se un giorno
servisse, la PWA fatta ora è il materiale di partenza), e uso serio senza rete,
che è una conseguenza voluta della regola della cache.

### Il QR e la consegna diretta

Si stampa un adesivo per oggetto, lo si inquadra col telefono, si sceglie a
chi darlo e fino a quando. Quattro file: `lib/qr.server.ts` genera il codice,
`routes/admin.scan.tsx` lo legge, `routes/h.$code.tsx` traduce l'indirizzo
corto dell'adesivo, `routes/admin.handover.$assetId.tsx` consegna.

**Lo stesso adesivo ha due destinazioni, decise da chi lo inquadra.**
`routes/h.$code.tsx` chiama `getUser` e smista: un **admin** finisce sulla
consegna diretta, chiunque altro — anonimo o socio — finisce sulla scheda
pubblica dell'oggetto (`/items/:id`), foto e descrizione comprese, senza che
gli venga mai chiesto di accedere. Nessun `requireUser`/`requireAdmin` in
questa rotta: entrambe le pagine di destinazione sono già protette per conto
proprio, e bloccare qui vorrebbe dire mandare chi non è admin su un 404
invece che sulla scheda, dopo che ha appena inquadrato un adesivo.

**Quello che nasce è una `Request` normale**, già `APPROVED` con il suo
`RequestItem` già `pickedUpAt` — lo stato in cui una richiesta ordinaria
arriva dopo tre passaggi invece che dopo uno. È il motivo per cui questa
funzione non ha richiesto nessuna tabella nuova, e per cui chat, riconsegna,
promemoria automatico e storico funzionano su una consegna diretta senza una
riga in più. Se ti trovi a inventare un modello parallelo per i prestiti
«veloci», fermati: è già tutto lì.

Due regole del percorso ordinario **non** valgono qui, di proposito:

- **Niente tetto di sette giorni né motivo obbligatorio.** Quel tetto frena
  l'autoservizio dei soci, non un admin che ha la persona davanti. Resta il
  tetto assoluto `MAX_SPECIAL_SPAN_DAYS`, che difende dal dito storto.
- **Il controllo di sovrapposizione invece resta, senza eccezioni**
  (`getBusyAssetIds`), insieme a `isBookable`. Un oggetto è uno: consegnarlo
  due volte è la sola cosa che il database non può rimediare dopo.

**Il testo letto dalla fotocamera non è fidato.** Un adesivo è un oggetto
fisico che chiunque passi in magazzino può sostituire con uno stampato in
casa, e un QR può contenere qualunque indirizzo. Vale la stessa regola dei
redirect che arrivano dall'utente: `handoverPathFrom` accetta solo un
indirizzo di *questa* origine col percorso atteso, e **ricostruisce** il
percorso dall'identificativo catturato invece di riusare quello letto — così
query e frammenti non passano. Accetta **due forme**: quella corta e maiuscola
stampata oggi (`/H/CMT3…`) e quella lunga di prima
(`/admin/handover/cmt3…`), che resta valida perché un adesivo già attaccato
non si stacca da solo. Se tocchi quella funzione, ricontrolla i casi: altro
host, `../`, schema `javascript:`, id con una barra dentro, e la coppia
maiuscolo/minuscolo.

Le cose che si scoprono solo sbattendoci:

- **Il QR contiene un indirizzo intero, non l'id nudo.** Costa una trentina di
  caratteri e in cambio l'adesivo funziona anche con la fotocamera di sistema
  del telefono, che di un `cmf3x9k2p0000` non saprebbe che fare.
- **L'indirizzo viene da `APP_URL`**, non dall'origine della richiesta: un
  adesivo è per sempre, e generarli mentre si lavora su `localhost` vorrebbe
  dire stampare etichette morte. Di conseguenza **né `/h/:code` né
  `/admin/handover/:assetId` si rinominano a cuor leggero**: gli adesivi già
  attaccati continuerebbero a puntare lì.
- **`facingMode: "environment"` non basta a prendere la fotocamera giusta.**
  Chiede «una di dietro», e su Android il browser ne consegna spesso una
  qualsiasi — capita la grandangolare, che a venti centimetri da un adesivo
  restituisce un quadratino illeggibile. Le etichette Android hanno la forma
  `camera2 0, facing back`, e **quel numero è l'ordine deciso dal
  produttore**: lo zero è la principale, quella che si apre nell'app
  Fotocamera. `pickRearCamera` (in `admin.scan.tsx`, funzione pura e coperta
  da casi di prova) scarta le posteriori che si dichiarano ultra, tele, macro,
  profondità o monocromatiche e fra le altre prende l'indice più basso. Su
  iPhone non ci sono indici e vale il solo filtro sui nomi — attenzione che
  «wide» da solo **non** va scartato, o si butta via «Back Dual Wide Camera»,
  che è proprio la principale.
  Le etichette esistono **solo dopo** che il permesso è stato dato, quindi
  l'ordine obbligato è: parti con `environment`, poi elenca, poi correggi.
- **La fotocamera parte da sola all'apertura della pagina**, e il pulsante
  resta solo come ritorno quando l'avvio fallisce. Su iOS il permesso viene
  chiesto anche senza un tocco finché la scheda è in primo piano; nei browser
  dentro ad altre app (WKWebView) può non bastare, ed è il caso che il
  pulsante di ripiego copre. Serve una guardia (`startedRef`) contro il doppio
  avvio: in sviluppo React monta e rimonta ogni componente, e senza partirebbero
  due scanner sulla stessa fotocamera.
- **L'adesivo è corto e maiuscolo apposta, e questo è già fatto.** Dentro al
  QR non c'è `/admin/handover/<cuid>` ma `HTTPS://…/H/<CUID>`
  (`shortHandoverUrl` in `qr.server.ts`), e la rotta `h.$code.tsx` rimette in
  minuscolo e rimanda alla consegna. Due trucchi che si sommano: tredici
  caratteri in meno, e il maiuscolo che fa entrare il codice nella **modalità
  alfanumerica** del QR — undici bit ogni due caratteri invece di otto per
  carattere. Una sola minuscola butterebbe tutto in modalità byte.
  Misurato su un adesivo da 4 cm: da 37×37 a **29×29 moduli**, cioè da 1,08 a
  1,38 mm per modulo, +28%. Un modulo più grande è la differenza fra leggere a
  venti centimetri e a quaranta.
  Si potrebbe scendere ancora a 25×25 con un codice di otto caratteri al posto
  del cuid, ma quello vuole una colonna nuova e la sua unicità da garantire:
  non è stato fatto, e va deciso **prima** di stampare gli adesivi.

- **Se un giorno lo scanner risultasse lento, restano due cose da guardare.**

  1. **Su iPhone il decodificatore è quello lento, e non per colpa nostra.**
     Safari non implementa `BarcodeDetector`, e siccome su iOS ogni browser è
     obbligato a usare WebKit non lo implementa nessuno — nemmeno Chrome per
     iPhone. Lì `qr-scanner` ripiega sul suo decodificatore JavaScript.
     L'alternativa è `zxing-wasm` (ZXing-C++ in WebAssembly): circa 2× più
     veloce e più tollerante su codici sfocati o storti. Verificato che legge
     il nostro QR anche disegnato a 80 pixel. **Va però fatto restando dentro
     a un worker** — vedi la trappola del ciclo scritto a mano qui sotto.
  2. **Su Android non c'è niente da guadagnare**: lì `BarcodeDetector` c'è, e
     a leggere è il sistema operativo. Sopra ci sono solo i prodotti
     commerciali a pagamento.

- **`focusMode: "continuous"` è l'accorgimento che cambia di più.** Senza, un
  adesivo a venti centimetri resta sfocato finché la fotocamera non ci ripensa
  da sola, e nel frattempo sembra che lo scanner sia rotto. Su iOS
  `getCapabilities()` non dice quasi niente e la chiamata non fa nulla:
  nessun danno, il telefono mette a fuoco per conto suo.

- **Due strade già provate e scartate, per non rifarle.**

  **Lo zoom automatico** — salire di zoom da soli quando non si legge niente —
  è stato scritto, provato e tolto. Non funziona come sembra: allontana
  l'inquadratura proprio mentre chi scansiona sta centrando l'adesivo. Per
  fare quello che fa Telegram bisognerebbe sapere *dove* è il QR prima di
  averlo letto, e nessun decodificatore raggiungibile da un browser lo
  racconta. Se torna la tentazione, la risposta è no.

  **Riscrivere il ciclo a mano** — fotocamera, cattura dei fotogrammi e
  decodifica scritti qui invece che presi da `qr-scanner`, per poter leggere
  aree più grandi — è stato fatto e annullato dopo la prova sul campo. Sulla
  carta era meglio: `qr-scanner` legge un quadrato centrale ridotto a 400
  pixel, e un ciclo proprio permette di leggere tutto il fotogramma e un
  ritaglio centrale a risoluzione piena. **Nella pratica era peggio**, e il
  motivo è uno solo: `qr-scanner` decodifica in un *web worker*, il ciclo
  scritto a mano lo faceva sul thread principale. Su un telefono si vede —
  l'anteprima scatta e tutto sembra più lento, anche quando la lettura non lo
  è. Chi ci riprova deve partire da lì: **il decodificatore va in un worker**,
  altrimenti non c'è area di lettura che tenga.
- **Lo scanner vale anche da computer, con la webcam.** `preferredCamera:
  "environment"` viene chiesto dalla libreria come vincolo *esatto*, e un Mac
  senza fotocamera posteriore risponde `OverconstrainedError` — verificato.
  Finisce bene lo stesso perché `qr-scanner` riprova senza quel vincolo, ma
  quel ripiego può prendere la fotocamera sbagliata: da qui la tendina di
  scelta, che compare solo con più di una. L'elenco si chiede **dopo**
  l'avvio, perché prima del permesso le etichette arrivano vuote.
- **`Permissions-Policy: camera=()` spegne la fotocamera anche a noi.** La
  lista vuota vuol dire «nessuna origine, noi compresi», non «nessun terzo».
  Quella riga stava in `root.tsx` da prima che esistesse uno scanner, e il
  sintomo era crudele: il browser **non chiedeva mai** il permesso, e darlo a
  mano nelle impostazioni non cambiava niente, perché la decisione era già
  presa dall'intestazione. Ora è `camera=(self)`; microfono, posizione e
  pagamenti restano vuoti perché quelli davvero non servono. Se un giorno lo
  scanner smette di funzionare «senza motivo», questa è la prima riga da
  guardare — `document.featurePolicy.allowsFeature("camera")` risponde in un
  colpo, e `diagnoseCameraFailure` lo chiede per primo apposta.
- **Il `<video>` dello scanner non si nasconde mai con `display: none`.** Un
  video nascosto così non disegna fotogrammi — il canvas che deve leggere il
  QR riceve nero — e `offsetWidth`/`offsetHeight`, con cui `qr-scanner`
  calcola l'area di lettura e piazza la cornice gialla, valgono **zero**
  (misurato). La libreria sistema da sola l'*attributo* `hidden`, ma contro
  una classe CSS non può niente: il sintomo era la fotocamera che si accendeva
  senza mostrare nulla e senza leggere mai un codice, su computer e telefono
  insieme. Il messaggio di stato va **sopra** al video, non al posto suo.
  Per la stessa ragione il contenitore è `relative`: la cornice è un figlio
  assoluto del genitore del video, e senza un genitore posizionato si àncora
  a un antenato qualsiasi.
- **`qr-scanner` non dice mai perché non è partita.** Prova una lista di
  vincoli, inghiotte l'errore di ognuno in un `catch` vuoto e alla fine
  rilancia la stringa `"Camera not found."`: permesso negato e assenza di
  fotocamera arrivano identici, e sono i due casi con la via d'uscita più
  diversa. Per questo `diagnoseCameraFailure` richiede a parte lo stato del
  permesso — senza, a chi negava il permesso si finiva per consigliare HTTPS.
- **`getUserMedia` esiste solo in un contesto sicuro.** `localhost` va bene,
  `192.168.x.x` no: **per provare dal telefono in sviluppo si passa dal
  tunnel Cloudflare**, non dall'indirizzo IP del computer. E il simulatore
  iOS non ha una fotocamera vera — la prova finale si fa su un telefono.

`qr-scanner` e non `BarcodeDetector`: quest'ultimo è già nel browser e non
costerebbe niente, ma **su iOS Safari non esiste affatto**. Si carica con un
`import()` dinamico, sia perché tocca `document` appena viene importata (e
questa pagina viene disegnata anche sul server), sia perché così resta un
chunk a parte da 15KB caricato solo quando la fotocamera parte davvero.

### L'accesso, in breve

Col codice via email **non esiste la differenza fra registrarsi ed entrare**:
scrivi l'indirizzo, ricevi il codice, sei dentro; se l'account non c'era, si
crea. Sparisce la domanda «hai già un account?», che è il punto in cui la gente
si ferma.

Sotto al campo email, un invito nelle tre lingue chiede a chi fa parte di
unibz di usare l'indirizzo universitario: aiuta il team a riconoscere la
comunità dell'ateneo. È un suggerimento, senza vincoli sul dominio. Il testo
è associato al campo con `aria-describedby` e compare solo nel primo passo.

Di conseguenza **con la password si può solo entrare, mai registrarsi**: un
account nasce sempre da un codice o da Google, e la password si aggiunge dopo.
È ciò che tiene l'accesso a una schermata sola.

In sviluppo, senza `RESEND_API_KEY`, **il codice viene stampato nel terminale**.
Si prova tutto senza configurare niente.

**Microsoft** è l'ingresso che conta davvero qui: l'associazione sta dentro a
un'università, tutti ne hanno già uno, e l'indirizzo che ne arriva è quello
istituzionale — che dice anche a quale facoltà appartiene chi chiede. Tre cose
da sapere prima di toccarlo:

- **La pretesa `email` è facoltativa** sui conti di un'organizzazione: se chi
  amministra il dominio non l'ha accesa, arriva vuota. Per questo
  `mapProfileToUser` ripiega su `preferred_username` e `upn`, che portano lo
  stesso indirizzo e ci sono sempre. Non togliere quel ripiego.
- **Il nome per esteso dell'università è «Cognome Nome (Facoltà Anno)»** — per
  esempio «Mogno Samuele (Student DES 25)». Cognome davanti, e in coda corso e
  anno di immatricolazione. Diviso ingenuamente al primo spazio mette il
  cognome nel nome e mezzo corso di laurea nel cognome: è successo al primo
  accesso vero. Il nome buono si prende da `given_name` e `family_name`, che
  arrivano separati nel token — **da una stringa sola non si indovina**,
  «Mogno Samuele» e «Samuele Mogno» sono identici da fuori. Le funzioni stanno
  in `lib/person.ts`: `cleanName` toglie la parentesi finale, `givenNameLast`
  legge il formato dell'università (il primo pezzo è il cognome, anche
  composto), `splitName` fa il contrario ed è per tutti gli altri.
  La parentesi **non va nell'alias**: l'alias è ciò che tutti vedono al posto
  del nome (regola 6), e nessuno vuole chiamarsi «Student DES 25».
- **Il tenant è quello dell'università**, non `common`, e non per scelta
  estetica: l'applicazione è registrata dentro alla directory di unibz per una
  sola organizzazione — il valore predefinito del portale — e un'applicazione
  così non può usare l'endpoint condiviso. Microsoft risponde `AADSTS50194`.
  Il GUID sta in `MICROSOFT_TENANT_ID`.
  Di conseguenza **il pulsante Microsoft vuol dire «entra con l'account
  dell'università»**, ed è la ragione per cui l'indirizzo che ne esce è sempre
  quello istituzionale. Chi socio non lo è entra col codice via email, che
  accetta qualunque indirizzo: nessuno resta fuori. Per aprirlo a qualsiasi
  conto Microsoft bisogna cambiare i «tipi di account supportati» nel portale,
  non una riga qui.
- **La foto arriva come dato in linea**, non come indirizzo: Better Auth la
  scarica da Microsoft Graph e la scrive in `image` come
  `data:image/jpeg;base64,…`. `isUploadedAvatar` la tratta giustamente come
  esterna, quindi nessuno prova a cancellarla dal disco — ma `image` viaggia in
  ogni risposta che contiene l'utente, e per questo la misura è fissata a 96
  pixel.

---

## Manutenzione e trasferimento

Requisito esplicito dell'utente: deve essere facile **aggiornare** e **spostare
su un'altra macchina**.

**Aggiornare = `git push`.** In produzione Fabula vive su
**https://fabulabz.com**, servita da un server Linux con Coolify che ascolta il
ramo `main`: al push ricostruisce l'immagine, applica le migrazioni
(`docker-entrypoint.sh`) e sostituisce il container solo se `/healthz`
risponde. Se qualcosa va storto la versione precedente resta su e non serve
fare niente.

**Prima di toccare la produzione, leggi [`docs/coolify.md`](./docs/coolify.md)**:
c'è la fotografia di com'è configurata oggi, il percorso che fa una richiesta
da Cloudflare fino al database, e soprattutto le tre trappole che sono costate
mezza giornata. Due meritano di essere sapute anche solo passando di qui:

- **Davanti a un 502, guarda il proxy prima dell'indirizzo.** Un
  `coolify-proxy` spento è un sito irraggiungibile con l'applicazione
  `running:healthy` e il tunnel connesso: nessuno dei due segnali lo tradisce.
- **Se il proxy non parte, guarda chi occupa la 443.** Ci è già successo con
  Tailscale Serve: si libera la porta, non si toglie a Traefik — la
  configurazione del proxy vive nel database di Coolify, e ogni modifica a
  mano è una mina innescata al primo aggiornamento.

Trasferire = installare Coolify sulla macchina nuova, ricollegare il repo,
riportare le variabili, ripristinare dump e cartella foto. Il dominio pubblico
è legato al tunnel Cloudflare e non alla macchina, quindi non cambia nulla per
chi usa la piattaforma: basta ripartire con lo stesso token.

**Il `docker-compose.yml` resta, e non per nostalgia**: in sviluppo dà il
database (`pnpm db:up`), e in caso di guasto grave permette di rialzare tutto
su una macchina qualsiasi con `docker compose --profile full up -d`, senza
Coolify di mezzo. È la via di fuga, e va tenuta funzionante.

**Da salvare ci sono solo due cose:** il database e la cartella delle foto. Il
codice sta su Git. Due regole che quasi nessuno rispetta: un backup sulla stessa
macchina non è un backup, e un backup mai ripristinato è una speranza.

Il vero rischio non è il carico — cento e mille utenti sono la stessa
architettura, e al limite non ci si arriva — ma la **disponibilità**: un MacBook
che va in sospensione è la piattaforma offline, e il tunnel non può farci
niente.

### Backup automatico

`scripts/backup.sh` fa esattamente le due cose da salvare: dump compresso e
datato del database, più la cartella foto, caricati su OneDrive via
`rclone`. Girato ogni notte tiene 30 giorni di dump; le foto si copiano
(`rclone copy`, mai `sync`) e non vengono mai cancellate lato OneDrive —
così una cancellazione locale per errore non si propaga mai al backup.

**Quello che il backup NON salva, e che va salvato a mano: le chiavi VAPID.**
Stanno solo nel `.env`, che è escluso dal backup di proposito — lì dentro ci
sono anche la password del database e le chiavi di Resend, Google e Microsoft,
e copiarle su OneDrive significa che chiunque abbia accesso a quel OneDrive ha
accesso a Fabula. Ma `VAPID_PUBLIC_KEY` e `VAPID_PRIVATE_KEY` sono l'unico
segreto che **non si può rigenerare senza conseguenze**: rigenerarle non rompe
niente in modo visibile — semplicemente ogni iscrizione push diventa carta
straccia, tutti i telefoni smettono di ricevere nello stesso istante, e ognuno
deve riattivare le notifiche a mano dal proprio profilo senza che nessuno gli
abbia detto che deve farlo. Vanno copiate in un gestore di password, accanto a
`SESSION_SECRET` (che invece si può cambiare, al prezzo di un accesso rifatto
da tutti).

Lo script non contiene mai le credenziali dell'account OneDrive: si
riferisce solo al nome di un remote rclone (`onedrive`). **Spostare il
backup su un altro spazio OneDrive** — cambio di ateneo, account personale —
significa solo `rclone config reconnect onedrive` (o ricreare quel remote
con lo stesso nome): lo script resta invariato.

**Oggi lo script esiste ma non è schedulato.** Per attivarlo (su questa
macchina o dopo il trasferimento su Linux, lo script è identico):

1. Una tantum: `rclone config` → New remote → Microsoft OneDrive → nome
   `onedrive` → segue il flusso OAuth nel browser.
2. Verifica manuale: `./scripts/backup.sh` una volta, poi controllare che
   `onedrive:Fabula-backup/database/` e `.../uploads/` si siano popolate.
3. Solo allora la crontab:
   `0 3 * * * /percorso/fabula/scripts/backup.sh >> /percorso/fabula/data/backup.log 2>&1`

---

## Trappole già incontrate

- **In sviluppo non si tiene una chiave Resend viva.** Senza
  `RESEND_API_KEY` le email finiscono nel terminale invece che nelle caselle
  vere (`lib/email.server.ts`), ed è il comportamento che si vuole in locale —
  ma la ragione è più forte di «così non spammo»: **lo spazzatore dei
  promemoria parte da solo a ogni avvio del server**, anche in sviluppo, e il
  seed contiene prestiti con scadenze vere. Un prestito scaduto da 7 giorni
  nel database di prova fa partire posta vera ai tre indirizzi di
  `ADMIN_EMAILS`, che sono persone reali, per un oggetto che non è mai uscito
  da nessun magazzino. Se la chiave serve per una prova, si rimette per il
  tempo della prova e si toglie subito dopo.
- **`process.env` non si ricarica da solo.** Cambiare una riga del `.env`
  mentre `pnpm dev` gira non ha nessun effetto: il processo ha letto il file
  all'avvio. Vale in tutte e due le direzioni, ed è insidioso al contrario —
  si toglie una chiave credendo di aver disinnescato qualcosa, e il processo
  in esecuzione continua a usare quella di prima.
- **`sortOrder` esisteva ma non lo scriveva nessuno.** Le foto nascevano tutte
  a zero, e siccome il catalogo prende la prima per `sortOrder`, la copertina
  di un oggetto era quella che il database restituiva per prima — poteva
  cambiare da sola. Un campo con un valore di default è un campo che sembra
  funzionare: cercare chi lo *scrive*, non chi lo dichiara.
- **Un `<form>` dentro a un altro `<form>` non esiste.** Il lettore di HTML
  scarta quello interno, quindi l'HTML che arriva dal server non combacia con
  quello che React ricostruisce nel browser. Se dentro a un modulo serve
  un'azione a sé (cancellare una foto mentre stai scrivendo la descrizione),
  la strada è `fetcher.submit()` da un `<button type="button">`, non un
  modulo annidato. Vedi `photo-picker.tsx`.

- **Un menu che si apre col passaggio del mouse e si chiude premendo si
  richiude da solo.** Col mouse sopra è già aperto quando arriva il click,
  quindi un semplice «apri/chiudi» lo spegne nell'istante in cui lo si preme —
  e sul telefono un tocco genera *anche* un `pointerenter`, quindi succede
  anche col dito. La guardia è `pointerType === "mouse"` più il ricordo di chi
  l'ha aperto: vedi `ProfileMenu` in `components/site-header.tsx`. Vale per
  ogni menu a scomparsa che verrà dopo.
- **`prisma migrate status` non vede lo scollamento fra schema e database.**
  Confronta solo le migrazioni fra loro, quindi un campo aggiunto a
  `schema.prisma` senza migrazione risulta «tutto a posto». Il typecheck passa
  pure — il client viene generato dallo schema — e si scopre tutto alla prima
  query, a runtime. **Dopo ogni modifica allo schema, controlla davvero:**
  `prisma migrate diff --from-config-datasource --to-schema prisma/schema.prisma --script`
  deve rispondere «This is an empty migration». È già successo con
  `Request.adminNote`.
- **La directory di lavoro dei comandi torna alla radice del workspace.** Usa
  percorsi assoluti o `pnpm --dir`. Un `pnpm add` lanciato dal posto sbagliato è
  risalito fino alla home dell'utente e ci ha creato un `package.json`.
- **Dopo `prisma generate` il server di sviluppo va riavviato**: tiene in
  memoria il client vecchio e continua a dire che un modello non esiste.
- **Prisma 7**: l'URL di connessione non sta più nello schema ma in
  `prisma.config.ts`, serve un adapter (`@prisma/adapter-pg`), e il `.env` non
  viene più letto da solo.
- **Il seed gira con `tsx`, non con `node`**: il client generato usa import
  senza estensione, che il risolutore ESM di Node rifiuta.
- **Node 26** è troppo recente per il controllo di versione di Prisma, che
  stampa un avviso a ogni installazione. È solo un elenco non aggiornato.
- **`APP_URL` deve combaciare con la porta in uso**, o Better Auth rifiuta
  l'accesso con «Invalid origin». In sviluppo è la 5173.
- **Il `Dockerfile` va tenuto allineato al gestore pacchetti reale.** È nato
  con `npm ci` e un `package-lock.json` quando il progetto è passato a pnpm
  nessuno lo ha aggiornato: il container `app` non si è mai più costruito,
  fallendo silenziosamente ogni volta (nessuno se n'è accorto perché
  `docker compose up -d` senza `--profile full` non prova nemmeno a
  costruirlo). Ora usa pnpm via corepack, con `pnpm-workspace.yaml` copiato
  anche negli stage con `--prod` (contiene gli `allowBuilds` per Prisma) e
  il comando di avvio che chiama `react-router-serve` direttamente invece di
  passare da `pnpm run start` — quel giro triggera un controllo automatico
  delle dipendenze che, senza `pnpm-workspace.yaml` nell'immagine finale,
  fallisce e mette il container in crash-loop. **Lo stesso controllo scatta su
  `pnpm exec`**: lo stadio che chiama `prisma generate` deve avere accanto i
  manifesti, o conclude che non è installato niente e prova a reinstallare,
  fallendo con `ERR_PNPM_NO_PKG_MANIFEST`.
- **L'ordine delle righe nel `Dockerfile` è la sua velocità.** Docker riusa una
  riga solo se tutto ciò che sta sopra è identico, quindi i manifesti vanno
  copiati **da soli, prima del sorgente**. Con `COPY . /app` prima di
  `pnpm install` — com'era — bastava toccare un commento per invalidare
  l'installazione e ripagare mezzo giga di dipendenze, `sharp` nativo
  compreso: **48 secondi misurati, contro 4 dopo il riordino**, dove si
  rifanno solo `COPY . .` e `vite build`. Se un giorno queste righe sembrano
  scritte in un ordine strano, è questo il motivo.
- **`.dockerignore` è anche una barriera per i segreti, non solo un
  acceleratore.** Non conteneva `.env`: i segreti non arrivavano
  nell'immagine finale — l'ultimo stadio copia solo `build` e `node_modules` —
  ma finivano negli **strati intermedi**, che restano nella cache del daemon e
  si leggono con `docker history`. Ora il `.env` è escluso, e il build non ne
  ha bisogno: `prisma generate` legge `DATABASE_URL` da un valore finto
  dichiarato nel `Dockerfile`, perché non si collega a nessun database.
  Escluse anche `data` (le foto dei soci, che stanno in un volume) e
  `app/generated` (il client Prisma **deve** essere quello generato dentro al
  container, non quello vecchio sul computer di chi costruisce).
- **`docker compose up -d` da solo avvia solo `db`.** Il servizio `app` sta
  dietro `profiles: ["full"]` apposta, per separare lo sviluppo (solo
  database, col codice che gira fuori con `pnpm dev`) dalla produzione.
  Serve `docker compose --profile full up -d` per avere anche l'app — è
  facile dimenticarselo e restare con l'app ferma senza errori evidenti.
- **La porta pubblica dell'app (`APP_PORT`) deve combaciare con il
  "Service" configurato per l'hostname pubblico nel tunnel Cloudflare**
  (Zero Trust → Networks → Tunnels → il tunnel → Configure). Sono due
  configurazioni indipendenti — una nel `.env` locale, l'altra nella
  dashboard Cloudflare — e nulla le tiene sincronizzate: se divergono,
  Cloudflare risponde 502 anche con l'app perfettamente sana in locale.

  **In produzione su Coolify questa trappola non esiste più**, ed è uno dei
  motivi per cui `cloudflared` è stato messo lì dentro invece che sul
  sistema: sta nella stessa rete Docker e il Service punta a
  `http://fabula:3000`, cioè al nome del container. Nessuna porta viene
  esposta sull'host, quindi non c'è un secondo numero da tenere allineato.
  La trappola resta valida per chi rialza tutto col `docker-compose.yml`.

- **Le migrazioni le applica l'avvio del container, non una persona**
  (`docker-entrypoint.sh`). Se `prisma migrate deploy` fallisce, il container
  esce prima di servire: è voluto: un database a metà strada è peggio di un
  rilascio che non parte. Nei log di Coolify si vede subito, perché sono le
  prime righe. Conseguenza pratica: **una migrazione va committata insieme al
  codice che la richiede.** Spingere lo schema senza la sua migrazione manda
  in produzione codice che parla a tabelle che non esistono.
- **Docker Desktop deve avere «Start Docker Desktop when you log in»
  attivo** (Settings → General). Senza, un riavvio del Mac non fa ripartire
  nulla nonostante `restart: unless-stopped` sui container — Docker stesso
  non è in esecuzione finché non lo si apre a mano.

---

## Convenzioni

- Commenti in italiano, che spiegano **perché** e non cosa. Se una scelta è
  controintuitiva, il commento deve dire da quale problema nasce.
- Ogni file si apre con un blocco che dice a cosa serve.
- Mai `any` per comodità.
- **Una rotta con più azioni POST le distingue con un campo nascosto
  `intent`** (`<input type="hidden" name="intent" value="..." />`), letto in
  cima all'`action` con `String(form.get("intent"))`. Vedi
  `request-detail.tsx` (`message` / `editDates` / `cancel` / `note` /
  `approve` / `reject` / `pickup` / `return` / `reminder`) o
  `admin.members.tsx` (`toggleRole` / `sendReset`). Chi aggiunge un'azione
  nuova a una rotta esistente segue questo schema invece di crearne una
  parallela; chi legge un `action` cerca prima la lista degli `intent`
  gestiti, che di solito sta tutta in cima alla funzione.
- `"min-h-11 rounded border border-rule bg-card px-3 py-2 text-sm"` è scritta a
  mano in otto punti fra `asset-fields.tsx`, il catalogo e le date. Prima o poi
  diventa `fieldClass()` accanto a `buttonClass()`: è lo stesso difetto che ha
  fatto nascere la regola 7, solo non ancora costato niente.
- **SEO: una pagina pubblica nuova va aggiunta a mano** a `lib/seo.ts`
  (altrimenti nasce `noindex`, di proposito) e a `routes/sitemap[.]xml.tsx`;
  il suo `meta` usa `seoMeta()` di `i18n/meta.ts`. Il canonico lo mette
  `root.tsx`, da `APP_URL`, senza query.
- Verifica sempre nel browser, non solo con `typecheck`: parecchi difetti di
  questo progetto (la lingua che si azzerava alla registrazione, le origini
  rifiutate) passavano indenni il controllo dei tipi.
- Non fare commit senza che l'utente lo chieda.
