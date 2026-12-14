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
          <a
            href={SOURCE_CODE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline transition-colors hover:text-ink"
          >
            {t("footer.sourceCode")}
          </a>
          <a href={`mailto:${LEGAL_CONTACT_EMAIL}`} className="underline transition-colors hover:text-ink">
            {LEGAL_CONTACT_EMAIL}
          </a>
        </nav>
        <span>v.{BUILD_NUMBER}</span>
      </div>
    </footer>
  );
}
