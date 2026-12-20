/**
 * Texte d'un duel : les chiffres des deux versions comparées ne sont pas écrits en dur, ils sont
 * tirés de la fiche (modeles.ts) par des jetons, pour que le texte ne contredise jamais le tableau.
 *   {prix:renault-5-e-tech} → 28 490      {kwh:slug} {wltp:slug} {reelle:slug} {kw:slug} {coffre:slug} {ch:slug} {conso:slug}
 *   {tcr:slug} / {tac:slug} → temps de charge rapide / à domicile, tels qu'écrits dans la fiche (« 30 min (15-80 %) »)
 *   {ecart:prix} → écart entre les deux modèles du duel (idem ecart:kwh, ecart:wltp, ecart:reelle, ecart:coffre)
 * Le jeton rend le nombre seul (« 28 490 », « 46,3 ») : l'unité reste dans le texte.
 */
import type { Modele } from "@/data/modeles";

export const CHAMPS_DUEL = {
  prix: "prixBase",
  kwh: "batterieKwh",
  wltp: "autonomieWLTP",
  reelle: "autonomieReelle",
  kw: "chargeRapideKw",
  coffre: "coffre",
  ch: "puissanceCh",
  conso: "conso",
} as const satisfies Record<string, keyof Modele>;

const TEXTES_DUEL = { tcr: "tempsChargeRapide", tac: "tempsChargeAC" } as const satisfies Record<string, keyof Modele>;

type Champ = keyof typeof CHAMPS_DUEL;
const nombre = (n: number) => n.toLocaleString("fr-FR").replace(/[\u202f\u00a0]/g, " ");

export function texteDuel(contenu: string, a: Modele, b: Modele): string {
  return contenu.replace(/\{([a-z]+):([a-z0-9-]+)\}/g, (jeton, champ: string, cle: string) => {
    if (champ === "ecart") {
      const k = CHAMPS_DUEL[cle as Champ];
      if (!k) throw new Error(`Jeton inconnu ${jeton} (duel ${a.slug} / ${b.slug})`);
      return nombre(Math.abs(a[k] - b[k]));
    }
    const m = cle === a.slug ? a : cle === b.slug ? b : null;
    const txt = TEXTES_DUEL[champ as keyof typeof TEXTES_DUEL];
    if (m && txt) return m[txt];
    const k = CHAMPS_DUEL[champ as Champ];
    if (!m || !k) throw new Error(`Jeton inconnu ${jeton} (duel ${a.slug} / ${b.slug})`);
    return nombre(m[k]);
  });
}
