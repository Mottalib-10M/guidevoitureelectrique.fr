"use client";

import { useState, useMemo, useEffect, type CSSProperties } from "react";
import { estSansPermis, type Modele } from "@/data/modeles";
import CarteModele from "@/components/CarteModele";
import { filtrerModeles, versionConfirmee, compterParStatut, FILTRES_VIDES, type Filtres, type PrixRange, type AutoRange, type Tri } from "@/lib/recherche-modeles";

/** Filtres gardés le temps de la session (retour depuis une fiche, rechargement) : rien de personnel, jamais dans l'adresse. */
export const CLE_SESSION = "gve-filtres-catalogue";

const TYPE_ICONS: Record<string, string> = {
  Citadine: "🚗",
  Compacte: "🚙",
  Berline: "🏎️",
  SUV: "🚜",
  Autres: "🔧",
};

const TYPES = ["Citadine", "Compacte", "Berline", "SUV", "Autres"] as const;

const PRIX_OPTIONS: { value: PrixRange; label: string }[] = [
  { value: "<20000", label: "< 20 000 €" },
  { value: "<25000", label: "< 25 000 €" },
  { value: "25000-35000", label: "25 000 à 35 000 €" },
  { value: "35000-50000", label: "35 000 à 50 000 €" },
  { value: ">50000", label: "> 50 000 €" },
];

const AUTO_OPTIONS: { value: AutoRange; label: string }[] = [
  { value: "200", label: "> 200 km" },
  { value: "300", label: "> 300 km" },
  { value: "400", label: "> 400 km" },
  { value: "500", label: "> 500 km" },
];

const TRI_OPTIONS: { value: Tri; label: string }[] = [
  { value: "prix-asc", label: "Prix croissant" },
  { value: "prix-desc", label: "Prix décroissant" },
  { value: "autonomie-desc", label: "Plus grande autonomie" },
  { value: "coffre-desc", label: "Plus grand coffre" },
  { value: "note-desc", label: "Meilleure note" },
];

/* ─── STYLES ──────────────────────────────────────────────────────── */

const chip = (active: boolean): CSSProperties => ({
  padding: "8px 18px",
  borderRadius: 999,
  border: active ? "1.5px solid var(--accent)" : "1.5px solid var(--line)",
  background: active ? "var(--accent)" : "var(--paper)",
  fontSize: 13,
  fontWeight: 600,
  fontFamily: "var(--font-body)",
  color: active ? "#fff" : "var(--muted)",
  cursor: "pointer",
  transition: "all 0.15s ease",
  lineHeight: 1.3,
  boxShadow: active ? "0 2px 8px rgba(0,192,116,0.25)" : "0 1px 3px rgba(0,0,0,0.04)",
});

const typeChip = (active: boolean): CSSProperties => ({
  ...chip(active),
  padding: "10px 20px",
  fontSize: 14,
  display: "flex",
  alignItems: "center",
  gap: 6,
});

