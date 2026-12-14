import type { Route } from "./+types/info";
import { PageShell, PageTitle } from "~/components/page";
import { Partners } from "~/components/partners";
import { metaText, pageTitle, seoMeta } from "~/i18n/meta";
import { useT } from "~/i18n/use-t";
import { SOURCE_CODE_URL } from "~/lib/links";

const link = "underline transition-colors hover:text-muted";
const people = ["Dario Vedova", "Lorenzo Del Forno", "Aurora Zampedri", "Gioele Maines"];

export function meta({ matches }: Route.MetaArgs) {
  return seoMeta(matches, {
    title: pageTitle(matches, "info.title"),
    description: metaText(matches, "seo.info.description"),
  });
}

export default function InfoRoute() {
  const t = useT();

  return (
    <main className="py-10">
      <PageShell width="narrow">
        <PageTitle title={t("info.title")} />

        <section className="mt-8 space-y-3 border-t border-rule pt-6 text-sm leading-relaxed text-ink">
          <h2 className="font-serif text-xl font-semibold">FABULA COLLECTIVE</h2>
          <p>{t("info.creditPrefix")}</p>
          <ul className="space-y-1">
            <li className="flex items-center gap-2">
              <a href="https://mamabz.com" target="_blank" rel="noopener noreferrer" className={link}>
                récupérathèque di unibz MaMa ♡ Material Matters
              </a>
              <a
                href="https://www.instagram.com/mama.unibz/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("info.instagram")}
                className="shrink-0 text-muted transition-colors hover:text-ink"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            </li>
            <li>
              <a href="https://bitzfablab.unibz.it/" target="_blank" rel="noopener noreferrer" className={link}>
                BITZ FabLab
              </a>
            </li>
            {people.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </section>

        <section className="mt-8 space-y-3 border-t border-rule pt-6 text-sm leading-relaxed text-ink">
          <h2 className="font-serif text-xl font-semibold">{t("info.openSourceTitle")}</h2>
          <p>{t("info.openSourceBody")}</p>
          <p>
            <a href={SOURCE_CODE_URL} target="_blank" rel="noopener noreferrer" className={link}>
              {t("info.openSourceLink")}
            </a>
          </p>
        </section>

        <section className="mt-8 space-y-3 border-t border-rule pt-6" aria-labelledby="partners-title">
          <h2 id="partners-title" className="font-serif text-xl font-semibold text-ink">
            {t("landing.networkLabel")}
          </h2>
          <div className="fabula-network rounded-sm border border-rule px-6 pb-8">
            <Partners />
          </div>
        </section>
      </PageShell>
    </main>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
