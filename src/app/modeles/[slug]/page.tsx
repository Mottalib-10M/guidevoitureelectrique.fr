import { fit, TITLE_RANGE, DESC_RANGE } from "@/lib/snippet";
import { resumeModele } from "@/lib/resume-citable";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { modeles, getModeleBySlug, getAlternatives, ORIGINE_LIBELLE, aUnMarcheOccasion, minutes10a80, chargeRapide, estSansPermis, libellePrix, noteSur10 } from "@/data/modeles";
import Lexique from "@/components/Lexique";
import { getMarqueBySlug } from "@/data/marques";
import { vehicleJsonLd, faqJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import Breadcrumb from "@/components/Breadcrumb";
import FinancementVE from "@/components/FinancementVE";
import CarteModele from "@/components/CarteModele";
import AuteurBio from "@/components/AuteurBio";
import { dec } from "@/lib/format";
import { PRIX_RECHARGE } from "@/lib/cout-recharge";
import { COUP_DE_POUCE, LEASING_SOCIAL, PRIME_CONVERSION, eur, primeMarque } from "@/data/aides-2026";
// Règle de l'éditeur : on ne retitre jamais une page existante. Titres servis au 2026-12-11, figés ;
// une fiche ajoutée ensuite prend le titre calculé.
import TITRES_FIGES from "@/data/titres-modeles.json";


export function generateStaticParams() {
  return modeles.map((m) => ({ slug: m.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const m = getModeleBySlug(slug);
  if (!m) return {};
  const euro = new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(m.prixBase);

  const isAVenir = m.statut === "a-venir";

  const km = `${m.autonomieReelle} km`;
  const titreFige = (TITRES_FIGES as Record<string, string>)[m.slug];
  const title = titreFige ?? (isAVenir
    ? fit(`${m.modele} ${m.sortiePrevue ?? m.annee}`, [
        ` : prix estimé ${euro}, date de sortie et fiche`,
        ` : prix estimé ${euro}, sortie et fiche`,
        ` : prix estimé, date de sortie et fiche`,
        ` : prix estimé, sortie et fiche`,
        ` : prix et date de sortie`,
        ` : prix estimé`,
      ], TITLE_RANGE, "titre")
    : fit(m.modele, [
        ` : prix dès ${euro}, autonomie réelle et avis 2026`,
        ` : prix dès ${euro}, autonomie et avis 2026`,
        ` : prix dès ${euro}, fiche et avis 2026`,
        ` : prix ${euro}, autonomie et avis 2026`,
        ` 2026 : prix dès ${euro} et autonomie`,
        ` 2026 : prix, autonomie et avis`,
        ` 2026 : prix dès ${euro}`,
        ` 2026 : prix et autonomie`,
        ` : prix et avis 2026`,
      ], TITLE_RANGE, "titre"));
  const description = m.statut === "arrete"
    ? fit(`${m.modele}, plus vendue neuve : dernier prix ${euro}, ${km} réels, batterie ${dec(m.batterieKwh)} kWh.`, [
        ` Fiche technique complète, points à vérifier en occasion et modèles qui la remplacent.`,
        ` Fiche technique, points à vérifier en occasion et modèles qui la remplacent.`,
        ` Fiche technique, points à vérifier en occasion et modèles de remplacement.`,
        ` Fiche technique, contrôles avant achat d'occasion et remplaçantes.`,
        ` Fiche technique, achat en occasion et modèles qui la remplacent.`,
        ` Fiche technique, achat d'occasion et modèles de remplacement.`,
        ` Fiche technique, occasion et modèles qui la remplacent.`,
        ` Fiche technique, occasion et modèles de remplacement.`,
        ` Fiche technique et modèles qui la remplacent.`,
        ` Fiche technique, occasion et remplaçantes.`,
        ` Fiche technique et remplaçantes.`,
        ` Fiche et remplaçantes.`,
      ], DESC_RANGE, "description")
    : isAVenir
    ? fit(`${m.modele} : prix estimé ${euro}, ${km} d'autonomie réelle, sortie ${m.sortiePrevue ?? m.annee}.`, [
        ` Fiche technique, alternatives déjà disponibles et financement en LOA ou LLD.`,
        ` Fiche technique, alternatives disponibles et financement LOA ou LLD.`,
        ` Fiche technique, alternatives et financement en LOA ou LLD.`,
        ` Fiche technique, alternatives et financement LOA/LLD.`,
        ` Fiche technique et alternatives.`,
      ], DESC_RANGE, "description")
    : fit(`${m.modele} dès ${euro} : ${km} réels, batterie ${dec(m.batterieKwh)} kWh, ${m.chargeRapideKw > 0 ? `charge rapide ${dec(m.chargeRapideKw)} kW` : "pas de charge rapide"}.`, [ // 0 kW = pas de borne rapide, pas une puissance
        ` Fiche technique complète, calculateur LOA/LLD et meilleures alternatives du marché.`,
        ` Fiche technique complète, calculateur LOA/LLD et meilleures alternatives en 2026.`,
        ` Fiche technique complète, simulateur LOA/LLD et les meilleures alternatives.`,
        ` Fiche technique complète, calculateur LOA/LLD et meilleures alternatives.`,
        ` Fiche technique, calculateur LOA/LLD et meilleures alternatives.`,
        ` Fiche technique, calculateur LOA/LLD et alternatives.`,
        ` Fiche technique, LOA/LLD et alternatives.`,
        ` Fiche, LOA/LLD et alternatives.`,
        ` Fiche et alternatives.`,
      ], DESC_RANGE, "description");

  return buildMetadata({
    title,
    description,
    path: `/modeles/${m.slug}/`,
  });
}

function getFaqs(m: ReturnType<typeof getModeleBySlug>) {
  if (!m) return [];
  const euro = (n: number) =>
    new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0,
    }).format(n);

  const isAVenir = m.statut === "a-venir";
  // Voiturette (45 km/h) : ni autoroute ni 130 km/h. Sans charge rapide : aucun chiffre de borne rapide.
  const sansPermis = estSansPermis(m);
  const dc = chargeRapide(m);

  return [
    {
      question: `Quel est le prix de la ${m.modele} ?`,
      answer: isAVenir
        ? `Le prix de la ${m.modele} est estimé à environ ${euro(m.prixBase)}. Ce tarif reste provisoire et sera confirmé à l'approche du lancement commercial${m.sortiePrevue ? `, prévu en ${m.sortiePrevue}` : ""} ; les grilles définitives s'écartent souvent de quelques centaines d'euros des annonces initiales. ${m.aidesEligible ? `Ce modèle devrait entrer dans le champ de la prime coup de pouce CEE, dont le montant n'est pas fixé par l'État : il dépend de l'offre de l'entreprise qui la verse et de vos revenus.` : "Ce modèle ne devrait pas ouvrir droit à la prime coup de pouce CEE, compte tenu de son score environnemental ou de son prix."} S'y ajouteront l'assurance, la carte grise et, le cas échéant, l'installation d'une wallbox.`
        : m.statut === "arrete"
        ? `La ${m.modele} n'est plus vendue neuve en France ; son dernier prix catalogue était de ${euro(m.prixBase)}.${m.prixOccasion ? ` En occasion, comptez à partir de ${euro(m.prixOccasion)}.` : ""} Les exemplaires encore en stock chez les concessionnaires se négocient au cas par cas. Avant un achat d'occasion, demandez le certificat d'état de santé de la batterie (SOH) et vérifiez la garantie constructeur restante, souvent 8 ans ou 160 000 km sur la batterie.`
        : `La ${m.modele} est disponible à partir de ${euro(m.prixBase)} en neuf.${m.prixOccasion ? ` En occasion, comptez à partir de ${euro(m.prixOccasion)}, soit environ ${Math.round((1 - m.prixOccasion / m.prixBase) * 100)}\u00a0% de moins.` : ""} ${m.aidesEligible ? `La prime coup de pouce CEE, qui a remplacé le bonus écologique le ${COUP_DE_POUCE.depuis}, peut venir en déduction : son montant dépend de l'offre de l'entreprise qui la verse et de vos revenus.` : "Ce modèle n'ouvre pas droit à la prime coup de pouce CEE, son score environnemental ou son prix l'en excluant."} À ce montant s'ajoutent l'assurance, la carte grise, gratuite pour un véhicule électrique dans la plupart des régions, et l'éventuelle installation d'une wallbox, entre 1\u00a0200 et 1\u00a0800\u00a0€ posée.`,
    },
    {
      question: `Quelle est l'autonomie réelle de la ${m.modele} ?`,
      answer: isAVenir
        ? `L'autonomie WLTP annoncée est d'environ ${m.autonomieWLTP} km, une estimation constructeur. En conditions réelles, mélange de ville et de route, on peut s'attendre à environ ${m.autonomieReelle} km, soit un écart d'à peu près ${Math.round((1 - m.autonomieReelle / m.autonomieWLTP) * 100)} % avec l'homologation.${sansPermis ? " Par temps froid, comptez moins." : " Sur autoroute à 130 km/h et par temps froid, comptez encore 20 à 30 % de moins."} Ces valeurs seront confirmées lors des premiers essais indépendants.`
        : `L'autonomie WLTP annoncée est de ${m.autonomieWLTP} km. En conditions réelles, ${sansPermis ? "en ville et sur route" : "ville et route hors autoroute"}, comptez environ ${m.autonomieReelle} km, soit ${Math.round((1 - m.autonomieReelle / m.autonomieWLTP) * 100)} % de moins que l'homologation.${sansPermis ? " Le froid en retire jusqu'à 20 % de plus." : " Sur autoroute à 130 km/h, l'autonomie baisse encore de 20 à 30 %, et le froid en retire jusqu'à 20 % de plus."} Avec ${dec(m.batterieKwh)} kWh de batterie et ${dec(m.conso)} kWh/100 km de consommation moyenne, ce chiffre reste cohérent.`,
    },
    {
      question: `Combien de temps pour recharger la ${m.modele} ?`,
      answer: `${dc === "oui" ? `En charge rapide DC (${dec(m.chargeRapideKw)} kW au maximum) : ${m.tempsChargeRapide}.` : dc === "non" ? `La ${m.modele} ne se recharge pas sur borne rapide.` : "Puissance sur borne rapide : non relevée."} En charge AC sur borne publique ou wallbox domestique : ${m.tempsChargeAC}. Avec une batterie de ${dec(m.batterieKwh)} kWh, une charge complète à domicile au tarif heures creuses (0,20 €/kWh) revient à environ ${Math.round(m.batterieKwh * 0.2)} €${dc === "non" ? "." : ", contre deux à trois fois plus sur une borne rapide d'autoroute, où le kilowattheure dépasse souvent 0,55 €."}`,
    },
    {
      question: `La ${m.modele} ouvre-t-elle droit à la prime coup de pouce CEE ?`,
      // Statut actuel d'abord : un modèle arrêté ne s'achète plus neuf, un modèle annoncé n'a pas encore de version vendue.
      answer: m.statut === "arrete"
        ? `Non : la ${m.modele} n'est plus vendue neuve, et la prime coup de pouce CEE, qui a remplacé le bonus écologique, ne vise que les voitures neuves. Achetée d'occasion, elle n'ouvre droit à aucune prime à l'achat. Seules certaines aides locales peuvent exister selon votre région.`
        : isAVenir
        ? `Pas encore connu : la ${m.modele} n'est pas encore en vente. Son droit à la prime coup de pouce CEE dépendra du score environnemental et du prix (au plus ${eur(COUP_DE_POUCE.prixMaxTTC)} TTC) de la version vendue en France.`
        : m.aidesEligible
        ? `Oui, sous réserve que la version choisie figure sur la liste du score environnemental (au moins ${COUP_DE_POUCE.scoreEnvironnementalMin} points) et coûte au plus ${eur(COUP_DE_POUCE.prixMaxTTC)} TTC. Cette prime remplace le bonus écologique depuis le ${COUP_DE_POUCE.depuis}. Son montant n'est pas fixé par l'État : il dépend de l'offre de l'entreprise qui la verse et de vos revenus. Comparez les offres avant de signer.`
        : `Non, la ${m.modele} n'ouvre pas droit à la prime coup de pouce CEE, qui a remplacé le bonus écologique : son score environnemental ou son prix l'en excluent${m.origine === "Chine" ? " (voiture fabriquée en Chine)" : ""}. Le leasing social exige le même score. Seules certaines aides locales peuvent rester accessibles selon votre région et vos revenus.`,
    },
    {
      question: `Quelle est la consommation de la ${m.modele} ?`,
      answer: `La ${m.modele} consomme en moyenne ${dec(m.conso)} kWh/100 km en cycle mixte. Pour 12 000 km par an rechargés à domicile à 0,20 €/kWh, cela représente environ ${Math.round((12000 / 100) * m.conso * 0.2)} € par an${dc === "non" ? `, contre à peu près ${Math.round((12000 / 100) * m.conso * PRIX_RECHARGE.publicAC)} € en ne rechargeant que sur borne publique lente (${dec(PRIX_RECHARGE.publicAC)} €/kWh)` : `, contre à peu près ${Math.round((12000 / 100) * m.conso * 0.55)} € en ne rechargeant que sur borne rapide`}. Une thermique équivalente consommant 6 l/100 km coûte près de 1 300 € de carburant sur la même distance.`,
    },
    {
      question: `Quelles sont les alternatives à la ${m.modele} ?`,
      answer: `Dans le segment ${m.segment.toLowerCase()}, les principales alternatives à la ${m.modele} sont : ${getAlternatives(m, 3).map((a) => `la ${a.modele} (${euro(a.prixBase)}, ${a.autonomieReelle} km réels)`).join(", ")}. Le bon critère de choix n'est pas l'autonomie maximale mais le coût au kilomètre sur cinq ans, qui dépend du prix d'achat, de la consommation et de la valeur de revente. Nos fiches détaillées donnent ces trois éléments pour chaque modèle.`,
    },
    // Segment sans autre modèle en vente : pas de question « alternatives » à liste vide.
  ].filter((f) => getAlternatives(m, 1).length > 0 || !f.question.startsWith("Quelles sont les alternatives"));
}

export default async function PageModele({ params }: Props) {
  const { slug } = await params;
  const m = getModeleBySlug(slug);
  if (!m) notFound();

  const marque = getMarqueBySlug(m.marqueSlug);
  const alternatives = getAlternatives(m);
  const faqs = getFaqs(m);
  const sansPermis = estSansPermis(m);
  const dc = chargeRapide(m);
  const euro = (n: number) =>
    new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0,
    }).format(n);

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(vehicleJsonLd(m)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd(faqs)),
        }}
      />

      <Breadcrumb
        items={[
          // Six marques n'ont pas de page : le fil d'Ariane mene alors au sommaire des marques.
          { name: m.marque, href: getMarqueBySlug(m.marqueSlug) ? "/marques/" + m.marqueSlug + "/" : "/marques/" },
          { name: m.modele, href: "/modeles/" + m.slug + "/" },
        ]}
      />

      <article className="section" style={{ paddingTop: 24, paddingBottom: 64 }}>
        {/* ─── EN-TÊTE + VERDICT ────────────────────────────────── */}
        <header className={m.photo ? "entete-fiche avec-photo" : "entete-fiche"} style={{ marginBottom: 32 }}>
          <div>
          <p
            style={{
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: "var(--faint)",
              fontWeight: 700,
              marginBottom: 4,
            }}
          >
            {m.marque}, {m.segment}
          </p>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "clamp(28px, 4vw, 42px)",
              letterSpacing: "-0.02em",
              marginBottom: 8,
            }}
          >
            {m.modele}
          </h1>
          <p
            style={{
              fontSize: 16,
              color: "var(--muted)",
              maxWidth: 640,
              lineHeight: 1.5,
            }}
          >
            {m.statut === "arrete"
              ? `${m.modele} : plus vendue neuve, elle se trouve d'occasion (dernier prix neuf ${euro(m.prixBase)}) ;`
              : m.statut === "a-venir"
              ? <>{m.modele} : pas encore en vente, prix estimé <strong>{euro(m.prixBase)}</strong>,</>
              : <>{m.modele} : à partir de <strong>{euro(m.prixBase)}</strong>,</>}{" "}
            {`${m.autonomieReelle} km d'autonomie réelle, batterie ${dec(m.batterieKwh)} kWh, note`}{" "}
            <strong>{noteSur10(m)}</strong>
          </p>
          </div>
          {m.photo && (
            <figure className="photo-modele">
              <img
                src={m.photo.fichier}
                width={m.photo.largeur}
                height={m.photo.hauteur}
                alt={m.photo.alt}
                fetchPriority="high"
                decoding="async"
              />
              <figcaption>
                {m.modele}{m.photo.annee ? ` (photo de ${m.photo.annee})` : ""}. Photo :{" "}
                {m.photo.auteur}, licence{" "}
                <a href={m.photo.licenceUrl} rel="license noopener">{m.photo.licence}</a>
                {m.photo.recadree ? ", recadrée" : ""}, via{" "}
                <a href={m.photo.source} rel="noopener">{m.photo.source.includes("flickr.com") ? "Flickr" : "Wikimedia Commons"}</a>.
              </figcaption>
            </figure>
          )}
        </header>

        {/* ─── BANDEAU "À VENIR" ─────────────────────────────────── */}
        {m.statut === "a-venir" && (
          <div
            style={{
              background: "linear-gradient(90deg, #fff8e1, #fff3cd)",
              border: "1.5px solid #f0d060",
              borderRadius: 12,
              padding: "16px 20px",
              marginBottom: 24,
              display: "flex",
              gap: 12,
              alignItems: "flex-start",
            }}
          >
            <span style={{ fontSize: 22, lineHeight: 1 }}>&#128338;</span>
            <div>
              <strong style={{ color: "#8a6d00", fontSize: 15 }}>
                Modèle à venir, sortie prévue {m.sortiePrevue ?? m.annee}
              </strong>
              <p
                style={{
                  margin: "4px 0 0",
                  fontSize: 13,
                  color: "#6b5500",
                  lineHeight: 1.45,
                }}
              >
                Les données techniques et le prix affiché sont des estimations
                basées sur les informations communiquées par le constructeur. Les
                spécifications définitives seront confirmées à l&apos;approche du
                lancement commercial.
              </p>
            </div>
          </div>
        )}

        {/* ─── BANDEAU "ARRÊTÉ" ──────────────────────────────────── */}
        {m.statut === "arrete" && (
          <div
            style={{
              background: "#f3f4f6",
              border: "1.5px solid #c7cbd1",
              borderRadius: 12,
              padding: "16px 20px",
              marginBottom: 24,
            }}
          >
            <strong style={{ color: "#1f2937", fontSize: 15 }}>
              Modèle arrêté : plus vendu neuf en France
            </strong>
            <p style={{ margin: "4px 0 0", fontSize: 13, color: "#374151", lineHeight: 1.45 }}>
              {`${m.marque} ne le propose plus à la commande.`}{" "}Le prix indiqué est le dernier prix catalogue, pas
              un prix d&apos;occasion. La fiche reste utile pour acheter d&apos;occasion : voir les points à vérifier
              juste en dessous et notre{" "}
              <Link href="/guides/voiture-electrique-occasion-guide/">guide de l&apos;occasion</Link>. Les modèles
              proposés en bas de page sont, eux, encore vendus neufs.
            </p>
          </div>
        )}

        {/* ─── ENCADRÉ VERDICT ──────────────────────────────────── */}
        <div className="encadre-verdict">
          <h2>Fiche en bref</h2>
          <div className="encadre-verdict-grid">
            <div className="encadre-verdict-item">
              <div className="encadre-verdict-val" style={m.statut === "arrete" ? { fontSize: "0.6em", color: "var(--muted)" } : undefined}>{euro(m.prixBase)}</div>
              <div className="encadre-verdict-lbl">{m.statut === "arrete" ? "Dernier prix neuf (pas un prix d'occasion)" : m.statut === "a-venir" ? "Prix estimé (pas encore en vente)" : "Prix neuf"}</div>
            </div>
            {m.prixOccasion && (
              <div className="encadre-verdict-item">
                <div className="encadre-verdict-val">
                  dès {euro(m.prixOccasion)}
                </div>
                <div className="encadre-verdict-lbl">Occasion</div>
              </div>
            )}
            <div className="encadre-verdict-item">
              <div className="encadre-verdict-val">{m.autonomieReelle} km</div>
              <div className="encadre-verdict-lbl">Autonomie réelle</div>
            </div>
            {!sansPermis && (
              <div className="encadre-verdict-item">
                <div className="encadre-verdict-val">≈ {Math.round(m.autonomieReelle * 0.7)} km</div>
                <div className="encadre-verdict-lbl">Sur autoroute à 130 km/h</div>
              </div>
            )}
            {m.statut !== "arrete" && m.chargeRapideKw > 0 && minutes10a80(m) !== null && (() => {
              // 600 km d'autoroute : départ plein (90 % utilisés), puis arrêts de 10 à 80 % (70 % de l'autonomie).
              const auto = m.autonomieReelle * 0.7;
              const arrets = (km: number) => Math.max(0, Math.ceil((km - auto * 0.9) / (auto * 0.7)));
              const a6 = arrets(600), a7 = arrets(700), a8 = arrets(800);
              return (
                <div className="encadre-verdict-item">
                  <div className="encadre-verdict-val">{`${a7} arrêt${a7 > 1 ? "s" : ""}`}</div>
                  <div className="encadre-verdict-lbl">{`pour 700 km d'autoroute (${a6} pour 600 km, ${a8} pour 800 km), d'environ ${minutes10a80(m)} min chacun`}</div>
                </div>
              );
            })()}
            <div className="encadre-verdict-item">
              <div className="encadre-verdict-val">{dc === "oui" ? `${dec(m.chargeRapideKw)} kW` : dc === "non" ? "Non" : "Non relevée"}</div>
              <div className="encadre-verdict-lbl">{dc === "oui" ? "Puissance max sur borne rapide" : dc === "non" ? "Recharge sur borne rapide" : "Puissance sur borne rapide"}</div>
            </div>
            <div className="encadre-verdict-item">
              <div className="encadre-verdict-val">{m.coffre} L</div>
              <div className="encadre-verdict-lbl">Coffre</div>
            </div>
            <div className="encadre-verdict-item">
              <div className="encadre-verdict-val">{noteSur10(m)}</div>
              <div className="encadre-verdict-lbl">Notre note (prix, autonomie, recharge, espace, équipement, conduite)</div>
            </div>
            <div className="encadre-verdict-item">
              <div className="encadre-verdict-val">
                {m.statut === "arrete"
                  ? <span style={{ color: "var(--muted)", fontSize: "0.8em" }}>Pas de prime pour l&apos;occasion</span>
                  : m.statut === "a-venir"
                    ? <span style={{ color: "var(--muted)", fontSize: "0.8em" }}>À confirmer à la sortie</span>
                  : m.aidesEligible
                    ? (primeMarque(m.slug, "autre") ? `dès ${eur(primeMarque(m.slug, "autre")!.montant)}` : "Oui")
                    : "Non"}
              </div>
              <div className="encadre-verdict-lbl">Prime à l&apos;achat (CEE)</div>
            </div>
          </div>
          <Lexique termes={["kWh", "kW", "CEE"]} />
          {m.aidesEligible && (!m.statut || m.statut === "dispo") && (
            <p className="lexique">
              Le montant de la prime dépend de vos revenus et du vendeur :{" "}
              <Link href={`/outils/simulateur-aides/?modele=${m.slug}`}>calculez le vôtre avec le simulateur d&apos;aides</Link>.
            </p>
          )}
        </div>

        {/* ─── CALCULATEUR DE FINANCEMENT ───────────────────────── */}
        {m.statut === "arrete" ? (
          /* Modèle arrêté : un financement calculé sur le dernier prix neuf n'a pas de sens. */
          <section className="encadre-verdict" style={{ marginBottom: 48 }}>
            <h2>À vérifier avant d&apos;acheter une {m.modele} d&apos;occasion</h2>
            <ol style={{ margin: "8px 0 0", paddingLeft: 22, lineHeight: 1.6, fontSize: 15, listStyle: "decimal", textAlign: "left", display: "grid", gap: 8 }}>
              <li>
                <strong>La batterie est-elle achetée ou louée ?</strong>{" "}Certains modèles ont été vendus batterie
                en location : le loyer mensuel s&apos;ajoute alors au prix. Demandez le contrat.
              </li>
              <li>
                <strong>Le certificat d&apos;état de la batterie</strong>{" "}(appelé SOH : le pourcentage de capacité
                qui reste). Au-dessus de 85 %, c&apos;est bon ; entre 75 et 85 %, l&apos;autonomie a un peu baissé et le
                prix doit en tenir compte ; sous 70 %, la batterie est usée. Sans ce papier, n&apos;achetez pas.
              </li>
              <li>
                <strong>La prise de charge rapide.</strong>{" "}
                {m.chargeRapideKw > 0
                  ? "Elle a parfois été vendue en option : regardez sous la trappe de charge qu'elle est bien là."
                  : "Ce modèle ne se recharge pas sur les bornes rapides : il se recharge à la maison ou sur borne lente."}
              </li>
              <li>
                <strong>L&apos;année, la batterie et le kilométrage.</strong>{" "}Les chiffres de cette fiche sont ceux
                de la dernière version : une voiture plus ancienne a souvent une batterie plus petite, donc moins
                d&apos;autonomie. Regardez aussi la garantie batterie restante (souvent 8 ans ou 160 000 km).
              </li>
            </ol>
            <p style={{ marginTop: 14 }}>
              <Link href="/guides/voiture-electrique-occasion-guide/#prix-occasion" className="btn-primary">
                Voir les prix d&apos;occasion et le guide complet
              </Link>
            </p>
          </section>
        ) : (
          <details className="repli-financement" style={{ marginBottom: 48 }}>
            <summary>{`Voir le coût du financement de la ${m.modele} (comptant, crédit, LOA, LLD)${m.statut === "a-venir" ? ", calculé sur le prix estimé" : ""}`}</summary>
            <FinancementVE modele={m.modele} prixBase={m.prixBase} />
          </details>
        )}

        {/* ─── CONTENU RÉDACTIONNEL ─────────────────────────────── */}
        <div className="prose">
          {/* §21 : bloc citable, construit sur les chiffres de la fiche. */}
          <p>{resumeModele(m)}</p>

          <h2>Présentation de la {m.modele}</h2>
          {m.description.split("\n\n").map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          <h2>Prix neuf et occasion</h2>
          <p>
            {m.statut === "arrete" ? (
              <>{`La ${m.modele} n'est plus vendue neuve`} ; son dernier prix catalogue était
                de <strong>{euro(m.prixBase)}</strong> (hors options).{" "}
                {m.prixOccasion ? null : (
                  <>Ce n&apos;est pas son prix d&apos;occasion : faute de cote officielle, comparez plusieurs annonces de même
                  année, même batterie et même kilométrage, et exigez le certificat de batterie (voir la liste
                  « À vérifier » plus haut). Notre{" "}
                  <Link href="/guides/voiture-electrique-occasion-guide/">guide de l&apos;occasion</Link>{" "}
                  donne des ordres de prix par modèle.</>
                )}</>
            ) : m.statut === "a-venir" ? (
              <>La {m.modele} n&apos;est pas encore en vente en France{m.sortiePrevue ? ` (sortie annoncée : ${m.sortiePrevue})` : ""}.
                Son prix est estimé à <strong>{euro(m.prixBase)}</strong> : le tarif définitif n&apos;est pas publié.</>
            ) : (
              <>La {m.modele} est disponible à partir de <strong>{euro(m.prixBase)}</strong>{" "}en
                neuf (tarif constructeur, hors options).</>
            )}
            {m.aidesEligible && m.statut !== "arrete" && (
              m.statut === "a-venir"
                ? <>{" "}Son droit à la prime coup de pouce CEE ne sera connu qu&apos;à la sortie, avec le prix et le score environnemental de la version vendue.</>
                : <>{" "}La prime coup de pouce CEE, dont le montant dépend de l&apos;offre retenue,
                vient en déduction.</>
            )}
            {m.prixOccasion && (
              <>{" "}Sur le marché de l&apos;occasion, les premiers exemplaires se trouvent à
                partir de <strong>{euro(m.prixOccasion)}</strong>{" "}(prix constaté en juin 2026,
                variable selon kilométrage et état).</>
            )}
          </p>

          <h2>Autonomie réelle vs WLTP</h2>
          <p>
            {m.marque} annonce une autonomie WLTP de <strong>{m.autonomieWLTP} km</strong>.
            En conditions réelles (cycle mixte ville + route, température modérée),
            comptez environ <strong>{m.autonomieReelle} km</strong>, soit environ{" "}
            {Math.round((m.autonomieReelle / m.autonomieWLTP) * 100)} % de
            l&apos;autonomie annoncée.{!sansPermis && ` Sur autoroute à 130 km/h, l'autonomie peut descendre à environ ${Math.round(m.autonomieReelle * 0.7)} km en raison de la résistance aérodynamique accrue.`}
          </p>
          <p>
            La batterie de <strong>{dec(m.batterieKwh)} kWh</strong>{" "}permet une consommation
            moyenne de <strong>{dec(m.conso)} kWh/100 km</strong>{" "}en cycle mixte.
          </p>

          <h2>Recharge : temps et coût</h2>
          <p>
            {dc === "oui" ? (
              <>La {m.modele} accepte la charge rapide DC jusqu&apos;à{" "}
              <strong>{dec(m.chargeRapideKw)} kW</strong>. Temps de charge rapide :{" "}
              <strong>{m.tempsChargeRapide}</strong>.</>
            ) : dc === "non" ? (
              <>La {m.modele} <strong>ne se recharge pas sur borne rapide</strong>.</>
            ) : (
              <>Puissance de la {m.modele} sur borne rapide : non relevée.</>
            )}{" "}En courant alternatif (borne domestique
            ou wallbox) : <strong>{m.tempsChargeAC}</strong>.
          </p>
          <p>
            Coût de recharge estimé pour 12 000 km par an (la base de tous les coûts de cette page), à domicile (0,20 €/kWh) :{" "}
            <strong>{euro(Math.round((12000 / 100) * m.conso * 0.2))}/an</strong>, soit
            environ {euro(Math.round(((12000 / 100) * m.conso * 0.2) / 12))}/mois.
            {dc === "non"
              ? `Sur borne publique lente (AC, ~${dec(PRIX_RECHARGE.publicAC)} €/kWh), ce coût monte à environ ${euro(Math.round((12000 / 100) * m.conso * PRIX_RECHARGE.publicAC))}/an.`
              : `Sur borne rapide publique (~0,45 €/kWh), ce coût monte à environ ${euro(Math.round((12000 / 100) * m.conso * 0.45))}/an.`}{" "}
            <Link href={`/outils/simulateur-cout-recharge/?modele=${m.slug}`}>
              Calculer le coût de recharge de la {m.modele} selon vos kilomètres
            </Link>.
          </p>

          <h3>Temps de recharge estimé : {m.modele}</h3>
          {/* Temps annoncés par le constructeur seulement : les temps « théoriques » (batterie ÷ puissance)
              contredisaient la fiche (Enyaq 7h30 contre 5h16, Spring 27, 28 et 30 min ; testeurs du 2026-12-12). */}
          <div className="table-wrap table-recharge">
            <table>
              <thead>
                <tr>
                  <th>Où</th>
                  <th>Temps annoncé par {m.marque}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>À la maison ou sur borne lente (courant alternatif, AC)</td>
                  <td><strong>{m.tempsChargeAC}</strong></td>
                </tr>
                <tr>
                  <td>{m.chargeRapideKw > 0 ? `Sur borne rapide (courant continu, DC, jusqu'à ${dec(m.chargeRapideKw)} kW)` : "Sur borne rapide (courant continu, DC)"}</td>
                  <td><strong>{dc === "oui" ? m.tempsChargeRapide : dc === "non" ? "Non compatible" : "Non relevé"}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 13, color: "var(--faint)", marginTop: 8 }}>
            Temps annoncés dans de bonnes conditions (batterie tiède). En hiver, ils peuvent augmenter de 20 à
            40 %. Sur une prise de maison ordinaire, sans borne, la recharge est bien plus lente : comptez une nuit ou plus.
          </p>

          <h2>Batterie et technologie</h2>
          <p>
            La {m.modele} embarque une batterie de <strong>{dec(m.batterieKwh)} kWh</strong>{" "}
            alimentant un moteur de <strong>{m.puissanceCh} ch ({dec(m.puissanceKw)} kW)</strong>.
            Le poids total du véhicule atteint {m.poids} kg pour une longueur de{" "}
            {(m.longueur / 1000).toFixed(2).replace('.', ',')} m. Le coffre offre{" "}
            <strong>{m.coffre} litres</strong>{" "}de volume de chargement.
          </p>

          <h2>Points forts</h2>
          <ul>
            {m.pointsForts.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>

          <h2>Points faibles</h2>
          <ul>
            {m.pointsFaibles.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>

          <h2>La {m.modele} au quotidien</h2>
          <p>
            Au quotidien, la {m.modele} offre une autonomie réelle de {m.autonomieReelle} km,
            ce qui couvre largement les besoins d&apos;un conducteur français moyen qui parcourt
            environ 37 km par jour. Avec sa batterie de {dec(m.batterieKwh)} kWh et sa consommation
            de {dec(m.conso)} kWh/100 km, la recharge à domicile prend{" "}
            {`${m.tempsChargeAC} selon ${m.marque}`}, idéalement programmée en heures creuses
            (entre 22h et 6h) pour bénéficier d&apos;un tarif réduit d&apos;environ 0,15 €/kWh.
          </p>
          <p>
            Le coffre de {m.coffre} litres {m.coffre >= 450 ? "est généreux et permet de partir en week-end ou en vacances sans compromis sur les bagages" : m.coffre >= 300 ? "offre un volume correct pour un usage quotidien et les courses hebdomadaires" : "reste compact et convient à un usage essentiellement urbain"}.
            Avec un poids de {m.poids} kg pour une longueur de {(m.longueur / 1000).toFixed(2).replace('.', ',')} m,
            {m.longueur <= 4100
              ? " ce gabarit compact facilite les manœuvres en ville et le stationnement"
              : m.longueur <= 4500
              ? " ce format polyvalent s'adapte aussi bien à la ville qu'à la route"
              : " ce véhicule offre un espace intérieur confortable pour les longs trajets familiaux"}.
          </p>
          <p>
            Sur le plan de l&apos;entretien, la {m.modele}{" "}bénéficie de la simplicité mécanique
            des véhicules électriques : pas de vidange, pas de courroie de distribution, pas
            d&apos;embrayage. Les principaux postes d&apos;entretien se limitent aux pneumatiques
            (à vérifier tous les 15 000 km), au liquide de frein (tous les 2 ans) et aux
            filtres d&apos;habitacle. Le freinage régénératif réduit l&apos;usure des plaquettes
            de frein de 50 à 70 % par rapport à un véhicule thermique, ce qui diminue le budget
            entretien annuel à environ 200-300 € contre 600-900 € pour un modèle essence
            équivalent.
          </p>

          <h2>Performances et conduite</h2>
          <p>
            Avec {m.puissanceCh} ch ({dec(m.puissanceKw)} kW) disponibles instantanément grâce
            au couple immédiat du moteur électrique, la {m.modele}{" "}
            {m.puissanceCh >= 300
              ? "offre des performances sportives impressionnantes avec des accélérations foudroyantes"
              : m.puissanceCh >= 200
              ? "propose des reprises vives et un agrément de conduite supérieur à la plupart des thermiques équivalentes"
              : m.puissanceCh >= 130
              ? "assure des accélérations franches et suffisantes pour s'insérer sur autoroute en toute sérénité"
              : "délivre une puissance adaptée à un usage urbain et périurbain confortable"}.
            Le silence de fonctionnement et l&apos;absence de vibrations contribuent au confort
            général{sansPermis ? "" : ", notamment sur les longs trajets"}.
          </p>
          <p>
            Le freinage régénératif, réglable sur la plupart des modèles, permet de récupérer
            de l&apos;énergie au freinage et à la décélération. En mode « one pedal driving »,
            le conducteur peut gérer jusqu&apos;à 90 % de ses freinages sans toucher la pédale
            de frein, ce qui réduit la fatigue en conduite urbaine et améliore l&apos;efficience
            globale. En conditions réelles, le freinage régénératif peut récupérer entre 10 et
            20 % d&apos;autonomie supplémentaire selon le profil du parcours.
          </p>

          {dc === "non" ? (
            /* Pas de charge rapide : ni arrêts d'autoroute ni trajet type ; une voiturette n'a pas de rubrique longs trajets. */
            !sansPermis && (
              <>
                <h2>Sur la route des vacances</h2>
                <p>
                  La {m.modele} ne se recharge pas sur borne rapide : sur un long trajet, chaque recharge se
                  fait sur borne lente (AC), soit {m.tempsChargeAC}. Elle convient aux trajets du quotidien
                  plus qu&apos;aux longues distances.
                </p>
              </>
            )
          ) : (
            <>
          <h2>Sur la route des vacances</h2>
          <p>
            Pour les longs trajets, la {m.modele} accepte la charge rapide DC jusqu&apos;à{" "}
            {dec(m.chargeRapideKw)} kW.{" "}
            {m.chargeRapideKw >= 200
              ? "Cette puissance de charge élevée permet de récupérer environ 200 km d'autonomie en 15 minutes sur une borne compatible, rendant les arrêts autoroutiers à peine plus longs qu'un plein d'essence."
              : m.chargeRapideKw >= 130
              ? "Cette puissance permet de récupérer environ 100 km d'autonomie en 15-20 minutes, ce qui reste très acceptable pour les pauses autoroutières."
              : "La puissance de charge, bien que modérée, reste suffisante pour les trajets occasionnels avec des pauses de 30 à 45 minutes."}
          </p>
          <p>
            Pour un trajet type Paris-Lyon (465 km), comptez{" "}
            {m.autonomieReelle >= 450
              ? "un seul arrêt recharge d'environ 20-25 minutes"
              : m.autonomieReelle >= 350
              ? "un à deux arrêts recharge pour un total d'environ 30-45 minutes"
              : m.autonomieReelle >= 250
              ? "deux arrêts recharge pour un total d'environ 45 minutes à 1 heure"
              : "deux à trois arrêts recharge pour un total d'environ 1h à 1h30"}.
            Planifiez vos arrêts avec A Better Route Planner (ABRP) ou Chargemap pour optimiser
            votre itinéraire et les temps de charge. Le réseau français compte plus de 150 000
            points de charge publics, dont plus de 12 000 bornes rapides sur autoroute.
          </p>
            </>
          )}

          <h2>Valeur résiduelle et revente</h2>
          <p>
            {m.prixOccasion ? (
              <>
                Sur le marché de l&apos;occasion, la {m.modele} se négocie à partir de{" "}
                <strong>{euro(m.prixOccasion)}</strong>, ce qui représente une décote
                d&apos;environ {Math.round((1 - m.prixOccasion / m.prixBase) * 100)} % par
                rapport au prix neuf. Les véhicules électriques bénéficient d&apos;une décote
                qui se stabilise après les 2-3 premières années, grâce à la durabilité des
                batteries modernes garanties 8 ans ou 160 000 km. L&apos;état de santé (SOH) de
                la batterie est le critère déterminant pour la valeur de revente : un SOH
                supérieur à 90 % après 3 ans est excellent.
              </>
            ) : (
              aUnMarcheOccasion(m) ? (
                <>
                  {`La ${m.modele} est sur le marché depuis ${m.annee} : on en trouve d'occasion, mais nous ne publions pas de cote, faute de source officielle.`}{" "}
                  Le prix dépend surtout de l&apos;année, du kilométrage et de l&apos;état de santé de la
                  batterie (SOH, en % de sa capacité neuve) : au-dessus de 85 %, elle est en bon état.
                  Les points à vérifier sont dans notre{" "}
                  <Link href="/guides/voiture-electrique-occasion-guide/">guide de l&apos;occasion</Link>.
                </>
              ) : (
                <>
                  {`La ${m.modele} est encore récente : ses exemplaires d'occasion sont rares et sa cote n'est pas établie.`}{" "}
                  Les voitures électriques récentes conservent généralement bien leur valeur
                  grâce à la durabilité des batteries, garanties 8 ans ou 160 000 km par la plupart
                  des constructeurs.
                </>
              )
            )}
          </p>

          <h2>Aides à l&apos;achat</h2>
          <p>
            {m.statut === "arrete" ? (
              <>
                La {m.modele}{" "}n&apos;est plus vendue neuve : achetée d&apos;occasion, elle n&apos;ouvre droit à
                aucune prime à l&apos;achat, la <strong>prime coup de pouce CEE</strong> ne visant que les voitures neuves.
                La prime à la conversion, elle, a été supprimée le {PRIME_CONVERSION.supprimeeLe}.
              </>
            ) : m.statut === "a-venir" ? (
              <>
                La {m.modele} n&apos;est pas encore en vente : son droit à la <strong>prime coup de pouce CEE</strong>{" "}
                ne sera connu qu&apos;à la sortie, avec le prix et le score environnemental de la version vendue.
              </>
            ) : m.aidesEligible ? (
              <>
                La {m.modele} ouvre droit à la <strong>prime coup de pouce CEE</strong>, qui
                remplace le bonus écologique depuis le {COUP_DE_POUCE.depuis}, si la version
                choisie figure sur la liste du score environnemental. Son montant dépend de
                l&apos;offre de l&apos;entreprise qui la verse. Si elle figure sur la liste du leasing
                social 2026, elle peut aussi être louée {eur(LEASING_SOCIAL.loyerMaxMois)} par mois au plus,
                sous conditions de revenus. La prime à la conversion, elle, a été supprimée
                le {PRIME_CONVERSION.supprimeeLe}.
              </>
            ) : (
              <>
                La {m.modele} n&apos;ouvre pas droit à la <strong>prime coup de pouce CEE</strong>{" "}
                (qui remplace le bonus écologique), en raison de son score environnemental
                ou de son prix{m.origine === "Chine" && " (véhicule fabriqué en Chine)"}. La prime
                à la conversion, elle, a été supprimée le {PRIME_CONVERSION.supprimeeLe}.
              </>
            )}
          </p>
          <p>
            Pour estimer vos aides personnalisées, utilisez notre{" "}
            <Link href="/outils/simulateur-aides/">simulateur d&apos;aides</Link>.
          </p>

          <h2>Coût de possession (TCO)</h2>
          <p>
            Le coût total de possession (TCO) de la {m.modele} sur 4 ans / 48 000 km
            inclut : achat (prime CEE déduite, le cas échéant), recharge, assurance (~650 €/an) et entretien
            (~250 €/an). Utilisez le calculateur de financement ci-dessus pour obtenir
            une estimation personnalisée selon votre mode de financement (comptant, crédit,
            LOA ou LLD).
          </p>
          <p>
            Pour comparer avec un véhicule thermique équivalent, consultez notre{" "}
            <Link href="/outils/comparateur-elec-thermique/">
              comparateur électrique vs thermique
            </Link>
            .
          </p>
        </div>

        {/* ─── TABLEAU TECHNIQUE ────────────────────────────────── */}
        <section style={{ marginTop: 48 }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: 24,
              marginBottom: 16,
            }}
          >
            Fiche technique complète
          </h2>
          <div className="table-wrap">
            <table>
              <tbody>
                <tr><td>Modèle</td><td><strong>{m.modele}</strong></td></tr>
                <tr><td>Marque</td><td>{getMarqueBySlug(m.marqueSlug) ? <Link href={`/marques/${m.marqueSlug}/`}>{m.marque}</Link> : m.marque}</td></tr>
                <tr><td>Année</td><td>{m.annee}</td></tr>
                <tr><td>Segment</td><td>{m.segment}</td></tr>
                <tr><td>Origine</td><td>{ORIGINE_LIBELLE[m.origine]}</td></tr>
                <tr><td>{libellePrix(m)}</td><td><strong>{euro(m.prixBase)}</strong></td></tr>
                {m.prixOccasion && <tr><td>Prix occasion (dès)</td><td>{euro(m.prixOccasion)}</td></tr>}
                <tr><td>Autonomie WLTP</td><td>{m.autonomieWLTP} km</td></tr>
                <tr><td>Autonomie réelle</td><td><strong>{m.autonomieReelle} km</strong></td></tr>
                <tr><td>Batterie</td><td>{dec(m.batterieKwh)} kWh</td></tr>
                <tr><td>Consommation</td><td>{dec(m.conso)} kWh/100 km</td></tr>
                <tr><td>Puissance</td><td>{m.puissanceCh} ch ({dec(m.puissanceKw)} kW)</td></tr>
                <tr><td>Charge sur borne rapide (DC)</td><td>{dc === "oui" ? `${dec(m.chargeRapideKw)} kW, ${m.tempsChargeRapide}` : dc === "non" ? "Non compatible" : "Non relevée"}</td></tr>
                <tr><td>Charge à la maison (AC)</td><td>{m.tempsChargeAC}</td></tr>
                <tr><td>Coffre</td><td>{m.coffre} litres</td></tr>
                <tr><td>Poids</td><td>{m.poids} kg</td></tr>
                <tr><td>Longueur</td><td>{(m.longueur / 1000).toFixed(2).replace('.', ',')} m</td></tr>
                <tr><td>Prime à l&apos;achat (coup de pouce CEE)</td><td>{m.statut === "arrete" ? "Non : plus vendue neuve (pas de prime pour l'occasion)" : m.statut === "a-venir" ? "À confirmer à la sortie" : m.aidesEligible ? "Oui (montant selon le vendeur)" : "Non"}</td></tr>
                <tr><td>Note</td><td><strong>{noteSur10(m)}</strong></td></tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* ─── ALTERNATIVES ─────────────────────────────────────── */}
        {alternatives.length > 0 && (
          <section style={{ marginTop: 48 }}>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: 24,
                marginBottom: 16,
              }}
            >
              Alternatives à la {m.modele}
            </h2>
            <p
              style={{
                fontSize: 15,
                color: "var(--muted)",
                marginBottom: 20,
              }}
            >
              Modèles du même segment, classés par proximité de prix.
            </p>
            <div className="grid-modeles">
              {alternatives.map((alt) => (
                <CarteModele key={alt.slug} modele={alt} />
              ))}
            </div>
          </section>
        )}

        {/* ─── CTA MONÉTISATION ─────────────────────────────────── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",   // une colonne sur mobile
            gap: 16,
            marginTop: 48,
          }}
        >
          <Link href="/acheter/loa-leasing/" className="cta-bloc" style={{ margin: 0 }}>
            <h3>Financer cette {m.modele}</h3>
            <p>Comparez les offres LOA et LLD pour ce modèle</p>
          </Link>
          <Link
            href="/acheter/assurance/"
            className="cta-bloc"
            style={{ margin: 0 }}
          >
            <h3>Assurer cette {m.modele}</h3>
            <p>Obtenez un devis assurance auto pour votre électrique</p>
          </Link>
        </div>

        {/* ─── FAQ ──────────────────────────────────────────────── */}
        <section className="faq-section">
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: 24,
              marginBottom: 8,
            }}
          >
            Questions fréquentes : {m.modele}
          </h2>
          {faqs.map((f, i) => (
            <div key={i} className="faq-item">
              <h3 className="faq-question">{f.question}</h3>
              <p className="faq-answer">{f.answer}</p>
            </div>
          ))}
        </section>

        <AuteurBio />

        {/* ─── SOURCES ──────────────────────────────────────────── */}
        <div className="bloc-sources">
          <h3>Sources & liens officiels</h3>
          <ul>
            <li>
              <a
                href={m.source}
                target="_blank"
                rel="noopener noreferrer"
              >
                {/* Source = accueil de la marque quand la fiche modèle n'existe plus */}
                {/^https?:\/\/[^/]+(\/[a-z]{0,6})?\/?$/.test(m.source) ? `Site officiel ${m.marque}` : `Fiche officielle ${m.marque} : ${m.modele}`}
              </a>
            </li>
            <li>
              <a
                href="https://www.service-public.gouv.fr/particuliers/vosdroits/F39188"
                target="_blank"
                rel="noopener noreferrer"
              >
                Prime coup de pouce CEE : service-public.gouv.fr
              </a>
            </li>
            <li>
              <a
                href="https://www.avere-france.org"
                target="_blank"
                rel="noopener noreferrer"
              >
                Avere-France : données immatriculations VE
              </a>
            </li>
            {marque && (
              <li>
                <a
                  href={marque.siteOfficiel}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Site officiel {marque.nom}
                </a>
              </li>
            )}
          </ul>
        </div>
      </article>
    </>
  );
}
