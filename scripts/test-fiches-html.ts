/**
 * Lit le HTML construit (out/) des fiches sans charge rapide et des voiturettes sans permis, et des 4 fiches
 * « à venir ». Lancer après le build : npx tsx scripts/test-fiches-html.ts
 * Échoue si réapparaît : « 130 km/h » ou l'autoroute sur une voiturette (45 km/h) ; « 0 kW » ou un coût
 * « borne rapide … € » sur un modèle qui ne s'y recharge pas ; « disponible … en neuf » sur un modèle annoncé ;
 * une note « 7.5/10 » où que ce soit.
 */
import fs from "node:fs";
import { modeles, chargeRapide, estSansPermis } from "../src/data/modeles";

// Les meta description ne sont pas contrôlées ici : règle de l'éditeur, on ne retouche pas une description servie
// (13 fiches y disent encore « charge rapide 0 kW » ; décision laissée au propriétaire).
const lire = (slug: string) => {
  const html = fs.readFileSync(`out/modeles/${slug}/index.html`, "utf8").replace(/[\u00a0\u202f]|&nbsp;|&#160;/g, " ").replace(/\\u00a0|\\u202f/g, " ");
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  return description ? html.split(description).join("") : html;
};
const erreurs: string[] = [];
const interdit = (slug: string, html: string, re: RegExp, quoi: string) => {
  const m = html.match(re);
  if (m) erreurs.push(`${slug} : ${quoi} → « ${html.slice(Math.max(0, m.index! - 60), m.index! + 80).replace(/\s+/g, " ")} »`);
};

const sansDC = modeles.filter((m) => chargeRapide(m) === "non"), voiturettes = modeles.filter(estSansPermis);
if (sansDC.length !== 20 || voiturettes.length !== 14) erreurs.push(`périmètre inattendu : ${sansDC.length} sans charge rapide, ${voiturettes.length} sans permis`);
for (const m of sansDC) {
  const html = lire(m.slug);
  interdit(m.slug, html, /(?<![\d,.])0 kW\b/, "« 0 kW »");
  interdit(m.slug, html, /bornes? rapides?[^.<"]{0,90}\d[\d ,]*€/i, "coût sur borne rapide");
  interdit(m.slug, html, /accepte la charge rapide/i, "« accepte la charge rapide »");
}
for (const m of voiturettes) {
  const html = lire(m.slug);
  interdit(m.slug, html, /130 km\/h/, "« 130 km/h »");
  interdit(m.slug, html, /sur (l')?autoroute|d'autoroute/i, "autoroute");
}
for (const m of modeles.filter((x) => x.statut === "a-venir")) {
  const html = lire(m.slug);
  interdit(m.slug, html, /est disponible à partir de|en neuf \(tarif constructeur|>Prix neuf</, "présenté comme disponible en neuf");
  if (!/[Pp]rix estimé/.test(html)) erreurs.push(`${m.slug} : « prix estimé » absent`);
}
for (const m of modeles.filter((x) => x.statut === "arrete" || x.statut === "a-venir")) {
  const html = lire(m.slug);
  if (m.statut === "arrete") interdit(m.slug, html, />Prix neuf</, "« Prix neuf » sur un modèle arrêté");
  // La prime suit le statut actuel (testeur du 2026-12-20 : DS 4 « Oui » dans la FAQ, « Pas de prime pour l'occasion » en haut)
  interdit(m.slug, html, /Oui, sous réserve que la version|(?<!n')ouvre droit à la (<!-- -->)?\s*<strong>prime|Éligible à la prime/, "prime présentée comme acquise");
}
for (const m of modeles) interdit(m.slug, lire(m.slug), /\d\.\d\/10/, "note avec un point");

if (erreurs.length) { console.error(erreurs.join("\n")); console.error(`test-fiches-html : ${erreurs.length} erreur(s)`); process.exit(1); }
console.log(`test-fiches-html : ${sansDC.length} fiches sans charge rapide, ${voiturettes.length} sans permis, 4 à venir, 52 arrêtées, ${modeles.length} notes : tout passe`);
