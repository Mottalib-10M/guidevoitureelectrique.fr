/**
 * Contrôles des données partagées. Lancer avec : npx tsx scripts/test-donnees.ts
 * - duel : un prix changé dans la fiche se retrouve partout (texte, résumé, verdict, écart) et le verdict s'inverse ;
 * - duel : tous les jetons des 93 textes se résolvent ; aucun chiffre hors fiche ; aucune nouvelle paire inversée ;
 * - coût de recharge : exemples rejoués, zéro kilomètre, décimales, aller-retour domicile / bornes ;
 * - aides : seuil de 16 880 € par part, véhicule non éligible.
 */
import assert from "node:assert/strict";
import { comparatifs, doublonsDeDuels } from "../src/data/comparatifs";
import { getModeleBySlug, modeles, chargeRapide, kwRapide, estSansPermis, libellePrix, enVenteNeuve, noteSur10, type Modele } from "../src/data/modeles";
import { texteDuel } from "../src/lib/texte-duel";
import { chiffresHorsFiche } from "../src/lib/controle-duel";
import { resumeComparatif, verdictsDuel, resumeModele } from "../src/lib/resume-citable";
import { coutRecharge, partsRecharge, PRIX_RECHARGE } from "../src/lib/cout-recharge";
import { ventilationComptant } from "../src/lib/financement";
import { filtrerModeles, versionConfirmee, compterParStatut, FILTRES_VIDES } from "../src/lib/recherche-modeles";
import { safeParseNumber } from "../src/lib/parseNumericInput";
import { categorieCoupDePouce, profilPrime, LEASING_SOCIAL, EXEMPLE_PRIME_RENAULT, offreRenaultEchue, grosRouleurFini, estOffreRenault, resumePrixAides, primeMarque } from "../src/data/aides-2026";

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

// ── Coût de recharge : les modèles sans charge rapide, avec et sans domicile (testeur du 2026-12-20)
const sansDC = modeles.filter((m) => chargeRapide(m) === "non");
assert.equal(sansDC.length, 20, "20 modèles sans charge rapide");
for (const m of sansDC) for (const domicile of [true, false]) {
  const c = coutRecharge({ kmJour: 40, conso: m.conso, batterieKwh: m.batterieKwh, autonomieReelle: m.autonomieReelle, domicile, rapide: chargeRapide(m) !== "non" });
  assert.equal(c.parts.rapideDC, 0, `${m.slug} : aucune part rapide`);
  assert.equal(c.pleinRapide, null, `${m.slug} : aucun arrêt rapide`);
  assert.equal(c.coutRapide100, null, `${m.slug} : aucun scénario 100 % bornes rapides`);
  assert.equal(Math.round((c.parts.domicile + c.parts.publicAC + c.parts.rapideDC) * 1e9), 1e9, `${m.slug} : le mix fait 100 %`);
  assert.ok(Math.abs(c.coutElecAn - c.kwhAn * (c.parts.domicile * PRIX_RECHARGE.domicile + c.parts.publicAC * PRIX_RECHARGE.publicAC)) < 1e-9, `${m.slug} : coût sur les seuls modes compatibles`);
  assert.ok(c.coutElecAn <= c.coutPire100 + 1e-9 && c.coutPire100 === c.coutPublic100, `${m.slug} : le pire cas est la borne publique AC`);
}
for (const m of modeles) for (const domicile of [true, false]) {
  const p = partsRecharge(domicile, chargeRapide(m) !== "non");
  assert.equal(Math.round((p.domicile + p.publicAC + p.rapideDC) * 1e9), 1e9, `${m.slug} : mix à 100 %`);
}
const ami = getModeleBySlug("citroen-ami")!;
const amiBornes = coutRecharge({ kmJour: 40, conso: ami.conso, batterieKwh: ami.batterieKwh, autonomieReelle: ami.autonomieReelle, domicile: false, rapide: false });
assert.equal(Math.round(amiBornes.kwhAn * 10) / 10, 1065.8);
assert.equal(Math.round(amiBornes.coutElecAn), 373, "Ami, 100 % borne publique AC : 1 065,8 kWh × 0,35 €");
// Ami → R5 → Ami : le calcul ne garde rien du véhicule précédent
const calcDe = (m: Modele) => coutRecharge({ kmJour: 40, conso: m.conso, batterieKwh: m.batterieKwh, autonomieReelle: m.autonomieReelle, domicile: true, rapide: chargeRapide(m) !== "non" });
const ami1 = calcDe(ami); calcDe(r5);
assert.deepEqual(calcDe(ami), ami1);
assert.equal(Math.round(calcDe(r5).coutElecAn), 440, "la R5 garde ses 440 €");
// Puissance inconnue ≠ zéro
assert.equal(chargeRapide({ chargeRapideKw: 0, tempsChargeRapide: "non relevé" }), "inconnue");
assert.equal(kwRapide({ chargeRapideKw: 0, tempsChargeRapide: "non relevé" }), "non relevée");
assert.equal(kwRapide(ami), "Non compatible");
assert.equal(chargeRapide(r5), "oui");

