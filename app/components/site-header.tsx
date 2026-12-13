/**
 * L'intestazione: il nome, i collegamenti, le impostazioni.
 *
 * Volutamente scarna. Chi arriva deve trovarsi davanti il catalogo, non una
 * barra di navigazione da studiare.
 *
 * ## Otto collegamenti non sono una barra, sono un elenco
 *
 * Con un admin la riga arrivava a otto voci tutte dello stesso peso, e su uno
 * schermo da 375px l'intestazione era alta **269px: un terzo dello schermo
 * prima di vedere un oggetto**, su quattro righe. Il `flex-wrap` aggiunto a
 * suo tempo aveva tolto lo scorrimento orizzontale, non il volume.
 *
 * Le otto voci però non pesano uguale, e la gerarchia era già scritta nel
 * prodotto: **il Centro è il lavoro di un turno** — ci si torna dieci volte
 * al giorno — mentre soci, oggetti, scanner e registro sono amministrazione,
 * dove si va quando si ha una cosa precisa da fare. Quindi il Centro resta
 * una voce in vista con la sua pastiglia, e le altre quattro entrano in un
 * menu solo (`ManageMenu`). **A ogni misura di schermo, non solo sul
 * telefono**: sul desktop otto collegamenti in fila si leggevano come otto
 * posti da controllare, che è lo stesso difetto che il Centro esiste per
 * togliere.
 *
 * Il nome della persona sparisce sotto ai 640px e resta l'avatar: da soli,
 * nome e ruolo prendevano metà larghezza per dire a qualcuno chi è lui.
 *
 * Due difetti veri, corretti qui:
 *
 * - Il `<nav>` era `flex` senza `flex-wrap`. Con i sei collegamenti di un
 *   admin diventava largo 466px dentro a uno schermo da 375: **l'intera
 *   pagina scorreva in orizzontale**, gli ultimi due collegamenti restavano
 *   fuori, e il foglio della richiesta — largo quanto la pagina, non quanto
 *   lo schermo — finiva storto e tagliato. Tutto da una riga di CSS.
 * - Nessun collegamento diceva dove sei. Ora è `NavLink`, che mette da solo
 *   `aria-current="page"`: lo vedono sia l'occhio sia il lettore di schermo.
 */

import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useFetcher, useLocation, useNavigate } from "react-router";
import { LANGUAGE_NAMES, LANGUAGES } from "~/i18n/dictionaries";
import { useLang, useT } from "~/i18n/use-t";
import { authClient } from "~/lib/auth-client";
import { ButtonLink } from "~/components/button";
import { AdminBadge } from "~/components/admin-badge";
import { Avatar, PersonName } from "~/components/person";
import { displayNameOf } from "~/lib/person";
import { Logo } from "~/components/logo";
import type { Person } from "~/lib/person";
import { SKINS, type Skin } from "~/lib/skin";
import type { Theme } from "~/lib/theme";

export type HeaderUser = Person & {
  email: string;
  isAdmin: boolean;
  /** Le tre voci del Centro. Solo per gli admin. */
  inbox?: { pending: number; unread: number; overdue: number };
  /** Quante delle proprie richieste hanno una risposta non ancora letta. */
  myUnreadCount: number;
};

/**
 * 44px: il minimo per un tocco affidabile, non i 36px che "ci stava il
 * pollice" lasciava intendere — vedi ITEM più sotto per la stessa misura.
 *
 * **C'era anche una seconda fattura**, `LINK_CHROME`, per una fascia
 * pubblica a fondo pieno (`--chrome-bg`) nella pelle Riso. Tolta su
 * richiesta esplicita: quella fascia era un magenta vicinissimo al fucsia
 * fisso del marchio (`components/logo.tsx`), e per chi non aveva fatto
 * l'accesso il logo spariva dentro al proprio sfondo. L'intestazione ora è
 * sempre la stessa — fondo `--card`, o `--admin-bg` per gli admin — in ogni
 * pelle e in ogni stato di accesso: quella «ufficiale», leggibile ovunque.
 */
const LINK_ADMIN =
  "inline-flex min-h-11 items-center rounded-sm px-0.5 text-muted hover:text-ink aria-[current=page]:font-medium aria-[current=page]:text-ink";

