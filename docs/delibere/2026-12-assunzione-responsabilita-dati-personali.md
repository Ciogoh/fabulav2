# DELIBERA N. [__] DEL [gg/mm/aaaa]

## Assunzione di responsabilità per il trattamento dei dati personali degli utenti della piattaforma Fabula

> **Bozza.** Questo testo è una proposta di lavoro per il direttivo, non un
> parere legale. Prima dell'approvazione va riletto da chi segue gli aspetti
> legali dell'associazione (o da un professionista). Le parti tra parentesi
> quadre `[...]` vanno completate; le parti marcate **[verificare]** descrivono
> fatti tecnici che il direttivo deve confermare.

**Soggetto deliberante:** [denominazione completa dell'associazione / organo
competente: es. Consiglio direttivo di «Material Matters» (MaMa)], con sede in
[indirizzo], Bolzano, C.F. [__________], nell'ambito del progetto **FABULA
COLLECTIVE**, in collaborazione con BITZ FabLab.

**Riunione del** [gg/mm/aaaa], presenti: [elenco], **verbalizzante:** [nome].

---

### Premesso che

1. l'associazione gestisce **Fabula**, piattaforma gratuita e non commerciale
   per consultare e richiedere in prestito i materiali e le attrezzature di
   MaMa, e per la condivisione di oggetti tra utenti iscritti (sezione
   «Presta»);
2. per il funzionamento del servizio l'associazione **raccoglie e conserva dati
   personali** delle persone che si registrano o usano la piattaforma;
3. i dati trattati comprendono, secondo la Privacy Policy pubblicata sul sito:
   - indirizzo email, nome, cognome, eventuale alias, lingua, eventuale stato
     di socio, foto del profilo;
   - dati tecnici di sessione (identificativo, scadenza, indirizzo IP, browser);
   - richieste di prestito, date, motivazioni, stato di ritiro e riconsegna,
     oggetti proposti (titolo, descrizione, foto), messaggi scambiati nelle
     conversazioni, registro interno delle azioni degli amministratori;
   - se attivate dall'utente, iscrizioni alle notifiche push del browser;
4. tali dati sono dati personali ai sensi dell'art. 4 del Regolamento (UE)
   2016/679 («GDPR»); **non** sono trattate categorie particolari di dati
   (art. 9) né dati relativi a condanne penali (art. 10);
5. l'associazione determina **finalità e mezzi** del trattamento e ne è
   pertanto **titolare** (art. 4, n. 7 e art. 24 GDPR);
6. il principio di responsabilizzazione (*accountability*, art. 5, par. 2 GDPR)
   impone al titolare di essere in grado di **dimostrare** di avere adottato
   misure adeguate.

### Considerato che

- il servizio si avvale di fornitori esterni che trattano dati per conto
  dell'associazione: Cloudflare (instradamento e protezione del traffico),
  Resend (invio delle email del servizio), Infomaniak (registrazione del
  dominio), e, solo su scelta dell'utente, Google e Microsoft/unibz
  (autenticazione) e i servizi push dei browser;
- l'infrastruttura applicativa (applicazione, database, foto caricate, copie di
  sicurezza) risiede su un server gestito direttamente dal progetto
  **[verificare: ubicazione effettiva del server e del fornitore di hosting;
  la Privacy Policy dichiara Bolzano]**;
- l'accesso alle funzioni di amministrazione è riservato a un numero limitato
  di persone nominate dall'associazione.

### Tutto ciò premesso e considerato, **SI DELIBERA**

#### 1. Assunzione della titolarità e della responsabilità

L'associazione **si assume la piena responsabilità** del trattamento dei dati
personali degli utenti di Fabula in qualità di **titolare del trattamento**,
nei confronti degli interessati e dell'autorità di controllo. Tale
responsabilità comprende la liceità, la correttezza, la sicurezza e la
minimizzazione dei dati, e **non** può essere esclusa o limitata da alcun
regolamento d'uso, informativa o clausola contrattuale.

