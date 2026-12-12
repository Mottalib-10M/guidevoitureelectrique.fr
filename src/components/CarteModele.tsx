import Link from "next/link";
import { minutes10a80, type Modele } from "@/data/modeles";
import { dec } from "@/lib/format";

const euro = (n: number) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);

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
          {modele.statut === "arrete" ? "Arrêté" : "À venir"}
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
      <div className="carte-modele-badge">{modele.note}/10</div>
      <div className="carte-modele-marque">{modele.marque}</div>
      <h3 className="carte-modele-nom">{modele.modele}</h3>
      <div className="carte-modele-stats">
        <div>
          <span className="carte-modele-val">{euro(modele.prixBase)}</span>
          <span className="carte-modele-lbl">à partir de</span>
        </div>
        <div>
          <span className="carte-modele-val">{modele.autonomieReelle} km</span>
          <span className="carte-modele-lbl">autonomie réelle</span>
        </div>
        <div>
          <span className="carte-modele-val">{dec(modele.batterieKwh)} kWh</span>
          <span className="carte-modele-lbl">batterie</span>
        </div>
      </div>
      <div className="carte-modele-stats" style={{ marginTop: 8 }}>
        {modele.chargeRapideKw > 0 ? (
          <>
            <div>
              <span className="carte-modele-val">{dec(modele.chargeRapideKw)} kW</span>
              <span className="carte-modele-lbl">puissance borne rapide</span>
            </div>
            <div>
              <span className="carte-modele-val">
                {minutes10a80(modele) !== null ? `${minutes10a80(modele)} min` : modele.tempsChargeRapide.split("(")[0].trim()}
              </span>
              <span className="carte-modele-lbl">{minutes10a80(modele) !== null ? "borne rapide, 10→80 %" : "borne rapide"}</span>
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
          <span className="carte-modele-lbl">charge domicile</span>
        </div>
      </div>
      {modele.tags.length > 0 && (
        <div className="carte-modele-tags">
          {modele.tags
            .filter((t) => t !== "pas-cher" || modele.prixBase <= 25000)
            .slice(0, 3)
            .map((t) => (
              <span key={t} className="carte-modele-tag">
                {t.replace(/-/g, " ")}
              </span>
            ))}
        </div>
      )}
    </Link>
  );
}
