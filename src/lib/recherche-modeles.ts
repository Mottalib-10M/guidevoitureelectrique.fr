/** Recherche et filtres du catalogue, sortis du composant pour être testés (scripts/test-donnees.ts). */
import { estSansPermis, type Modele } from "@/data/modeles";

const FAMILLES: Record<string, string> = {
  citadine: "Citadine",
  "mini-citadine": "Citadine",
  "citadine-compacte": "Citadine",
  "citadine-sportive": "Citadine",
  "sans-permis": "Citadine",
  compacte: "Compacte",
  "compacte-premium": "Compacte",
  crossover: "Compacte",
  berline: "Berline",
  "berline-compacte": "Berline",
  "berline-premium": "Berline",
  "berline-luxe": "Berline",
  "berline-sport": "Berline",
  "shooting-brake": "Berline",
  ludospace: "Autres",
  roadster: "Autres",
  van: "Autres",
  utilitaire: "Autres",
};

export function getFamille(segment: string): string {
  if (FAMILLES[segment]) return FAMILLES[segment];
  if (segment.toLowerCase().includes("suv")) return "SUV";
  return "Autres";
}

export type PrixRange = "" | "<20000" | "<25000" | "25000-35000" | "35000-50000" | ">50000";
export type AutoRange = "" | "200" | "300" | "400" | "500";
export type Tri = "prix-asc" | "prix-desc" | "autonomie-desc" | "coffre-desc" | "note-desc";
export interface Filtres { search: string; types: string[]; marque: string; prixRange: PrixRange; autoMin: AutoRange; tri: Tri; avecSansPermis: boolean }
export const FILTRES_VIDES: Filtres = { search: "", types: [], marque: "", prixRange: "", autoMin: "", tri: "note-desc", avecSansPermis: false };

const sansAccent = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const compact = (s: string) => s.replace(/[^a-z0-9]/g, "");
/** Noms d'usage que les fiches ne portent pas. */
const ALIAS: Record<string, string> = { r5: "renault 5", r4: "renault 4" };

const texteModele = (m: Modele) => sansAccent(`${m.marque} ${m.modele} ${m.segment.replace(/-/g, " ")} ${m.tags.join(" ").replace(/-/g, " ")}`);
const contient = (texte: string, mot: string) => texte.includes(mot) || (compact(mot).length > 1 && compact(texte).includes(compact(mot)));

/** Mots de la recherche, alias appliqués : « R5 » → renault, 5. */
export const motsRecherche = (q: string) => sansAccent(q).split(/\s+/).filter(Boolean).flatMap((w) => (ALIAS[w] ?? w).split(" "));

/** Filtre et trie le catalogue. Si tous les mots ne donnent rien, on retire les derniers un à un
 *  (« Elroq 60 » → « Elroq ») : `motsRetires` dit ce qui n'a pas été trouvé, pour l'annoncer. */
export function filtrerModeles(modeles: Modele[], f: Filtres): { resultats: Modele[]; motsRetires: string[] } {
  const tous = motsRecherche(f.search);
  // Une recherche par nom (« ami », « sans permis ») montre aussi les sans-permis.
  const voirSansPermis = f.avecSansPermis || tous.length > 0;
  const horsRecherche = modeles.filter((m) => {
    if (!voirSansPermis && estSansPermis(m)) return false;
    // Un budget porte sur un prix neuf actuel : les modèles arrêtés n'en ont plus.
    if (f.prixRange && m.statut === "arrete") return false;
    if (f.types.length > 0 && !f.types.includes(getFamille(m.segment))) return false;
    if (f.marque && m.marque !== f.marque) return false;
    if (f.prixRange === "<20000" && m.prixBase >= 20000) return false;
    if (f.prixRange === "<25000" && m.prixBase >= 25000) return false;
    if (f.prixRange === "25000-35000" && (m.prixBase < 25000 || m.prixBase > 35000)) return false;
    if (f.prixRange === "35000-50000" && (m.prixBase < 35000 || m.prixBase > 50000)) return false;
    if (f.prixRange === ">50000" && m.prixBase <= 50000) return false;
    if (f.autoMin && m.autonomieReelle < Number(f.autoMin)) return false;
    return true;
  });
  // chaque mot doit se trouver dans la marque, le nom, le segment ou les étiquettes : « renault zoe », « 7 places »
  const avec = (mots: string[]) => horsRecherche.filter((m) => { const t = texteModele(m); return mots.every((w) => contient(t, w)); });
  let n = tous.length;
  let resultats = avec(tous);
  while (resultats.length === 0 && n > 1) resultats = avec(tous.slice(0, --n));
  const motsRetires = resultats.length ? tous.slice(n) : [];

  resultats = [...resultats];
  switch (f.tri) {
    case "prix-asc": resultats.sort((a, b) => a.prixBase - b.prixBase); break;
    case "prix-desc": resultats.sort((a, b) => b.prixBase - a.prixBase); break;
    case "autonomie-desc": resultats.sort((a, b) => b.autonomieReelle - a.autonomieReelle); break;
    case "coffre-desc": resultats.sort((a, b) => b.coffre - a.coffre); break;
    case "note-desc": resultats.sort((a, b) => b.note - a.note || a.prixBase - b.prixBase); break;
  }
  return { resultats, motsRetires };
}

/** Les mots retirés désignent-ils la batterie de la fiche (« 40 kWh » pour une fiche de 40 kWh) ? Sinon : version non confirmée. */
export const versionConfirmee = (m: Modele, motsRetires: string[]) =>
  compact(motsRetires.join("")) === compact(sansAccent(`${String(m.batterieKwh).replace(".", ",")}kwh`));

/** Commandables (vendus neufs), annoncés (à venir), plus vendus neufs. */
export function compterParStatut(l: Modele[]) {
  const annonces = l.filter((m) => m.statut === "a-venir").length;
  const arretes = l.filter((m) => m.statut === "arrete").length;
  return { commandables: l.length - annonces - arretes, annonces, arretes };
}
