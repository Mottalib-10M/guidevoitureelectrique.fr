/** Les sigles d'un bloc, dits en mots simples juste sous lui (testeurs naïfs du 2026-12-12). */
export const SIGLES = {
  WLTP: "l'autonomie du test officiel d'homologation, plus optimiste que la route",
  kWh: "la quantité d'énergie que stocke la batterie, comme la taille d'un réservoir",
  kW: "la puissance de charge maximale ; le temps réel dépend aussi de la batterie, comparez plutôt les minutes",
  DC: "courant continu, celui des bornes rapides (autoroute, supermarché)",
  AC: "courant alternatif, celui de la prise ou de la borne à la maison",
  CEE: "certificats d'économies d'énergie : la prime à l'achat qui remplace le bonus écologique, versée par un vendeur ou un fournisseur d'énergie",
  LOA: "location avec option d'achat : on loue, puis on peut racheter la voiture",
  LLD: "location longue durée : on loue et on rend la voiture à la fin",
  TAEG: "le taux du crédit, frais compris",
  SOH: "l'état de santé de la batterie, en % de sa capacité neuve",
  VE: "véhicule électrique",
} as const;

export type Sigle = keyof typeof SIGLES;

export default function Lexique({ termes }: { termes: Sigle[] }) {
  return (
    <p className="lexique">
      <strong>En clair : </strong>
      {termes.map((t, i) => (
        <span key={t}>
          {i > 0 && " · "}
          <b>{t}</b>
          {` = ${SIGLES[t]}`}
        </span>
      ))}
    </p>
  );
}