#### 2. Referente e persone autorizzate

a. È designato come **referente interno per la protezione dei dati**
   [nome e cognome], reperibile a **mama.bozen@hotmail.com**. Non è nominato un
   Responsabile della protezione dei dati (DPO) perché i presupposti dell'art.
   37 GDPR non risultano ricorrere **[verificare]**; la valutazione è rivista
   se cambiano natura o dimensione del trattamento.

b. L'accesso amministrativo ai dati personali è consentito **solo** alle
   persone nominate con atto scritto dal direttivo, nel limite di ciò che serve
   al loro compito. Ciascuna è istruita a: usare i dati solo per gestire i
   prestiti e la piattaforma; non esportarli né comunicarli a terzi; segnalare
   subito al referente ogni sospetta violazione. L'elenco aggiornato delle
   persone autorizzate è tenuto dal referente.

c. Le persone autorizzate che lasciano l'incarico perdono l'accesso **lo
   stesso giorno**.

#### 3. Misure di sicurezza

Il direttivo prende atto delle misure tecniche già adottate e ne ordina il
mantenimento:

- accesso con codice monouso via email, o con password di almeno 10 caratteri,
  oppure con account Google/Microsoft; limite di tentativi sull'accesso;
- le pagine e le azioni amministrative non sono raggiungibili da chi non ha il
  ruolo di amministratore;
- connessioni sempre cifrate (HTTPS, con HSTS), intestazioni di sicurezza,
  database non esposto a Internet;
- nessuno strumento di tracciamento o analisi di terze parti, caratteri
  tipografici ospitati localmente;
- le notifiche push non contengono nomi di persone, luoghi o nomi di oggetti;
- registro delle azioni amministrative non modificabile;
- l'indirizzo del calendario personale è una credenziale riservata e può essere
  rigenerato dall'utente in qualsiasi momento;
- segreti e chiavi custoditi fuori dal codice sorgente e fuori dalle copie di
  sicurezza; aggiornamento periodico del software e del server.

Si dispone inoltre di:

a. **attivare la copia di sicurezza automatica** del database e delle foto,
   oggi predisposta ma **non ancora pianificata**, con ripristino di prova
   almeno una volta l'anno, entro il [gg/mm/aaaa];
b. conservare le credenziali di gestione in un gestore di password accessibile
   ad **almeno due** persone autorizzate;
c. riesaminare le misure almeno una volta l'anno e a ogni modifica rilevante
   della piattaforma.

#### 4. Fornitori e trasferimenti

Per ciascun fornitore che tratta dati per conto dell'associazione
(Cloudflare, Resend, Infomaniak) il referente verifica e conserva
l'**accordo sul trattamento dei dati** (art. 28 GDPR) previsto dalle
condizioni del fornitore e, per i trasferimenti extra-UE, le garanzie
applicabili (decisione di adeguatezza, Clausole contrattuali standard o Data
Privacy Framework). Un nuovo fornitore può essere introdotto solo dopo questa
verifica e dopo l'aggiornamento della Privacy Policy.

#### 5. Registro e informativa

a. Il referente tiene il **registro delle attività di trattamento** (art. 30
   GDPR), di cui è data una traccia nell'*Allegato A*, e lo aggiorna a ogni
   modifica.

b. La Privacy Policy pubblicata su Fabula è l'informativa ai sensi dell'art. 13
   e resta coerente con i trattamenti reali; ogni cambio di fornitore, finalità
   o tempo di conservazione la aggiorna **prima** di entrare in uso.

#### 6. Diritti degli interessati

Le richieste di accesso, rettifica, cancellazione, limitazione, opposizione e
portabilità, ricevute a mama.bozen@hotmail.com o dalla pagina Account, ricevono
risposta **entro un mese** (art. 12 GDPR), previa verifica dell'identità del
richiedente. Ogni richiesta e relativa risposta è annotata dal referente.
Rimane salvo il diritto di reclamo al Garante per la protezione dei dati
personali.