const s = {
  wrapper: {
    marginBottom: 28,
  } as CSSProperties,
  bar: {
    borderRadius: 20,
    overflow: "hidden" as const,
    boxShadow: "0 2px 12px rgba(0,0,0,0.06), 0 0 0 1px var(--line)",
  } as CSSProperties,
  barTop: {
    padding: "20px 24px",
    background: "linear-gradient(135deg, rgba(0,192,116,0.06) 0%, rgba(0,192,116,0.02) 100%)",
    borderBottom: "1px solid var(--line)",
  } as CSSProperties,
  barBottom: {
    padding: "18px 24px",
    background: "var(--paper)",
    display: "flex",
    flexDirection: "column" as const,
    gap: 14,
  } as CSSProperties,
  searchWrap: {
    position: "relative" as const,
  } as CSSProperties,
  searchSvg: {
    position: "absolute" as const,
    left: 16,
    top: "50%",
    transform: "translateY(-50%)",
    pointerEvents: "none" as const,
    width: 18,
    height: 18,
    color: "var(--faint)",
  } as CSSProperties,
  search: {
    width: "100%",
    padding: "14px 18px 14px 46px",
    border: "2px solid var(--line)",
    borderRadius: 14,
    fontSize: 15,
    fontFamily: "var(--font-body)",
    fontWeight: 500,
    color: "var(--ink)",
    background: "var(--paper)",
    outline: "none",
    boxSizing: "border-box" as const,
    transition: "border-color 0.2s, box-shadow 0.2s",
  } as CSSProperties,
  filtersGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "14px 24px",
  } as CSSProperties,
  filterBlock: {
    display: "flex",
    flexDirection: "column" as const,
    gap: 8,
  } as CSSProperties,
  label: {
    fontSize: 11,
    fontWeight: 700,
    color: "var(--faint)",
    textTransform: "uppercase" as const,
    letterSpacing: "0.1em",
  } as CSSProperties,
  chips: {
    display: "flex",
    gap: 8,
    flexWrap: "wrap" as const,
  } as CSSProperties,
  selectRow: {
    display: "flex",
    gap: 24,
    alignItems: "flex-end",
    flexWrap: "wrap" as const,
    paddingTop: 4,
    borderTop: "1px solid var(--line)",
  } as CSSProperties,
  selectBlock: {
    display: "flex",
    flexDirection: "column" as const,
    gap: 6,
    flex: 1,
    minWidth: 150,
  } as CSSProperties,
  select: {
    padding: "10px 14px",
    border: "2px solid var(--line)",
    borderRadius: 12,
    fontSize: 14,
    fontWeight: 600,
    fontFamily: "var(--font-body)",
    color: "var(--ink)",
    background: "var(--paper)",
    cursor: "pointer",
    outline: "none",
    appearance: "auto" as const,
    transition: "border-color 0.15s",
  } as CSSProperties,
  statusBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "14px 0",
    flexWrap: "wrap" as const,
    gap: 8,
  } as CSSProperties,
  count: {
    fontSize: 14,
    fontWeight: 700,
    color: "var(--ink)",
  } as CSSProperties,
  countNum: {
    color: "var(--accent-deep)",
    fontFamily: "var(--font-display)",
    fontSize: 16,
  } as CSSProperties,
  reset: {
    padding: "8px 20px",
    borderRadius: 12,
    border: "1.5px solid var(--line)",
    background: "var(--paper)",
    fontSize: 13,
    fontWeight: 600,
    fontFamily: "var(--font-body)",
    color: "var(--muted)",
    cursor: "pointer",
    transition: "all 0.15s ease",
    display: "flex",
    alignItems: "center",
    gap: 6,
  } as CSSProperties,
  empty: {
    textAlign: "center" as const,
    padding: "64px 24px",
    fontSize: 16,
    color: "var(--faint)",
    fontWeight: 500,
    background: "var(--wash)",
    borderRadius: 18,
    border: "1.5px dashed var(--line)",
  } as CSSProperties,
};