// ── Sans permis : 14 voiturettes, toutes sans charge rapide ; le résumé ne parle pas d'autoroute
const voiturettes = modeles.filter(estSansPermis);
assert.equal(voiturettes.length, 14);
for (const m of voiturettes) assert.ok(!/autoroute|130 km\/h/.test(nb(resumeModele(m))), `${m.slug} : pas d'autoroute dans le résumé`);
for (const m of sansDC) assert.ok(!/\b0 kW/.test(nb(resumeModele(m))), `${m.slug} : pas de « 0 kW »`);

// ── Statuts : à venir = prix estimé, hors des commandables ; arrêté = dernier prix neuf ; pas d'« éligible » contredit
const aVenir = modeles.filter((m) => m.statut === "a-venir");
assert.deepEqual(aVenir.map((m) => m.slug).sort(), ["ferrari-luce", "lucid-air", "lucid-gravity", "smart-2"]);
for (const m of aVenir) {
  assert.equal(libellePrix(m), "Prix estimé");
  assert.ok(!enVenteNeuve(m));
  assert.ok(/pas encore en vente/.test(resumeModele(m)) && !/Le prix neuf démarre/.test(resumeModele(m)), `${m.slug} : résumé « prix estimé »`);
}
assert.equal(modeles.filter((m) => m.statut === "arrete").length, 52);
assert.equal(libellePrix({ statut: "arrete" }), "Dernier prix neuf");
assert.equal(compterParStatut(modeles).commandables, modeles.filter(enVenteNeuve).length);
for (const m of modeles) if (m.statut === "arrete" || m.statut === "a-venir" || !m.aidesEligible)
  assert.ok(![m.description, ...m.pointsForts].some((t) => /(^|\. |\n)Éligible à la prime/.test(t)), `${m.slug} : « Éligible à la prime » contredit le statut`);
assert.equal(noteSur10({ note: 7.5 }), "7,5/10");