/**
 * Il Centro, con una pastiglia sola.
 *
 * Erano due voci e due numeri — «da approvare» e «in ritardo» — e i messaggi
 * non letti non comparivano affatto. Tre segnali separati sulla stessa barra
 * si leggono come tre posti da controllare, che è esattamente il difetto che
 * il Centro esiste per togliere.
 *
 * Il numero è la somma; il colore dice se dentro c'è un ritardo, perché una
 * richiesta in attesa è normale amministrazione e un oggetto che non torna è
 * un problema. **Un numero nudo non dice di cosa**, quindi il dettaglio per
 * esteso va nell'`aria-label`: è l'unico posto in cui «3» può diventare «3 da
 * approvare, 1 in ritardo» senza allargare la barra.
 */
function InboxLink({ inbox }: { inbox: HeaderUser["inbox"] }) {
  const t = useT();
  const total = inbox ? inbox.pending + inbox.unread + inbox.overdue : 0;
  const hasOverdue = Boolean(inbox?.overdue);

  return (
    <NavLink to="/admin" className={LINK_ADMIN}>
      {t("nav.adminInbox")}
      {total > 0 && (
        <span
          aria-label={t("nav.adminInboxDetail", {
            pending: inbox?.pending ?? 0,
            unread: inbox?.unread ?? 0,
            overdue: inbox?.overdue ?? 0,
          })}
          className="ml-1.5 rounded-full bg-out-bg px-1.5 py-0.5 font-mono text-2xs font-medium text-out"
        >
          {total}
        </span>
      )}
    </NavLink>
  );
}

export function SiteHeader({
  user,
  theme,
  skin,
}: {
  user: HeaderUser | null;
  /** Le scelte attive, per segnarle nel menu — vedi `SettingsMenu`. */
  theme: Theme;
  skin: Skin;
}) {
  const t = useT();

  return (
    <header
      className={
        user?.isAdmin
          ? "border-b border-admin-rule bg-admin-bg"
          : "border-b border-rule bg-card"
      }
    >
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-1 gap-y-2 px-6 py-3 sm:gap-x-8">
        <NavLink
          to="/"
          aria-label={t("app.name")}
          className="inline-flex min-h-11 items-center text-ink"
        >
          {/* Il marchio vero al posto della scritta. Il punto colorato che
              stava qui era un surrogato del logo, fatto quando il logo non
              c'era; adesso c'è, e due segni d'identità accanto sono uno di
              troppo. Il nome del collegamento non si perde: sta
              nell'`aria-label` qui sopra — tradotto, come prima — quindi chi
              naviga a orecchio continua a sentire «Fabula» e non «immagine». */}
          <Logo className="h-6 w-auto" />
        </NavLink>

        {/* Sul telefono i collegamenti prendono una riga intera *sotto* al
            nome e al pulsante di uscita, invece di spingerli su una riga in
            più: l'intestazione era arrivata a 185px, cioè un quarto dello
            schermo prima di vedere un oggetto. */}
        <nav className="order-last flex w-full min-w-0 flex-wrap items-center gap-x-5 gap-y-1 text-sm sm:order-none sm:w-auto">
          <NavLink to="/catalogue" className={LINK_ADMIN}>
            {t("nav.catalogue")}
          </NavLink>
          <NavLink to="/calendar" className={LINK_ADMIN}>
            {t("nav.calendar")}
          </NavLink>
          {user && (
            <NavLink to="/requests" className={LINK_ADMIN}>
              {t("nav.myRequests")}
              {/* Il segnale che a chi chiede in prestito è sempre mancato:
                  «ti hanno risposto». Un pallino e non un numero — quante
                  siano non cambia cosa fare, e un numero accanto a due voci di
                  menu diverse si legge come lo stesso conteggio. */}
              {user.myUnreadCount > 0 && (
                <span
                  aria-label={t("nav.myRequestsUnread")}
                  className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-out align-middle"
                />
              )}
            </NavLink>
          )}

          {user?.isAdmin && (
            <span className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <span className="hidden h-4 w-px bg-admin-rule sm:inline-block" />
              <InboxLink inbox={user.inbox} />
              <ManageMenu />
            </span>
          )}
        </nav>

        <div className="ml-auto flex flex-wrap items-center gap-2 sm:gap-3">
          {user && (
            <span className="hidden sm:block">
              <ButtonLink to="/presta" variant="secondary" size="md" className="!px-3 sm:!px-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="-ml-0.5 shrink-0"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                {t("nav.lend")}
              </ButtonLink>
            </span>
          )}

          {user ? (
            <ProfileMenu user={user} />
          ) : (
            <ButtonLink to="/signin" variant="secondary" size="md">
              {t("nav.signIn")}
            </ButtonLink>
          )}
          <SettingsMenu theme={theme} skin={skin} />
        </div>
      </div>
    </header>
  );
}

