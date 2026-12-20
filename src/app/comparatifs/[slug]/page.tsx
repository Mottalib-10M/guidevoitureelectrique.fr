import { Fragment } from "react";
import { fit, TITLE_RANGE, DESC_RANGE } from "@/lib/snippet";
import { resumeComparatif, plusRapideACharger, verdictsDuel } from "@/lib/resume-citable";
import { texteDuel } from "@/lib/texte-duel";
import { chiffresHorsFiche } from "@/lib/controle-duel";
import { primeMarque, eur } from "@/data/aides-2026";
import Lexique from "@/components/Lexique";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { comparatifs, getComparatifBySlug } from "@/data/comparatifs";
import { getModeleBySlug, ORIGINE_LIBELLE, minutes10a80, chargeRapide as dcCompat, estSansPermis, kwRapide, type Modele, suffixePrix, noteSur10, casePrime, primeAujourdhui } from "@/data/modeles";
import { faqJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import Breadcrumb from "@/components/Breadcrumb";
import FinancementVE from "@/components/FinancementVE";
import AuteurBio from "@/components/AuteurBio";
import { dec } from "@/lib/format";

export function generateStaticParams() {
  // Un chiffre de véhicule écrit en dur dans un texte de duel et absent des deux fiches arrête le build :
  // utiliser un jeton ({prix:slug}…), citer la source dans la phrase « (site, relevé du 20 décembre 2026) », ou retirer le chiffre.
  const hors = comparatifs.flatMap((c) => chiffresHorsFiche(c.contenu, getModeleBySlug(c.modele1Slug)!, getModeleBySlug(c.modele2Slug)!).map((x) => `${c.slug} : ${x.valeur} ${x.unite} dans « ${x.phrase.slice(0, 120)} »`));
  if (hors.length) throw new Error(`Texte de duel : ${hors.length} chiffre(s) hors fiche (npx tsx scripts/check-duels.ts)\n${hors.join("\n")}`);
  return comparatifs.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

const dateFr = (iso: string) => new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const euro = (n: number) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getComparatifBySlug(slug);
  if (!c) return {};

  return buildMetadata({
    title: fit(c.titre, [
      " : comparatif 2026 prix, autonomie, recharge",
      " : comparatif 2026 prix et autonomie",
      " : comparatif prix et autonomie 2026",
      " : lequel choisir en 2026 ?",
      " : comparatif 2026",
      " en 2026 : lequel choisir ?",
      " en 2026",
      "",
    ], TITLE_RANGE, "titre"),
    description: fit(c.metaDescription, [
      "",
      " Prix, autonomie réelle, recharge et coût d'usage comparés.",
      " Prix, autonomie, recharge et coût d'usage comparés.",
      " Prix, autonomie et recharge comparés.",
      " Prix et autonomie comparés.",
      " Notre verdict chiffré et détaillé.",
      " Avec notre verdict chiffré.",
      " Notre verdict détaillé.",
      " Avec notre verdict.",
      " Notre verdict.",
      " Verdict.",
    ], DESC_RANGE, "description"),
    path: `/comparatifs/${c.slug}/`,
  });
}

function getFaqs(
  m1: NonNullable<ReturnType<typeof getModeleBySlug>>,
  m2: NonNullable<ReturnType<typeof getModeleBySlug>>
) {
  const moinsCher = m1.prixBase <= m2.prixBase ? m1 : m2;
  const plusAutonome =
    m1.autonomieReelle >= m2.autonomieReelle ? m1 : m2;
  const chargeRapide = plusRapideACharger(m1, m2);
  const plusGrandCoffre = m1.coffre >= m2.coffre ? m1 : m2;

  return [
    {
      question: `Quelle est la moins chère entre la ${m1.modele} et la ${m2.modele} ?`,
      answer: `La ${moinsCher.modele} est la moins chère à ${euro(moinsCher.prixBase)}, contre ${euro(moinsCher === m1 ? m2.prixBase : m1.prixBase)} pour la ${moinsCher === m1 ? m2.modele : m1.modele}, soit un écart de ${euro(Math.abs(m1.prixBase - m2.prixBase))}. ${primeAujourdhui(m1) && primeAujourdhui(m2) ? "Les deux modèles ouvrent droit à la prime coup de pouce CEE, qui a remplacé le bonus écologique ; son montant dépend de l'offre de l'entreprise qui la verse et de vos revenus." : primeAujourdhui(m1) || primeAujourdhui(m2) ? `Seule la ${primeAujourdhui(m1) ? m1.modele : m2.modele} ouvre droit à la prime coup de pouce CEE, qui a remplacé le bonus écologique, ce qui peut réduire voire inverser l'écart selon le montant de l'offre obtenue.` : "Aucun des deux n'ouvre droit à la prime coup de pouce CEE, qui a remplacé le bonus écologique."} À l'achat, pensez aussi à la carte grise, gratuite pour un véhicule électrique dans la plupart des régions.`,
    },
    {
      question: `Laquelle à la meilleure autonomie : ${m1.modele} ou ${m2.modele} ?`,
      answer: `La ${plusAutonome.modele} offre la meilleure autonomie réelle avec ${plusAutonome.autonomieReelle} km, contre ${plusAutonome === m1 ? m2.autonomieReelle : m1.autonomieReelle} km pour la ${plusAutonome === m1 ? m2.modele : m1.modele}, soit ${Math.abs(m1.autonomieReelle - m2.autonomieReelle)} km d'écart. Ces valeurs correspondent à un usage mixte ville et route : sur autoroute à 130 km/h, les deux perdent 20 à 30 %, et l'écart se resserre si la consommation à haute vitesse diffère peu. Comparez aussi la vitesse de charge, qui compte davantage sur un long trajet.`,
    },
    {
      question: `${m1.modele} ou ${m2.modele} : laquelle se recharge le plus vite ?`,
      answer: `${chargeRapide ? `La ${chargeRapide.modele} se recharge le plus vite sur borne rapide` : "Sur borne rapide, les deux se valent"} : ${m1.modele}, ${m1.tempsChargeRapide} (${dec(m1.chargeRapideKw)} kW au plus) ; ${m2.modele}, ${m2.tempsChargeRapide} (${dec(m2.chargeRapideKw)} kW au plus). Le temps compte plus que la puissance de pointe, que la voiture ne tient que quelques minutes. Sur un trajet de 600 km, cet écart se traduit surtout par la durée des pauses, pas par leur nombre, car les deux voitures repartent autour de 80 % de charge.`,
    },
    {
      question: `${m1.modele} ou ${m2.modele} : laquelle a le plus grand coffre ?`,
      answer: `La ${plusGrandCoffre.modele} dispose d'un coffre de ${plusGrandCoffre.coffre} litres, contre ${plusGrandCoffre === m1 ? m2.coffre : m1.coffre} litres pour la ${plusGrandCoffre === m1 ? m2.modele : m1.modele}, soit ${Math.abs(m1.coffre - m2.coffre)} litres d'écart. Rapporté à la longueur du véhicule (${m1.longueur} mm contre ${m2.longueur} mm), l'avantage n'est pas toujours là où on l'attend : une voiture plus courte peut mieux exploiter son volume grâce à un plancher plat.`,
    },
    {
      question: `${m1.modele} vs ${m2.modele} : laquelle choisir ?`,
      answer: `Le choix dépend de vos priorités. La ${moinsCher.modele} est plus abordable (${euro(moinsCher.prixBase)}), tandis que la ${plusAutonome.modele} offre une meilleure autonomie (${plusAutonome.autonomieReelle} km réels). Pour un usage urbain et périurbain, l'écart d'autonomie ne se ressent presque jamais et le prix décide ; pour des trajets autoroutiers réguliers, l'autonomie et la puissance de charge priment. Le comparatif détaillé ci-dessus reprend ces critères poste par poste.`,
    },
  ];
}

/** Une voiturette sans permis (45 km/h) ne va pas sur autoroute : pas d'autonomie à 130 km/h. */
const autoroute130 = (m: Modele) => (estSansPermis(m) ? "sans objet (45 km/h)" : `≈ ${Math.round(m.autonomieReelle * 0.7)} km`);

/** Arrêts de recharge rapide (10→80 %) pour 700 km d'autoroute, départ batterie pleine : même calcul que la fiche. */
function arrets700(m: Modele): string {
  const t = minutes10a80(m);
  if (estSansPermis(m)) return "sans objet";
  if (m.chargeRapideKw <= 0 || t === null) return dcCompat(m) === "non" ? "pas de charge rapide" : "non comparable";
  const auto = m.autonomieReelle * 0.7;
  const n = Math.max(0, Math.ceil((700 - auto * 0.9) / (auto * 0.7)));
  return `${n} de ≈ ${t} min`;
}

export default async function PageComparatif({ params }: Props) {
  const { slug } = await params;
  const c = getComparatifBySlug(slug);
  if (!c) notFound();

  const m1 = getModeleBySlug(c.modele1Slug);
  const m2 = getModeleBySlug(c.modele2Slug);
  if (!m1 || !m2) notFound();

  const faqs = getFaqs(m1, m2);

  const specs: { label: string; v1: string; v2: string }[] = [
    { label: "Prix neuf", v1: `${euro(m1.prixBase)}${suffixePrix(m1)}`, v2: `${euro(m2.prixBase)}${suffixePrix(m2)}` },{
      label: "Autonomie annoncée (WLTP)",
      v1: `${m1.autonomieWLTP} km`,
      v2: `${m2.autonomieWLTP} km`,
    },
    {
      label: "Autonomie réelle",
      v1: `${m1.autonomieReelle} km`,
      v2: `${m2.autonomieReelle} km`,
    },
    {
      label: "Sur autoroute à 130 km/h",
      v1: autoroute130(m1),
      v2: autoroute130(m2),
    },
    {
      label: "Arrêts pour 700 km d'autoroute",
      v1: arrets700(m1),
      v2: arrets700(m2),
    },
    {
      label: "Batterie (énergie stockée)",
      v1: `${dec(m1.batterieKwh)} kWh`,
      v2: `${dec(m2.batterieKwh)} kWh`,
    },
    {
      label: "Consommation",
      v1: `${dec(m1.conso)} kWh/100 km`,
      v2: `${dec(m2.conso)} kWh/100 km`,
    },
    {
      label: "Puissance max sur borne rapide",
      v1: kwRapide(m1),
      v2: kwRapide(m2),
    },
    {
      label: "Temps sur borne rapide",
      v1: m1.tempsChargeRapide,
      v2: m2.tempsChargeRapide,
    },
    {
      label: "Même plage 10→80 %",
      v1: minutes10a80(m1) !== null ? `≈ ${minutes10a80(m1)} min` : "non comparable",
      v2: minutes10a80(m2) !== null ? `≈ ${minutes10a80(m2)} min` : "non comparable",
    },
    {
      label: "Charge à la maison (AC)",
      v1: m1.tempsChargeAC,
      v2: m2.tempsChargeAC,
    },
    {
      label: "Puissance",
      v1: `${m1.puissanceCh} ch (${dec(m1.puissanceKw)} kW)`,
      v2: `${m2.puissanceCh} ch (${dec(m2.puissanceKw)} kW)`,
    },
    { label: "Coffre", v1: `${m1.coffre} L`, v2: `${m2.coffre} L` },
    { label: "Poids", v1: `${m1.poids} kg`, v2: `${m2.poids} kg` },
    {
      label: "Longueur",
      v1: `${(m1.longueur / 1000).toFixed(2).replace('.', ',')} m`,
      v2: `${(m2.longueur / 1000).toFixed(2).replace('.', ',')} m`,
    },
    { label: "Segment", v1: m1.segment, v2: m2.segment },
    { label: "Origine", v1: ORIGINE_LIBELLE[m1.origine], v2: ORIGINE_LIBELLE[m2.origine] },
    {      label: "Prime à l'achat (coup de pouce CEE)",
      v1: casePrime(m1, "Oui (montant selon le vendeur)"),
      v2: casePrime(m2, "Oui (montant selon le vendeur)"),
    },
    { label: "Note", v1: noteSur10(m1), v2: noteSur10(m2) },
  ];

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd(faqs)),
        }}
      />

      <Breadcrumb
        items={[
          { name: "Comparatifs", href: "/comparatifs/" },
          { name: c.titre, href: `/comparatifs/${c.slug}/` },
        ]}
      />

      <article className="section" style={{ paddingTop: 24, paddingBottom: 64 }}>
        {/* ─── EN-TÊTE ─────────────────────────────────────────── */}
        <header className="entete-duel" style={{ marginBottom: 32 }}>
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
            Comparatif
          </p>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "clamp(26px, 3.5vw, 40px)",
              letterSpacing: "-0.02em",
              marginBottom: 8,
            }}
          >
            {c.h1}
          </h1>
          <p
            style={{
              fontSize: 16,
              color: "var(--muted)",
              maxWidth: 700,
              lineHeight: 1.5,
            }}
          >
            {m1.modele} ({euro(m1.prixBase)}, {m1.autonomieReelle} km réels) vs{" "}
            {m2.modele} ({euro(m2.prixBase)}, {m2.autonomieReelle} km réels) :
            comparaison complète des prix, autonomie, recharge et coût de possession.
          </p>
          <div className="duel">
            {[m1, m2].map((m, i) => (
              <Fragment key={m.slug}>
                {i === 1 && <div className="duel-vs" aria-hidden="true">VS</div>}
                <figure className="duel-voiture">
                  {m.photo ? (
                    <img
                      src={m.photo.fichier}
                      width={m.photo.largeur}
                      height={m.photo.hauteur}
                      alt={m.photo.alt}
                      fetchPriority={i === 0 ? "high" : undefined}
                      decoding="async"
                    />
                  ) : (
                    <div className="duel-sans-photo" aria-hidden="true" />
                  )}
                  <figcaption>
                    <Link href={`/modeles/${m.slug}/`} className="duel-nom">{m.modele}</Link>
                    <span className="duel-chiffres">
                      <span><b>{euro(m.prixBase)}</b>prix</span>
                      <span><b>{m.autonomieReelle} km</b>autonomie réelle</span>
                      <span><b>{kwRapide(m)}</b>charge rapide</span>
                    </span>
                    {m.photo && (
                      <span className="duel-credit">
                        Photo : {m.photo.auteur},{" "}
                        <a href={m.photo.licenceUrl} rel="license noopener">{m.photo.licence}</a>, via{" "}
                        <a href={m.photo.source} rel="noopener">{m.photo.source.includes("flickr.com") ? "Flickr" : "Wikimedia Commons"}</a>
                      </span>
                    )}
                  </figcaption>
                </figure>
              </Fragment>
            ))}
          </div>
        </header>

        {/* ─── VERSIONS COMPARÉES (hypothèses, avant le tableau) ───── */}
        <section className="versions-duel" aria-labelledby="versions-duel-titre" style={{ marginBottom: 32 }}>
          <h2 id="versions-duel-titre" style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 20, marginBottom: 8 }}>
            Versions comparées
          </h2>
          <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.5, marginBottom: 12, maxWidth: 760 }}>
            Tous les chiffres de cette page (tableau, verdict, financement, questions) viennent de ces deux versions, vendues neuves en France.
            Prix catalogue TTC hors options, avant toute prime. Une donnée que nous n&apos;avons pas relevée est dite « non relevée », jamais devinée.
          </p>
          <div className="versions-duel-grille">
            {[m1, m2].map((m) => {
              const prime = m.statut === "arrete" ? null : primeMarque(m.slug, "autre");
              return (
                <div key={m.slug} className="version-duel" data-version={m.slug}>
                  <h3 className="version-duel-nom">
                    {m.modele} {dec(m.batterieKwh)} kWh, {m.puissanceCh} ch
                  </h3>
                  <dl>
                  <div><dt>Version</dt><dd>{m.finition ?? "entrée de gamme (nom de finition non relevé)"}</dd></div>
                  <div><dt>Batterie</dt><dd>{dec(m.batterieKwh)} kWh (valeur annoncée par la marque, utile ou brute non précisée)</dd></div>
                  <div><dt>Prix catalogue TTC</dt><dd>{euro(m.prixBase)}{m.statut === "arrete" ? " (dernier prix, modèle arrêté)" : suffixePrix(m)}</dd></div>
                  <div><dt>Exemple après prime</dt><dd>{prime ? `${eur(m.prixBase - prime.montant)} avec la prime de ${eur(prime.montant)} ${prime.detail.replace("pour votre profil", "pour un ménage au-dessus des plafonds de revenus")}` : m.aidesEligible && m.statut !== "arrete" ? "montant de prime non publié par la marque" : "pas de prime coup de pouce CEE"}</dd></div>
                  <div><dt>Promotion</dt><dd>non relevée</dd></div>
                  <div><dt>Occasion</dt><dd>{m.prixOccasion ? `autour de ${euro(m.prixOccasion)}` : "cote non relevée"}</dd></div>
                  <div><dt>Disponibilité</dt><dd>{m.statut === "arrete" ? "plus vendue neuve" : m.statut === "a-venir" ? `à venir${m.sortiePrevue ? ` (${m.sortiePrevue})` : ""}` : "en vente neuve en France"}, modèle lancé en {m.annee}</dd></div>
                  <div><dt>Relevé</dt><dd>
                    {dateFr(m.dateMAJ)},{" "}
                    <a href={m.source} target="_blank" rel="noopener noreferrer">site de {m.marque}</a>
                  </dd></div>
                  </dl>
                  {m.statut !== "arrete" && (
                    <p className="version-duel-suite">
                      Même version, mêmes chiffres :{" "}
                      <Link href={`/outils/financement/?modele=${m.slug}`}>financement</Link>,{" "}
                      <Link href={`/outils/simulateur-cout-recharge/?modele=${m.slug}`}>coût de recharge</Link>,{" "}
                      <Link href={`/outils/simulateur-aides/?modele=${m.slug}`}>aides</Link>.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ─── TABLEAU COMPARATIF ──────────────────────────────── */}
        <section style={{ marginBottom: 48 }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: 24,
              marginBottom: 16,
            }}
          >
            Tableau comparatif complet
          </h2>
          <div className="table-wrap table-duel">
            <table>
              <thead>
                <tr>
                  <th>Caractéristique</th>
                  <th>
                    <Link href={`/modeles/${m1.slug}/`}>{m1.modele}</Link>
                  </th>
                  <th>
                    <Link href={`/modeles/${m2.slug}/`}>{m2.modele}</Link>
                  </th>
                </tr>
              </thead>
              <tbody>
                {specs.map((s) => (
                  <tr key={s.label}>
                    <td>{s.label}</td>
                    <td data-modele={m1.modele}>
                      <strong>{s.v1}</strong>
                    </td>
                    <td data-modele={m2.modele}>
                      <strong>{s.v2}</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Lexique termes={["WLTP", "kWh", "kW", "DC", "AC", "CEE"]} />
        </section>

        {/* ─── ENCADRÉ VERDICT ────────────────────────────────── */}
        <div className="encadre-verdict" style={{ marginBottom: 48 }}>
          <h2>Verdict rapide</h2>
          <div className="encadre-verdict-grid">
            {verdictsDuel(m1, m2).map((v) => (
              <div key={v.lbl} className="encadre-verdict-item">
                <div className="encadre-verdict-val">{v.val}</div>
                <div className="encadre-verdict-lbl">{v.lbl}</div>
                <div className="encadre-verdict-lbl" style={{ fontWeight: 500 }}>{v.detail}</div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 14, color: "var(--muted)", marginTop: 14, lineHeight: 1.5 }}>
            {m1.note === m2.note
              ? `Même note globale pour les deux : ${noteSur10(m1)}.`
              : `Meilleure note globale : ${(m1.note > m2.note ? m1 : m2).modele} (${noteSur10(m1.note > m2.note ? m1 : m2)} contre ${noteSur10(m1.note > m2.note ? m2 : m1)}).`}{" "}
            {`La note pèse aussi l'habitabilité, l'équipement et l'agrément de conduite, que les quatre chiffres ci-dessus ne mesurent pas : elle peut donc préférer la voiture qui en gagne moins.`}
          </p>
        </div>

        {/* ─── CALCULATEURS DE FINANCEMENT ─────────────────────── */}
        {m1.statut !== "arrete" && (<details className="repli-financement" style={{ marginBottom: 48 }}><summary>{`Voir le coût du financement de la ${m1.modele}`}</summary>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: 24,
              marginBottom: 16,
            }}
          >
            Financement : {m1.modele}
          </h2>
          <FinancementVE modele={m1.modele} prixBase={m1.prixBase} />
        </details>)}

        {m2.statut !== "arrete" && (<details className="repli-financement" style={{ marginBottom: 48 }}><summary>{`Voir le coût du financement de la ${m2.modele}`}</summary>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: 24,
              marginBottom: 16,
            }}
          >
            Financement : {m2.modele}
          </h2>
          <FinancementVE modele={m2.modele} prixBase={m2.prixBase} />
        </details>)}

        {/* ─── CONTENU RÉDACTIONNEL ───────────────────────────── */}
        <div className="prose">
          {/* §21 : bloc citable, construit sur les chiffres des deux modèles. */}
          <p>{resumeComparatif(m1, m2)}</p>
          {texteDuel(c.contenu, m1, m2).split("\n\n").map((p, i) => {
            if (p.startsWith("## ")) {
              return (
                <h2 key={i}>{p.replace("## ", "")}</h2>
              );
            }
            // « **Choisissez … si** » s'affichait avec ses astérisques ; listes « - » : une ligne par élément.
            return (
              <p key={i} style={p.includes("\n- ") ? { whiteSpace: "pre-line" } : undefined}>
                {p.split(/\*\*(.+?)\*\*/g).map((t, j) => (j % 2 ? <strong key={j}>{t}</strong> : t))}
              </p>
            );
          })}
        </div>

        {/* ─── FAQ ────────────────────────────────────────────── */}
        <section className="faq-section">
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: 24,
              marginBottom: 8,
            }}
          >
            Questions fréquentes : {c.titre}
          </h2>
          {faqs.map((f, i) => (
            <div key={i} className="faq-item">
              <h3 className="faq-question">{f.question}</h3>
              <p className="faq-answer">{f.answer}</p>
            </div>
          ))}
        </section>

        <AuteurBio />

        {/* ─── LIENS VERS FICHES + SOURCES ────────────────────── */}
        <div className="bloc-sources">
          <h3>Fiches détaillées & sources</h3>
          <ul>
            <li>
              <Link href={`/modeles/${m1.slug}/`}>
                Fiche complète {m1.modele}
              </Link>
            </li>
            <li>
              <Link href={`/modeles/${m2.slug}/`}>
                Fiche complète {m2.modele}
              </Link>
            </li>
            <li>
              <a
                href={m1.source}
                target="_blank"
                rel="noopener noreferrer"
              >
                Site officiel {m1.marque}{/^https?:\/\/[^/]+(\/[a-z]{0,6})?\/?$/.test(m1.source) ? "" : ` : ${m1.modele}`}
              </a>
            </li>
            <li>
              <a
                href={m2.source}
                target="_blank"
                rel="noopener noreferrer"
              >
                Site officiel {m2.marque}{/^https?:\/\/[^/]+(\/[a-z]{0,6})?\/?$/.test(m2.source) ? "" : ` : ${m2.modele}`}
              </a>
            </li>
            <li>
              <a
                href="https://www.service-public.gouv.fr/particuliers/vosdroits/F39188"
                target="_blank"
                rel="noopener noreferrer"
              >
                Prime coup de pouce CEE : service-public.fr
              </a>
            </li>
          </ul>
          <p className="date-maj">
            Dernière mise à jour :{" "}
            {new Date().toLocaleDateString("fr-FR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
      </article>
    </>
  );
}
