/**
 * I cookie stanno ora dentro all'informativa privacy. L'indirizzo resta per
 * segnalibri e collegamenti già in giro.
 */

import { redirect } from "react-router";

export function loader() {
  return redirect("/privacy#cookies", 301);
}