/**
 * Apertura/chiusura condivisa fra i menu dell'intestazione: hover solo da mouse vero, Escape, click fuori, fuoco che esce
 * col Tab chiude. Estratta da qui perché prima viveva solo dentro
 * `ProfileMenu` — vedi lì il perché di ogni pezzo, non ripetuto due volte.
 */
function useDisclosure() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  /* Aperto dal passaggio del mouse, non da una pressione. Serve al `onClick`
     di chi usa questo hook: col mouse sopra, il menu è **già** aperto quando
     arriva il click, e un semplice «apri/chiudi» lo richiuderebbe
     nell'istante in cui lo si preme. Col dito e da tastiera il passaggio non
     esiste, questo resta falso, e il click torna a essere un interruttore. */
  const openedByHover = useRef(false);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    }

    /* `pointerdown` e non `click`: chi preme fuori si aspetta che il menu sia
       già sparito quando alza il dito, e il click che arriva dopo deve finire
       su quello che ha premuto, non essere consumato per chiudere. */
    function onPointerDown(event: PointerEvent) {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return { open, setOpen, wrapRef, triggerRef, openedByHover };
}

/** Una voce del menu: alta 44px, larga quanto il pannello. Un elenco di righe
 * alte venti pixel, in magazzino col pollice, si sbaglia. */
const ITEM =
  "flex min-h-11 w-full items-center rounded-sm px-3 text-left text-sm text-muted hover:bg-sunk hover:text-ink";

/**
 * Tema, pelle e lingua dietro un'icona sola: sono scelte che si fanno una
 * volta, e tre controlli sempre in vista affollavano la barra, soprattutto
 * sul telefono. Ci sono per tutti, anche senza account.
 *
 * Il pannello resta aperto dopo una scelta, così se ne possono cambiare due o
 * tre di fila e il risultato si vede subito. Si chiude con Esc, premendo fuori
 * o uscendo col Tab.
 *
 * **L'icona è l'ultima a destra**, dopo «Entra» o il profilo: il pannello si
 * allinea al suo bordo destro, e da lì sta nello schermo anche sul telefono
 * più stretto.
 */
function SettingsMenu({ theme, skin }: { theme: Theme; skin: Skin }) {
  const t = useT();
  const lang = useLang();
  const { open, setOpen, wrapRef, triggerRef, openedByHover } = useDisclosure();

  return (
    <div
      ref={wrapRef}
      className="relative"
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        openedByHover.current = true;
        setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        openedByHover.current = false;
        setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-label={t("nav.settings")}
        onClick={() => setOpen((was) => (openedByHover.current ? true : !was))}
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm text-muted hover:text-ink aria-expanded:text-ink"
      >
        <SettingsIcon className="h-5 w-5" />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-20 pt-2">
          <div className="w-64 space-y-3 rounded-sm border border-rule bg-card p-3 shadow-lg">
            <Preference
              action="/theme"
              name="theme"
              label={t("account.theme")}
              current={theme}
              options={[
                ["light", t("account.themeLight")],
                ["dark", t("account.themeDark")],
              ]}
            />
            <Preference
              action="/skin"
              name="skin"
              label={t("account.skin")}
              current={skin}
              options={SKINS.map((code) => [code, t(SKIN_LABEL_KEY[code])])}
            />
            <Preference
              action="/language"
              name="lang"
              label={t("nav.language")}
              current={lang}
              options={LANGUAGES.map((code) => [code, LANGUAGE_NAMES[code]])}
            />
          </div>
        </div>
      )}
    </div>
  );
}

const SKIN_LABEL_KEY: Record<Skin, "account.skinClassic" | "account.skinRiso"> = {
  classic: "account.skinClassic",
  riso: "account.skinRiso",
};

