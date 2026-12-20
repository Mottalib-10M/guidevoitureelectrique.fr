/**
 * §21 : le paragraphe qu'un moteur peut reprendre pour répondre sans ouvrir la
 * page. Il doit donc porter les chiffres de la fiche, pas une phrase d'accroche,
 * et faire au moins 120 mots. Il est construit à partir des données de la page :
 * deux modèles ne peuvent pas produire le même texte.
 */
import { aUnMarcheOccasion, minutes10a80, estSansPermis, type Modele } from "@/data/modeles";

const euro = (n: number) => `${n.toLocaleString("fr-FR")} €`;

export function resumeModele(m: Modele): string {
  const conso100 = m.conso.toLocaleString("fr-FR");
  const coutRecharge = Math.round((m.batterieKwh * 0.2001) * 100) / 100;
  // Heures creuses du tarif bleu (0,1589 €/kWh), celles du simulateur de coût de recharge : les deux chiffres sont nommés.
  const coutRechargeHC = Math.round((m.batterieKwh * 0.1589) * 100) / 100;
  const coutAuxCent = Math.round(m.conso * 0.2001 * 100) / 100;
  const ecart = Math.round(((m.autonomieWLTP - m.autonomieReelle) / m.autonomieWLTP) * 100);
  const occasion = m.prixOccasion
    ? ` D'occasion, elle se négocie autour de ${euro(m.prixOccasion)}.`
    : aUnMarcheOccasion(m)
      ? ` Elle est sur le marché depuis ${m.annee} : on en trouve d'occasion, à un prix qui dépend surtout de l'année, du kilométrage et de l'état de la batterie.`
      : " Les exemplaires d'occasion sont encore rares : sa cote n'est pas encore établie.";
  const aides = m.statut === "arrete"
    ? " Achetée d'occasion, elle n'ouvre droit à aucune prime à l'achat : la prime coup de pouce CEE ne vise que les voitures neuves."
    : m.statut === "a-venir"
    ? " Son droit à la prime coup de pouce CEE, qui remplace le bonus écologique, ne sera connu qu'à la sortie."
    : m.aidesEligible
    ? " Elle entre dans le champ de la prime coup de pouce CEE, qui remplace le bonus écologique, sous réserve du score environnemental de la version choisie."
    : " Elle n'ouvre pas droit à la prime coup de pouce CEE, qui remplace le bonus écologique, son score environnemental ou son prix l'en excluant.";

  return (
    `La ${m.modele} (${m.segment.replace(/-/g, " ").replace(/^suv\b/i, "SUV")}) est une voiture électrique de ${m.puissanceCh} ch ` +
    `annoncée à ${m.autonomieWLTP} km d'autonomie WLTP (le test officiel d'homologation). En usage réel, comptez plutôt ` +
    `${m.autonomieReelle} km, soit ${ecart} % de moins que l'homologation : l'écart vient du ` +
    `${estSansPermis(m) ? "chauffage et du froid" : "chauffage, de l'autoroute et du froid"}, que le cycle WLTP ne reproduit pas. Sa batterie de ` +
    `${m.batterieKwh} kWh (l'énergie qu'elle stocke, l'équivalent d'un réservoir) et sa consommation de ${conso100} kWh aux 100 km situent le coût au ` +
    `tarif réglementé unique (option Base) à environ ${coutAuxCent.toLocaleString("fr-FR")} € aux 100 km, et ` +
    `${coutRecharge.toLocaleString("fr-FR")} € pour une charge complète à domicile au tarif unique ` +
    `(${coutRechargeHC.toLocaleString("fr-FR")} € en heures creuses). ` +
    (m.chargeRapideKw > 0
      ? `Sur borne rapide (courant continu, dit DC), elle accepte ${m.chargeRapideKw} kW, ce qui donne ${m.tempsChargeRapide} ; `
      : "Elle ne se recharge pas sur les bornes rapides ; ") +
    `à la maison ou sur borne lente (courant alternatif, dit AC), ${m.tempsChargeAC}. ` +
    (m.statut === "arrete"
      ? `Elle n'est plus vendue neuve ; son dernier prix catalogue était de ${euro(m.prixBase)} hors options.`
      : m.statut === "a-venir"
      ? `Elle n'est pas encore en vente en France${m.sortiePrevue ? ` (sortie annoncée : ${m.sortiePrevue})` : ""} ; son prix est estimé à ${euro(m.prixBase)} hors options.`
      : `Le prix neuf démarre à ${euro(m.prixBase)} hors options.`) +
    occasion + aides
  );
}

import type { Ville } from "@/data/villes";

