/**
 * Liste, duel par duel, les phrases qui citent un chiffre absent des deux fiches (voir src/lib/controle-duel.ts).
 * Lancer avec : npx tsx scripts/check-duels.ts [--json fichier]   — sort en erreur s'il en reste.
 */
import fs from "node:fs";
import { comparatifs } from "../src/data/comparatifs";
import { getModeleBySlug } from "../src/data/modeles";
import { chiffresHorsFiche } from "../src/lib/controle-duel";

const parDuel = comparatifs.map((c) => {
  const a = getModeleBySlug(c.modele1Slug)!, b = getModeleBySlug(c.modele2Slug)!;
  const phrases = new Map<string, string[]>();
  for (const x of chiffresHorsFiche(c.contenu, a, b)) phrases.set(x.phrase, [...(phrases.get(x.phrase) ?? []), `${x.valeur} ${x.unite}`]);
  return { slug: c.slug, phrases: [...phrases].map(([phrase, chiffres]) => ({ phrase, chiffres })) };
});
const total = parDuel.reduce((n, d) => n + d.phrases.length, 0);
const i = process.argv.indexOf("--json");
if (i > 0) fs.writeFileSync(process.argv[i + 1], JSON.stringify(parDuel, null, 1));
else for (const d of parDuel) for (const p of d.phrases) console.log(`${d.slug} | ${p.chiffres.join(", ")} | ${p.phrase}`);
console.error(`check-duels : ${total} phrase(s) hors fiche dans ${parDuel.filter((d) => d.phrases.length).length} duel(s) sur ${parDuel.length}`);
process.exit(total ? 1 : 0);