/**
 * Una preferenza del menu: un modulo verso la sua rotta, un pulsante per
 * scelta. `redirectTo` riporta dov'eravamo, filtri di ricerca compresi, e la
 * scelta che sta viaggiando si accende subito da `fetcher.formData`.
 */
function Preference({
  action,
  name,
  label,
  current,
  options,
}: {
  action: "/theme" | "/skin" | "/language";
  name: "theme" | "skin" | "lang";
  label: string;
  current: string;
  options: string[][];
}) {
  const location = useLocation();
  const fetcher = useFetcher();
  const active = fetcher.formData?.get(name) ?? current;

  return (
    <fetcher.Form method="post" action={action}>
      <input
        type="hidden"
        name="redirectTo"
        value={location.pathname + location.search}
      />
      <fieldset>
        <legend className="eyebrow mb-1">{label}</legend>
        <div className="flex gap-1">
          {options.map(([value, text]) => (
            <button
              key={value}
              type="submit"
              name={name}
              value={value}
              aria-current={value === active ? "true" : undefined}
              className="min-h-11 flex-1 rounded-sm border border-rule px-1 text-sm text-muted hover:text-ink aria-[current=true]:border-ink aria-[current=true]:bg-sunk aria-[current=true]:font-medium aria-[current=true]:text-ink"
            >
              {text}
            </button>
          ))}
        </div>
      </fieldset>
    </fetcher.Form>
  );
}

function SettingsIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

/**
 * Il proprio nome apre un menu, non una pagina.
 *
 * «Esci» era un pulsante fisso accanto al nome: l'azione più rara
 * dell'intestazione con il peso visivo della più frequente, e la prima cosa
 * che l'occhio incontra arrivando da destra. Ora sta dentro al menu insieme al
 * profilo, e nella barra restano solo cose che si usano davvero.
 *
 * **Si apre premendo, e anche col passaggio del mouse dove il mouse c'è
 * davvero.** La guardia è `pointerType === "mouse"`: sul telefono un tocco
 * genera *anche* un `pointerenter`, quindi senza quel controllo il menu si
 * aprirebbe al tocco e il click subito dopo lo richiuderebbe — il difetto
 * classico dei menu a scomparsa portati sul telefono.
 *
 * **Fra il nome e il pannello non c'è vuoto.** Lo spazio che si vede è
 * `pt-2` *dentro* al contenitore del pannello, non un margine: se fosse un
 * margine, il puntatore che scende da «Samu» verso «Esci» uscirebbe per un
 * istante da tutte e due le caselle e il menu si chiuderebbe proprio mentre lo
 * si sta per usare.
 *
 * È una disclosure, non un `role="menu"`: dentro ci sono un collegamento e un
 * pulsante veri, quindi il tasto Tab li attraversa da solo e non serve
 * reimplementare le frecce. Esc chiude e riporta il fuoco sul nome; uscire col
 * Tab chiude pure, o resterebbe aperto un pannello che nessuno sta guardando.
 *
 * Il fuoco *non* è imprigionato dentro, a differenza del foglio della
 * richiesta: quello è un dialogo che copre la pagina, questo è un menu che ci
 * si appoggia sopra. Intrappolare il fuoco qui significherebbe non poter più
 * uscire col Tab.
 */
