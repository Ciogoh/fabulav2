import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/landing.tsx"),
  route("catalogue", "routes/catalogue.tsx"),
  route("items/:id", "routes/item.tsx"),
  route("sitemap.xml", "routes/sitemap[.]xml.tsx"),
  route("calendar", "routes/calendar.tsx"),
  // Niente esportazione iCal globale: solo quella personale, una per persona.
  // Vedi Sicurezza in CLAUDE.md e il capitolo in cima al file di rotta.
  route("cal/:token.ics", "routes/cal.$token[.]ics.tsx"),
  route("signin", "routes/signin.tsx"),
  route("welcome", "routes/welcome.tsx"),
  route("privacy", "routes/privacy.tsx"),
  route("cookies", "routes/cookies.tsx"),
  route("terms", "routes/terms.tsx"),
  route("legal", "routes/legal.tsx"),
  route("info", "routes/info.tsx"),
  route("language", "routes/language.tsx"),
  // Chiaro, scuro o automatico. Cookie e basta: è una preferenza del
  // dispositivo, non della persona — vedi `lib/theme.ts`.
  route("theme", "routes/theme.tsx"),
  // Classico o Riso — la pelle visiva. Stesso schema del tema, stesse
  // ragioni — vedi `lib/skin.ts`.
  route("skin", "routes/skin.tsx"),
  route("account", "routes/account.tsx"),
  route("account/items", "routes/account.items.tsx"),
  route("account/items/:id", "routes/account.items.$id.tsx"),
  route("account/lending", "routes/account.lending.tsx"),
  route("presta", "routes/presta.tsx"),
  route("requests", "routes/requests.tsx"),
  // Sole risorse: il foglio della richiesta chiede da qui se gli oggetti
  // scelti sono liberi nelle date scelte, mentre le si sceglie.
  route("availability", "routes/availability.tsx"),
  route("requests/preview", "routes/requests.preview.tsx"),
  route("requests/batches/:id", "routes/requests.batches.$id.tsx"),
  route("requests/:id", "routes/request-detail.tsx"),
  // Il Centro: tutto quello che aspetta un admin in una schermata sola. Le due
  // rotte qui sotto ci rimandano con `?vista=`, perché un segnalibro non deve
  // smettere di funzionare per una riorganizzazione nostra.
  route("admin", "routes/admin.tsx"),
  route("admin/proposals", "routes/admin.proposals.tsx"),
  route("admin/proposals/:id", "routes/admin.proposals.$id.tsx"),
  route("admin/members", "routes/admin.members.tsx"),
  route("admin/requests", "routes/admin.requests.tsx"),
  route("admin/overdue", "routes/admin.overdue.tsx"),
  route("admin/assets", "routes/admin.assets.tsx"),
  route("admin/assets/new", "routes/admin.assets.new.tsx"),
  route("admin/assets/:id", "routes/admin.assets.$id.tsx"),
  route("admin/kits", "routes/admin.kits.tsx"),
  route("admin/kits/new", "routes/admin.kits.new.tsx"),
  route("admin/kits/:id", "routes/admin.kits.$id.tsx"),
  route("admin/categories", "routes/admin.categories.tsx"),
  route("admin/log", "routes/admin.log.tsx"),
  route("admin/landing", "routes/admin.landing.tsx"),
  // Lo scanner e la consegna che ne segue: l'indirizzo qui sotto è quello
  // stampato dentro al QR di ogni oggetto, quindi non si cambia a cuor
  // leggero — gli adesivi già attaccati continuerebbero a puntare qui.
  route("admin/scan", "routes/admin.scan.tsx"),
  route("admin/handover/:assetId", "routes/admin.handover.$assetId.tsx"),
  // L'indirizzo corto che sta dentro agli adesivi. Corto **per forza**: ogni
  // carattere in meno è un modulo in meno nel QR, cioè un modulo più grande a
  // parità di carta. Rimanda alla consegna qui sopra.
  route("h/:code", "routes/h.$code.tsx"),
  route("reset-password", "routes/reset-password.tsx"),
  route("uploads/*", "routes/uploads.tsx"),
  // Video del tutorial: rotta a sé perché va servito in streaming con
  // supporto a `Range` (seek), a differenza delle foto qui sopra.
  route("uploads/tutorial", "routes/uploads.tutorial.tsx"),
  // Chi tiene su la piattaforma chiede qui se è viva: Coolify per decidere se
  // il container nuovo può prendere il traffico, il tunnel per lo stesso.
  route("healthz", "routes/healthz.tsx"),
  // Il canale che tiene aggiornata una pagina senza ricaricarla: ci passano
  // colpetti, mai contenuti. Vedi il blocco in cima al file.
  route("api/stream", "routes/api.stream.tsx"),
  // Tutto l'accesso passa da un solo gestore di Better Auth.
  route("api/auth/*", "routes/api.auth.$.tsx"),
  // Iscrizione e disiscrizione dalle notifiche push. Non passa da un modulo:
  // il corpo è JSON, vedi il file.
  route("api/push", "routes/api.push.tsx"),
] satisfies RouteConfig;