#### 7. Conservazione e cancellazione

I dati dell'account, lo storico dei prestiti e i messaggi sono conservati finché
l'account è attivo e per il tempo necessario a chiudere i prestiti in corso,
prevenire abusi e adempiere a obblighi di legge. Il direttivo stabilisce che
gli account **inattivi da oltre [24] mesi** e privi di prestiti aperti siano
segnalati agli interessati e poi cancellati o anonimizzati **[decidere il
termine]**. Le copie di sicurezza sono eliminate secondo la rotazione prevista
(oggi 30 giorni per i dump del database).

#### 8. Violazioni dei dati (*data breach*)

Chiunque, tra le persone autorizzate, venga a conoscenza di una violazione o di
un sospetto di violazione (accesso non autorizzato, perdita o furto di
dispositivi o credenziali, invio di email al destinatario sbagliato,
malfunzionamento che espone dati) **avvisa il referente immediatamente**. Il
referente:

1. contiene la violazione (revoca accessi, cambio delle credenziali,
   sospensione del servizio se serve);
2. valuta il rischio per gli interessati e **registra l'evento** in ogni caso;
3. se la violazione presenta un rischio per i diritti e le libertà delle
   persone, la **notifica al Garante entro 72 ore** dalla conoscenza (art. 33);
4. se il rischio è elevato, **informa gli interessati** senza ingiustificato
   ritardo (art. 34).

#### 9. Responsabilità interna

Le persone autorizzate rispondono verso l'associazione dell'uso dei dati
contrario alle istruzioni ricevute. L'associazione risponde **verso gli
interessati** del trattamento nel suo complesso, e si riserva di rivalersi, nei
limiti di legge, su chi abbia agito con dolo o colpa grave.

#### 10. Efficacia e pubblicità

La presente delibera ha effetto dalla data di approvazione, è conservata nel
libro dei verbali dell'associazione ed è resa nota alle persone autorizzate. Un
estratto sintetico può essere richiamato nelle Note Legali del sito.

---

**Approvata** all'unanimità / con [__] favorevoli, [__] contrari, [__] astenuti.

Bolzano, [gg/mm/aaaa]

| Il Presidente | Il Segretario verbalizzante |
| --- | --- |
| [nome, firma] | [nome, firma] |

#### Allegato A — Registro dei trattamenti (traccia)

| Trattamento | Dati | Finalità | Base giuridica | Destinatari | Conservazione |
| --- | --- | --- | --- | --- | --- |
| Account e accesso | email, nome, cognome, alias, lingua, foto, sessioni (IP, browser) | accesso sicuro al servizio | contratto (art. 6.1.b); interesse legittimo alla sicurezza (6.1.f) | amministratori; Resend (email); Cloudflare | finché l'account è attivo |
| Prestiti e richieste | richieste, date, motivazioni, ritiro/riconsegna, messaggi | gestione dei prestiti | contratto (6.1.b) | amministratori; l'altro utente se P2P | finché utile alla gestione e per obblighi di legge |
| Proposte tra utenti (Presta) | titolo, descrizione, foto, messaggi | vetrina e prenotazione tra soci | contratto (6.1.b) | amministratori; utenti iscritti (scheda anonima: «Un socio») | finché la scheda esiste |
| Notifiche push | endpoint, chiavi, nome del dispositivo | avvisi sui prestiti | consenso (6.1.a) | servizi push del browser | fino a revoca |
| Registro azioni admin | autore, azione, bersaglio, data | sicurezza e tracciabilità | interesse legittimo (6.1.f) | amministratori | [indicare] |
| Copie di sicurezza | dump del database, foto | continuità del servizio | interesse legittimo (6.1.f) | spazio di archiviazione remoto | rotazione 30 giorni |