function ProfileMenu({ user }: { user: HeaderUser }) {
  const t = useT();
  const navigate = useNavigate();
  const { open, setOpen, wrapRef, triggerRef, openedByHover } =
    useDisclosure();

  return (
    <div
      ref={wrapRef}
      className="relative"
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        openedByHover.current = true;
        setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        openedByHover.current = false;
        setOpen(false);
      }}
      // Il fuoco che se ne va con Tab chiude: `relatedTarget` è dove sta
      // andando, e se non è qui dentro il menu non serve più a nessuno.
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((was) => (openedByHover.current ? true : !was))}
        className="flex min-h-11 items-center gap-2 rounded-sm px-1 text-sm text-muted hover:text-ink aria-expanded:text-ink"
      >
        <Avatar person={user} size="sm" />
        {/* Sotto ai 640px resta l'avatar: il proprio nome scritto per esteso
            nella barra è l'informazione che chi guarda ha meno bisogno di
            leggere, e su un telefono costava due voci di menu. Il nome del
            controllo non si perde — sta nel testo per soli lettori di
            schermo qui sotto. */}
        <span className="hidden sm:contents">
          <PersonName person={user} />
          {user.isAdmin && <AdminBadge />}
        </span>
        <span className="sr-only sm:hidden">{displayNameOf(user)}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-2.5 w-2.5 transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="M2.5 4.5 6 8l3.5-3.5" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-full z-20 pt-2">
          <div className="min-w-44 rounded-sm border border-rule bg-card p-1 shadow-lg">
            <Link
              to="/account"
              className={ITEM}
              onClick={() => setOpen(false)}
            >
              {t("account.heading")}
            </Link>

            <Link to="/presta" className={`${ITEM} sm:hidden`} onClick={() => setOpen(false)}>{t("p2p.heading")}</Link>
            <Link to="/account/items" className={ITEM} onClick={() => setOpen(false)}>{t("p2p.myItems")}</Link>
            <Link to="/account/lending" className={ITEM} onClick={() => setOpen(false)}>{t("p2p.lending")}</Link>

            {/* Rosso solo al passaggio, come la variante `danger` del
                pulsante: l'uscita non è un allarme finché non la si sta
                davvero premendo. A bandiera a destra: è l'unica voce che fa
                uscire, e staccarla a destra la distingue da «Profilo» senza
                bisogno di un colore o di una riga divisoria. */}
            <button
              type="button"
              className={`${ITEM} justify-end text-right hover:text-out`}
              onClick={() =>
                // `navigate` e non un ricaricamento: il loader di root rilegge
                // la sessione e l'intestazione si aggiorna da sola.
                void authClient
                  .signOut()
                  .then(() => navigate("/", { replace: true }))
              }
            >
              {t("nav.signOut")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


/**
 * Le quattro voci di amministrazione, raccolte in un menu.
 *
 * Non è una scorciatoia per far stare le cose: è la gerarchia che c'era già.
 * Soci, oggetti, scanner e registro sono posti in cui si va **con una cosa
 * precisa da fare** — aggiungere un socio, correggere una scheda, scoprire
 * chi ha segnato un ritiro — mentre il Centro è il lavoro che arriva da solo.
 * Tenerli in fila con lo stesso peso faceva sembrare otto le cose da
 * controllare a ogni apertura, e ne rimane una.
 *
 * Il pulsante si accende quando si è dentro a una di quelle pagine
 * (`aria-current`): un menu chiuso che non dice «sei qui dentro» è un modo
 * per non sapere più dove si è. Stessa disclosure degli altri due — Escape,
 * click fuori, fuoco che esce col Tab — quindi qui non si ripete il perché.
 */
const MANAGE = [
  { to: "/admin/proposals", key: "p2p.proposals" },
  { to: "/admin/members", key: "nav.adminMembers" },
  { to: "/admin/assets", key: "nav.adminAssets" },
  { to: "/admin/scan", key: "nav.adminScan" },
  { to: "/admin/log", key: "nav.adminLog" },
  { to: "/admin/landing", key: "nav.adminLanding" },
] as const;

function ManageMenu() {
  const t = useT();
  const location = useLocation();
  const { open, setOpen, wrapRef, triggerRef, openedByHover } = useDisclosure();
  const inside = MANAGE.some((entry) => location.pathname.startsWith(entry.to));

  return (
    <div
      ref={wrapRef}
      className="relative"
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        openedByHover.current = true;
        setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        openedByHover.current = false;
        setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-current={inside ? "true" : undefined}
        onClick={() => setOpen((was) => (openedByHover.current ? true : !was))}
        className={`${LINK_ADMIN} gap-1 aria-expanded:text-ink`}
      >
        {t("nav.adminManage")}
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-2.5 w-2.5 transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="M2.5 4.5 6 8l3.5-3.5" />
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 top-full z-20 pt-2">
          <div className="min-w-44 rounded-sm border border-rule bg-card p-1 shadow-lg">
            {MANAGE.map((entry) => (
              <NavLink
                key={entry.to}
                to={entry.to}
                className={`${ITEM} aria-[current=page]:font-medium aria-[current=page]:text-ink`}
                onClick={() => setOpen(false)}
              >
                {t(entry.key)}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
