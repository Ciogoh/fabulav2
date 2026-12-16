import type { Lang } from "~/i18n/dictionaries";

export type LegalSection = {
  /** Ancora nella pagina, per i collegamenti che puntano a un paragrafo. */
  id?: string;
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

export type LegalKind = "privacy" | "terms" | "legal";

export const LEGAL_CONTACT_EMAIL = "mama.bozen@hotmail.com";

export const legalDocuments: Record<LegalKind, Record<Lang, LegalDocument>> = {
  // Privacy e cookie stanno in un documento solo: `/cookies` rimanda qui.
  privacy: {
    it: {
      title: "Privacy e Cookie",
      intro:
        "Come Fabula tratta i tuoi dati (art. 13 del Regolamento UE 2016/679, GDPR).",
      updatedLabel: "Ultimo aggiornamento",
      updatedDate: "16 dicembre 2026",
      sections: [
        {
          heading: "1. Titolare e contatti",
          paragraphs: [
            "Fabula (fabula.bz) è gestita da MaMa — Material Matters, nel FABULA COLLECTIVE, con BITZ FabLab, Bolzano. Per qualsiasi richiesta sui tuoi dati: mama.bozen@hotmail.com.",
          ],
        },
        {
          heading: "2. Dati, finalità e base giuridica",
          paragraphs: [
            "Catalogo e calendario si consultano senza account. Per creare un account serve l'indirizzo email.",
          ],
          bullets: [
            "Per darti il servizio (art. 6.1.b): email, nome, cognome, alias, lingua, stato di socio, foto profilo (caricata da te o presa dal servizio con cui accedi), link privato del calendario, richieste e prestiti, oggetti che proponi e messaggi.",
            "Per la sicurezza della piattaforma, nostro legittimo interesse (art. 6.1.f): dati di sessione, indirizzo IP, informazioni sul browser e registro delle azioni amministrative.",
            "Con il tuo consenso, revocabile quando vuoi (art. 6.1.a): dati del dispositivo per le notifiche push, se le attivi.",
          ],
        },
        {
          heading: "3. Dove stanno i dati e chi li riceve",
          paragraphs: [
            "Applicazione, database, foto e backup stanno su un server a Bolzano. Ci appoggiamo a questi servizi, alcuni anche fuori dall'UE (es. Stati Uniti), con le garanzie del GDPR (Clausole Contrattuali Standard o Data Privacy Framework):",
          ],
          bullets: [
            "Cloudflare: connessione cifrata e protezione di rete.",
            "Resend: invio delle email (codici di accesso, password, avvisi sui prestiti).",
            "Infomaniak (Svizzera, Paese riconosciuto adeguato dall'UE): registrazione del dominio.",
            "Google o Microsoft (account unibz): solo se scegli di accedere con loro.",
            "Apple, Google o Mozilla: solo se attivi le notifiche push.",
          ],
        },
        {
          heading: "4. Per quanto tempo",
          bullets: [
            "Sessioni: fino alla scadenza o all'uscita.",
            "Notifiche push: finché non le rimuovi o il dispositivo non risulta più attivo.",
            "Account, prestiti e messaggi: finché l'account è attivo, poi solo quanto serve per prestiti aperti, abusi e obblighi di legge.",
          ],
        },
        {
          heading: "5. I tuoi diritti",
          paragraphs: [
            "Puoi chiedere accesso, rettifica, cancellazione, limitazione e portabilità dei dati, opporti al trattamento e revocare il consenso: scrivi a mama.bozen@hotmail.com. Puoi anche fare reclamo al Garante (garanteprivacy.it).",
          ],
        },
        {
          id: "cookies",
          heading: "6. Cookie e memoria del browser",
          paragraphs: [
            "Usiamo solo strumenti tecnici necessari: niente pubblicità, profilazione o statistiche di terzi, quindi nessun banner di consenso.",
          ],
          bullets: [
            "lang, theme, skin (1 anno): lingua, tema e stile scelti.",
            "Cookie di accesso: ti tengono collegato e proteggono il login.",
            "sessionStorage: il carrello, fino alla chiusura della scheda.",
            "Service worker: file dell'app per l'uso offline e notifiche push.",
          ],
        },
        {
          heading: "7. Come cancellarli",
          paragraphs: [
            "Dalle impostazioni del browser. Senza i cookie tecnici non puoi accedere e le preferenze non vengono ricordate.",
          ],
        },
      ],
    },
    en: {
      title: "Privacy & Cookies",
      intro:
        "How Fabula handles your data (Article 13 of Regulation (EU) 2016/679, GDPR).",
      updatedLabel: "Last updated",
      updatedDate: "16 December 2026",
      sections: [
        {
          heading: "1. Controller and contact",
          paragraphs: [
            "Fabula (fabula.bz) is run by MaMa — Material Matters, within the FABULA COLLECTIVE, with BITZ FabLab, Bolzano (Italy). For any request about your data: mama.bozen@hotmail.com.",
          ],
        },
        {
          heading: "2. Data, purposes and legal bases",
          paragraphs: [
            "You can browse the catalogue and calendar without an account. An email address is required to create one.",
          ],
          bullets: [
            "To provide the service (Art. 6(1)(b)): email, first and last name, alias, language, membership status, profile photo (uploaded by you or provided by your sign-in service), private calendar link, requests and loans, items you offer and messages.",
            "For the security of the platform, our legitimate interest (Art. 6(1)(f)): session data, IP address, browser information and a log of admin actions.",
            "With your consent, which you can withdraw at any time (Art. 6(1)(a)): device data for push notifications, if you turn them on.",
          ],
        },
        {
          heading: "3. Where data is kept and who receives it",
          paragraphs: [
            "The application, database, photos and backups are on a server in Bolzano. We rely on these services, some also outside the EU (e.g. the US), under GDPR safeguards (Standard Contractual Clauses or the Data Privacy Framework):",
          ],
          bullets: [
            "Cloudflare: encrypted connection and network protection.",
            "Resend: sending emails (sign-in codes, passwords, loan notices).",
            "Infomaniak (Switzerland, recognised as adequate by the EU): domain registration.",
            "Google or Microsoft (unibz account): only if you choose to sign in with them.",
            "Apple, Google or Mozilla: only if you turn on push notifications.",
          ],
        },
        {
          heading: "4. How long we keep it",
          bullets: [
            "Sessions: until they expire or you sign out.",
            "Push subscriptions: until you remove them or the device is no longer active.",
            "Account, loans and messages: while your account is active, then only as long as needed for open loans, misuse and legal obligations.",
          ],
        },
        {
          heading: "5. Your rights",
          paragraphs: [
            "You can ask for access, rectification, erasure, restriction and portability of your data, object to processing and withdraw consent: write to mama.bozen@hotmail.com. You can also complain to the Italian Data Protection Authority (garanteprivacy.it) or your local one.",
          ],
        },
        {
          id: "cookies",
          heading: "6. Cookies and browser storage",
          paragraphs: [
            "We only use what is technically necessary: no advertising, profiling or third-party analytics, so no consent banner.",
          ],
          bullets: [
            "lang, theme, skin (1 year): your language, theme and style.",
            "Sign-in cookies: keep you signed in and protect the login.",
            "sessionStorage: your request cart, until you close the tab.",
            "Service worker: app files for offline use and push notifications.",
          ],
        },
        {
          heading: "7. Removing them",
          paragraphs: [
            "Use your browser settings. Without the technical cookies you cannot sign in and your preferences are not remembered.",
          ],
        },
      ],
    },
    de: {
      title: "Datenschutz & Cookies",
      intro:
        "Wie Fabula mit deinen Daten umgeht (Art. 13 der Verordnung (EU) 2016/679, DSGVO).",
      updatedLabel: "Letzte Aktualisierung",
      updatedDate: "16. Dezember 2026",
      sections: [
        {
          heading: "1. Verantwortliche Stelle und Kontakt",
          paragraphs: [
            "Fabula (fabula.bz) wird von MaMa — Material Matters im FABULA COLLECTIVE mit dem BITZ FabLab, Bozen (Italien), betrieben. Für Anfragen zu deinen Daten: mama.bozen@hotmail.com.",
          ],
        },
        {
          heading: "2. Daten, Zwecke und Rechtsgrundlagen",
          paragraphs: [
            "Katalog und Kalender sind ohne Konto einsehbar. Für ein Konto ist eine E-Mail-Adresse erforderlich.",
          ],
          bullets: [
            "Um den Dienst zu erbringen (Art. 6 Abs. 1 lit. b): E-Mail, Vor- und Nachname, Alias, Sprache, Mitgliedsstatus, Profilbild (selbst hochgeladen oder vom Anmeldedienst), privater Kalenderlink, Anfragen und Ausleihen, eingestellte Gegenstände und Nachrichten.",
            "Zur Sicherheit der Plattform, unser berechtigtes Interesse (Art. 6 Abs. 1 lit. f): Sitzungsdaten, IP-Adresse, Browserinformationen und ein Protokoll der Admin-Vorgänge.",
            "Mit deiner jederzeit widerrufbaren Einwilligung (Art. 6 Abs. 1 lit. a): Gerätedaten für Push-Benachrichtigungen, falls du sie aktivierst.",
          ],
        },
        {
          heading: "3. Speicherort und Empfänger",
          paragraphs: [
            "Anwendung, Datenbank, Fotos und Backups liegen auf einem Server in Bozen. Wir nutzen folgende Dienste, teils auch außerhalb der EU (z. B. USA), mit den Garantien der DSGVO (Standardvertragsklauseln oder Data Privacy Framework):",
          ],
          bullets: [
            "Cloudflare: verschlüsselte Verbindung und Netzwerkschutz.",
            "Resend: Versand der E-Mails (Anmeldecodes, Passwörter, Ausleihhinweise).",
            "Infomaniak (Schweiz, von der EU als angemessen anerkannt): Domainregistrierung.",
            "Google oder Microsoft (unibz-Konto): nur wenn du dich darüber anmeldest.",
            "Apple, Google oder Mozilla: nur wenn du Push-Benachrichtigungen aktivierst.",
          ],
        },
        {
          heading: "4. Speicherdauer",
          bullets: [
            "Sitzungen: bis zum Ablauf oder zur Abmeldung.",
            "Push-Abonnements: bis du sie entfernst oder das Gerät nicht mehr aktiv ist.",
            "Konto, Ausleihen und Nachrichten: solange das Konto aktiv ist, danach nur so lange wie für offene Ausleihen, Missbrauch und gesetzliche Pflichten nötig.",
          ],
        },
        {
          heading: "5. Deine Rechte",
          paragraphs: [
            "Du kannst Auskunft, Berichtigung, Löschung, Einschränkung und Übertragbarkeit deiner Daten verlangen, der Verarbeitung widersprechen und Einwilligungen widerrufen: schreib an mama.bozen@hotmail.com. Du kannst dich auch bei der italienischen Datenschutzbehörde (garanteprivacy.it) oder deiner zuständigen Behörde beschweren.",
          ],
        },
        {
          id: "cookies",
          heading: "6. Cookies und Browserspeicher",
          paragraphs: [
            "Wir verwenden nur technisch Notwendiges: keine Werbung, kein Profiling, keine Analyse durch Dritte, deshalb auch kein Einwilligungs-Banner.",
          ],
          bullets: [
            "lang, theme, skin (1 Jahr): Sprache, Design und Stil.",
            "Anmelde-Cookies: halten dich angemeldet und schützen den Login.",
            "sessionStorage: dein Anfragekorb, bis du den Tab schließt.",
            "Service Worker: App-Dateien für die Offline-Nutzung und Push-Benachrichtigungen.",
          ],
        },
        {
          heading: "7. Löschen",
          paragraphs: [
            "Über die Browsereinstellungen. Ohne die technischen Cookies kannst du dich nicht anmelden und Einstellungen werden nicht gespeichert.",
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