export function resumeVille(v: Ville): string {
  const densite = Math.round((v.nombreBornes / v.population) * 10000 * 10) / 10;
  const pop = v.population.toLocaleString("fr-FR");
  const bornes = v.nombreBornes.toLocaleString("fr-FR");
  return (
    `${v.nom} (${v.departement}, ${v.region}) compte environ ${bornes} points de charge publics ` +
    `pour ${pop} habitants, soit ${densite.toLocaleString("fr-FR")} bornes pour 10 000 habitants. ` +
    `Ce chiffre dit l'essentiel : au-delà de dix bornes pour 10 000 habitants, un conducteur sans ` +
    `garage trouve à recharger sans planifier ; en dessous de cinq, la recharge à domicile ou au ` +
    `travail devient une condition pratique à l'achat d'un véhicule électrique. Le coût dépend ` +
    `ensuite du type de borne : environ 0,25 € le kWh au tarif réglementé chez soi, de 0,35 à ` +
    `0,45 € sur une borne publique en charge lente, et de 0,50 à 0,79 € sur une borne rapide en ` +
    `itinérance, soit du simple au triple pour la même énergie. Les tarifs, les réseaux présents ` +
    `et les emplacements utiles à ${v.nom} sont détaillés ci-dessous, avec les badges et ` +
    `abonnements qui changent réellement la facture.`
  );
}

/** La plus rapide à charger, d'après le temps 10→80 % (et non la puissance de pointe) ;
 *  null à égalité (moins d'une minute d'écart) ou si aucune des deux ne se compare. */
export function plusRapideACharger(a: Modele, b: Modele): Modele | null {
  const ta = minutes10a80(a), tb = minutes10a80(b);
  if (ta === null && tb === null) return null;
  if (ta === null) return b;
  if (tb === null) return a;
  return Math.abs(ta - tb) < 1 ? null : ta < tb ? a : b;
}

/** Verdicts tirés des seuls chiffres du tableau : à égalité, « Égalité », jamais un gagnant arbitraire. */
export function verdictsDuel(a: Modele, b: Modele) {
  // Le chiffre du gagnant vient en premier (testeurs du 2026-12-12 : « 38 min contre 26 min » sous l'Enyaq se lisait à l'envers).
  const ligne = (lbl: string, va: number, vb: number, plusPetit: boolean, f: (v: number) => string) => {
    if (va === vb) return { lbl, val: "Égalité", detail: `${f(va)} chacune` };
    const aGagne = plusPetit ? va < vb : va > vb;
    return { lbl, val: aGagne ? a.modele : b.modele, detail: `${f(aGagne ? va : vb)} contre ${f(aGagne ? vb : va)}` };
  };
  const rapide = plusRapideACharger(a, b);
  const ta = minutes10a80(a), tb = minutes10a80(b);
  const gagnantCharge = rapide ?? a;
  const autre = gagnantCharge === a ? b : a;
  return [
    ligne("La moins chère", a.prixBase, b.prixBase, true, euro),
    ligne("La plus autonome", a.autonomieReelle, b.autonomieReelle, false, (v) => `${v} km réels`),
    {
      lbl: "Charge la plus rapide",
      val: rapide ? rapide.modele : "Égalité",
      detail: ta !== null && tb !== null
        ? `≈ ${minutes10a80(gagnantCharge)} min contre ≈ ${minutes10a80(autre)} min, ramenés de 10 à 80 %`
        : `${gagnantCharge.tempsChargeRapide} contre ${autre.tempsChargeRapide}`,
    },
    ligne("Le plus grand coffre", a.coffre, b.coffre, false, (v) => `${v} L`),
  ];
}

