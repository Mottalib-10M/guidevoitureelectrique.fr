import { notFound } from "next/navigation";
import FaqSection from "@/components/FaqSection";
import Link from "next/link";
import type { Metadata } from "next";
import { categories, getCategorieBySlug } from "@/data/categories";
import { modeles, getModelesByTag, kwRapide, suffixePrix, noteSur10 } from "@/data/modeles";
import { buildMetadata } from "@/lib/seo";
import Breadcrumb from "@/components/Breadcrumb";
import CarteModele from "@/components/CarteModele";
import AuteurBio from "@/components/AuteurBio";
import { dec } from "@/lib/format";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategorieBySlug(slug);
  if (!cat) return {};
  return buildMetadata({
    title: cat.titreSeo ?? cat.titre,
    description: cat.metaDescription,
    path: `/categories/${cat.slug}/`,
  });
}

export default async function PageCategorie({ params }: Props) {
  const { slug } = await params;
  const cat = getCategorieBySlug(slug);
  if (!cat) notFound();

  const filteredModeles = cat.filtreCustom
    ? modeles.filter(cat.filtreCustom)
    : getModelesByTag(cat.tag);

  const renderContenu = (contenu: string) => {
    const blocks = contenu.split("\n\n");
    return blocks.map((block, i) => {
      const trimmed = block.trim();
      if (!trimmed) return null;
      if (trimmed.startsWith("<")) {
        return (
          <div
            key={i}
            dangerouslySetInnerHTML={{ __html: trimmed }}
          />
        );
      }
      return <p key={i}>{trimmed}</p>;
    });
  };

  return (
    <>
      <Breadcrumb
        items={[
          { name: "Catégories", href: `/categories/${cat.slug}/` },
          { name: cat.titre, href: `/categories/${cat.slug}/` },
        ]}
      />

      <article className="section" style={{ paddingTop: 24, paddingBottom: 64 }}>
        <header style={{ marginBottom: 32 }}>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "clamp(28px, 4vw, 38px)",
              letterSpacing: "-0.02em",
              marginBottom: 8,
            }}
          >
            {cat.h1}
          </h1>
          <p style={{ fontSize: 16, color: "var(--muted)", maxWidth: 640, lineHeight: 1.5 }}>
            {cat.description}
          </p>
        </header>

        {/* Modèles */}
        <div className="grid-modeles" style={{ marginBottom: 48 }}>
          {filteredModeles
            .sort((a, b) => a.prixBase - b.prixBase)
            .map((m) => (
              <CarteModele key={m.slug} modele={m} />
            ))}
        </div>

        {/* Tableau comparatif */}
        <p className="indice-defilement">Faites glisser le tableau vers la gauche pour voir toutes les colonnes ; le nom du modèle reste affiché.</p>
        <div className="table-wrap table-defile" style={{ marginBottom: 48 }}>
          <table>
            <thead>
              <tr>
                <th>Modèle</th>
                <th>Prix</th>
                <th>Autonomie réelle</th>
                <th>Batterie</th>
                <th>Charge rapide</th>
                <th>Prime CEE</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>
              {filteredModeles
                .sort((a, b) => a.prixBase - b.prixBase)
                .map((m) => {
                  const euro = (n: number) =>
                    new Intl.NumberFormat("fr-FR", {
                      style: "currency",
                      currency: "EUR",
                      maximumFractionDigits: 0,
                    }).format(n);
                  return (
                    <tr key={m.slug}>
                      <td>
                        <Link href={`/modeles/${m.slug}/`}>{m.modele}</Link>
                      </td>
                      <td>{euro(m.prixBase)}{suffixePrix(m)}</td>
                      <td>{m.autonomieReelle} km</td>
                      <td>{dec(m.batterieKwh)} kWh</td>
                      <td>{kwRapide(m)}</td>
                      <td>{m.aidesEligible ? "Oui" : "Non"}</td>
                      <td><strong>{noteSur10(m)}</strong></td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>

        {/* Sept places : seulement ce qui a été lu sur la page de la marque ; le reste est dit « non relevé ». */}
        {(cat.slug === "familiale" || cat.slug === "7-places") && (
          <section id="sept-places" style={{ marginBottom: 48, scrollMarginTop: 90 }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 24, marginBottom: 8 }}>
              Sept places : ce que disent les marques
            </h2>
            <p style={{ color: "var(--muted)", marginBottom: 16, maxWidth: 720, lineHeight: 1.5 }}>
              Places, prix de la version 7 places et coffre avec tous les sièges en place, tels que les affiche le site de chaque marque.
              Une case « non relevé » signifie que la marque ne publie pas le chiffre sur sa page ou que nous n&apos;avons pas pu la lire.
            </p>
            <p className="indice-defilement">Faites glisser le tableau vers la gauche pour voir toutes les colonnes ; le nom du modèle reste affiché.</p>
            <div className="table-wrap table-defile">
              <table>
                <thead>
                  <tr>
                    <th>Modèle</th>
                    <th>Places</th>
                    <th>Prix en 7 places</th>
                    <th>Coffre, 7 sièges en place</th>
                    <th>Vente neuve</th>
                    <th>Relevé</th>
                  </tr>
                </thead>
                <tbody>
                  {modeles
                    .filter((m) => m.septPlaces || m.tags.some((t) => t.startsWith("7-places")))
                    .sort((a, b) => a.prixBase - b.prixBase)
                    .map((m) => (
                      <tr key={m.slug}>
                        <td><Link href={`/modeles/${m.slug}/`}>{m.modele}</Link></td>
                        <td>{m.septPlaces?.offre ?? "non relevé"}</td>
                        <td>{m.septPlaces?.prix7Places ? `à partir de ${m.septPlaces.prix7Places.toLocaleString("fr-FR")} €` : "non relevé"}</td>
                        <td>{m.septPlaces?.coffre7Places ? `${m.septPlaces.coffre7Places} litres` : "non relevé"}</td>
                        <td>{m.statut === "arrete" ? "plus vendue neuve" : m.statut === "a-venir" ? "à venir" : "oui"}</td>
                        <td>
                          {m.septPlaces ? (
                            <a href={m.septPlaces.source} target="_blank" rel="noopener noreferrer">
                              site de {m.marque}, {new Date(m.septPlaces.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}
                            </a>
                          ) : "non relevé"}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Contenu rédactionnel */}
        <div className="prose">
          {renderContenu(cat.contenu)}
        </div>

        {/* CTA */}
        <div style={{ display: "flex", gap: 16, marginTop: 48, flexWrap: "wrap" }}>
          <Link href="/outils/financement/" className="btn-primary">
            Calculer mon financement
          </Link>
          <Link href="/outils/comparateur-modeles/" className="btn-secondary">
            Comparer les modèles
          </Link>
        </div>

        <AuteurBio />

        <div style={{ marginTop: 48, padding: "24px 28px", border: "1.5px solid var(--line)", borderRadius: 16, background: "var(--paper)" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 16, marginBottom: 12, color: "var(--ink)" }}>Sources et références</h3>
          <ul style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.8, margin: 0, paddingLeft: 18 }}>
            <li>Avere-France : Baromètre des immatriculations de véhicules électriques par segment</li>
            <li>AAA Data : Parts de marché par catégorie de véhicule en France, 2025-2026</li>
            <li>Service-Public.gouv.fr : prime coup de pouce CEE (F39188) et score environnemental</li>
            <li>Euro NCAP : Résultats de sécurité par modèle, protocole 2024-2025</li>
            <li>Données constructeurs : Fiches techniques officielles, prix catalogue et configurateurs</li>
          </ul>
        </div>
        <FaqSection items={cat.faq} titre={cat.faqTitre} />
      </article>
    </>
  );
}
