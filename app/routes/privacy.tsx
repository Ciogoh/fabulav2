import type { Route } from "./+types/privacy";
import { LegalPage } from "~/components/legal-page";
import { pageTitle } from "~/i18n/meta";

export function meta({ matches }: Route.MetaArgs) {
  return [{ title: pageTitle(matches, "legal.nav.privacy") }];
}

export default function PrivacyRoute() {
  return <LegalPage kind="privacy" />;
}