export function resumeComparatif(a: Modele, b: Modele): string {
  const ecartPrix = Math.abs(a.prixBase - b.prixBase);
  const moinsCher = a.prixBase <= b.prixBase ? a : b;
  const plusLoin = a.autonomieReelle >= b.autonomieReelle ? a : b;
  const ecartAuto = Math.abs(a.autonomieReelle - b.autonomieReelle);
  const plusSobre = a.conso <= b.conso ? a : b;
  const plusRapide = plusRapideACharger(a, b);
  const coutA = Math.round(a.conso * 0.2001 * 100) / 100;
  const coutB = Math.round(b.conso * 0.2001 * 100) / 100;
  // Chaque phrase suit les chiffres : à égalité, on le dit au lieu de désigner un gagnant.
  return (
    `La ${a.modele} démarre à ${euro(a.prixBase)} et la ${b.modele} à ${euro(b.prixBase)}` +
    (ecartPrix ? `, soit ${euro(ecartPrix)} d'écart en faveur de la ${moinsCher.modele}. ` : ", le même prix. ") +
    (ecartAuto
      ? `Sur l'autonomie réelle, la ${plusLoin.modele} l'emporte avec ${plusLoin.autonomieReelle} km ` +
        `contre ${plusLoin === a ? b.autonomieReelle : a.autonomieReelle} km, ${ecartAuto} km de plus. `
      : `Les deux annoncent ${a.autonomieReelle} km d'autonomie réelle. `) +
    (a.conso === b.conso
      ? `Elles consomment autant, ${a.conso.toLocaleString("fr-FR")} kWh aux 100 km, soit ${coutA.toLocaleString("fr-FR")} € aux 100 km au tarif réglementé. `
      : `La ${plusSobre.modele} consomme le moins, ${plusSobre.conso.toLocaleString("fr-FR")} kWh aux ` +
        `100 km, d'où un coût au tarif réglementé de ${(plusSobre === a ? coutA : coutB).toLocaleString("fr-FR")} € ` +
        `aux 100 km contre ${(plusSobre === a ? coutB : coutA).toLocaleString("fr-FR")} €. `) +
    (plusRapide
      ? `Sur borne rapide, la ${plusRapide.modele} se recharge le plus vite : ${plusRapide.tempsChargeRapide}, ` +
        `contre ${(plusRapide === a ? b : a).tempsChargeRapide} pour la ${(plusRapide === a ? b : a).modele}. `
      : `Sur borne rapide, elles se valent : ${a.tempsChargeRapide} pour la ${a.modele}, ${b.tempsChargeRapide} pour la ${b.modele}. `) +
    `Côté coffre, ${a.coffre} litres contre ${b.coffre} litres. ` +
    `Le détail de chaque poste, y compris les aides et le marché de l'occasion, suit ci-dessous. ` +
    `Ces trois chiffres, prix d'entrée, autonomie réelle et temps de charge, suffisent le plus ` +
    `souvent à trancher : le reste relève du goût et de l'usage.`
  );
}

import type { Marque } from "@/data/marques";

export function resumeMarque(m: Marque, modeles: Modele[]): string {
  // Un modèle arrêté n'est pas « disponible » : prix et autonomies ne portent que sur ce qui se vend neuf.
  const neufs = modeles.filter((x) => !x.statut || x.statut === "dispo");
  const aVenir = modeles.filter((x) => x.statut === "a-venir").length;
  const arretes = modeles.filter((x) => x.statut === "arrete").length;
  const n = neufs.length;
  const prix = neufs.map((x) => x.prixBase).sort((a, b) => a - b);
  const autos = neufs.map((x) => x.autonomieReelle).sort((a, b) => a - b);
  const eligibles = neufs.filter((x) => x.aidesEligible).length;
  const s = (k: number) => (k > 1 ? "s" : "");
  const autres =
    (aVenir ? ` ${aVenir} autre${s(aVenir)} modèle${s(aVenir)} ${aVenir > 1 ? "sont annoncés" : "est annoncé"}.` : "") +
    (arretes ? ` ${arretes} modèle${s(arretes)} ne se trouve${arretes > 1 ? "nt" : ""} plus que d'occasion.` : "");
  const gamme = n
    ? `Sa gamme électrique compte ${n} modèle${s(n)} en vente neuve en France, ` +
      (n > 1
        ? `de ${euro(prix[0])} à ${euro(prix[n - 1])}, avec des autonomies réelles de ${autos[0]} à ${autos[n - 1]} km.`
        : `à ${euro(prix[0])}, avec une autonomie réelle de ${autos[0]} km.`) +
      autres +
      (eligibles === 0
        ? ` Aucun n'entre dans le champ de la prime coup de pouce CEE (ex-bonus écologique), en raison du score environnemental, du prix ou du lieu d'assemblage.`
        : eligibles === n
          ? ` ${n > 1 ? "Tous entrent" : "Il entre"} dans le champ de la prime coup de pouce CEE (ex-bonus écologique).`
          : ` ${eligibles} de ces ${n} modèles en vente entre${s(eligibles) ? "nt" : ""} dans le champ de la prime coup de pouce CEE (ex-bonus écologique), les autres en étant exclus par leur score environnemental ou leur lieu d'assemblage.`)
    : `Aucun modèle électrique de la marque n'est actuellement vendu neuf en France.${autres}`;
  const prep = /^(États|Pays)/.test(m.pays) ? "aux" : /^(Japon|Royaume)/.test(m.pays) ? "au" : "en";
  return (
    `${m.nom} est un constructeur ${m.pays === "France" ? "français" : `implanté ${prep} ${m.pays}`} ` +
    `fondé en ${m.anneeCreation}. ${gamme} Ce qui distingue une marque d'une autre sur ` +
    `l'électrique tient à trois choses mesurables : le prix d'entrée de gamme, l'écart entre ` +
    `l'autonomie WLTP annoncée et l'autonomie réelle, et la puissance de charge acceptée, qui ` +
    `décide du temps passé sur l'autoroute. Les fiches ci-dessous donnent ces trois chiffres pour ` +
    `chaque modèle, avec le coût de recharge au tarif réglementé et le prix d'occasion quand le ` +
    `modèle est assez ancien pour qu'un marché se soit formé.`
  );
}
