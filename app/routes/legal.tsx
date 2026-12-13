import type { Route } from "./+types/legal";
import { LegalPage } from "~/components/legal-page";
import { pageTitle } from "~/i18n/meta";

export function meta({ matches }: Route.MetaArgs) {
  return [{ title: pageTitle(matches, "legal.nav.legal") }];
}

export default function LegalRoute() {
  return <LegalPage kind="legal" />;
}
