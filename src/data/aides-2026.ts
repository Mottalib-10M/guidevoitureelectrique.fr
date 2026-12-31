/**
 * Paramètres des aides à l'achat ou à la location d'une voiture électrique (RECETTE §17.4).
 * Une valeur citée dans une page vient d'ici, jamais écrite en dur. Relevé le 31/10/2026.
 */

/** Prime « coup de pouce Véhicules particuliers électriques » (certificats d'économies d'énergie,
 *  fiche TRA-EQ-117). Elle remplace le bonus écologique depuis le 1er juillet 2025. Son montant
 *  n'est pas fixé par la réglementation : il dépend de l'entreprise signataire qui la verse et du
 *  niveau de bonification (revenus du ménage, profil « gros rouleur », production européenne).
 *  Source : service-public.gouv.fr F39188, page « vérifiée le 20 novembre 2026 », relue le 19 décembre 2026. */
export const COUP_DE_POUCE = {
  depuis: "1er juillet 2025",
  prixMaxTTC: 47000,
  masseMaxKg: 2400,
  scoreEnvironnementalMin: 60,
  dureeConservationAns: 2,
  dateLimiteEngagement: "31 août 2029",
  /** Plafonds de revenu fiscal de référence par part de chaque décile (le 10e est au-delà). */
  deciles: [1970, 7640, 11250, 14130, 16880, 19600, 22770, 27310, 35880],
  /** Ménage en situation de précarité énergétique : déciles 1 à 3 ; modeste : déciles 4 et 5. */
  plafondPrecarite: 11250,
  plafondModeste: 16880,
  source: "https://www.service-public.gouv.fr/particuliers/vosdroits/F39188",
} as const;

/** Leasing social 2026 (location sociale de voitures électriques).
 *  Source : service-public.gouv.fr F39280, vérifiée le 31 juillet 2026. */
export const LEASING_SOCIAL = {
  ouverture: "16 juillet 2026",
  rfrParPartMax: 16880,
  distanceDomicileTravailMinKm: 10,
  kmProAnMin: 8000,
  loyerMaxMois: 200,
  loyerModeleMinMois: 140,
  dureeMinAns: 3,
  prixMaxTTC: 47000,
  masseMaxKg: 1800,
  /** Aide de l'État : 29 % du coût d'achat hors options, plafonnée ; déduite du 1er loyer. */
  aideTaux: 0.29,
  aidePlafond: 6500,
  aidePlafondEurope: 9000,
  primeMoteurEurope: 500,
  kmInclusAnMin: 15000,
  source: "https://www.service-public.gouv.fr/particuliers/vosdroits/F39280",
} as const;

/** Prime à la conversion : supprimée pour les voitures à compter du 2 décembre 2024
 *  (décret n° 2024-1084 du 29 novembre 2024). La prime au rétrofit est supprimée au 1er janvier 2027
 *  (décret n° 2026-1309 du 28 décembre 2026), sauf véhicules facturés au plus tard le 31 décembre 2026.
 *  Sources : économie.gouv.fr « Qu'est ce que la prime à la conversion ? » ;
 *  service-public.gouv.fr F36875 (prime au rétrofit, vérifiée le 1er janvier 2026). */
export const PRIME_CONVERSION = {
  supprimeeLe: "2 décembre 2024",
  decret: "décret n° 2024-1084 du 29 novembre 2024",
  source: "https://www.economie.gouv.fr/particuliers/gerer-mon-argent/beneficier-daides-et-de-reductions-dimpots/quest-ce-que-la-prime-la",
} as const;

/** Crédit d'impôt pour l'installation d'une borne de recharge : 75 % des dépenses, au plus
 *  500 € par système, pour les dépenses payées jusqu'au 31 décembre 2025 ; supprimé pour les
 *  dépenses payées à partir du 1er janvier 2026.
 *  Source : service-public.gouv.fr F35578, vérifiée le 15 avril 2026. */
export const CREDIT_IMPOT_BORNE = {
  taux: 0.75,
  plafond: 500,
  finDepenses: "31 décembre 2025",
  source: "https://www.service-public.gouv.fr/particuliers/vosdroits/F35578",
} as const;

