/**
 * Contrôles des données partagées. Lancer avec : npx tsx scripts/test-donnees.ts
 * - duel : un prix changé dans la fiche se retrouve partout (texte, résumé, verdict, écart) et le verdict s'inverse ;
 * - duel : tous les jetons des 93 textes se résolvent ; aucun chiffre hors fiche ; aucune nouvelle paire inversée ;
 * - coût de recharge : exemples rejoués, zéro kilomètre, décimales, aller-retour domicile / bornes ;
 * - aides : seuil de 16 880 € par part, véhicule non éligible.
 */
import assert from "node:assert/strict";
import { comparatifs, doublonsDeDuels } from "../src/data/comparatifs";
import { getModeleBySlug, type Modele } from "../src/data/modeles";
import { texteDuel } from "../src/lib/texte-duel";
import { chiffresHorsFiche } from "../src/lib/controle-duel";
import { resumeComparatif, verdictsDuel } from "../src/lib/resume-citable";
import { coutRecharge } from "../src/lib/cout-recharge";
import { safeParseNumber } from "../src/lib/parseNumericInput";
import { categorieCoupDePouce, profilPrime, LEASING_SOCIAL, EXEMPLE_PRIME_RENAULT } from "../src/data/aides-2026";

const nb = (s: string) => s.replace(/[\u202f\u00a0]/g, " ");