export default function ModelesFiltres({ modeles }: { modeles: Modele[] }) {
  const [search, setSearch] = useState("");
  const [types, setTypes] = useState<Set<string>>(new Set());
  const [marque, setMarque] = useState("");
  const [prixRange, setPrixRange] = useState<PrixRange>("");
  const [autoMin, setAutoMin] = useState<AutoRange>("");
  const [tri, setTri] = useState<Tri>("note-desc");
  const [searchFocused, setSearchFocused] = useState(false);
  // Voiturettes sans permis (45 km/h) à part par défaut : elles noyaient la liste « < 25 000 € »
  // sous six écrans avant la première vraie voiture (testeurs du 2026-12-12).
  const [avecSansPermis, setAvecSansPermis] = useState(false);
  const [filtresOuverts, setFiltresOuverts] = useState(false);

  // Au premier affichage : les filtres de la session s'ils ont été posés sur la même adresse, sinon ceux de
  // l'adresse (/modeles/?q=zoe ou ?prix=<25000, venus de l'accueil). Tant que ce n'est pas appliqué, la liste prérendue (tout le catalogue) reste masquée
  // par le script de la page (classe attente-filtres) : plus de « 271 résultats » avant les 12 du budget.
  const [pret, setPret] = useState(false);
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const q = p.get("q");
    const prix = p.get("prix") as PrixRange | null;
    const prixOk = prix && PRIX_OPTIONS.some((o) => o.value === prix);
    // Les filtres de la session valent pour la même adresse (rechargement, retour depuis une fiche) ;
    // une autre adresse (?prix= venu de l'accueil) repart de ses seuls paramètres.
    let f: (Partial<Filtres> & { adresse?: string }) | null = null;
    try { f = JSON.parse(sessionStorage.getItem(CLE_SESSION) || "null"); } catch { /* stockage indisponible ou illisible */ }
    if (f && f.adresse === window.location.search) {
      if (typeof f.search === "string") setSearch(f.search);
      if (Array.isArray(f.types)) setTypes(new Set(f.types.filter((t) => (TYPES as readonly string[]).includes(t))));
      if (typeof f.marque === "string" && modeles.some((m) => m.marque === f.marque)) setMarque(f.marque);
      if (PRIX_OPTIONS.some((o) => o.value === f.prixRange)) setPrixRange(f.prixRange as PrixRange);
      if (AUTO_OPTIONS.some((o) => o.value === f.autoMin)) setAutoMin(f.autoMin as AutoRange);
      if (TRI_OPTIONS.some((o) => o.value === f.tri)) setTri(f.tri as Tri);
      if (f.avecSansPermis === true) setAvecSansPermis(true);
    } else {
      if (q) setSearch(q);
      if (prixOk) setPrixRange(prix);
    }
    setPret(true);
  }, [modeles]);

  const marques = useMemo(
    () => [...new Set(modeles.map((m) => m.marque))].sort(),
    [modeles]
  );

  const hasFilter =
    search !== "" ||
    types.size > 0 ||
    marque !== "" ||
    prixRange !== "" ||
    autoMin !== "" ||
    avecSansPermis;

  function toggleType(t: string) {
    setTypes((prev) => {
      const next = new Set(prev);
      if (next.has(t)) next.delete(t);
      else next.add(t);
      return next;
    });
  }

  function resetFilters() {
    setSearch("");
    setTypes(new Set());
    setMarque("");
    setPrixRange("");
    setAutoMin("");
    setTri(FILTRES_VIDES.tri);
    setAvecSansPermis(false);
  }

  const filtres: Filtres = useMemo(
    () => ({ search, types: [...types], marque, prixRange, autoMin, tri, avecSansPermis }),
    [search, types, marque, prixRange, autoMin, tri, avecSansPermis],
  );
  const { resultats: filtered, motsRetires } = useMemo(() => filtrerModeles(modeles, filtres), [modeles, filtres]);
  const nb = compterParStatut(filtered);

  // Après l'application des filtres de départ : on montre la liste, puis on garde chaque changement pour la session.
  useEffect(() => {
    if (!pret) return;
    document.documentElement.classList.remove("attente-filtres");
    try { sessionStorage.setItem(CLE_SESSION, JSON.stringify({ ...filtres, adresse: window.location.search })); } catch { /* stockage indisponible */ }
  }, [pret, filtres]);

  // Filtres actifs, un par un : pour en retirer un seul quand rien ne correspond.
  const actifs: { label: string; retirer: () => void }[] = [
    ...(search ? [{ label: `la recherche « ${search} »`, retirer: () => setSearch("") }] : []),
    ...[...types].map((t) => ({ label: `le type ${t}`, retirer: () => toggleType(t) })),
    ...(marque ? [{ label: `la marque ${marque}`, retirer: () => setMarque("") }] : []),
    ...(prixRange ? [{ label: `le budget ${PRIX_OPTIONS.find((o) => o.value === prixRange)?.label}`, retirer: () => setPrixRange("") }] : []),
    ...(autoMin ? [{ label: `l'autonomie ${AUTO_OPTIONS.find((o) => o.value === autoMin)?.label}`, retirer: () => setAutoMin("") }] : []),
  ];

  const nbSansPermis = useMemo(() => modeles.filter(estSansPermis).length, [modeles]);

  const searchStyle: CSSProperties = {
    ...s.search,
    borderColor: searchFocused ? "var(--accent)" : "var(--line)",
    boxShadow: searchFocused ? "0 0 0 3px rgba(0,192,116,0.12)" : "none",
  };

  return (
    <div style={s.wrapper}>
      {/* ─── BARRE DE FILTRES ──────────────────────────────────────── */}
      <div style={s.bar}>
        {/* ── Recherche (zone accent) ── */}
        <div style={s.barTop}>
          <div style={s.searchWrap}>
            <svg
              style={s.searchSvg}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              style={searchStyle}
              id="filtre-recherche"
              aria-label="Rechercher un modèle ou une marque"
              placeholder="Modèle ou marque"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
            />
          </div>
        </div>

        {/* ── Filtres (zone blanche) ── */}
        {/* Une recherche par nom replie les filtres : « zoe » tapé, le résultat était deux écrans plus bas (testeurs du 2026-12-12). */}
        {search !== "" && !filtresOuverts && (
          <button style={{ ...s.reset, margin: "10px 16px" }} onClick={() => setFiltresOuverts(true)}>
            Afficher les filtres (type, budget, autonomie, tri)
          </button>
        )}
        <div style={{ ...s.barBottom, ...(search !== "" && !filtresOuverts ? { display: "none" } : {}) }}>
          {/* Type, pleine largeur */}
          <div style={s.filterBlock}>
            <span style={s.label}>Type de véhicule</span>
            <div style={s.chips}>
              {TYPES.map((t) => (
                <button
                  key={t}
                  style={typeChip(types.has(t))}
                  onClick={() => toggleType(t)}
                >
                  <span>{TYPE_ICONS[t]}</span>
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Prix + Autonomie, 2 colonnes */}
          <div style={s.filtersGrid}>
            <div style={s.filterBlock}>
              <span style={s.label}>Budget</span>
              <div style={s.chips}>
                {PRIX_OPTIONS.map((o) => (
                  <button
                    key={o.value}
                    style={chip(prixRange === o.value)}
                    onClick={() =>
                      setPrixRange((prev) => (prev === o.value ? "" : o.value))
                    }
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
            <div style={s.filterBlock}>
              <span style={s.label}>Autonomie réelle min.</span>
              <div style={s.chips}>
                {AUTO_OPTIONS.map((o) => (
                  <button
                    key={o.value}
                    style={chip(autoMin === o.value)}
                    onClick={() =>
                      setAutoMin((prev) => (prev === o.value ? "" : o.value))
                    }
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Marque + Tri, séparateur + 2 selects */}
          <div style={s.selectRow}>
            <div style={s.selectBlock}>
              <span style={s.label}>Marque</span>
              <select
                id="filtre-marque"
                aria-label="Marque"
                style={s.select}
                value={marque}
                onChange={(e) => setMarque(e.target.value)}
              >
                <option value="">Toutes les marques</option>
                {marques.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>
            <div style={s.selectBlock}>
              <span style={s.label}>Trier par</span>
              <select
                id="filtre-tri"
                aria-label="Trier par"
                style={s.select}
                value={tri}
                onChange={(e) => setTri(e.target.value as Tri)}
              >
                {TRI_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 600, margin: "0 0 12px", cursor: "pointer" }}>
        <input type="checkbox" checked={avecSansPermis} onChange={(e) => setAvecSansPermis(e.target.checked)} style={{ width: 18, height: 18 }} />
        Inclure les {nbSansPermis} voiturettes sans permis (45 km/h maximum)
      </label>
      <p style={{ fontSize: 13, color: "var(--muted)", margin: "0 0 12px" }}>
        La note sur 10 de chaque carte est la nôtre : prix, autonomie, recharge, espace, équipement et conduite.
      </p>
      {prixRange && (
        <p style={{ fontSize: 13, color: "var(--muted)", margin: "0 0 12px" }}>
          Avec un budget, les modèles qui ne sont plus vendus neufs sont masqués : leur prix n&apos;est plus d&apos;actualité.
        </p>
      )}

      {/* ─── COMPTEUR + RESET ──────────────────────────────────────── */}
      <div style={s.statusBar} data-resultat data-catalogue aria-live="polite">
        <span style={s.count}>
          <span style={s.countNum}>{filtered.length}</span> modèle{filtered.length !== 1 ? "s" : ""} trouvé{filtered.length !== 1 ? "s" : ""}
          {filtered.length > 0 && (nb.annonces > 0 || nb.arretes > 0) && (
            <span style={{ fontWeight: 500, color: "var(--muted)" }}>
              {` : ${[
                `${nb.commandables} en vente neuve`,
                nb.annonces ? `${nb.annonces} annoncé${nb.annonces > 1 ? "s" : ""} (pas encore en vente)` : "",
                nb.arretes ? `${nb.arretes} plus vendu${nb.arretes > 1 ? "s" : ""} neuf${nb.arretes > 1 ? "s" : ""}` : "",
              ].filter(Boolean).join(", ")}`}
            </span>
          )}
        </span>
        {hasFilter && (
          <button style={s.reset} onClick={resetFilters}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
            Réinitialiser
          </button>
        )}
      </div>

      {/* ─── GRILLE ────────────────────────────────────────────────── */}
      {motsRetires.length > 0 && (
        <p role="status" data-repli style={{ fontSize: 14, color: "var(--muted)", margin: "0 0 12px", lineHeight: 1.5 }}>
          {`Aucun modèle ne contient « ${motsRetires.join(" ")} » : voici les résultats sans ${motsRetires.length > 1 ? "ces mots" : "ce mot"}.`}
          {filtered.length === 1 && !versionConfirmee(filtered[0], motsRetires) &&
            ` Version non confirmée : la fiche ${filtered[0].modele} décrit ${filtered[0].finition ? `la version ${filtered[0].finition}` : "la version d'entrée de gamme"}, ${String(filtered[0].batterieKwh).replace(".", ",")} kWh.`}
        </p>
      )}
      {filtered.length === 1 && (
        <p style={{ margin: "0 0 12px" }}>
          <a href={`/modeles/${filtered[0].slug}/`} className="btn-primary">{`Voir la fiche ${filtered[0].modele} →`}</a>
        </p>
      )}
      {filtered.length > 0 ? (
        <div className="grid-modeles" data-catalogue>
          {filtered.map((m) => (
            <CarteModele key={m.slug} modele={m} />
          ))}
        </div>
      ) : (
        <div style={s.empty}>
          Aucun modèle ne correspond à vos critères.
          <br />
          {actifs.length > 0 ? "Retirez un filtre à la fois :" : "Essayez de modifier vos filtres."}
          {actifs.map((a) => (
            <button key={a.label} type="button" style={{ ...s.reset, margin: "10px 6px 0", display: "inline-flex" }} onClick={a.retirer}>
              {`Retirer ${a.label}`}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
