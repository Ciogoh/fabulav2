/**
 * I marchi dei partner, per la pagina iniziale e per `/info`. Gli stili stanno
 * sotto `.fabula-network`: chi usa il componente mette quella classe attorno.
 */

import { useT } from "~/i18n/use-t";
import "~/styles/landing.css";

/** Un marchio con la sua versione per il fondo scuro: quale si vede lo decide
    il CSS secondo `data-theme`, e quella nascosta non viene nemmeno scaricata. */
function PartnerLogo({ darkSrc, src, ...img }: { src: string; darkSrc: string; alt: string; width: number; height: number }) {
  return (
    <>
      <img {...img} src={`/icons/loghi/${src}`} loading="lazy" className="logo-light" />
      <img {...img} src={`/icons/loghi/${darkSrc}`} loading="lazy" className="logo-dark" />
    </>
  );
}

export function Partners() {
  const t = useT();

  return (
    <>
    {/* Il logo di Rigenera sta a sé, senza etichetta "by": nel
        materiale ufficiale (fascia-loghi-rigenera26) è lui il marchio
        in testa, non uno dei partner elencati sotto. Gli altri sette
        seguono lo stesso ordine e lo stesso raggruppamento di quella
        fascia — "Organized by", "Promoted by", "Supported by". */}
    <div className="fabula-partner-lead">
      <a href="https://www.generazioni.online/rigenera" target="_blank" rel="noopener noreferrer">
        <PartnerLogo src="rigenera-logo-trasp.png" darkSrc="rigenera-logo-dark.svg" alt="Rigenera by Generazioni" width={1005} height={324} />
      </a>
    </div>

    <div className="fabula-partner-groups">
      <div>
        <p className="eyebrow">{t("landing.partner.organizedBy")}</p>
        <ul className="fabula-partners">
          <li><PartnerLogo src="young-inside.svg" darkSrc="young-inside-dark.svg" alt="Young Inside" width={525} height={226} /></li>
          <li><PartnerLogo src="inside.svg" darkSrc="inside-dark.svg" alt="Inside" width={621} height={390} /></li>
        </ul>
      </div>
      <div>
        <p className="eyebrow">{t("landing.partner.promotedBy")}</p>
        <ul className="fabula-partners">
          <li><PartnerLogo src="regione-trentino-alto-adige.svg" darkSrc="regione-trentino-alto-adige-dark.svg" alt={t("landing.partner.region")} width={715} height={268} /></li>
        </ul>
      </div>
      <div>
        <p className="eyebrow">{t("landing.partner.supportedBy")}</p>
        <ul className="fabula-partners">
          <li><PartnerLogo src="provincia-autonoma-bz.svg" darkSrc="provincia-autonoma-bz-dark.svg" alt={t("landing.partner.province")} width={835} height={218} /></li>
          <li><PartnerLogo src="citta-di-bolzano.svg" darkSrc="citta-di-bolzano-dark.svg" alt={t("landing.partner.city")} width={640} height={278} /></li>
          <li><img src="/icons/loghi/sparkasse.svg" alt="Stiftung Fondazione Sparkasse" loading="lazy" width="693" height="283" /></li>
        </ul>
      </div>
    </div>
    </>
  );
}