/** Prime ADVENIR en immeuble collectif (plafonds HT par point de recharge) : 50 % du coût,
 *  au plus 1 000 € pour une solution individuelle, 1 660 € pour une solution partagée ;
 *  infrastructure collective : environ 50 % des coûts, et jusqu'à 8 000 € pour les travaux de
 *  voirie en extérieur. Source : advenir.mobi « Primes et montants d'aides », lue le 10 décembre 2026. */
export const ADVENIR = {
  taux: 0.5,
  plafondIndividuel: 1000,
  plafondPartage: 1660,
  plafondVoirie: 8000,
  source: "https://advenir.mobi/primes-et-montants-daides/",
} as const;

/** Dernière relecture des sources officielles des aides (service-public.gouv.fr F39188 et F39280, renault.fr). */
export const RELEVE_AIDES = "19 décembre 2026";

/** « 47 000 € », « 16 880 € » : montant entier, espace insécable avant le symbole. */
export const eur = (n: number) => `${n.toLocaleString("fr-FR").replace(/ /g, " ")} €`;

export type CategorieMenage = "precarite" | "modeste" | "autre";

/** Catégorie de ménage de la prime coup de pouce selon le revenu fiscal de référence par part. */
export function categorieCoupDePouce(rfrParPart: number): CategorieMenage {
  if (rfrParPart <= COUP_DE_POUCE.plafondPrecarite) return "precarite";
  if (rfrParPart <= COUP_DE_POUCE.plafondModeste) return "modeste";
  return "autre";
}

/** Décile de revenus (1 à 10) selon le revenu fiscal de référence par part. */
export function decileCoupDePouce(rfrParPart: number): number {
  const i = COUP_DE_POUCE.deciles.findIndex((plafond) => rfrParPart <= plafond);
  return i === -1 ? 10 : i + 1;
}

/** Plafond de l'aide de l'État au leasing social pour un véhicule donné. */
export function aideLeasingSocial(prixHorsOptions: number, produitEnEurope: boolean): number {
  const plafond = produitEnEurope ? LEASING_SOCIAL.aidePlafondEurope : LEASING_SOCIAL.aidePlafond;
  return Math.min(plafond, Math.round(prixHorsOptions * LEASING_SOCIAL.aideTaux));
}

/** Exemple d'offre publiée par un constructeur, faute de barème national (testeurs du 2026-12-12 :
 *  « éligible, mais combien ? »). Montants indicatifs de Renault pour une commande du 1er décembre 2026
 *  au 4 janvier 2027 inclus, particuliers hors taxis. Source : renault.fr/prime-conversion.html, lue le
 *  12 décembre 2026. « europe » : véhicule éco-scoré fabriqué en Europe (Twingo, Renault 5, Renault 4,
 *  Kangoo) ; « batterieEurope » : batterie et cellules aussi fabriquées en Europe (Mégane, Scénic).
 *  À relire après le 4 janvier 2027. */
export const EXEMPLE_PRIME_RENAULT = {
  validite: "commande du 1er décembre 2026 au 4 janvier 2027",
  finValidite: "2027-01-04",
  plafondPrecaire: 16880,
  grosRouleurRfrMax: 27310,
  grosRouleurKmAn: 12000,
  montants: {
    precaire: { europe: 7070, batterieEurope: 9420 },
    grosRouleur: { europe: 6030, batterieEurope: 8050 },
    autre: { europe: 3620, batterieEurope: 4830 },
  },
  source: "https://www.renault.fr/prime-conversion.html",
} as const;

export type ProfilPrime = keyof typeof EXEMPLE_PRIME_RENAULT.montants;

/** Profil de l'offre Renault : précaire jusqu'à 16 880 € par part ; gros rouleur (plus de 12 000 km
 *  par an pour le travail) entre 16 881 et 27 310 € ; sinon autre ménage. */
export function profilPrime(rfrParPart: number, grosRouleur: boolean): ProfilPrime {
  if (rfrParPart <= EXEMPLE_PRIME_RENAULT.plafondPrecaire) return "precaire";
  if (grosRouleur && rfrParPart <= EXEMPLE_PRIME_RENAULT.grosRouleurRfrMax) return "grosRouleur";
  return "autre";
}