// ── Duel : prix de test
const r5 = getModeleBySlug("renault-5-e-tech")!, ec3 = getModeleBySlug("citroen-e-c3")!;
const duel = comparatifs.find((c) => c.slug === "renault-5-e-tech-vs-citroen-e-c3")!;
const avant = nb(texteDuel(duel.contenu, r5, ec3));
assert.ok(avant.includes(`${nb(r5.prixBase.toLocaleString("fr-FR"))} €`), "le texte reprend le prix de la fiche R5");
assert.ok(!/25 000 €|23 300 €|52 kWh sur la plateforme|44 kWh sur la plateforme|jusqu'à 100 kW/.test(avant), "plus d'ancien chiffre contredisant le tableau");
assert.equal(verdictsDuel(r5, ec3)[0].val, ec3.modele, "la moins chère : ë-C3");

const r5Test: Modele = { ...r5, prixBase: 19999 }; // prix de test, sous celui de l'ë-C3
const apres = nb(texteDuel(duel.contenu, r5Test, ec3));
const ancien = nb(r5.prixBase.toLocaleString("fr-FR")), nouveau = "19 999";
assert.ok(!apres.includes(ancien), "l'ancien prix a disparu de toutes ses occurrences dans le texte");
assert.equal(apres.split(nouveau).length - 1, avant.split(ancien).length - 1, "autant d'occurrences du nouveau prix que de l'ancien");
assert.ok(apres.includes(nb(Math.abs(19999 - ec3.prixBase).toLocaleString("fr-FR"))), "l'écart de prix est recalculé");
assert.equal(verdictsDuel(r5Test, ec3)[0].val, r5.modele, "le verdict « la moins chère » s'inverse");
assert.ok(nb(resumeComparatif(r5Test, ec3)).includes(`en faveur de la ${r5.modele}`), "le résumé s'inverse aussi");
assert.equal(verdictsDuel({ ...r5, prixBase: ec3.prixBase }, ec3)[0].val, "Égalité");

// ── Duel : tous les jetons se résolvent, aucun jeton ne reste dans le texte rendu
for (const c of comparatifs) {
  const a = getModeleBySlug(c.modele1Slug), b = getModeleBySlug(c.modele2Slug);
  assert.ok(a && b, `modèles du duel ${c.slug}`);
  assert.ok(!/\{[a-z]+:[a-z0-9-]+\}/.test(texteDuel(c.contenu, a, b)), `jeton non résolu dans ${c.slug}`);
}
assert.throws(() => texteDuel("{prix:inconnu}", r5, ec3));

// ── Duel : aucun chiffre de véhicule hors fiche dans les 93 textes ; le contrôle voit ce qu'il doit voir et rien de plus
for (const c of comparatifs) assert.deepEqual(chiffresHorsFiche(c.contenu, getModeleBySlug(c.modele1Slug)!, getModeleBySlug(c.modele2Slug)!), [], `chiffre hors fiche dans ${c.slug}`);
const vus = (s: string) => chiffresHorsFiche(s, r5, ec3).map((x) => `${x.valeur} ${x.unite}`).join(", ");
assert.equal(vus("La R5 coûte 25 000 euros."), "25000 €");
assert.equal(vus("Entre 200 et {reelle:renault-5-e-tech} km, coffre de 400 litres, 150 ch, charge à 100 kW en 25 minutes."), "200 km, 400 litres, 150 ch, 100 kW, 25 min");
assert.equal(vus("La R5 coûte {prix:renault-5-e-tech} euros, soit 28 490 €, pour 40 kWh, 312 km WLTP et 326 litres."), "", "jetons et valeurs de la fiche admis");
assert.equal(vus("Une batterie de 52 kWh et 430 km WLTP (renault.fr, relevé du 19 décembre 2026)."), "", "phrase qui cite sa source et sa date");
assert.equal(vus("Borne de 150 kW, wallbox 7,4 kW, 130 km/h, 15 000 km par an, plafond de 47 000 €, trajets de 500 km, 0,25 € par kWh, 80 % en 30 minutes de charge."), "", "pas de faux positif sur les chiffres qui ne sont pas ceux d'une voiture");

// ── Duel : clé de modèles triée
assert.deepEqual(doublonsDeDuels(comparatifs), []);
assert.equal(doublonsDeDuels([...comparatifs, { slug: "x-vs-y", modele1Slug: "citroen-e-c3", modele2Slug: "renault-5-e-tech" }]).length, 1, "nouvelle paire inversée refusée");
assert.equal(new Set(comparatifs.map((c) => c.slug)).size, comparatifs.length, "aucune adresse de duel en double");

// ── Coût de recharge : exemples du testeur (R5, 40 km par jour)
const base = { kmJour: 40, conso: r5.conso, batterieKwh: r5.batterieKwh, autonomieReelle: r5.autonomieReelle };
const oui = coutRecharge({ ...base, domicile: true }), non = coutRecharge({ ...base, domicile: false });
assert.equal(oui.kmAn, 14600);
assert.equal(Math.round(oui.kwhAn * 10) / 10, 2175.4);
assert.equal(Math.round(oui.coutElecAn), 440);
assert.equal(Math.round(non.coutElecAn), 848);
assert.equal(Math.round(non.prixMoyen * 100) / 100, 0.39);
assert.equal(Math.round(oui.coutThermiqueAn), 1789);
assert.deepEqual(coutRecharge({ ...base, domicile: true }), oui, "aller-retour domicile / bornes : même résultat");
const zero = coutRecharge({ ...base, kmJour: 0, domicile: true });
assert.ok(Object.values(zero).every((v) => typeof v !== "number" || Number.isFinite(v)), "zéro km : aucun NaN ni infini");
assert.equal(zero.coutElecAn, 0);
assert.equal(coutRecharge({ ...base, kmJour: safeParseNumber("12,5", 0), domicile: true }).kmAn, 4562.5, "décimale française");
assert.ok(coutRecharge({ ...base, domicile: true, prixDomicile: 0.25 }).coutElecAn > oui.coutElecAn, "le tarif saisi est pris en compte");
assert.equal(coutRecharge({ ...base, kmJour: -5, domicile: true }).kmAn, 0, "kilométrage négatif ramené à zéro");

// ── Aides : seuils
assert.equal(categorieCoupDePouce(16880), "modeste");
assert.equal(categorieCoupDePouce(16881), "autre");
assert.equal(profilPrime(16880, false), "precaire");
assert.equal(profilPrime(16881, false), "autre");
assert.equal(LEASING_SOCIAL.rfrParPartMax, 16880);
assert.ok(!Number.isNaN(Date.parse(EXEMPLE_PRIME_RENAULT.finValidite)));

console.log("test-donnees : tout passe");
