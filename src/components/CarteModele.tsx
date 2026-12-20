import Link from "next/link";
import type { Modele } from "@/data/modeles";
import { dec } from "@/lib/format";

const euro = (n: number) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);

// Étiquettes en français lisible (« made in france », « rapport qualite prix » relevés par les testeurs).
const ETIQUETTES: Record<string, string> = {
  "made-in-france": "fabriquée en France",
  "made-in-europe": "fabriquée en Europe",
  "rapport-qualite-prix": "bon rapport qualité-prix",
  "800V": "recharge 800 V",
  "charge-AC-22kW": "charge 22 kW à la maison",
  "V2L": "prise 230 V sortante",
};

export default function CarteModele({ modele }: { modele: Modele }) {
  return (
    <Link href={`/modeles/${modele.slug}/`} className="carte-modele">
      {(modele.statut === "a-venir" || modele.statut === "arrete") && (
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            background: modele.statut === "arrete" ? "#5f6368" : "var(--warn, #d98a1f)",
            color: "#fff",
            fontSize: 11,
            fontWeight: 700,
            padding: "3px 8px",
            borderRadius: 6,
            letterSpacing: "0.03em",
            textTransform: "uppercase",
            zIndex: 1,
          }}
        >
          {modele.statut === "arrete" ? "N'est plus vendue neuve" : "À venir"}
        </div>
      )}
      {modele.photo ? (
        <img
          className="carte-modele-photo"
          src={modele.photo.fichier}
          alt={modele.photo.alt}
          width={modele.photo.largeur}
          height={modele.photo.hauteur}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="carte-modele-photo" aria-hidden="true" />
      )}
      <div className="carte-modele-badge" title="Notre note sur 10">{dec(modele.note, 1)}/10</div>
      <div className="carte-modele-marque">{modele.marque}</div>
      <h3 className="carte-modele-nom">{modele.modele}</h3>
      <div className="carte-modele-stats">
        <div>
          <span className="carte-modele-val">{modele.statut === "arrete" ? "Occasion" : euro(modele.prixBase)}</span>
          <span className="carte-modele-lbl">{modele.statut === "arrete" ? `dernier prix neuf ${euro(modele.prixBase)}` : modele.statut === "a-venir" ? "prix estimé, pas encore en vente" : "à partir de"}</span>
        </div>
        <div>
          <span className="carte-modele-val">{modele.autonomieReelle} km</span>
          <span className="carte-modele-lbl">autonomie réelle</span>
        </div>
        <div>
          <span className="carte-modele-val">{modele.coffre} L</span>
          <span className="carte-modele-lbl">coffre</span>
        </div>
      </div>
      <div className="carte-modele-stats" style={{ marginTop: 8 }}>
        {modele.chargeRapideKw > 0 ? (
          <>
            <div>
              <span className="carte-modele-val">{dec(modele.chargeRapideKw)} kW</span>
              <span className="carte-modele-lbl">{/option/.test(modele.tempsChargeRapide) ? "borne rapide (en option)" : "puissance borne rapide"}</span>
            </div>
            <div>
              {/* Temps annoncé par la marque, avec sa propre plage (pas d'estimation ramenée à 10→80 %). */}
              <span className="carte-modele-val">{modele.tempsChargeRapide.split("(")[0].trim()}</span>
              <span className="carte-modele-lbl">{(() => {
                const plage = modele.tempsChargeRapide.match(/\((\d+)\s*-\s*(\d+)/);
                return plage ? `borne rapide, ${plage[1]}→${plage[2]} %` : "borne rapide";
              })()}</span>
            </div>
          </>
        ) : (
          <div style={{ gridColumn: "span 2" }}>
            <span className="carte-modele-val">Non</span>
            <span className="carte-modele-lbl">pas de recharge sur borne rapide</span>
          </div>
        )}
        <div>
          <span className="carte-modele-val">{modele.tempsChargeAC.split("(")[0].trim()}</span>
          <span className="carte-modele-lbl">{(() => {
            const kw = modele.tempsChargeAC.match(/sur ([\d,]+) ?kW/);
            return kw ? `charge maison (borne ${kw[1]} kW)` : "charge maison";
          })()}</span>
        </div>
      </div>
      {modele.tags.length > 0 && (
        <div className="carte-modele-tags">
          {modele.tags
            .filter((t) => (t !== "pas-cher" || modele.prixBase <= 25000) && (t !== "grande-autonomie" || modele.autonomieReelle >= 400))
            .slice(0, 3)
            .map((t) => (
              <span key={t} className="carte-modele-tag">
                {ETIQUETTES[t] ?? t.replace(/-/g, " ")}
              </span>
            ))}
        </div>
      )}
    </Link>
  );
}