/** Prime affichée par la marque pour un modèle précis (source : site du constructeur). Renault : tableau
 *  EXEMPLE_PRIME_RENAULT (« europe » ou « batterieEurope » selon le modèle). Dacia Spring : 3 620 € affichés
 *  par dacia.fr (Expression à 14 280 € prime déduite, relu le 11 décembre 2026, voir modeles.ts). */
const RENAULT_PALIER: Record<string, "europe" | "batterieEurope"> = {
  "renault-5-e-tech": "europe",
  "renault-4-e-tech": "europe",
  "renault-twingo-e-tech": "europe",
  "renault-kangoo-e-tech": "europe",
  "renault-megane-e-tech": "batterieEurope",
  "renault-scenic-e-tech": "batterieEurope",
};

export function primeMarque(slug: string, profil: ProfilPrime): { montant: number; source: string; detail: string } | null {
  const palier = RENAULT_PALIER[slug];
  if (palier) {
    return {
      montant: EXEMPLE_PRIME_RENAULT.montants[profil][palier],
      source: EXEMPLE_PRIME_RENAULT.source,
      detail: `affichée par Renault pour votre profil (${EXEMPLE_PRIME_RENAULT.validite})`,
    };
  }
  if (slug === "dacia-spring") {
    return { montant: 3620, source: "https://www.dacia.fr/gamme-electrique-et-hybride/spring.html", detail: "affichée par Dacia (relevé du 11 décembre 2026)" };
  }
  return null;
}

/** L'offre Renault relevée est-elle terminée à l'instant donné ? (horloge passée en paramètre : testable) */
export const offreRenaultEchue = (maintenant: number) => maintenant > Date.parse(EXEMPLE_PRIME_RENAULT.finValidite) + 86400000;
/** Bonification « gros rouleurs » : réservée aux achats ou locations engagés avant le 1er janvier 2027
 *  (service-public.gouv.fr F39188, relue le 24 décembre 2026). Minuit, heure de Paris. */
export const grosRouleurFini = (maintenant: number) => maintenant >= Date.parse("2027-01-01T00:00:00+01:00");
/** La prime de ce modèle vient-elle de l'offre Renault datée (et non d'un relevé sans date de fin) ? */
export const estOffreRenault = (slug: string) => slug in RENAULT_PALIER;

/** Phrase « prix » du résumé du simulateur d'aides : prix catalogue et prix saisi montrés séparément,
 *  opération complète, et renvoi au devis dès que le prix n'est plus celui de la version relevée ou que
 *  l'offre datée a pris fin (testeur du 2026-12-20 : « calcul à 28 490 € » affiché pour 35 000 € saisis). */
export function resumePrixAides(o: { modele?: string; prixCatalogue?: number; prixSaisi: number; prime: number | null; offreDatee: boolean; echue: boolean }): { etat: "vide" | "catalogue" | "modifie" | "libre"; texte: string } {
  const cat = o.prixCatalogue !== undefined ? `Prix catalogue de la ${o.modele} : ${eur(o.prixCatalogue)}.` : "";
  if (!(o.prixSaisi > 0)) return { etat: "vide", texte: `${cat} Aucun prix saisi : indiquez le prix TTC de votre devis.`.trim() };
  const modifie = o.prixCatalogue !== undefined && o.prixSaisi !== o.prixCatalogue;
  const etat = o.prixCatalogue === undefined ? "libre" : modifie ? "modifie" : "catalogue";
  const base = `${cat}${modifie ? ` Prix saisi : ${eur(o.prixSaisi)}.` : ""}`;
  if (o.prime === null) return { etat, texte: `${base}${modifie ? " Le calcul porte sur le prix saisi." : ""}`.trim() };
  if (o.offreDatee && o.echue)
    return { etat, texte: `${base} L'offre relevée (${EXEMPLE_PRIME_RENAULT.validite}) a pris fin : demandez le montant de la prime sur votre devis.`.trim() };
  const operation = ` Calcul : ${eur(o.prixSaisi)} − ${eur(o.prime)} de prime = ${eur(Math.max(0, o.prixSaisi - o.prime))}.`;
  const devis = modifie
    ? ` Ce prix n'est pas celui de la version relevée : ${o.offreDatee ? `l'offre (${EXEMPLE_PRIME_RENAULT.validite})` : "la prime"} est à faire confirmer pour votre version, sur le devis.`
    : "";
  return { etat, texte: `${base}${operation}${devis}`.trim() };
}
