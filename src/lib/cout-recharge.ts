/** Calcul du simulateur de coût de recharge, sorti de la page pour être testé (scripts/test-donnees.ts).
 *  Tous les calculs se font sur les valeurs exactes ; l'arrondi n'a lieu qu'à l'affichage. */
export const PRIX_RECHARGE = {
  // Heures creuses : Tarif Bleu EDF 6 kVA, grille applicable au 1er août 2026 (relue le 10/12/2026).
  domicile: 0.1589,
  publicAC: 0.35,
  rapideDC: 0.45,
  essence: 1.75, // €/L
  consoThermique: 7, // L/100 km
} as const;

/** Répartition de l'énergie selon que l'on recharge chez soi ou non. La somme fait toujours 100 %.
 *  rapide = false (véhicule non compatible avec les bornes rapides) : la part rapide passe sur borne publique AC. */
export const partsRecharge = (domicile: boolean, rapide = true) =>
  rapide
    ? domicile ? { domicile: 0.8, publicAC: 0.15, rapideDC: 0.05 } : { domicile: 0, publicAC: 0.6, rapideDC: 0.4 }
    : domicile ? { domicile: 0.8, publicAC: 0.2, rapideDC: 0 } : { domicile: 0, publicAC: 1, rapideDC: 0 };

export function coutRecharge(o: { kmJour: number; conso: number; batterieKwh: number; autonomieReelle: number; domicile: boolean; prixDomicile?: number; rapide?: boolean }) {
  const rapide = o.rapide ?? true;
  const prixDomicile = o.prixDomicile ?? PRIX_RECHARGE.domicile;
  const kmAn = Math.max(0, o.kmJour) * 365;
  // Énergie = kilomètres × consommation annoncée par la marque. Aucun coefficient de pertes n'est ajouté.
  const kwhAn = (kmAn / 100) * o.conso;
  const parts = partsRecharge(o.domicile, rapide);
  const prixMoyen = parts.domicile * prixDomicile + parts.publicAC * PRIX_RECHARGE.publicAC + parts.rapideDC * PRIX_RECHARGE.rapideDC;
  const coutElecAn = kwhAn * prixMoyen;
  const coutThermiqueAn = (kmAn / 100) * PRIX_RECHARGE.consoThermique * PRIX_RECHARGE.essence;
  const economieAn = coutThermiqueAn - coutElecAn;
  return {
    kmAn,
    kwhAn,
    parts,
    prixDomicile,
    prixMoyen,
    coutElecAn,
    coutElecMois: coutElecAn / 12,
    coutKm: prixMoyen * o.conso / 100, // € par km : ne dépend pas du kilométrage (pas de division par zéro à 0 km)
    coutThermiqueAn,
    coutThermiqueMois: coutThermiqueAn / 12,
    economieAn,
    economieMois: economieAn / 12,
    pleinDomicile: o.batterieKwh * prixDomicile,
    rapide,
    // Sans charge rapide : aucun arrêt rapide ni scénario « 100 % bornes rapides » (null, pas zéro).
    pleinRapide: rapide ? o.batterieKwh * PRIX_RECHARGE.rapideDC : null,
    coutDomicile100: kwhAn * prixDomicile,
    coutRapide100: rapide ? kwhAn * PRIX_RECHARGE.rapideDC : null,
    coutPublic100: kwhAn * PRIX_RECHARGE.publicAC,
    /** Scénario le plus cher réellement possible pour ce véhicule. */
    coutPire100: kwhAn * (rapide ? PRIX_RECHARGE.rapideDC : PRIX_RECHARGE.publicAC),
    nbRecharges: o.autonomieReelle > 0 ? Math.ceil(kmAn / o.autonomieReelle) : 0,
  };
}
