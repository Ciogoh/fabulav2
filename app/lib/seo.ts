/**
 * Cosa mostrare ai motori di ricerca.
 *
 * Elenco di chi **si può** indicizzare, non di chi è escluso: una rotta nuova
 * nasce fuori da Google, e ci entra solo se qualcuno la aggiunge qui.
 */

const INDEXABLE = [
  "/",
  "/catalogue",
  "/calendar",
  "/info",
  "/privacy",
  "/cookies",
  "/terms",
  "/legal",
];

export function isIndexable(pathname: string): boolean {
  const path = pathname.replace(/(.)\/+$/, "$1");
  return INDEXABLE.includes(path) || /^\/items\/[^/]+$/.test(path);
}
