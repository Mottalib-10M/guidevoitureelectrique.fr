/**
 * Contrôle du texte d'un duel : tout chiffre de véhicule (prix, batterie, autonomie, puissance de charge,
 * temps de charge rapide, coffre, chevaux) écrit en dur doit être celui de la fiche d'un des deux modèles,
 * un écart entre les deux, un montant officiel des aides, ou figurer dans une phrase qui cite sa source
 * et sa date (« relevé du 19 décembre 2026 »). Sinon le texte contredit le tableau : le build s'arrête.
 * Le contrôle lit le texte AVANT résolution des jetons ({prix:slug}…) : un jeton est juste par construction.
 */
import type { Modele } from "@/data/modeles";
import { COUP_DE_POUCE, LEASING_SOCIAL, EXEMPLE_PRIME_RENAULT } from "@/data/aides-2026";

export type UniteDuel = "€" | "kWh" | "kWh/100 km" | "km" | "kW" | "kW charge" | "min" | "litres" | "ch";
export interface ChiffreHorsFiche { phrase: string; valeur: number; unite: UniteDuel }

const E = "[ \\u00a0\\u202f]";
const NB = `\\d{1,3}(?:${E}\\d{3})+|\\d+(?:,\\d+)?`;
// Un nombre, d'éventuels nombres liés (« entre 30 000 et 35 000 euros », « 64 ou 77 kWh »), puis l'unité.
const MOTIF = new RegExp(
  `(?<![\\d,{:a-z-])(${NB})((?:${E}?(?:et|à|ou|contre|,|/|-)${E}?(?:${NB}))*)${E}?(€|euros?\\b|kWh|kW\\b|km\\b|kilomètres?\\b|min\\b|minutes?\\b|litres?\\b|l\\b|L\\b|ch\\b|chevaux\\b)`,
  "g",
);
const num = (s: string) => Number(s.replace(/[\s\u00a0\u202f]/g, "").replace(",", "."));
const nombres = (o: unknown): number[] => (typeof o === "number" ? [o] : o && typeof o === "object" ? Object.values(o).flatMap(nombres) : []);
// Montants officiels des aides : déjà tenus à jour dans aides-2026.ts.
const AIDES = new Set([...nombres(COUP_DE_POUCE), ...nombres(LEASING_SOCIAL), ...nombres(EXEMPLE_PRIME_RENAULT)]);
const minutes = (t: string) => Number(/^(\d+) min/.exec(t)?.[1] ?? NaN);

export const phrasesDuel = (contenu: string) => contenu.split(/(?<=[.!?])\s+|\n+/).filter((p) => p.trim());

function admis(a: Modele, b: Modele): Record<UniteDuel, number[]> {
  const deux = (f: (m: Modele) => number) => [f(a), f(b), Math.abs(f(a) - f(b))];
  return {
    "€": deux((m) => m.prixBase),
    kWh: deux((m) => m.batterieKwh),
    "kWh/100 km": deux((m) => m.conso),
    km: [...deux((m) => m.autonomieWLTP), ...deux((m) => m.autonomieReelle)],
    kW: [...deux((m) => m.chargeRapideKw), ...deux((m) => m.puissanceKw)],
    "kW charge": deux((m) => m.chargeRapideKw),
    min: [minutes(a.tempsChargeRapide), minutes(b.tempsChargeRapide)],
    litres: deux((m) => m.coffre),
    ch: deux((m) => m.puissanceCh),
  };
}

export function chiffresHorsFiche(contenu: string, a: Modele, b: Modele): ChiffreHorsFiche[] {
  const ok = admis(a, b);
  const trouves: ChiffreHorsFiche[] = [];
  for (const phrase of phrasesDuel(contenu)) {
    if (/relevé du \d{1,2}(er)? \S+ 20\d\d/.test(phrase)) continue; // source et date citées dans la phrase
    // Nombre en dur accolé à un jeton (« entre 350 et {reelle:slug} km ») : fourchette écrite à la main.
    for (const m of phrase.matchAll(new RegExp(`(?<![A-Za-zÀ-ÿ\\d.,])(\\d+)${E}?(?:-|à|et|ou)${E}?\\{(?:wltp|reelle|prix|kwh|coffre|ch):`, "g"))) trouves.push({ phrase, valeur: Number(m[1]), unite: "km" });
    for (const m of phrase.matchAll(MOTIF)) {
      const suite = phrase.slice(m.index + m[0].length, m.index + m[0].length + 40);
      const avant = phrase.slice(Math.max(0, m.index - 45), m.index);
      const u = m[3];
      let unite: UniteDuel;
      if (u === "€" || u.startsWith("euro")) {
        // Prix d'une voiture ou d'une version : les petits montants (kWh, plein, loyer encadré par les aides) ne sont pas des chiffres de fiche.
        if (new RegExp(`^${E}?(/|par${E}|du${E})?(kWh|100|mois|an\\b)`).test(suite)) continue;
        unite = "€";
      } else if (u === "kWh") unite = new RegExp(`^${E}?(/|aux${E}|par${E}|pour${E})${E}?100`).test(suite) ? "kWh/100 km" : "kWh";
      else if (u === "kW") unite = /charg|\bDC\b|courant continu|borne/i.test(phrase) && !/moteur|chevaux|\bch\b/i.test(phrase) ? "kW charge" : "kW"; // en phrase de recharge, la puissance moteur n'est pas admise
      else if (u === "km" || u.startsWith("kilom")) {
        // Pas les vitesses ni les kilométrages annuels.
        if (/^\/h|^\/|^ ?(par|de moyenne|parcourus)/.test(suite.replace(/[\u00a0\u202f]/g, " "))) continue;
        // Toute distance compte comme une autonomie, sauf « aux 100 km », « tous les 300 km » et la longueur d'un trajet.
        if (/(aux|\/|les|par|pour|tous les)[ \u00a0\u202f]?$/.test(avant) || /trajets?[^.]{0,25}$/.test(avant)) continue;
        unite = "km";
      } else if (u === "min" || u.startsWith("minute")) {
        if (!/charg|borne|10 à 80|20 à 80|15 à 80|10-80|plein/i.test(phrase)) continue;
        unite = "min";
      } else if (u === "ch" || u === "chevaux") unite = "ch";
      else unite = "litres";
      for (const brut of [m[1], ...(m[2].match(new RegExp(NB, "g")) ?? [])]) {
        const v = num(brut);
        if (ok[unite].includes(v)) continue;
        if (unite === "€" && (v < 1000 || AIDES.has(v))) continue;
        if (unite === "kWh" && v < 15) continue; // énergie d'une recharge partielle, pas une batterie
        if (unite === "km" && (v < 100 || v >= 2000)) continue; // au-delà : kilométrage de garantie, pas une autonomie
        // Puissance des bornes (pas de la voiture) et charge en courant alternatif.
        if ((unite === "kW" || unite === "kW charge") && (v <= 22 || /(bornes?|stations?|chargeurs?|Superchargeurs?|Ionity|réseau|prise)[^.;,]{0,30}$/i.test(avant))) continue;
        if (unite === "litres" && v < 20) continue;
        trouves.push({ phrase, valeur: v, unite });
      }
    }
  }
  return trouves;
}
