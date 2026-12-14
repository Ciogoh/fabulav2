/**
 * Configurazione di React Router.
 *
 * `allowedActionOrigins`: dalla 8 il router rifiuta con 400 ogni POST verso
 * una pagina la cui intestazione `Origin` non coincide con l'host che vede
 * l'app. Dietro a Cloudflare e Traefik l'app vede `fabula:3000`, non
 * `fabula.bz`, quindi **in produzione tutti i moduli fallivano in silenzio**
 * (cambio stile, tema, lingua, richieste…) mentre in locale, dove i due host
 * coincidono, andava tutto. Qui si dichiara l'origine pubblica: quella di
 * `APP_URL` più il dominio di produzione.
 */
import type { Config } from "@react-router/dev/config";

function publicHosts(): string[] {
  const hosts = new Set<string>(["fabula.bz"]);
  try {
    if (process.env.APP_URL) hosts.add(new URL(process.env.APP_URL).host);
  } catch {
    // APP_URL non valido: resta il dominio di produzione.
  }
  return [...hosts];
}

export default {
  ssr: true,
  allowedActionOrigins: publicHosts(),
} satisfies Config;
