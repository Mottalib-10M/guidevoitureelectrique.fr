/** Hypothèses fixes du calculateur de financement et ventilation du coût comptant, sorties du composant
 *  pour être testées (scripts/test-donnees.ts). Aucun arrondi ici : il n'a lieu qu'à l'affichage. */
export const FIN = { decotePct: 48, conso: 16, prixKwh: 0.2, assurAn: 650, entretienAn: 250 } as const;

export function ventilationComptant(o: { prix: number; bonus: number; mois: number; kmAn: number }) {
  const annees = o.mois / 12;
  const achat = Math.max(0, o.prix - o.bonus);
  const revente = o.prix * (1 - FIN.decotePct / 100);
  const recharge = (o.kmAn / 100) * FIN.conso * FIN.prixKwh * annees;
  const assurance = FIN.assurAn * annees;
  const entretien = FIN.entretienAn * annees;
  const usage = recharge + assurance + entretien;
  return { annees, achat, revente, horsFrais: achat - revente, recharge, assurance, entretien, usage, net: achat - revente + usage };
}
