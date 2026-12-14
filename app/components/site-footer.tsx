/**
 * Il piè di pagina: i collegamenti e la build.
 *
 * Prima non esisteva — la versione si vedeva solo nel registro admin e nella
 * schermata di errore.
 *
 * **Fondo sempre neutro, in ogni pelle.** C'era anche una fascia a fondo
 * pieno nel Riso (`--chrome-*`, gemella di quella tolta da `site-header.tsx`
 * per lo stesso motivo): un magenta vicinissimo al fucsia fisso del logo, che
 * nell'intestazione lo rendeva illeggibile. Il piè di pagina non porta il
 * logo, ma tenerlo colorato mentre l'intestazione è tornata neutra avrebbe
 * lasciato la pagina con un'isola di colore senza ragione. Ora legge sempre
 * `--card`/`--rule`/`--muted`, come il resto dell'interfaccia.
 *
 * A destra sta solo il numero di build, come `v.72` (`BUILD_NUMBER`, non
 * `versionLabel()` per esteso): qui basta sapere «quale copia sta girando»,
 * la versione e la data per esteso restano nel registro admin e nella
 * schermata di errore, dove servono davvero.
 *
 * I crediti (collettivo, persone, partner) stanno in `/info`: una frase lunga
 * ripetuta su ogni pagina appesantiva il piè di pagina.
 */

import { Link } from "react-router";
import { useT } from "~/i18n/use-t";
import { LEGAL_CONTACT_EMAIL } from "~/lib/legal";
import { SOURCE_CODE_URL } from "~/lib/links";
import { BUILD_NUMBER } from "~/lib/version";

export function SiteFooter() {
  const t = useT();

  return (
    <footer className="border-t border-rule bg-card px-6 py-4 font-mono text-2xs text-muted">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <nav aria-label={t("legal.navLabel")} className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <Link to="/info" className="underline transition-colors hover:text-ink">
            {t("info.title")}
          </Link>
          <Link to="/privacy" className="underline transition-colors hover:text-ink">
            {t("legal.nav.privacy")}
          </Link>
          <Link to="/cookies" className="underline transition-colors hover:text-ink">
            {t("legal.nav.cookies")}
          </Link>
          <Link to="/terms" className="underline transition-colors hover:text-ink">
            {t("legal.nav.terms")}
          </Link>
          <Link to="/legal" className="underline transition-colors hover:text-ink">
            {t("legal.nav.legal")}
          </Link>
          <a href={`mailto:${LEGAL_CONTACT_EMAIL}`} className="underline transition-colors hover:text-ink">
            {LEGAL_CONTACT_EMAIL}
          </a>
        </nav>
        <span className="flex items-center gap-3">
          <a
            href={SOURCE_CODE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("footer.sourceCode")}
            title={t("footer.sourceCode")}
            className="transition-colors hover:text-ink"
          >
            <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
            </svg>
          </a>
          <span>v.{BUILD_NUMBER}</span>
        </span>
      </div>
    </footer>
  );
}
