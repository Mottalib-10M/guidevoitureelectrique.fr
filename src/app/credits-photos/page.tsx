import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { buildMetadata } from "@/lib/seo";
import { modeles } from "@/data/modeles";

export const metadata = buildMetadata({
  title: "Voiture électrique : crédits des photos des fiches modèles",
  description:
    "Auteur, licence et source de chaque photo des fiches modèles : uniquement des photos de Wikimedia Commons sous licence libre qui autorise la reprise sur ce site",
  path: "/credits-photos/",
});

export default function CreditsPhotosPage() {
  const avecPhoto = modeles.filter((m) => m.photo).sort((a, b) => a.modele.localeCompare(b.modele, "fr"));
  return (
    <>
      <Breadcrumb items={[{ name: "Crédits photos", href: "/credits-photos/" }]} />
      <article className="section section-narrow" style={{ paddingTop: 24, paddingBottom: 80 }}>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: 32,
            letterSpacing: "-0.02em",
            marginBottom: 32,
          }}
        >
          Crédits photos des fiches modèles
        </h1>
        <div className="prose">
          <p>
            Les photos des fiches modèles viennent toutes de{" "}
            <a href="https://commons.wikimedia.org/" rel="noopener">Wikimedia Commons</a>, sous une
            licence libre qui permet leur reprise sur un site comme celui-ci (Creative Commons BY,
            BY-SA, CC0 ou domaine public). Elles sont seulement redimensionnées (et recadrées quand
            c&apos;est indiqué) ; chacune garde sa licence d&apos;origine. Aucune photo ne vient
            d&apos;un site de constructeur, de la presse ou d&apos;un concessionnaire. Une fiche
            sans photo libre de droits pour sa génération reste sans photo.
          </p>
          <p>
            {avecPhoto.length} fiches sur {`${modeles.length} ont une photo`}. Le crédit figure aussi sous
            chaque photo. Pour signaler une erreur d&apos;attribution, voir la{" "}
            <Link href="/methodologie/">méthodologie</Link>.
          </p>
          <div style={{ overflowX: "auto" }}>
            <table className="table-credits">
              <thead>
                <tr>
                  <th>Fiche</th>
                  <th>Auteur</th>
                  <th>Licence</th>
                  <th>Fichier source</th>
                </tr>
              </thead>
              <tbody>
                {avecPhoto.map((m) => (
                  <tr key={m.slug}>
                    <td><Link href={`/modeles/${m.slug}/`}>{m.modele}</Link></td>
                    <td>{m.photo!.auteur}</td>
                    <td>
                      <a href={m.photo!.licenceUrl} rel="license noopener">{m.photo!.licence}</a>
                      {m.photo!.recadree ? " (recadrée)" : ""}
                    </td>
                    <td><a href={m.photo!.source} rel="noopener">Page Commons</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </article>
    </>
  );
}
