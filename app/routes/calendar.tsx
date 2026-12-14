import { PUBLISHED_ASSET } from "~/lib/asset-publication.server";
/**
 * Il calendario condiviso.
 *
 * La scelta di progetto che conta: **le righe sono gli oggetti, le colonne
 * sono i giorni.** Una griglia mensile alla Google Calendar mescola tutte le
 * prenotazioni dentro alle caselle dei giorni, e per rispondere a «quando è
 * libera la videocamera?» bisogna leggersi trenta caselle. Con una riga per
 * oggetto la risposta si vede scorrendo con l'occhio.
 *
 * Di serie compaiono solo gli oggetti che hanno qualcosa nel periodo: con un
 * magazzino di qualche centinaio di pezzi, righe vuote a perdita d'occhio
 * nascondono le poche che contano.
 */

import { useRef, useState } from "react";
import { Link, useFetcher, useNavigate, useSearchParams } from "react-router";
import { PageShell, PageTitle } from "~/components/page";
import { Button, ButtonLink } from "~/components/button";
import { useConfirm } from "~/components/confirm";
import type { Route } from "./+types/calendar";
import { db } from "~/lib/db.server";
import {
  formatDay,
  getOccupancy,
  parseDay,
  todayUtc,
  type OccupancyState,
} from "~/lib/availability.server";
import { getUser, requireUser } from "~/lib/session.server";
import { useFormatDay, useLang, useT } from "~/i18n/use-t";
import { metaText, pageTitle, seoMeta } from "~/i18n/meta";
import {
  getOrCreateCalendarToken,
  regenerateCalendarToken,
} from "~/lib/calendar-token.server";

/** Cinque settimane: un mese abbondante, ancora leggibile su uno schermo. */
const DAYS = 35;

export function meta({ matches }: Route.MetaArgs) {
  return seoMeta(matches, {
    title: pageTitle(matches, "calendar.heading"),
    description: metaText(matches, "seo.calendar.description"),
  });
}

export async function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const showAll = url.searchParams.get("all") === "1";

  // La finestra comincia sempre di lunedì: settimane spezzate a metà sono
  // difficili da leggere.
  const anchor = parseDay(url.searchParams.get("from")) ?? todayUtc();
  const start = startOfWeek(anchor);
  const end = shiftDays(start, DAYS - 1);

  const user = await getUser(request);
  const isAdmin = user?.role === "ADMIN";

  // Creato pigramente qui: la prima volta che chi ha fatto l'accesso apre
  // questa pagina, non prima. Per chi non ha fatto l'accesso resta `null` —
  // niente da mostrare, niente token da creare per un account che non c'è.
  const calendarUrl = user
    ? `${new URL(request.url).origin}/cal/${await getOrCreateCalendarToken(user.id)}.ics`
    : null;

  const [assets, occupancy] = await Promise.all([
    db.asset.findMany({
      where: PUBLISHED_ASSET,
      orderBy: [{ category: { sortOrder: "asc" } }, { name: "asc" }],
      select: {
        id: true,
        name: true,
        category: { select: { name: true } },
      },
    }),
    // Le richieste in attesa si vedono: dicono «qualcuno l'ha già chiesto per
    // quelle date», ed è un'informazione utile prima di chiedere lo stesso.
    // `withHolders` solo per admin: il pubblico non deve mai sapere chi ha
    // cosa, solo che è occupato.
    getOccupancy(start, end, { includePending: true, withHolders: isAdmin }),
  ]);

  const busyAssetIds = new Set(occupancy.map((entry) => entry.assetId));
  const rows = (showAll ? assets : assets.filter((a) => busyAssetIds.has(a.id)))
    .map((asset) => ({
      ...asset,
      bars: occupancy
        .filter((entry) => entry.assetId === asset.id)
        .map((entry) => ({
          id: entry.id,
          requestId: entry.requestId,
          state: entry.state,
          holder: entry.holder,
          holderFull: entry.holderFull,
          // La timeline disegna con `offset`/`length`; l'elenco del telefono
          // ha bisogno delle date scritte per esteso.
          startDate: formatDay(entry.startDate),
          endDate: formatDay(entry.endDate),
          // Ritagliate sulla finestra: una prenotazione che comincia prima
          // deve comunque disegnarsi dal bordo sinistro.
          offset: Math.max(0, daysBetween(start, entry.startDate)),
          length:
            Math.min(DAYS - 1, daysBetween(start, entry.endDate)) -
            Math.max(0, daysBetween(start, entry.startDate)) +
            1,
          // Un prestito più lungo della finestra si taglia nel disegno, ma
          // continua davvero fuori schermo: la freccia lo dice a chi guarda.
          continuesBefore: entry.startDate < start,
          continuesAfter: entry.endDate > end,
        }))
        .filter((bar) => bar.length > 0),
    }));

  return {
    rows,
    showAll,
    totalAssets: assets.length,
    start: formatDay(start),
    previous: formatDay(shiftDays(start, -DAYS)),
    next: formatDay(shiftDays(start, DAYS)),
    todayOffset: daysBetween(start, todayUtc()),
    days: Array.from({ length: DAYS }, (_, i) => formatDay(shiftDays(start, i))),
    isAdmin,
    calendarUrl,
  };
}

