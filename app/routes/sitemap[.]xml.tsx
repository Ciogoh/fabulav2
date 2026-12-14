/**
 * La mappa del sito: le pagine pubbliche fisse più le schede pubblicate.
 *
 * Stesso criterio del catalogo (`PUBLISHED_ASSET`), così una bozza o un
 * oggetto archiviato non esce da qui. Escono solo id e data di modifica.
 */

import type { Route } from "./+types/sitemap[.]xml";
import { db } from "~/lib/db.server";
import { PUBLISHED_ASSET } from "~/lib/asset-publication.server";
import { publicOrigin } from "~/lib/origin.server";

export async function loader({ request }: Route.LoaderArgs) {
  const origin = publicOrigin(request);
  const assets = await db.asset.findMany({
    where: PUBLISHED_ASSET,
    orderBy: { id: "asc" },
    select: { id: true, updatedAt: true },
  });

  const entries = [
    ...["/", "/catalogue", "/calendar", "/info"].map(
      (path) => `<url><loc>${origin}${path}</loc></url>`
    ),
    ...assets.map(
      (asset) =>
        `<url><loc>${origin}/items/${asset.id}</loc><lastmod>${asset.updatedAt.toISOString()}</lastmod></url>`
    ),
  ];

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join("")}</urlset>`,
    {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    }
  );
}
