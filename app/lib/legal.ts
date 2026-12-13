import type { Lang } from "~/i18n/dictionaries";

export type LegalSection = {
  heading: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
};

export type LegalDocument = {
  title: string;
  intro: string;
  updatedLabel: string;
  updatedDate: string;
  draftNotice?: string;
  sections: readonly LegalSection[];
};

export type LegalKind = "privacy" | "cookies" | "terms" | "legal";

export const LEGAL_CONTACT_EMAIL = "mama.bozen@hotmail.com";

export const legalDocuments: Record<LegalKind, Record<Lang, LegalDocument>> = {
  privacy: {
    it: {
      title: "Privacy Policy",
      intro:
        "Informativa sul trattamento dei dati personali ai sensi dell'art. 13 del Regolamento (UE) 2016/679 (GDPR).",
      updatedLabel: "Ultimo aggiornamento",
      updatedDate: "12 dicembre 2026",
      sections: [
        {
          heading: "1. Titolare del trattamento e contatti",
          paragraphs: [
            "Il sito Fabula (fabulabz.com) è gestito da MaMa — Material Matters nell'ambito del FABULA COLLECTIVE in collaborazione con BITZ FabLab, Bolzano (Italia).",
            "Per qualsiasi richiesta relativa alla privacy o per esercitare i tuoi diritti GDPR puoi scrivere a: mama.bozen@hotmail.com.",
          ],
        },
        {
          heading: "2. Quali dati trattiamo",
          bullets: [
            "Navigazione pubblica: il catalogo, le schede oggetto e il calendario sono consultabili senza registrazione. I caratteri tipografici sono ospitati localmente sul server, quindi nessuna richiesta viene inviata a Google Fonts né sono presenti tracker pubblicitari o analytics di terze parti.",
            "Dati dell'account e profilo: indirizzo email, nome e cognome, eventuale alias pubblico scelto dall'utente, lingua preferita, eventuale stato di socio, foto profilo (caricata manualmente o importata dal provider di accesso se utilizzato) e token privato opzionale per il calendario personale iCal.",
            "Dati tecnici di sessione: identificativo e scadenza di sessione, indirizzo IP e informazioni sul browser (User-Agent) memorizzati per mantenere l'accesso sicuro e prevenire usi impropri.",
            "Prestiti, proposte tra utenti (P2P) e messaggi: richieste di prestito, date, motivazioni, stato di ritiro e riconsegna, oggetti proposti tramite la funzione Presta (titolo, descrizione, foto), messaggi scambiati nelle conversazioni di richiesta o oggetto e registro interno delle operazioni amministrative.",
            "Notifiche email e push web: se attivi le notifiche sul dispositivo dalla pagina Account, memorizziamo l'endpoint del servizio push del browser, le chiavi crittografiche di recapito e il nome sintetico del browser/dispositivo.",
          ],
        },
        {
          heading: "3. Finalità e base giuridica",
          bullets: [
            "Erogazione del servizio richiesto (art. 6, par. 1, lett. b GDPR): creazione e gestione dell'account, invio di codici di accesso o reset password, gestione delle richieste di prestito, proposte P2P, promemoria di scadenza e comunicazioni operative.",
            "Legittimo interesse alla sicurezza e integrità della piattaforma (art. 6, par. 1, lett. f GDPR): protezione degli accessi, registrazione delle sessioni attive e tracciamento delle azioni amministrative sui prestiti.",
            "Consenso dell'utente (art. 6, par. 1, lett. a GDPR): invio di notifiche push web sul dispositivo, attivabile e revocabile in qualsiasi momento dalla pagina Account o dalle impostazioni del browser.",
          ],
        },
        {
          heading: "4. Dove si trovano i dati e servizi esterni coinvolti",
          paragraphs: [
            "L'applicazione Fabula, il database PostgreSQL, le immagini caricate dagli utenti e i relativi backup risiedono su server situato a Bolzano (Italia, Unione Europea).",
            "Per l'erogazione tecnica di rete, posta elettronica e autenticazione opzionale vengono utilizzati servizi esterni situati al di fuori del server di Bolzano (anche in altri Paesi UE o negli Stati Uniti, sulla base delle garanzie previste dal GDPR, incluse le Clausole Contrattuali Standard o il Data Privacy Framework ove applicabile):",
          ],
          bullets: [
            "Cloudflare (Cloudflare Tunnel): instradamento cifrato HTTPS e protezione di rete del traffico verso il server di Bolzano.",
            "Infomaniak (Svizzera): registrazione del dominio fabulabz.com. La Svizzera è riconosciuta dalla Commissione europea come Paese con livello di protezione adeguato.",
            "Resend: invio delle email transazionali (codici di accesso monouso, reimpostazione password e notifiche sui prestiti).",
            "Google e Microsoft / Scientific Network South Tyrol (unibz): solo se scegli volontariamente di accedere tramite uno di questi provider invece del codice via email. La foto del profilo Google non viene caricata dai server di Google durante la navigazione: al suo posto compaiono le iniziali, finché non carichi una foto dalla pagina Account.",
            "Servizi Push dei browser (Apple, Google, Mozilla): solo se attivi esplicitamente le notifiche push sul dispositivo.",
          ],
        },
        {
          heading: "5. Conservazione dei dati",
          bullets: [
            "Preferenze dell'interfaccia (lingua, tema, stile): conservate nel browser per 1 anno tramite cookie tecnici.",
            "Sessioni di accesso: conservate fino alla scadenza prevista o alla disconnessione.",
            "Iscrizioni push: conservate finché non le rimuovi dall'Account oppure finché il browser non segnala che il dispositivo non è più attivo.",
            "Dati di account, storico prestiti e messaggi: conservati finché l'account rimane attivo o per il tempo necessario a gestire prestiti ancora aperti, prevenire abusi e adempiere a eventuali obblighi di legge.",
          ],
        },
        {
          heading: "6. Diritti dell'interessato",
          paragraphs: [
            "In ogni momento puoi chiedere l'accesso ai tuoi dati, la rettifica (modificabile anche dalla pagina Account), la cancellazione dell'account, la limitazione o l'opposizione al trattamento e la portabilità dei dati, oltre a revocare il consenso alle notifiche push.",
            "Per esercitare i tuoi diritti scrivi a mama.bozen@hotmail.com. Hai inoltre il diritto di proporre reclamo al Garante per la protezione dei dati personali (garanteprivacy.it).",
          ],
        },
      ],
    },
    en: {
      title: "Privacy Policy",
      intro:
        "Information on the processing of personal data pursuant to Article 13 of Regulation (EU) 2016/679 (GDPR).",
      updatedLabel: "Last updated",
      updatedDate: "12 December 2026",
      sections: [
        {
          heading: "1. Data controller and contact",
          paragraphs: [
            "Fabula (fabulabz.com) is operated by MaMa — Material Matters as part of the FABULA COLLECTIVE in collaboration with BITZ FabLab, Bolzano (Italy).",
            "For any privacy question or to exercise your GDPR rights, write to: mama.bozen@hotmail.com.",
          ],
        },
        {
          heading: "2. What data we process",
          bullets: [
            "Public browsing: the catalogue, item pages and calendar can be browsed without an account. Typefaces are self-hosted on our server, so no requests are sent to Google Fonts and no advertising or third-party analytics trackers are loaded.",
            "Account and profile data: email address, first and last name, optional display alias, preferred language, membership flag, profile photo (uploaded by you or provided by your login provider if used), and an optional private token for your personal iCal calendar feed.",
            "Technical session data: session identifier and expiry, IP address and browser User-Agent stored to keep sign-in secure and prevent abuse.",
            "Loans, peer-to-peer listings and messages: loan requests, dates, reasons, handover and return records, items you offer via Lend (title, description, photos), messages exchanged in request or item chats, and internal admin action logs.",
            "Email and web push notifications: if you opt in to notifications on a device from your Account page, we store the browser push endpoint, encryption keys and a short browser/device label.",
          ],
        },
        {
          heading: "3. Purposes and legal bases",
          bullets: [
            "Performing the requested service (Art. 6(1)(b) GDPR): creating and managing your account, sending sign-in codes or password resets, handling loan requests, peer-to-peer listings, due-date reminders and operational messages.",
            "Legitimate interest in security and platform integrity (Art. 6(1)(f) GDPR): protecting sessions, preventing misuse and keeping an audit log of administrative actions on loans.",
            "User consent (Art. 6(1)(a) GDPR): sending web push notifications to your device, which you can enable or revoke at any time in Account or your browser settings.",
          ],
        },
        {
          heading: "4. Data location and external service providers",
          paragraphs: [
            "The Fabula application, PostgreSQL database, uploaded images and backups are hosted on a server in Bolzano, Italy (European Union).",
            "To deliver network routing, transactional emails and optional external sign-in, external providers located outside the local Bolzano server are used (including providers in the EU or the US under GDPR safeguards such as Standard Contractual Clauses or the Data Privacy Framework where applicable):",
          ],
          bullets: [
            "Cloudflare (Cloudflare Tunnel): encrypted HTTPS routing and network protection for traffic reaching the Bolzano server.",
            "Infomaniak (Switzerland): registration of the fabulabz.com domain. Switzerland is recognised by the European Commission as providing an adequate level of data protection.",
            "Resend: delivery of transactional emails (one-time sign-in codes, password resets and loan notifications).",
            "Google and Microsoft / Scientific Network South Tyrol (unibz): used only if you voluntarily sign in with one of those providers instead of an email code. Your Google profile photo is never loaded from Google's servers while browsing: your initials are shown instead until you upload a photo from the Account page.",
            "Browser push services (Apple, Google, Mozilla): used only if you explicitly enable push notifications on your device.",
          ],
        },
        {
          heading: "5. Data retention",
          bullets: [
            "Interface preferences (language, theme, skin): stored in technical browser cookies for 1 year.",
            "Sign-in sessions: kept until expiry or sign-out.",
            "Push subscriptions: kept until you remove them in Account or the browser reports the device is no longer subscribed.",
            "Account data, loan history and messages: kept while your account remains active or as long as needed to settle open loans, prevent misuse and meet legal obligations.",
          ],
        },
        {
          heading: "6. Your rights",
          paragraphs: [
            "At any time you may request access to your personal data, rectification (also directly from Account), erasure of your account, restriction or objection to processing, data portability, or withdraw push consent.",
            "To exercise your rights, email mama.bozen@hotmail.com. You also have the right to lodge a complaint with the Italian Data Protection Authority (garanteprivacy.it) or your local EU supervisory authority.",
          ],
        },
      ],
    },
    de: {
      title: "Datenschutzerklärung",
      intro:
        "Informationen zur Verarbeitung personenbezogener Daten gemäß Artikel 13 der Verordnung (EU) 2016/679 (DSGVO).",
      updatedLabel: "Letzte Aktualisierung",
      updatedDate: "12. Dezember 2026",
      sections: [
        {
          heading: "1. Verantwortliche Stelle und Kontakt",
          paragraphs: [
            "Fabula (fabulabz.com) wird von MaMa — Material Matters im Rahmen des FABULA COLLECTIVE in Zusammenarbeit mit dem BITZ FabLab, Bozen (Italien), betrieben.",
            "Bei Fragen zum Datenschutz oder zur Ausübung Ihrer DSGVO-Rechte schreiben Sie bitte an: mama.bozen@hotmail.com.",
          ],
        },
        {
          heading: "2. Welche Daten wir verarbeiten",
          bullets: [
            "Öffentliche Nutzung: Katalog, Gegenstandsseiten und Kalender sind ohne Konto einsehbar. Die Schriftarten sind lokal auf dem Server gespeichert; es werden keine Anfragen an Google Fonts gesendet und keine Werbe- oder Analyse-Tracker geladen.",
            "Konto- und Profildaten: E-Mail-Adresse, Vor- und Nachname, optional gewählter Alias, bevorzugte Sprache, Mitgliedsstatus, Profilbild (selbst hochgeladen oder vom Anmelde-Anbieter übernommen) sowie ein optionaler privater Token für Ihren persönlichen iCal-Kalender.",
            "Technische Sitzungsdaten: Sitzungs-ID und Ablaufzeit, IP-Adresse und Browser-User-Agent zur sicheren Anmeldung und Missbrauchsvermeidung.",
            "Ausleihen, Peer-to-Peer-Angebote und Nachrichten: Ausleihanfragen, Daten, Begründungen, Ausgabe- und Rückgabeprotokolle, über «Verleihen» eingestellte Gegenstände (Titel, Beschreibung, Fotos), Nachrichten in Anfrage- oder Gegenstandschats sowie interne Admin-Protokolle.",
            "E-Mail- und Web-Push-Benachrichtigungen: Wenn Sie auf der Kontoseite Push-Benachrichtigungen für ein Gerät aktivieren, speichern wir den Push-Endpunkt des Browsers, Verschlüsselungsschlüssel und eine kurze Gerätebeschreibung.",
          ],
        },
        {
          heading: "3. Zwecke und Rechtsgrundlagen",
          bullets: [
            "Bereitstellung des angeforderten Dienstes (Art. 6 Abs. 1 lit. b DSGVO): Kontoverwaltung, Versand von Anmeldecodes oder Passwort-Resets, Abwicklung von Ausleihen, P2P-Angeboten, Erinnerungen und betrieblichen Mitteilungen.",
            "Berechtigtes Interesse an Sicherheit und Integrität der Plattform (Art. 6 Abs. 1 lit. f DSGVO): Sitzungsschutz, Missbrauchsprävention und Nachvollziehbarkeit von Admin-Vorgängen.",
            "Einwilligung (Art. 6 Abs. 1 lit. a DSGVO): Versand von Web-Push-Benachrichtigungen an Ihr Gerät; jederzeit unter Konto oder in den Browsereinstellungen widerrufbar.",
          ],
        },
        {
          heading: "4. Speicherort und externe Dienstleister",
          paragraphs: [
            "Die Fabula-Anwendung, die PostgreSQL-Datenbank, hochgeladene Bilder und Backups befinden sich auf einem Server in Bozen (Italien, Europäische Union).",
            "Für Netzwerk-Routing, transaktionale E-Mails und optionale externe Anmeldungen kommen Dienste außerhalb des lokalen Bozner Servers zum Einsatz (auch in anderen EU-Ländern oder den USA unter DSGVO-Garantien wie Standardvertragsklauseln bzw. Data Privacy Framework):",
          ],
          bullets: [
            "Cloudflare (Cloudflare Tunnel): verschlüsseltes HTTPS-Routing und Netzwerkschutz für den Datenverkehr zum Server in Bozen.",
            "Infomaniak (Schweiz): Registrierung der Domain fabulabz.com. Die Schweiz ist von der Europäischen Kommission als Land mit angemessenem Datenschutzniveau anerkannt.",
            "Resend: Versand transaktionaler E-Mails (Einmalcodes, Passwort-Resets, Ausleihhinweise).",
            "Google und Microsoft / Scientific Network South Tyrol (unibz): nur wenn Sie sich freiwillig über einen dieser Anbieter statt per E-Mail-Code anmelden. Ihr Google-Profilbild wird beim Surfen nicht von Google-Servern geladen: Stattdessen werden Ihre Initialen angezeigt, bis Sie auf der Kontoseite ein eigenes Foto hochladen.",
            "Push-Dienste der Browser (Apple, Google, Mozilla): nur wenn Sie Push-Benachrichtigungen ausdrücklich aktivieren.",
          ],
        },
        {
          heading: "5. Speicherdauer",
          bullets: [
            "Oberflächen-Einstellungen (Sprache, Design, Stil): 1 Jahr in technischen Cookies.",
            "Anmeldesitzungen: bis zum Ablauf oder zur Abmeldung.",
            "Push-Abonnements: bis zur Entfernung im Konto oder bis der Browser das Gerät als abgemeldet meldet.",
            "Kontodaten, Ausleihhistorie und Nachrichten: solange das Konto aktiv ist bzw. bis offene Ausleihen abgeschlossen sind und gesetzliche oder Sicherheitsgründe erfüllt sind.",
          ],
        },
        {
          heading: "6. Ihre Rechte",
          paragraphs: [
            "Sie können jederzeit Auskunft, Berichtigung (auch direkt unter Konto), Löschung Ihres Kontos, Einschränkung, Widerspruch sowie Datenübertragbarkeit verlangen und eine erteilte Push-Einwilligung widerrufen.",
            "Kontaktieren Sie uns dazu unter mama.bozen@hotmail.com. Zudem besteht ein Beschwerderecht bei der italienischen Datenschutzbehörde (garanteprivacy.it) oder Ihrer zuständigen Aufsichtsbehörde.",
          ],
        },
      ],
    },
  },

  cookies: {
    it: {
      title: "Cookie Policy",
      intro:
        "Elenco trasparente dei cookie e delle memorie locali del browser utilizzati da Fabula.",
      updatedLabel: "Ultimo aggiornamento",
      updatedDate: "11 dicembre 2026",
      sections: [
        {
          heading: "1. Solo cookie tecnici e strettamente necessari",
          paragraphs: [
            "Fabula non utilizza cookie di profilazione, marketing, pubblicità o statistiche di terze parti (nessun Google Analytics o pixel di tracciamento). Anche i caratteri tipografici sono ospitati localmente sul nostro server.",
            "Secondo la normativa europea e le linee guida del Garante per la protezione dei dati personali, per l'uso di soli cookie tecnici o strettamente necessari al funzionamento del sito non è richiesto il banner di consenso preventivo.",
          ],
        },
        {
          heading: "2. Cookie utilizzati",
          bullets: [
            "lang (tecnico, durata 1 anno): salva la lingua scelta (inglese, italiano o tedesco).",
            "theme (tecnico, durata 1 anno): salva il tema chiaro o scuro scelto sul dispositivo.",
            "skin (tecnico, durata 1 anno): salva lo stile visivo scelto (Classico o Riso).",
            "Cookie di sessione e stato di accesso (Better Auth, tecnici): mantengono attiva la sessione autenticata e proteggono il flusso di login (incluso l'eventuale stato temporaneo OAuth di 10 minuti).",
          ],
        },
        {
          heading: "3. Altre memorie del browser",
          bullets: [
            "sessionStorage: conserva temporaneamente gli oggetti inseriti nel carrello di richiesta mentre navighi il catalogo e viene cancellato automaticamente alla chiusura della scheda.",
            "Service Worker (PWA): memorizza in cache solo risorse tecniche dell'applicazione per l'uso offline e gestisce le notifiche push se attivate dall'utente.",
          ],
        },
        {
          heading: "4. Come gestire o disattivare i cookie",
          paragraphs: [
            "Puoi cancellare o bloccare i cookie in qualsiasi momento dalle impostazioni del tuo browser. Disattivando i cookie tecnici non sarà però possibile mantenere l'accesso all'account né ricordare lingua e tema tra una visita e l'altra.",
          ],
        },
      ],
    },
    en: {
      title: "Cookie Policy",
      intro:
        "Clear overview of the cookies and browser storage used by Fabula.",
      updatedLabel: "Last updated",
      updatedDate: "11 December 2026",
      sections: [
        {
          heading: "1. Strictly necessary technical cookies only",
          paragraphs: [
            "Fabula does not use advertising, profiling or third-party analytics cookies (no Google Analytics or tracking pixels). All fonts are self-hosted on our server.",
            "Under EU ePrivacy rules and Italian DPA guidelines, websites that only use strictly necessary technical cookies do not require a consent banner.",
          ],
        },
        {
          heading: "2. Cookies in use",
          bullets: [
            "lang (technical, 1 year): remembers your chosen language (English, Italian or German).",
            "theme (technical, 1 year): remembers light or dark mode on your device.",
            "skin (technical, 1 year): remembers your visual style (Classic or Riso).",
            "Authentication session and OAuth state cookies (Better Auth, technical): keep you signed in and secure the login flow.",
          ],
        },
        {
          heading: "3. Other browser storage",
          bullets: [
            "sessionStorage: temporarily holds items selected in your request cart while browsing and clears when the browser tab closes.",
            "Service Worker (PWA): caches essential app assets for offline fallback and handles push notifications if enabled.",
          ],
        },
        {
          heading: "4. Managing cookies",
          paragraphs: [
            "You can block or delete cookies at any time in your browser settings. Blocking strictly necessary cookies will prevent signing in and resetting language or theme preferences on each visit.",
          ],
        },
      ],
    },
    de: {
      title: "Cookie-Richtlinie",
      intro:
        "Transparente Übersicht über die von Fabula verwendeten Cookies und lokalen Browserspeicher.",
      updatedLabel: "Letzte Aktualisierung",
      updatedDate: "11. Dezember 2026",
      sections: [
        {
          heading: "1. Nur technisch notwendige Cookies",
          paragraphs: [
            "Fabula verwendet keine Werbe-, Tracking- oder Analyse-Cookies von Drittanbietern (kein Google Analytics, keine Tracking-Pixel). Auch alle Schriftarten werden lokal vom eigenen Server ausgeliefert.",
            "Da ausschließlich technisch erforderliche Cookies eingesetzt werden, ist nach den geltenden EU- und italienischen Datenschutzvorgaben kein Einwilligungs-Banner erforderlich.",
          ],
        },
        {
          heading: "2. Verwendete Cookies",
          bullets: [
            "lang (technisch, 1 Jahr): speichert die gewählte Sprache (Englisch, Italienisch oder Deutsch).",
            "theme (technisch, 1 Jahr): speichert das helle oder dunkle Erscheinungsbild auf dem Gerät.",
            "skin (technisch, 1 Jahr): speichert den gewählten visuellen Stil (Klassisch oder Riso).",
            "Sitzungs- und Anmelde-Cookies (Better Auth, technisch): halten Ihre Anmeldung aktiv und sichern den Login-Ablauf ab.",
          ],
        },
        {
          heading: "3. Weitere Browserspeicher",
          bullets: [
            "sessionStorage: speichert vorübergehend die im Anfragekorb ausgewählten Gegenstände und wird beim Schließen des Tabs gelöscht.",
            "Service Worker (PWA): speichert technische App-Dateien für die Offline-Nutzung und verarbeitet Push-Benachrichtigungen, sofern aktiviert.",
          ],
        },
        {
          heading: "4. Cookies verwalten",
          paragraphs: [
            "Sie können Cookies jederzeit in den Browsereinstellungen löschen oder blockieren. Bei Blockierung technisch notwendiger Cookies ist eine Anmeldung nicht möglich und Sprach- bzw. Designeinstellungen gehen verloren.",
          ],
        },
      ],
    },
  },

  terms: {
    it: {
      title: "Termini d'uso e Regolamento prestiti",
      intro:
        "Regole di utilizzo della piattaforma Fabula per i prestiti MaMa e per la condivisione tra utenti (P2P).",
      updatedLabel: "Bozza iniziale",
      updatedDate: "11 dicembre 2026",
      draftNotice:
        "Bozza operativa: questo regolamento è una prima versione di lavoro modificabile dal collettivo MaMa e Fabula.",
      sections: [
        {
          heading: "1. Cos'è Fabula",
          paragraphs: [
            "Fabula è una piattaforma gratuita dedicata alla comunità di Bolzano e unibz per consultare e richiedere in prestito materiali e attrezzature di MaMa — Material Matters, oltre a beni messi a disposizione direttamente da altri utenti iscritti (sezione Presta / P2P).",
          ],
        },
        {
          heading: "2. Account e accesso",
          bullets: [
            "La consultazione del catalogo è pubblica; per inviare richieste o proporre oggetti occorre creare un account con dati veritieri.",
            "Chi fa parte di unibz è invitato a usare il proprio indirizzo istituzionale per agevolare il riconoscimento nelle richieste.",
            "Ogni utente è responsabile della riservatezza del proprio accesso e del link privato del calendario iCal (/cal/*.ics), che non va condiviso pubblicamente.",
          ],
        },
        {
          heading: "3. Prestiti degli oggetti MaMa",
          bullets: [
            "Le richieste fino a 7 giorni seguono la procedura standard; durate superiori richiedono una richiesta motivata e approvazione dedicata.",
            "L'invio di una richiesta non equivale a conferma automatica: il prestito diventa valido solo dopo approvazione degli amministratori o consegna registrata.",
            "Chi riceve un oggetto si impegna a custodirlo con cura, utilizzarlo in sicurezza e riconsegnarlo nei tempi e nel luogo concordati.",
          ],
        },
        {
          heading: "4. Prestiti tra utenti (P2P — sezione Presta)",
          bullets: [
            "Per gli oggetti proposti dagli utenti, Fabula e MaMa offrono esclusivamente lo strumento tecnico di vetrina, prenotazione e chat, dopo una revisione di idoneità della scheda.",
            "Chi propone un oggetto dichiara di averne la legittima disponibilità e di descriverne fedelmente stato e condizioni d'uso.",
            "Ritiro, restituzione, eventuali cauzioni o accordi su danni e smarrimenti avvengono direttamente tra chi presta e chi riceve l'oggetto, senza garanzia o responsabilità da parte di Fabula/MaMa.",
          ],
        },
        {
          heading: "5. Contenuti vietati e sospensione",
          paragraphs: [
            "È vietato caricare immagini o testi illeciti, offensivi o coperti da diritti di terzi senza autorizzazione, o utilizzare la chat per scopi estranei ai prestiti. In caso di abusi, danni gravi o mancate restituzioni ripetute, gli amministratori possono sospendere o revocare l'accesso.",
          ],
        },
      ],
    },
    en: {
      title: "Terms of Use & Lending Rules",
      intro:
        "Rules for using the Fabula platform for MaMa loans and peer-to-peer (P2P) sharing.",
      updatedLabel: "Initial draft",
      updatedDate: "11 December 2026",
      draftNotice:
        "Working draft: these terms and lending rules are an initial draft subject to updates by the MaMa and Fabula collective.",
      sections: [
        {
          heading: "1. Purpose of Fabula",
          paragraphs: [
            "Fabula is a free community platform in Bolzano and unibz for browsing and borrowing materials and equipment from MaMa — Material Matters, as well as items shared directly by registered members (Lend / P2P).",
          ],
        },
        {
          heading: "2. Accounts and access",
          bullets: [
            "Browsing the catalogue is public; requesting or lending items requires an account with accurate details.",
            "unibz members are encouraged to use their university email address to help admins recognise community requests.",
            "You are responsible for keeping your sign-in credentials and private iCal feed link (/cal/*.ics) confidential.",
          ],
        },
        {
          heading: "3. MaMa item loans",
          bullets: [
            "Standard requests cover up to 7 days; longer periods require a justified request and explicit approval.",
            "Submitting a request does not guarantee availability until approved by administrators or handed over in person.",
            "Borrowers agree to handle items with reasonable care, use them safely and return them on time at the agreed location.",
          ],
        },
        {
          heading: "4. Peer-to-peer lending (Lend / P2P)",
          bullets: [
            "For user-listed items, Fabula and MaMa act solely as a free technical listing, booking and messaging intermediary after basic listing review.",
            "Lenders confirm they have the right to lend the item and that photos and descriptions are accurate.",
            "Handover, return, condition checks and any liability for damage, loss or delay are agreed directly between lender and borrower without warranty from Fabula/MaMa.",
          ],
        },
        {
          heading: "5. Prohibited content and suspension",
          paragraphs: [
            "Uploading unlawful, infringing or abusive content or using chat outside loan coordination is prohibited. Administrators may suspend or close accounts in case of misuse or repeated unreturned items.",
          ],
        },
      ],
    },
    de: {
      title: "Nutzungsbedingungen & Ausleihregeln",
      intro:
        "Regeln für die Nutzung der Plattform Fabula für MaMa-Ausleihen und das Teilen unter Mitgliedern (P2P).",
      updatedLabel: "Erster Entwurf",
      updatedDate: "11. Dezember 2026",
      draftNotice:
        "Arbeitsentwurf: Diese Bedingungen und Ausleihregeln sind ein erster Entwurf und können vom MaMa- und Fabula-Kollektiv noch angepasst werden.",
      sections: [
        {
          heading: "1. Zweck von Fabula",
          paragraphs: [
            "Fabula ist eine kostenlose Gemeinschaftsplattform in Bozen und an der unibz zur Ansicht und Ausleihe von Materialien und Geräten von MaMa — Material Matters sowie von Gegenständen anderer registrierter Mitglieder (Verleihen / P2P).",
          ],
        },
        {
          heading: "2. Konto und Zugang",
          bullets: [
            "Der Katalog ist öffentlich einsehbar; für Anfragen oder eigene Angebote ist ein Konto mit wahrheitsgemäßen Angaben erforderlich.",
            "Angehörige der unibz werden gebeten, ihre Hochschul-E-Mail-Adresse zu verwenden.",
            "Bitte halten Sie Ihre Zugangsdaten sowie den privaten iCal-Kalenderlink (/cal/*.ics) vertraulich.",
          ],
        },
        {
          heading: "3. Ausleihe von MaMa-Gegenständen",
          bullets: [
            "Reguläre Anfragen gelten bis zu 7 Tagen; längere Zeiträume erfordern eine begründete Sonderanfrage.",
            "Eine Anfrage ist erst nach Freigabe durch das Team oder protokollierter Übergabe verbindlich.",
            "Entleihende verpflichten sich zu sorgfältigem Umgang, sicherer Nutzung und pünktlicher Rückgabe.",
          ],
        },
        {
          heading: "4. Ausleihe zwischen Mitgliedern (P2P)",
          bullets: [
            "Bei privat eingestellten Gegenständen stellen Fabula und MaMa nach einer kurzen Prüfung lediglich die technische Vermittlungs- und Chat-Plattform kostenlos bereit.",
            "Verleihende bestätigen, über den Gegenstand verfügen zu dürfen und ihn wahrheitsgemäß zu beschreiben.",
            "Übergabe, Rückgabe sowie etwaige Haftung für Schäden, Verlust oder Verspätung erfolgen direkt zwischen den beteiligten Personen ohne Gewähr durch Fabula/MaMa.",
          ],
        },
        {
          heading: "5. Unzulässige Inhalte und Sperrung",
          paragraphs: [
            "Das Hochladen rechtswidriger oder fremde Rechte verletzender Inhalte sowie missbräuchliche Nutzung sind untersagt. Bei Verstößen oder wiederholt nicht zurückgegebenen Gegenständen kann der Zugang gesperrt werden.",
          ],
        },
      ],
    },
  },

  legal: {
    it: {
      title: "Note Legali",
      intro:
        "Informazioni sul progetto, sulla titolarità della piattaforma Fabula e sull'infrastruttura tecnica.",
      updatedLabel: "Ultimo aggiornamento",
      updatedDate: "12 dicembre 2026",
      sections: [
        {
          heading: "1. Soggetto gestore e progetto",
          bullets: [
            "Piattaforma: Fabula (fabulabz.com)",
            "Iniziativa: FABULA COLLECTIVE — MaMa (récupérathèque di unibz Material Matters, mamabz.com) in collaborazione con BITZ FabLab",
            "Luogo di riferimento: Bolzano (BZ), Italia",
            "Contatto email ufficiale: mama.bozen@hotmail.com",
          ],
        },
        {
          heading: "2. Natura del servizio",
          paragraphs: [
            "Fabula è un progetto non commerciale di catalogo condiviso e prestito comunitario di materiali e attrezzature. Non effettua vendite né pagamenti online.",
            "I marchi e i loghi dei partner mostrati nella pagina iniziale appartengono ai rispettivi titolari e rappresentano la rete di collaborazione e supporto dell'iniziativa.",
          ],
        },
        {
          heading: "3. Hosting e infrastruttura",
          paragraphs: [
            "L'applicazione e la banca dati sono ospitate su server situato a Bolzano (Italia), collegato in sicurezza tramite Cloudflare Tunnel e servizi di posta transazionale (Resend).",
            "Il dominio fabulabz.com è registrato tramite Infomaniak Network SA (Ginevra, Svizzera).",
          ],
        },
        {
          heading: "4. Contatti per segnalazioni",
          paragraphs: [
            "Per segnalazioni su contenuti, diritti d'autore, richieste legali o privacy è possibile scrivere in qualsiasi momento a mama.bozen@hotmail.com.",
          ],
        },
      ],
    },
    en: {
      title: "Legal Notice",
      intro:
        "Project details, platform operator information and hosting overview for Fabula.",
      updatedLabel: "Last updated",
      updatedDate: "12 December 2026",
      sections: [
        {
          heading: "1. Operator and project",
          bullets: [
            "Platform: Fabula (fabulabz.com)",
            "Project: FABULA COLLECTIVE — MaMa (récupérathèque at unibz Material Matters, mamabz.com) in collaboration with BITZ FabLab",
            "Location: Bolzano (BZ), Italy",
            "Official contact email: mama.bozen@hotmail.com",
          ],
        },
        {
          heading: "2. Nature of the service",
          paragraphs: [
            "Fabula is a non-commercial community platform for shared equipment and material lending. No online sales or payment processing take place on this site.",
            "Partner logos displayed on the landing page belong to their respective owners and reflect project collaborations and institutional support.",
          ],
        },
        {
          heading: "3. Hosting and infrastructure",
          paragraphs: [
            "The application and database run on a server located in Bolzano (Italy), fronted via Cloudflare Tunnel and using Resend for transactional emails.",
            "The fabulabz.com domain is registered through Infomaniak Network SA (Geneva, Switzerland).",
          ],
        },
        {
          heading: "4. Contact",
          paragraphs: [
            "For legal notices, takedown requests, copyright or privacy enquiries, please email mama.bozen@hotmail.com.",
          ],
        },
      ],
    },
    de: {
      title: "Impressum & Rechtliche Hinweise",
      intro:
        "Angaben zum Projekt, zur Betreiberinitiative und zur technischen Infrastruktur von Fabula.",
      updatedLabel: "Letzte Aktualisierung",
      updatedDate: "12. Dezember 2026",
      sections: [
        {
          heading: "1. Betreiber und Projekt",
          bullets: [
            "Plattform: Fabula (fabulabz.com)",
            "Projekt: FABULA COLLECTIVE — MaMa (récupérathèque der unibz Material Matters, mamabz.com) in Zusammenarbeit mit BITZ FabLab",
            "Standort: Bozen (BZ), Italien",
            "Offizielle Kontakt-E-Mail: mama.bozen@hotmail.com",
          ],
        },
        {
          heading: "2. Art des Dienstes",
          paragraphs: [
            "Fabula ist eine nicht-kommerzielle Gemeinschaftsplattform für den gemeinsamen Katalog und die Ausleihe von Materialien und Geräten. Es finden keine Online-Verkäufe oder Zahlungen statt.",
            "Partnerlogos auf der Startseite gehören den jeweiligen Rechteinhabern und dokumentieren die Projektpartnerschaft und Förderung.",
          ],
        },
        {
          heading: "3. Hosting und Infrastruktur",
          paragraphs: [
            "Anwendung und Datenbank laufen auf einem Server in Bozen (Italien), abgesichert über Cloudflare Tunnel und mit Resend für transaktionale E-Mails.",
            "Die Domain fabulabz.com ist über Infomaniak Network SA (Genf, Schweiz) registriert.",
          ],
        },
        {
          heading: "4. Kontakt",
          paragraphs: [
            "Für rechtliche Hinweise, Urheberrechts- oder Datenschutzanfragen schreiben Sie bitte an mama.bozen@hotmail.com.",
          ],
        },
      ],
    },
  },
};
