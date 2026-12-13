import type { Route } from "./+types/cookies";
import { LegalPage } from "~/components/legal-page";
import { pageTitle } from "~/i18n/meta";

export function meta({ matches }: Route.MetaArgs) {
  return [{ title: pageTitle(matches, "legal.nav.cookies") }];
}

export default function CookiesRoute() {
  return <LegalPage kind="cookies" />;
}
