import type { Route } from "./+types/terms";
import { LegalPage } from "~/components/legal-page";
import { pageTitle } from "~/i18n/meta";

export function meta({ matches }: Route.MetaArgs) {
  return [{ title: pageTitle(matches, "legal.nav.terms") }];
}

export default function TermsRoute() {
  return <LegalPage kind="terms" />;
}
