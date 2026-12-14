/** L'indirizzo pubblico del sito, senza barra finale. Da `APP_URL` perché
 * dietro al proxy la richiesta porta il nome del container, non il dominio. */
export function publicOrigin(request: Request): string {
  return (process.env.APP_URL ?? new URL(request.url).origin).replace(/\/$/, "");
}
