"use client";

import { useState } from "react";
import Link from "next/link";
import { modeles, type Modele, kwRapide, suffixePrix, noteSur10, casePrime } from "@/data/modeles";
import { dec } from "@/lib/format";

const euro = (n: number) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);

const sorted = [...modeles].sort((a, b) =>
  `${a.marque} ${a.modele}`.localeCompare(`${b.marque} ${b.modele}`)
);

const specs: { label: string; render: (m: Modele) => string }[] = [
  { label: "Prix neuf", render: (m) => `${euro(m.prixBase)}${suffixePrix(m)}` },
  { label: "Autonomie réelle", render: (m) => `${m.autonomieReelle} km` },
  { label: "Autonomie WLTP", render: (m) => `${m.autonomieWLTP} km` },
  { label: "Batterie", render: (m) => `${dec(m.batterieKwh)} kWh` },
  { label: "Charge rapide max", render: (m) => kwRapide(m) },
  { label: "Temps charge rapide", render: (m) => m.tempsChargeRapide },
  { label: "Charge domicile", render: (m) => m.tempsChargeAC },
  { label: "Consommation", render: (m) => `${dec(m.conso)} kWh/100 km` },
  { label: "Coffre", render: (m) => `${m.coffre} L` },
  { label: "Poids", render: (m) => `${m.poids} kg` },
  { label: "Puissance", render: (m) => `${m.puissanceCh} ch (${dec(m.puissanceKw)} kW)` },
  { label: "Prime coup de pouce CEE", render: (m) => casePrime(m, "Éligible", "Non éligible") },
  { label: "Note", render: (m) => noteSur10(m) },
];

const selectStyle = {
  width: "100%",
  padding: "12px 16px",
  borderRadius: 12,
  border: "1.5px solid var(--line)",
  background: "var(--field)",
  color: "var(--ink)",
  fontSize: 14,
  fontWeight: 600,
  fontFamily: "inherit",
  cursor: "pointer",
} as const;

/** Liste du modèle : le nom choisi s'affiche en entier (bloc qui passe à la ligne), le vrai <select>, transparent,
 *  le recouvre (clavier, lecteur d'écran, liste native du téléphone) ; à 390 px le select coupait « Abarth 600e »
 *  (SelectField de la trame, 2026-11-30). */
function ChoixModele({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
  const choisi = sorted.find((m) => m.slug === value)?.modele ?? "Choisir…";
  return (
    <div style={{ ...selectStyle, position: "relative", padding: "12px 40px 12px 16px", minHeight: 48, display: "flex", alignItems: "center", lineHeight: 1.25, overflowWrap: "anywhere", backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%236b7280' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 7.5l5 5 5-5'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center", backgroundSize: "16px 16px" }}>
      <span aria-hidden="true">{choisi}</span>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}
        style={{ position: "absolute", inset: -1.5, width: "calc(100% + 3px)", height: "calc(100% + 3px)", opacity: 0, cursor: "pointer" }}>
        <option value="">Choisir…</option>
        {sorted.map((m) => (
          <option key={m.slug} value={m.slug}>
            {m.modele}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function ComparateurRapide() {
  const [slug1, setSlug1] = useState("");
  const [slug2, setSlug2] = useState("");

  const m1 = modeles.find((m) => m.slug === slug1) || null;
  const m2 = modeles.find((m) => m.slug === slug2) || null;

  return (
    <div
      style={{
        border: "1.5px solid var(--accent)",
        borderRadius: 18,
        padding: 28,
        background:
          "linear-gradient(135deg, rgba(0,192,116,0.04), rgba(0,192,116,0.01))",
        marginBottom: 48,
      }}
    >
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 800,
          fontSize: 22,
          marginBottom: 6,
        }}
      >
        Comparer deux modèles
      </h2>
      <p
        style={{
          fontSize: 14,
          color: "var(--muted)",
          marginBottom: 20,
        }}
      >
        Sélectionnez deux modèles pour voir le comparatif détaillé.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
          marginBottom: 24,
        }}
      >
        <div>
          <label
            htmlFor="comparateur-modele-1"
            style={{
              display: "block",
              fontSize: 12,
              fontWeight: 700,
              color: "var(--faint)",
              marginBottom: 6,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            Modèle 1
          </label>
          <ChoixModele id="comparateur-modele-1" value={slug1} onChange={setSlug1} />
        </div>
        <div>
          <label
            htmlFor="comparateur-modele-2"
            style={{
              display: "block",
              fontSize: 12,
              fontWeight: 700,
              color: "var(--faint)",
              marginBottom: 6,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            Modèle 2
          </label>
          <ChoixModele id="comparateur-modele-2" value={slug2} onChange={setSlug2} />
        </div>
      </div>

      <div data-resultat aria-live="polite">
      {m1 && m2 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Caractéristique</th>
                <th>
                  <Link
                    href={`/modeles/${m1.slug}/`}
                    style={{
                      color: "var(--accent-deep)",
                      textDecoration: "none",
                    }}
                  >
                    {m1.modele}
                  </Link>
                </th>
                <th>
                  <Link
                    href={`/modeles/${m2.slug}/`}
                    style={{
                      color: "var(--accent-deep)",
                      textDecoration: "none",
                    }}
                  >
                    {m2.modele}
                  </Link>
                </th>
              </tr>
            </thead>
            <tbody>
              {specs.map((spec) => (
                <tr key={spec.label}>
                  <td style={{ fontWeight: 600 }}>{spec.label}</td>
                  <td>{spec.render(m1)}</td>
                  <td>{spec.render(m2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {m1 && m2 && (
        <div style={{ marginTop: 16, textAlign: "center" }}>
          <Link href="/outils/comparateur-modeles/" className="btn-secondary">
            Comparateur avancé (3 modèles)
          </Link>
        </div>
      )}
      </div>
    </div>
  );
}
