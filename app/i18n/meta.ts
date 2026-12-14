/**
 * Il titolo di una pagina, nella lingua di chi guarda.
 *
 * Tutte e dieci le rotte restituivano `{ title: "Fabula" }`. Con dieci schede
 * aperte non se ne distingueva una, la cronologia era una colonna di «Fabula»
 * identici, i segnalibri nascevano già senza nome, e un lettore di schermo
 * annunciava lo stesso titolo a ogni cambio di pagina — cioè non annunciava
 * niente di utile.
 *
 * La lingua sta nel loader di `root`, che in `meta` si raggiunge da `matches`.
 * Il tipo dei match è volutamente largo: qui serve solo `id` e `data`.
 */

import {
  translate,
  isLang,
  type Lang,
  type TranslationKey,
} from "~/i18n/dictionaries";

// Il campo si chiama `loaderData`, non `data`: con `data` il `find` tornava
// `undefined` in silenzio e i titoli restavano tutti in inglese, senza che
// niente segnalasse l'errore.
type MetaMatchLike = { id?: string; loaderData?: unknown } | undefined;

function langOf(matches: readonly MetaMatchLike[]): Lang {
  const root = matches.find((match) => match?.id === "root")?.loaderData;
  const lang = (root as { lang?: unknown } | undefined)?.lang;
  return isLang(lang) ? lang : "en";
}

/** «Calendario · Fabula». Il nome dell'applicazione sta in fondo: il pezzo
 * che distingue una scheda dall'altra deve stare dove il browser tronca di
 * meno, cioè all'inizio. */
export function pageTitle(
  matches: readonly MetaMatchLike[],
  key: TranslationKey
): string {
  const lang = langOf(matches);
  return `${translate(lang, key)} · ${translate(lang, "app.name")}`;
}

/** Come `pageTitle`, ma con un testo già pronto (il nome di un oggetto, che
 * non si traduce). */
export function pageTitleRaw(
  matches: readonly MetaMatchLike[],
  text: string
): string {
  return `${text} · ${translate(langOf(matches), "app.name")}`;
}

function originOf(matches: readonly MetaMatchLike[]): string {
  const root = matches.find((match) => match?.id === "root")?.loaderData;
  return (root as { origin?: string } | undefined)?.origin ?? "";
}

/** Traduce una chiave nella lingua della pagina, da usare dentro a `meta`. */
export function metaText(
  matches: readonly MetaMatchLike[],
  key: TranslationKey,
  params?: Record<string, string | number>
): string {
  return translate(langOf(matches), key, params);
}

/** Titolo, descrizione e anteprima di una pagina pubblica: quello che legge
 * Google e quello che compare quando il collegamento finisce in una chat.
 * `image` è un percorso del sito; senza, si usa l'icona. */
export function seoMeta(
  matches: readonly MetaMatchLike[],
  { title, description, image }: { title: string; description: string; image?: string }
) {
  const picture = `${originOf(matches)}${image ?? "/icons/icon-512.png"}`;
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: picture },
    { name: "twitter:card", content: image ? "summary_large_image" : "summary" },
  ];
}

export { originOf };