// ── Aides : prix catalogue et prix saisi séparés, opération complète, offre datée (horloge passée en paramètre)
const avant4janv = Date.parse("2026-12-20T12:00:00Z"), apres4janv = Date.parse("2027-01-06T12:00:00Z");
assert.ok(!offreRenaultEchue(avant4janv) && offreRenaultEchue(apres4janv) && !offreRenaultEchue(Date.parse("2027-01-04T22:00:00Z")));
assert.ok(!grosRouleurFini(Date.parse("2026-12-31T22:59:00Z")) && grosRouleurFini(Date.parse("2026-12-31T23:00:00Z")) && grosRouleurFini(apres4janv), "gros rouleur : fin au 1er janvier 2027, heure de Paris");
const res = (prixSaisi: number, echue = false, m = r5) => nb(resumePrixAides({ modele: m.modele, prixCatalogue: m.prixBase, prixSaisi, prime: primeMarque(m.slug, "autre")?.montant ?? null, offreDatee: estOffreRenault(m.slug), echue }).texte);
assert.ok(res(35000).includes("Prix catalogue de la Renault 5 E-Tech : 28 490 €. Prix saisi : 35 000 €. Calcul : 35 000 € − 3 620 € de prime = 31 380 €."), res(35000));
assert.ok(/à faire confirmer pour votre version, sur le devis/.test(res(35000)), "prix modifié : renvoi au devis");
assert.ok(res(28490).includes("Calcul : 28 490 € − 3 620 € de prime = 24 870 €.") && !res(28490).includes("Prix saisi"), "retour au tarif catalogue");
assert.equal(resumePrixAides({ modele: r5.modele, prixCatalogue: r5.prixBase, prixSaisi: 0, prime: 3620, offreDatee: true, echue: false }).etat, "vide");
assert.ok(res(0).includes("Aucun prix saisi") && !res(0).includes("Calcul"), "champ effacé : pas de calcul");
assert.ok(/a pris fin : demandez le montant de la prime sur votre devis/.test(res(28490, true)) && !res(28490, true).includes("Calcul"), "après le 4 janvier 2027 : plus de montant");
assert.ok(res(20000, false, ec3).includes(`Prix catalogue de la ${ec3.modele}`) && !res(20000, false, ec3).includes("28 490"), "autre modèle : son propre prix catalogue");
assert.ok(estOffreRenault("renault-5-e-tech") && !estOffreRenault("dacia-spring"));

// ── Financement : 28 490 − 14 815 = 13 675, + 5 136 = 18 811 ; réconciliation au centime, y compris après changement de durée
const v48 = ventilationComptant({ prix: 28490, bonus: 0, mois: 48, kmAn: 12000 });
assert.deepEqual([v48.revente, v48.horsFrais, v48.usage, v48.net].map(Math.round), [14815, 13675, 5136, 18811]);
for (const mois of [12, 24, 36, 48, 60, 72]) for (const bonus of [0, 3620]) for (const kmAn of [8000, 12000, 30000]) {
  const v = ventilationComptant({ prix: 28490, bonus, mois, kmAn });
  assert.equal(Math.round((v.horsFrais + v.usage) * 100), Math.round(v.net * 100), `réconciliation ${mois} mois`);
  assert.equal(Math.round((v.recharge + v.assurance + v.entretien) * 100), Math.round(v.usage * 100));
  assert.equal(Math.round((28490 - bonus - v.revente) * 100), Math.round(v.horsFrais * 100));
}
assert.ok(ventilationComptant({ prix: 28490, bonus: 0, mois: 24, kmAn: 12000 }).usage < v48.usage, "la durée change les frais d'usage");

// ── Catalogue : recherche avec alias et repli, budget, compteur
const cherche = (search: string) => filtrerModeles(modeles, { ...FILTRES_VIDES, search });
assert.deepEqual(cherche("Elroq 60").resultats.map((m) => m.slug), ["skoda-elroq"]);
assert.deepEqual(cherche("Elroq 60").motsRetires, ["60"]);
assert.ok(!versionConfirmee(getModeleBySlug("skoda-elroq")!, ["60"]), "« Elroq 60 » : version non confirmée");
assert.deepEqual(cherche("R5").resultats.map((m) => m.slug), ["renault-5-e-tech"]);
assert.deepEqual(cherche("Renault 5 40 kWh").resultats.map((m) => m.slug), ["renault-5-e-tech"]);
assert.ok(versionConfirmee(r5, cherche("Renault 5 40 kWh").motsRetires), "40 kWh est la batterie de la fiche");
assert.equal(cherche("xyzzy").resultats.length, 0);
assert.deepEqual(cherche("zoe").motsRetires, []);
const sous25 = filtrerModeles(modeles, { ...FILTRES_VIDES, prixRange: "<25000" }).resultats;
assert.ok(sous25.every((m) => m.prixBase < 25000 && m.statut !== "arrete" && !estSansPermis(m)));
assert.equal(compterParStatut(sous25).annonces, sous25.filter((m) => m.statut === "a-venir").length);
assert.equal(compterParStatut(sous25).commandables + compterParStatut(sous25).annonces, sous25.length);

console.log("test-donnees : tout passe");