/** Solo il pulsante «rigenera»: la pagina è pubblica, ma questa azione ha
 * senso solo per chi ha già fatto l'accesso — è il proprio token, non un
 * parametro qualsiasi del modulo. */
export async function action({ request }: Route.ActionArgs) {
  const user = await requireUser(request);
  await regenerateCalendarToken(user.id);
  return { ok: true as const };
}

export default function Calendar({ loaderData }: Route.ComponentProps) {
  const { rows, showAll, totalAssets, days, todayOffset, previous, next, isAdmin, calendarUrl } =
    loaderData;
  const t = useT();
  const lang = useLang();
  const [searchParams] = useSearchParams();

  const weekday = new Intl.DateTimeFormat(lang, {
    weekday: "narrow",
    timeZone: "UTC",
  });
  const monthLabel = new Intl.DateTimeFormat(lang, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  const allParam = showAll ? "" : "&all=1";

  // Le 35 celle attraversano spesso un cambio di mese: un segmento per ogni
  // mese diverso, invece di un'unica etichetta che ne racconterebbe solo uno.
  const monthSegments: { key: string; label: string; startIndex: number; span: number }[] = [];
  for (const [index, day] of days.entries()) {
    const date = new Date(`${day}T00:00:00Z`);
    const key = `${date.getUTCFullYear()}-${date.getUTCMonth()}`;
    const last = monthSegments.at(-1);
    if (last && last.key === key) {
      last.span += 1;
    } else {
      monthSegments.push({ key, label: monthLabel.format(date), startIndex: index, span: 1 });
    }
  }

  const toggleHref = `/calendar?${new URLSearchParams({
    ...(searchParams.get("from") ? { from: searchParams.get("from")! } : {}),
    ...(showAll ? {} : { all: "1" }),
  })}`;

  return (
    <main>
      <PageShell className="pb-24 pt-8">
          <PageTitle title={t("calendar.heading")} intro={t("calendar.intro")} />

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <nav className="flex flex-wrap items-center gap-2">
              <NavLink to={`/calendar?from=${previous}${allParam ? "&all=1" : ""}`}>
                ← {t("calendar.previous")}
              </NavLink>
              <NavLink to={showAll ? "/calendar?all=1" : "/calendar"}>
                {t("calendar.today")}
              </NavLink>
              <NavLink to={`/calendar?from=${next}${allParam ? "&all=1" : ""}`}>
                {t("calendar.next")} →
              </NavLink>
            </nav>

            <MonthJump key={days[0]} anchor={days[0]} showAll={showAll} />
          </div>

          {/* Quante righe si stanno vedendo e come vederne di più: una frase
              sola. Prima il conteggio «5 / 21» stava in fondo a sinistra e il
              collegamento «Mostra tutti» in alto a destra — la stessa idea ai
              due angoli opposti, e il numero sembrava una nota a piè di pagina
              invece della spiegazione del filtro. */}
          <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
            <span className="font-mono text-2xs uppercase tracking-widest">
              {showAll
                ? t("calendar.showingAllCount", { total: totalAssets })
                : t("calendar.showingCount", {
                    count: rows.length,
                    total: totalAssets,
                  })}
            </span>
            <Link
              to={toggleHref}
              className="underline underline-offset-4 hover:text-ink"
            >
              {showAll ? t("calendar.showBusy") : t("calendar.showAll")}
            </Link>
          </p>

          <Legend />

        {rows.length === 0 ? (
          <p className="mt-16 text-center text-muted">{t("calendar.empty")}</p>
        ) : (
          <>
          {/* Sul telefono la timeline non ha senso: la colonna dei nomi si
              prendeva due terzi della larghezza e restavano quattro giorni
              visibili. Sotto ai 640px si legge lo stesso dato come elenco. */}
          <AgendaList rows={rows} isAdmin={isAdmin} />

          {/* Il riquadro scorre da sé nei due versi, e non è una raffinatezza:
              perché le due righe di intestazione possano restare appiccicate
              serve un antenato che scorra davvero in verticale. Prima c'era
              solo `overflow-x-auto`, la pagina intera scorreva sotto, e dopo
              sei oggetti i giorni erano usciti dallo schermo — restavano barre
              colorate senza più sapere di che data fossero. Il tetto è in
              `svh` perché su iOS `vh` conta anche la barra del browser che si
              ritira, e il riquadro sbordava di quel tanto. */}
          <div className="mt-4 hidden max-h-[min(70svh,42rem)] overflow-auto rounded-sm border border-rule bg-card sm:block">
            <div
              className="min-w-max"
              style={{ ["--day" as string]: "30px" }}
            >
              {/* Mesi e giorni sono un blocco solo, appiccicato in cima: due
                  `sticky` fratelli avrebbero avuto bisogno di conoscere
                  l'altezza del primo per calcolare il `top` del secondo. */}
              <div className="sticky top-0 z-30 bg-card">
              {/* I mesi attraversati dalla finestra, con una riga divisoria
                  dove uno finisce e comincia il successivo. */}
              <div className="flex border-b border-rule">
                <div className="sticky left-0 z-20 w-52 shrink-0 border-r border-rule bg-card" />
                <div
                  className="grid"
                  style={{
                    gridTemplateColumns: `repeat(${days.length}, var(--day))`,
                  }}
                >
                  {monthSegments.map((segment, index) => (
                    <div
                      key={segment.key}
                      className={`truncate px-1.5 py-1 text-center eyebrow ${
                        index > 0 ? "border-l border-rule" : ""
                      }`}
                      style={{ gridColumn: `${segment.startIndex + 1} / span ${segment.span}` }}
                    >
                      {segment.label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Intestazione dei giorni */}
              <div className="flex border-b border-rule">
                <div className="sticky left-0 z-20 w-52 shrink-0 border-r border-rule bg-card px-3 py-2" />
                <div
                  className="grid"
                  style={{
                    gridTemplateColumns: `repeat(${days.length}, var(--day))`,
                  }}
                >
                  {days.map((day, index) => {
                    const date = new Date(`${day}T00:00:00Z`);
                    const isWeekend = [0, 6].includes(date.getUTCDay());
                    const isToday = index === todayOffset;

                    return (
                      <div
                        key={day}
                        className={`py-2 text-center ${isWeekend ? "bg-sunk" : ""}`}
                      >
                        <div className="font-mono text-2xs uppercase text-muted">
                          {weekday.format(date)}
                        </div>
                        <div
                          className={`font-mono text-2xs tabular-nums ${
                            isToday
                              ? "font-medium text-accent"
                              : "text-muted"
                          }`}
                        >
                          {date.getUTCDate()}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              </div>

              {/* Una riga per oggetto */}
              {rows.map((row) => (
                <div key={row.id} className="flex border-b border-rule last:border-b-0">
                  {/* Appiccicata: scorrendo verso i giorni successivi la riga
                      perdeva il suo nome, e restavano barre colorate senza più
                      sapere di che oggetto fossero. */}
                  <div className="sticky left-0 z-20 w-52 shrink-0 border-r border-rule bg-card px-3 py-2">
                    <div className="truncate text-sm font-medium" title={row.name}>
                      {row.name}
                    </div>
                    {row.category && (
                      <div className="font-mono text-2xs uppercase tracking-wider text-muted">
                        {row.category.name}
                      </div>
                    )}
                  </div>

                  <div
                    className="relative grid gap-y-0.5 py-1.5"
                    style={{
                      gridTemplateColumns: `repeat(${days.length}, var(--day))`,
                      gridAutoRows: "20px",
                    }}
                  >
                    {/* Fondo: fine settimana e riga di oggi */}
                    {days.map((day, index) => {
                      const isWeekend = [0, 6].includes(
                        new Date(`${day}T00:00:00Z`).getUTCDay()
                      );
                      return (
                        <div
                          key={day}
                          aria-hidden="true"
                          className={`absolute inset-y-0 ${isWeekend ? "bg-sunk" : ""} ${
                            index === todayOffset
                              ? "border-l-2 border-accent"
                              : ""
                          }`}
                          style={{
                            left: `calc(${index} * var(--day))`,
                            width: "var(--day)",
                          }}
                        />
                      );
                    })}

                    {/* Le barre. Se due si sovrappongono, la griglia le impila
                        su righe successive invece di nasconderne una. */}
                    {row.bars.map((bar) => (
                      <Bar key={bar.id} {...bar} isAdmin={isAdmin} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-2 hidden eyebrow sm:block">
            {t("calendar.timelineHint")}
          </p>
          </>
        )}

        {calendarUrl && <PersonalCalendarBox url={calendarUrl} />}
      </PageShell>
    </main>
  );
}

/**
 * Il calendario su uno schermo stretto.
 *
 * Stesso dato, forma diversa: un oggetto per blocco, con sotto le sue date.
 * Non è una versione ridotta della timeline — è la risposta alla domanda che
 * si fa col telefono in mano in magazzino, «questo, quando è libero?».
 */
function AgendaList({
  rows,
  isAdmin,
}: {
  rows: Route.ComponentProps["loaderData"]["rows"];
  isAdmin: boolean;
}) {
  const t = useT();
  const formatDayLabel = useFormatDay();

  return (
    <ul className="mt-4 flex flex-col gap-3 sm:hidden">
      {rows.map((row) => (
        <li key={row.id} className="rounded-sm border border-rule bg-card p-4">
          <div className="text-md font-medium">{row.name}</div>
          {row.category && (
            <div className="font-mono text-2xs uppercase tracking-wider text-muted">
              {row.category.name}
            </div>
          )}

          <ul className="mt-3 flex flex-col gap-2">
            {row.bars.map((bar) => {
              const dates = `${formatDayLabel(bar.startDate)} — ${formatDayLabel(bar.endDate)}`;
              const label = bar.holder
                ? `${t(BAR_LABELS[bar.state])} · ${bar.holder}`
                : t(BAR_LABELS[bar.state]);
              const title = bar.holderFull
                ? `${t(BAR_LABELS[bar.state])} · ${bar.holderFull}`
                : label;

              const content = (
                <>
                  <span className="font-mono text-xs tabular-nums">
                    {dates}
                  </span>
                  <span
                    title={title}
                    className={`rounded-full px-2 py-0.5 font-mono text-2xs uppercase tracking-wider ${BAR_STYLES[bar.state]}`}
                  >
                    {label}
                  </span>
                </>
              );

              return (
                <li key={bar.id}>
                  {isAdmin ? (
                    <Link
                      to={`/requests/${bar.requestId}`}
                      className="flex min-h-11 flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-sm border border-rule px-3 py-2 hover:border-accent"
                    >
                      {content}
                    </Link>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-sm border border-rule px-3 py-2">
                      {content}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </li>
      ))}
    </ul>
  );
}

/* --------------------------------------------------------------- pezzi */

/**
 * Le tre barre si distinguono per **riempimento** prima che per tinta.
 *
 * **Il bordo non è una rifinitura: è il contrasto.** Le velature (`--held-bg`
 * fa 1,15:1 sul bianco della scheda) rendono leggibile il testo *dentro* alla
 * barra e invisibile la barra stessa — e su una timeline la barra **è** il
 * dato, non il suo contenitore. Da lontano, un mese senza prenotazioni e un
 * mese pieno si somigliavano. Un contorno di un pixel nella tinta piena porta
 * il bordo sopra al 3:1 che serve a un segno non testuale, senza trasformare
 * trentacinque colonne in un muro di colore — che è la ragione per cui il
 * riempimento era velato. `REQUESTED` ce l'aveva già, tratteggiato: le altre
 * due erano rimaste indietro.
 *
 * `REQUESTED` non è un'occupazione: è un «forse», e finché un admin non
 * decide l'oggetto resta prenotabile da chiunque altro. Il tratteggio lo dice
 * dal disegno — si legge anche in bianco e nero e anche da chi non distingue
 * i colori, che con tre velature di tinta diversa vedeva tre barre identiche.
 *
 * Le altre due restano velate e non piene: qui la barra è una superficie
 * larga trentacinque colonne, e un riempimento pieno sarebbe un muro di
 * colore. È la stessa ragione per cui il badge ha due toni.
 */
const BAR_STYLES: Record<OccupancyState, string> = {
  REQUESTED:
    "bg-[repeating-linear-gradient(45deg,var(--sunk)_0_4px,var(--rule)_4px_8px)] text-muted border border-dashed border-muted",
  RESERVED: "bg-held-bg text-held border border-held",
  IN_USE: "bg-out-bg text-out border border-out",
};

const BAR_LABELS = {
  REQUESTED: "state.requested",
  RESERVED: "state.reserved",
  IN_USE: "state.inUse",
} as const;

function Bar({
  requestId,
  state,
  offset,
  length,
  holder,
  holderFull,
  isAdmin,
  continuesBefore,
  continuesAfter,
}: {
  requestId: string;
  state: OccupancyState;
  offset: number;
  length: number;
  holder: string | null;
  holderFull: string | null;
  isAdmin: boolean;
  continuesBefore: boolean;
  continuesAfter: boolean;
}) {
  const t = useT();
  // Sulla barra ci sta l'alias; il nome vero sta nel suggerimento, dove lo
  // spazio non è un problema.
  const label = holder ? `${t(BAR_LABELS[state])} · ${holder}` : t(BAR_LABELS[state]);
  const title = holderFull
    ? `${t(BAR_LABELS[state])} · ${holderFull}`
    : label;

  /**
   * **Quanto testo ci sta davvero, invece di quanto ne vorremmo.**
   *
   * Una colonna è larga 30px: su una prenotazione di due giorni restano 48px
   * netti, e «RESERVED · SAMU126» ne chiede più del doppio. Fin qui la
   * risposta era `truncate`, cioè «RESER…» — una parola mozzata che non dice
   * né lo stato né chi, e che occupa comunque tutta la barra impedendo di
   * vederne il colore. Un troncamento che non lascia leggere niente non è un
   * ripiego, è rumore.
   *
   * Quindi il testo si accorcia **a gradini**, e sotto ai tre giorni sparisce
   * del tutto: lì la barra dice quello che sa dire — dove comincia, dove
   * finisce, di che colore è — e il resto sta nel nome accessibile, che c'è
   * sempre e per intero. Il suggerimento del passaggio del mouse da solo non
   * bastava: col dito e da tastiera non esiste (regola 6).
   */
  const shown = length >= 8 ? label : length >= 3 ? t(BAR_LABELS[state]) : null;
  // Niente angolo arrotondato sul lato che continua fuori dalla finestra:
  // insieme alla freccia, dice a colpo d'occhio che la barra è tagliata, non
  // che il prestito finisce lì.
  const className = `relative z-10 flex items-center overflow-hidden px-1.5 ${BAR_STYLES[state]} ${
    continuesBefore ? "" : "rounded-l-sm"
  } ${continuesAfter ? "" : "rounded-r-sm"}`;
  const style = { gridColumn: `${offset + 1} / span ${length}` };
  const content = (
    <>
      <span aria-hidden="true" className="truncate font-mono text-2xs uppercase tracking-wider">
        {continuesBefore && "‹ "}
        {shown}
        {continuesAfter && " ›"}
      </span>
      <span className="sr-only">{title}</span>
    </>
  );

  // Solo l'admin può aprire il dettaglio: al pubblico la barra resta un
  // rettangolo informativo, senza chi ce l'ha e senza dove andare.
  if (isAdmin) {
    return (
      <Link
        to={`/requests/${requestId}`}
        className={`${className} hover:ring-2 hover:ring-accent`}
        style={style}
        title={title}
      >
        {content}
      </Link>
    );
  }

  return (
    <div className={className} style={style} title={title}>
      {content}
    </div>
  );
}

function Legend() {
  const t = useT();

  return (
    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
      {(["REQUESTED", "RESERVED", "IN_USE"] as const).map((state) => (
        <span key={state} className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`inline-block h-3 w-6 rounded-sm ${BAR_STYLES[state]}`}
          />
          <span className="font-mono text-2xs uppercase tracking-wider text-muted">
            {t(BAR_LABELS[state])}
          </span>
        </span>
      ))}
    </div>
  );
}

/**
 * Salto diretto a un mese, per non dover cliccare «Dopo» molte volte per una
 * richiesta fra tre mesi. `key={days[0]}` nel chiamante rimonta il campo a
 * ogni cambio di finestra, così `defaultValue` torna a riflettere il mese
 * corrente invece di restare fermo sull'ultima scelta dell'utente.
 */
function MonthJump({ anchor, showAll }: { anchor: string; showAll: boolean }) {
  const t = useT();
  const lang = useLang();
  const navigate = useNavigate();

  const selectedValue = anchor.slice(0, 7);
  const [selectedYear, selectedMonthNum] = selectedValue.split("-").map(Number);
  const baseYear = !isNaN(selectedYear) ? selectedYear : new Date().getUTCFullYear();
  const baseMonth = !isNaN(selectedMonthNum) ? selectedMonthNum - 1 : new Date().getUTCMonth();

  const formatter = new Intl.DateTimeFormat(
    lang === "de" ? "de-DE" : lang === "it" ? "it-IT" : "en-US",
    { month: "long", year: "numeric" }
  );

  const options: Array<{ value: string; label: string }> = [];
  for (let offset = -12; offset <= 24; offset++) {
    const d = new Date(Date.UTC(baseYear, baseMonth + offset, 1));
    const year = d.getUTCFullYear();
    const month = String(d.getUTCMonth() + 1).padStart(2, "0");
    const val = `${year}-${month}`;
    const formatted = formatter.format(d);
    // Capitalize first letter (e.g. "Agosto 2026", "August 2026")
    const label = formatted.charAt(0).toUpperCase() + formatted.slice(1);
    options.push({ value: val, label });
  }

  return (
    <label className="flex items-center gap-2 text-sm text-muted">
      <span className="sr-only">{t("calendar.jumpToMonth")}</span>
      <span className="relative inline-block">
        <select
          value={selectedValue}
          onChange={(event) => {
            if (!event.target.value) return;
            navigate(`/calendar?from=${event.target.value}-01${showAll ? "&all=1" : ""}`);
          }}
          className="min-h-9 appearance-none rounded-sm border border-rule bg-card py-1 pl-2.5 pr-7 font-mono text-xs text-muted hover:border-ink hover:text-ink cursor-pointer focus:outline-none"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute right-2 top-1/2 h-2.5 w-2.5 -translate-y-1/2 text-muted"
        >
          <path d="M2.5 4.5 6 8l3.5-3.5" />
        </svg>
      </span>
    </label>
  );
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <ButtonLink to={to} variant="quiet" size="sm">
      {children}
    </ButtonLink>
  );
}

/**
 * Il collegamento privato con i propri prestiti, da incollare in Google
 * Calendar, Calendario di Apple o Outlook. Compare solo a chi ha fatto
 * l'accesso: la pagina resta pubblica, ma un token personale per chi non ha
 * un account non avrebbe niente da mostrare.
 *
 * **È una credenziale**, non un indirizzo qualsiasi: chi ce l'ha vede i
 * prestiti di questa persona, posizioni comprese. Da qui il pulsante
 * «Rigenera» invece di «Revoca»: il token nasce pigramente alla prima
 * apertura di questa pagina, quindi toglierlo senza sostituirlo lo farebbe
 * solo ricomparire identico all'apertura successiva — rigenerare è la cosa
 * vera che succede quando lo si preme.
 */
function PersonalCalendarBox({ url }: { url: string }) {
  const t = useT();
  const fetcher = useFetcher();
  const inputRef = useRef<HTMLInputElement>(null);
  const [copied, setCopied] = useState(false);
  const confirm = useConfirm();

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Niente permesso o niente API: la casella resta lì, selezionabile a
      // mano, che è il ripiego che funziona ovunque.
      inputRef.current?.select();
    }
  }

  return (
    <section className="mt-10 rounded-sm border border-rule bg-card p-5">
      <h2 className="text-sm font-semibold">{t("calendar.personalHeading")}</h2>
      <p className="mt-1 max-w-prose text-sm text-muted">
        {t("calendar.personalIntro")}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <input
          ref={inputRef}
          type="text"
          readOnly
          value={url}
          onFocus={(event) => event.currentTarget.select()}
          aria-label={t("calendar.personalUrlLabel")}
          className="min-h-11 min-w-0 flex-1 rounded-sm border border-rule bg-sunk px-3 py-2 font-mono text-xs text-muted"
        />
        <Button variant="secondary" onClick={copy}>
          {copied ? t("calendar.personalCopied") : t("calendar.personalCopy")}
        </Button>
      </div>

      <p className="mt-3 max-w-prose text-xs text-muted">
        {t("calendar.personalHint")}
      </p>

      {/* La conferma sta sul modulo e non sul pulsante: è l'invio a dover
          essere trattenuto, e un `onClick` che chiama `preventDefault` sul
          click funziona finché il pulsante è l'unico modo di mandare il
          modulo — con Invio dentro a un campo non passerebbe di lì. */}
      <fetcher.Form
        method="post"
        className="mt-4"
        onSubmit={confirm.ask({
          title: t("calendar.personalRegenerateConfirm"),
          confirmLabel: t("calendar.personalRegenerate"),
        })}
      >
        <Button
          type="submit"
          variant="danger"
          size="sm"
          disabled={fetcher.state !== "idle"}
        >
          {t("calendar.personalRegenerate")}
        </Button>
      </fetcher.Form>

      {confirm.dialog}
    </section>
  );
}

/* ------------------------------------------------------------ utilità */

function shiftDays(date: Date, days: number): Date {
  return new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + days)
  );
}

/** Il lunedì della settimana in cui cade la data. */
function startOfWeek(date: Date): Date {
  // getUTCDay(): domenica = 0. Lo trasformiamo in «giorni dopo lunedì».
  const offset = (date.getUTCDay() + 6) % 7;
  return shiftDays(date, -offset);
}

function daysBetween(from: Date, to: Date): number {
  return Math.round((to.getTime() - from.getTime()) / 86_400_000);
}
