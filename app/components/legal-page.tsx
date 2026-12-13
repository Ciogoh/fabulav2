import { Link } from "react-router";
import { PageShell, PageTitle } from "~/components/page";
import { useLang, useT } from "~/i18n/use-t";
import {
  LEGAL_CONTACT_EMAIL,
  legalDocuments,
  type LegalKind,
} from "~/lib/legal";

const LEGAL_NAV: readonly { kind: LegalKind; to: string; key: "legal.nav.privacy" | "legal.nav.cookies" | "legal.nav.terms" | "legal.nav.legal" }[] = [
  { kind: "privacy", to: "/privacy", key: "legal.nav.privacy" },
  { kind: "cookies", to: "/cookies", key: "legal.nav.cookies" },
  { kind: "terms", to: "/terms", key: "legal.nav.terms" },
  { kind: "legal", to: "/legal", key: "legal.nav.legal" },
];

export function LegalPage({ kind }: { kind: LegalKind }) {
  const lang = useLang();
  const t = useT();
  const doc = legalDocuments[kind][lang];

  return (
    <main className="py-10">
      <PageShell width="narrow">
        <nav aria-label={t("legal.navLabel")} className="mb-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-2xs text-muted">
          {LEGAL_NAV.map((item) => {
            const active = item.kind === kind;
            return active ? (
              <span key={item.kind} className="text-ink underline underline-offset-4">
                {t(item.key)}
              </span>
            ) : (
              <Link key={item.kind} to={item.to} className="transition-colors hover:text-ink">
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        <PageTitle title={doc.title} intro={doc.intro} />

        <p className="mt-3 font-mono text-2xs text-muted">
          {doc.updatedLabel}: {doc.updatedDate} ·{" "}
          <a href={`mailto:${LEGAL_CONTACT_EMAIL}`} className="underline hover:text-ink">
            {LEGAL_CONTACT_EMAIL}
          </a>
        </p>

        {doc.draftNotice && (
          <div className="mt-6 rounded-sm border border-rule bg-card px-4 py-3 text-sm text-ink">
            <span className="eyebrow mr-2">{t("legal.draftBadge")}</span>
            <span>{doc.draftNotice}</span>
          </div>
        )}

        <div className="mt-8 space-y-8">
          {doc.sections.map((section) => (
            <section key={section.heading} className="space-y-3 border-t border-rule pt-6">
              <h2 className="font-serif text-xl font-semibold text-ink">
                {section.heading}
              </h2>
              {section.paragraphs?.map((paragraph, idx) => (
                <p key={idx} className="max-w-prose text-sm leading-relaxed text-ink">
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="max-w-prose list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </PageShell>
    </main>
  );
}
