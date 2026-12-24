import type { Metadata } from "next";
import SourcesOfficielles from '@/components/SourcesOfficielles';
import Link from "next/link";
import { modeles, getModeleBySlug, enVenteNeuve } from "@/data/modeles";
import { marques } from "@/data/marques";
import { comparatifs } from "@/data/comparatifs";
import { pagesGuides } from "@/data/guides";
import { buildMetadata } from "@/lib/seo";
import CarteModele from "@/components/CarteModele";
import AuteurBio from "@/components/AuteurBio";
import { COUP_DE_POUCE, LEASING_SOCIAL, PRIME_CONVERSION, CREDIT_IMPOT_BORNE, eur } from "@/data/aides-2026";

export const metadata: Metadata = buildMetadata({
  title: "Voiture électrique 2026 : comparatif, prix et autonomie",
  description:
    "Comparez les voitures électriques 2026 : prix, autonomie réelle, recharge rapide, aides 2026. Fiches détaillées, simulateurs LOA/LLD et guides d'achat.",
  path: "/",
});

const BUDGETS = [
  { href: "/modeles/?prix=%3C25000", label: "Moins de 25 000 €" },
  { href: "/modeles/?prix=25000-35000", label: "25 à 35 000 €" },
  { href: "/modeles/?prix=35000-50000", label: "35 à 50 000 €" },
  { href: "/modeles/?prix=%3E50000", label: "Plus de 50 000 €" },
  { href: "/categories/suv-electrique/", label: "SUV" },
  { href: "/categories/familiale/#sept-places", label: "SUV familial, 7 places" },
  { href: "/outils/simulateur-aides/", label: "Mes aides à l'achat" },
  { href: "/recharge/bornes/", label: "Sans prise à domicile" },
  { href: "/categories/sans-permis/", label: "Sans permis" },
  { href: "/categories/utilitaire-electrique/", label: "Utilitaire" },
  { href: "/categories/occasion/", label: "Occasion" },
];

const BESOINS = [
  { href: "/categories/pas-cher/", label: "Pas chères", desc: "Moins de 25 000 €", photo: "dacia-spring" },
  { href: "/categories/petite-voiture/", label: "Petites voitures", desc: "Citadines pour la ville", photo: "renault-5-e-tech" },
  { href: "/categories/familiale/", label: "Familiales", desc: "SUV 5 à 7 places", photo: "skoda-elroq" },
  { href: "/categories/grande-autonomie/", label: "Grande autonomie", desc: "Plus de 500 km WLTP", photo: "mercedes-cla-electrique" },
  { href: "/categories/chinoise/", label: "Chinoises", desc: "BYD, MG, Leapmotor, Xpeng", photo: "byd-dolphin-surf" },
  { href: "/categories/sans-permis/", label: "Sans permis", desc: "Accessibles dès 14 ans", photo: "citroen-ami" },
  { href: "/categories/utilitaire-electrique/", label: "Utilitaires", desc: "Fourgons et vans", photo: "renault-kangoo-van-e-tech" },
  { href: "/categories/occasion/", label: "Occasion", desc: "Zoe, Leaf, i3, e-Golf…", photo: "renault-zoe" },
];

const TOP_SLUGS = [
  "renault-5-e-tech",
  "peugeot-e-208",
  "citroen-e-c3",
  "tesla-model-y",
  "byd-dolphin-surf",
  "mg4",
  "kia-ev3",
  "dacia-spring",
];

export default function HomePage() {
  const topModeles = TOP_SLUGS.map((s) => getModeleBySlug(s)).filter((m): m is NonNullable<typeof m> => !!m);
  const moinsCheres = modeles
    .filter((m) => m.statut !== "arrete" && m.statut !== "a-venir" && m.segment !== "sans-permis" && m.segment !== "utilitaire")
    .sort((a, b) => a.prixBase - b.prixBase)
    .slice(0, 8);
  const nbModeles = modeles.length;

  return (
    <>
      {/* ─── HERO : RECHERCHE ─────────────────────────────────── */}
      <section className="hero accueil-hero">
        <h1 className="hero-title">
          Le guide de référence de la voiture électrique en France
        </h1>
        <p className="hero-sub">
          {`${nbModeles} modèles neufs, d'occasion et utilitaires, avec le vrai prix, l'autonomie réelle et le temps de recharge.`}
        </p>
        <form action="/modeles/" method="get" className="accueil-recherche" role="search">
          <label htmlFor="q" className="sr-only">Rechercher un modèle, une marque ou un besoin</label>
          <input id="q" name="q" type="search" placeholder="Un modèle, une marque… ex. « Zoe », « 7 places »" autoComplete="off" />
          <button type="submit">Chercher</button>
        </form>
        <nav className="accueil-budgets" aria-label="Par budget et par type">
          {BUDGETS.map((b) => (
            <Link key={b.href} href={b.href}>{b.label}</Link>
          ))}
        </nav>
      </section>

      {/* ─── LES PLUS RECHERCHÉES ─────────────────────────────── */}
      <section className="section accueil-rang">
        <div className="accueil-rang-tete">
          <div>
            <h2 className="section-title">Les plus recherchées</h2>
            <p className="section-sub">Prix, autonomie réelle et recharge, fiche par fiche.</p>
          </div>
          <Link href="/modeles/">Tout voir →</Link>
        </div>
        <div className="accueil-defile">
          {topModeles.map((m) => (
            <CarteModele key={m.slug} modele={m} />
          ))}
        </div>
      </section>

      {/* ─── LES MOINS CHÈRES ─────────────────────────────────── */}
      <section className="section accueil-rang">
        <div className="accueil-rang-tete">
          <div>
            <h2 className="section-title">Les moins chères</h2>
            <p className="section-sub">Prix catalogue de la version d&apos;entrée, avant prime.</p>
          </div>
          <Link href="/categories/pas-cher/">Tout voir →</Link>
        </div>
        <div className="accueil-defile">
          {moinsCheres.map((m) => (
            <CarteModele key={m.slug} modele={m} />
          ))}
        </div>
      </section>

      {/* ─── PAR BESOIN ───────────────────────────────────────── */}
      <section className="section" style={{ paddingTop: 48, paddingBottom: 32 }}>
        <h2 className="section-title">Quelle voiture électrique vous faut-il ?</h2>
        <p className="section-sub">Choisissez votre besoin, on vous montre les modèles qui vont avec.</p>
        <div className="accueil-besoins">
          {BESOINS.map((c) => {
            const ph = getModeleBySlug(c.photo)?.photo;
            return (
              <Link key={c.href} href={c.href} className="accueil-besoin">
                {ph ? (
                  <img src={ph.fichier} alt="" width={ph.largeur} height={ph.hauteur} loading="lazy" decoding="async" />
                ) : (
                  <span aria-hidden="true" />
                )}
                <strong>{c.label}</strong>
                <small>{c.desc}</small>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ─── COMPARATIFS ──────────────────────────────────────── */}
      <section className="section" style={{ paddingTop: 48, paddingBottom: 32 }}>
        <h2 className="section-title">Comparatifs populaires</h2>
        <p className="section-sub">Deux modèles face à face : prix, autonomie, recharge.</p>
        <div className="grid-comparatifs">
          {comparatifs.slice(0, 6).map((c) => (
            <Link key={c.slug} href={`/comparatifs/${c.slug}/`} className="carte-modele" style={{ padding: 20 }}>
              <div className="carte-duo">
                {[c.modele1Slug, c.modele2Slug].map((slug) => {
                  const ph = getModeleBySlug(slug)?.photo;
                  return ph ? (
                    <img key={slug} src={ph.fichier} alt={ph.alt} width={ph.largeur} height={ph.hauteur} loading="lazy" decoding="async" />
                  ) : (
                    <span key={slug} aria-hidden="true" />
                  );
                })}
              </div>
              <h3 className="carte-modele-nom" style={{ marginBottom: 0, fontSize: 16 }}>{c.titre}</h3>
            </Link>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <Link href="/comparatifs/" className="btn-secondary">Tous les comparatifs</Link>
        </div>
      </section>

      {/* ─── OUTILS ───────────────────────────────────────────── */}
      <section className="section" style={{ paddingTop: 48, paddingBottom: 32 }}>
        <h2 className="section-title">Les outils pour décider</h2>
        <p className="section-sub">Gratuits, sans inscription.</p>
        <div className="accueil-outils">
          <Link href="/outils/financement/">
            <strong>Comptant, crédit, LOA ou LLD ?</strong>
            <small>Comparez les 4 formules sur la même durée.</small>
          </Link>
          <Link href="/recharge/">
            <strong>Recharger sa voiture</strong>
            <small>À la maison, au travail, sur l&apos;autoroute : coûts et temps.</small>
          </Link>
          <Link href="/acheter/guide-achat/">
            <strong>Guide d&apos;achat</strong>
            <small>Les questions à se poser avant d&apos;acheter.</small>
          </Link>
        </div>
      </section>

      {/* ─── MARQUES ET GUIDES ────────────────────────────────── */}
      <section className="section" style={{ paddingTop: 48, paddingBottom: 48 }}>
        <h2 className="section-title">Par marque</h2>
        <p className="section-sub">{marques.length} constructeurs et tous leurs modèles électriques.</p>
        <nav className="accueil-marques" aria-label="Marques">
          {marques.map((m) => (
            <Link key={m.slug} href={`/marques/${m.slug}/`}>{m.nom}</Link>
          ))}
          <Link href="/marques/voitures-chinoises/">Marques chinoises</Link>
        </nav>
        <h2 className="section-title" style={{ marginTop: 48 }}>Guides populaires</h2>
        <ul className="accueil-guides">
          {pagesGuides.slice(0, 6).map((g) => (
            <li key={g.slug}><Link href={`/guides/${g.slug}/`}>{g.titre}</Link></li>
          ))}
        </ul>
        <div style={{ marginTop: 16 }}>
          <Link href="/guides/" className="btn-secondary">Voir tous les guides</Link>
        </div>
      </section>
      {/* ─── CONTENU ÉDITORIAL PILIER ────────────────────────────── */}
      <section className="section" style={{ paddingTop: 48, paddingBottom: 64 }}>
        <div className="prose">
          <h2>Guide complet de la voiture électrique en France en 2026</h2>

          <p>
            La voiture électrique n&apos;est plus un pari technologique reserve aux passionnes d&apos;innovation. En 2026, elle représente près d&apos;un véhicule neuf sur trois vendu en France, confirmant une transformation profonde et irréversible du marché automobile. Ce guide complet vous offre une vision a 360 degrés de la mobilité électrique : état du marché, avantages concrets, critères de choix, coûts réels de possession, infrastructures de recharge et perspectives d&apos;avenir. Que vous soyez en phase de réflexion ou prêt a franchir le pas, vous trouverez ici toutes les informations nécessaires pour prendre une décision éclairée.
          </p>

          <h2>Le marché de la voiture électrique en France : panorama 2026</h2>

          <h3>Des chiffres qui parlent d&apos;eux-memes</h3>
          <p>Selon les données de la Plateforme automobile (PFA) et de l&apos;Avere-France, le marché français des voitures électriques a franchi des seuils historiques au cours des deux dernières années. En 2025, plus de 530 000 véhicules 100 % électriques ont été immatriculés, portant le parc roulant à plus de 1,8 million d&apos;unités. Les projections pour 2026 tablent sur 650 000 à 700 000 nouvelles immatriculations, soutenues par l&apos;arrivée de modèles plus abordables et le durcissement des normes CAFE imposées aux constructeurs européens. La part de marché du 100 % électrique dépasse désormais les 28 % des ventes de véhicules neufs, contre moins de 16 % en 2023. La France se positionne ainsi comme le deuxième marché électrique européen derrière l&apos;Allemagne, et devant la Norvège en volume absolu. Cette dynamique est portée par trois facteurs convergents : une offre de modèles considérablement enrichie, un réseau de recharge en pleine expansion, et des dispositifs d&apos;aide à l&apos;achat qui restent parmi les plus généreux d&apos;Europe.</p>

          <h3>L&apos;offre de modèles : une diversité sans précédent</h3>
          <p>
            En 2026, {`${modeles.filter(enVenteNeuve).length} des ${modeles.length} modèles 100 % électriques de notre guide`}{" "}sont encore vendus neufs en France, couvrant tous les segments du marché. Des citadines compactes comme la Citroën ë-C3 ou la Renault 5 E-Tech aux SUV familiaux comme le Tesla Model Y ou le Peugeot e-3008, en passant par les berlines premium et les utilitaires, l&apos;acheteur dispose d&apos;un choix comparable à celui du thermique. Les constructeurs chinois (BYD, MG, Leapmotor, Xpeng) jouent un rôle croissant dans cette diversification, proposant des véhicules compétitifs à des tarifs souvent inférieurs de 15 à 25 % par rapport aux marques européennes équivalentes.
          </p>
          <p>
            Fait marquant de 2026 : le seuil psychologique des 20 000 euros est désormais accessible avec des modèles neufs comme la Dacia Spring, la Citroën ë-C3 ou la Leapmotor T03. Cette démocratisation par le prix constitue le principal moteur de la croissance du marché.
          </p>

          <h2>Pourquoi passer à la voiture électrique en 2026 ?</h2>

          <h3>L&apos;avantage économique : un coût de possession réduit</h3>
          <p>
            Le premier argument en faveur de la voiture électrique reste financier. Le coût total de possession (TCO) d&apos;un véhicule électrique est aujourd&apos;hui inférieur a celui d&apos;un véhicule thermique équivalent sur une durée de 5 ans ou plus. Plusieurs postes de dépenses expliquent cet écart :
          </p>
          <ul>
            <li><strong>Énergie :</strong> recharger une voiture électrique coûte entre 2 et 4 euros pour 100 km en recharge à domicile (tarif réglementé EDF), contre 8 à 12 euros pour 100 km en carburant fossile. Même en recharge rapide publique, le coût reste généralement inférieur a celui de l&apos;essence ou du gazole.</li>
            <li><strong>Entretien :</strong> un moteur électrique comporte environ 20 pièces mobiles contre plus de 1 000 pour un moteur thermique. Pas de vidange, pas de courroie de distribution, pas d&apos;embrayage, pas de pot d&apos;échappement. Le budget entretien est réduit de 30 à 50 % en moyenne.</li>
            <li><strong>Fiscalité :</strong> les voitures électriques sont exonérées de malus écologique, de taxe sur les véhicules de société et bénéficient dans de nombreuses villes d&apos;avantages en matière de stationnement ou d&apos;accès aux zones a faibles émissions (ZFE).</li>
            <li><strong>Valeur résiduelle :</strong> avec la maturation du marché de l&apos;occasion électrique, les valeurs résiduelles se stabilisent et s&apos;améliorent, rendant les formules de LOA et LLD plus attractives.</li>
          </ul>

          <h3>L&apos;argument écologique : au-delà du zéro émission</h3>
          <p>
            Une voiture électrique roulant en France émet en moyenne 75 % de CO2 en moins qu&apos;un véhicule thermique équivalent sur l&apos;ensemble de son cycle de vie, production de la batterie incluse. Ce chiffre est particulièrement favorable dans l&apos;Hexagone grâce au mix électrique largement décarboné (nucléaire et énergies renouvelables représentent plus de 92 % de la production). Par comparaison, le gain environnemental serait moindre dans un pays dont l&apos;électricité repose majoritairement sur le charbon, mais il resterait néanmoins positif.
          </p>
          <p>
            Au-delà des émissions de CO2, la voiture électrique supprime les émissions locales de NOx et de particules fines à l&apos;échappement, ce qui représente un bénéfice sanitaire considérable dans les zones urbaines denses. Avec le déploiement progressif des ZFE dans les 43 agglomérations françaises concernées, circuler en électrique devient aussi un gage de tranquillité réglementaire a long terme.
          </p>

          <h3>Le confort de conduite : silence et agrément</h3>
          <p>
            La conduite électrique offre une expérience fondamentalement différente de celle d&apos;un véhicule thermique. Le couple instantané du moteur électrique procure des accélérations vives et linéaires, sans a-coups ni temps de réponse du turbo. L&apos;absence de boîte de vitesses conventionnelle assure une accélération continue et fluide. Le silence de fonctionnement transforme chaque trajet en expérience apaisante, que ce soit en ville ou sur autoroute. Enfin, la position basse du centre de gravité (batteries dans le plancher) garantit une tenue de route exemplaire et une sensation de stabilité remarquable.
          </p>

          <h2>Comment choisir sa voiture électrique : les critères essentiels</h2>

          <h3>L&apos;autonomie : dépasser les idées reçues</h3>
          <p>
            L&apos;autonomie est souvent le premier critère cite par les acheteurs potentiels, et la source principale d&apos;hésitation. En 2026, l&apos;autonomie moyenne des voitures électriques vendues en France dépasse 400 km WLTP, et plusieurs modèles franchissent la barre des 600 km. Mais au-delà du chiffre annonce, ce qui compte vraiment, c&apos;est l&apos;autonomie réelle dans vos conditions d&apos;usage quotidiennes.
          </p>
          <p>
            Pour un usage principalement urbain et périurbain (trajet domicile-travail, courses, loisirs de proximité), une autonomie de 250 à 350 km est largement suffisante. Vous rechargerez principalement chez vous, la nuit, et ne verrez quasiment jamais la jauge descendre sous les 20 %. Pour un usage mixte incluant des trajets réguliers sur autoroute, visez 400 km et plus, ce qui permet de couvrir la plupart des déplacements interurbains avec un seul arrêt de recharge.
          </p>
          <p>
            Conseil pratique : évaluez votre kilométrage quotidien moyen. Si celui-ci est inférieur à 80 km (ce qui est le cas de 85 % des automobilistes français), la quasi-totalite des voitures électriques du marché répondra à vos besoins sans aucune contrainte.
          </p>

          <h3>La recharge : votre situation personnelle d&apos;abord</h3>
          <p>
            La question de la recharge est étroitement liée à votre lieu de vie et à vos habitudes. Si vous disposez d&apos;un garage ou d&apos;une place de parking privative, l&apos;installation d&apos;une borne de recharge murale (wallbox) de 7 kW ou 11 kW constitue la solution la plus pratique et la plus économique. Le coût d&apos;installation, aides locales éventuelles déduites, se situe généralement entre 1 200 et 2 500 euros ; le crédit d&apos;impôt borne ne concerne plus que les dépenses payées jusqu&apos;au {CREDIT_IMPOT_BORNE.finDepenses}. La recharge nocturne en heures creuses vous garantit un coût d&apos;énergie minimal.
          </p>
          <p>
            Si vous vivez en appartement sans place de parking, la situation est certes plus complexe mais loin d&apos;être bloquante. Le droit à la prise permet à tout copropriétaire ou locataire de faire installer une borne sur sa place de stationnement en copropriété. De plus, le réseau de bornes publiques français a connu une croissance spectaculaire : plus de 180 000 points de charge accessibles au public en 2026, soit un quadruplement en trois ans. Les opérateurs comme Ionity, TotalEnergies, Engie ou Electra déploient massivement des stations de recharge rapide le long des axes routiers.
          </p>

          <h3>Le budget : prix d&apos;achat et aides disponibles</h3>
          <p>
            Le prix d&apos;achat reste le principal frein perçu au passage à l&apos;électrique, mais l&apos;écart avec le thermique se réduit considérablement année après année. En 2026, les prix d&apos;entrée se situent autour de 17 000 euros (Dacia Spring) et de nombreux modèles polyvalents se situent entre 25 000 et 35 000 euros. Le bonus écologique a laissé place, le {COUP_DE_POUCE.depuis}, à la prime « coup de pouce » CEE : son montant dépend de l&apos;offre de l&apos;entreprise qui la verse, avec une bonification plus forte pour les ménages modestes.
          </p>
          <p>
            À ces aides nationales s&apos;ajoutent les primes régionales et métropolitaines, ainsi que les dispositifs de leasing social pour les foyers modestes. Le leasing social, rouvert le {LEASING_SOCIAL.ouverture}, propose une électrique neuve pour {eur(LEASING_SOCIAL.loyerMaxMois)} par mois au plus aux foyers dont le revenu fiscal de référence par part ne dépasse pas {eur(LEASING_SOCIAL.rfrParPartMax)}. Par ailleurs, les formules de LOA et LLD classiques permettent d&apos;accéder à un véhicule électrique à partir de 150 à 200 euros par mois.
          </p>

          <h3>La batterie : garantie et durabilité</h3>
          <p>
            La batterie est le composant le plus coûteux d&apos;une voiture électrique, mais aussi l&apos;un des plus fiables. La quasi-totalite des constructeurs garantissent leur batterie 8 ans ou 160 000 km, avec un seuil minimal de capacité de 70 %. Les retours d&apos;expérience accumules depuis plus de dix ans montrent que la dégradation est généralement très lente : la plupart des batteries conservent plus de 85 % de leur capacité après 200 000 km, a condition de respecter quelques bonnes pratiques (éviter les charges à 100 % systématiques, privilégier la recharge lente au quotidien, éviter les températures extrêmes).
          </p>
          <p>
            Les progrès technologiques sont constants. Les batteries LFP (lithium-fer-phosphate), de plus en plus répandues en 2026, offrent une durée de vie encore supérieure aux batteries NMC (nickel-manganese-cobalt) et supportent mieux les charges complètes. De plus, les premières batteries solides commencent a faire leur apparition dans des modèles de preserie, promettant des densités énergétiques supérieures de 30 à 50 % et des temps de charge considérablement réduits.
          </p>

          <h2>Combien coûte réellement une voiture électrique en 2026 ?</h2>

          <h3>Analyse du coût total de possession sur 5 ans</h3>
          <p>
            Prenons l&apos;exemple concret d&apos;une Renault 5 E-Tech achetée à 25 000 euros et parcourant 15 000 km par an pendant 5 ans. Voici le comparatif avec une Renault Clio thermique équivalente :
          </p>
          <ul>
            <li><strong>Renault 5 E-Tech :</strong> prix d&apos;achat 25 000 euros, énergie 2 250 euros (5 ans), entretien 1 500 euros, assurance 4 500 euros, total 33 250 euros, valeur résiduelle estimée 14 000 euros, coût net 19 250 euros.</li>
            <li><strong>Renault Clio thermique :</strong> prix d&apos;achat 22 000 euros, carburant 7 500 euros (5 ans), entretien 3 000 euros, assurance 5 000 euros, total 37 500 euros, valeur résiduelle estimée 9 000 euros, coût net 28 500 euros.</li>
          </ul>
          <p>
            L&apos;écart est significatif : plus de 9 000 euros d&apos;économie sur 5 ans en faveur de l&apos;électrique. Ce calcul ne tient même pas compte des avantages fiscaux pour les professionnels (amortissement non plafonne, exonération de TVS) ni des économies de stationnement dans les villes qui offrent la gratuite aux véhicules électriques.
          </p>

          <h3>Le coût de la recharge au quotidien</h3>
          <p>
            Le prix de la recharge varie considérablement selon le mode de charge et l&apos;opérateur. En recharge à domicile sur une prise classique ou une wallbox, comptez entre 0,15 et 0,20 euro par kWh en heures creuses, soit environ 2 à 3 euros pour 100 km. Sur les bornes publiques de recharge normale (AC 7-22 kW), les tarifs oscillent entre 0,30 et 0,45 euro par kWh. En recharge rapide (DC 50-350 kW), les prix varient de 0,39 à 0,69 euro par kWh selon les réseaux. Même dans le scénario le plus défavorable, le coût énergétique reste inférieur a celui de l&apos;essence.
          </p>

          <h2>L&apos;infrastructure de recharge en France : état des lieux 2026</h2>

          <h3>Un réseau en pleine expansion</h3>
          <p>
            La France a dépasse l&apos;objectif des 100 000 bornes publiques fixe pour fin 2023 avec un an de retard, mais la dynamique s&apos;est considérablement accéléree depuis. En 2026, le pays compte plus de 180 000 points de charge accessibles au public, places sur les parkings de supermarchés, les aires d&apos;autoroute, les parkings relais et les centres-villes. L&apos;objectif gouvernemental de 400 000 bornes a horizon 2030 semble désormais atteignable.
          </p>
          <p>
            La recharge rapide connaît une croissance particulièrement soutenue. Les stations de 150 à 350 kW se multiplient le long des grands axes : toutes les aires de services du réseau autoroutier dispose désormais de bornes ultra-rapides, et les distances entre stations de charge rapide dépassent rarement 80 km sur les grands itinéraires. Des opérateurs comme Ionity, Fastned, Electra, TotalEnergies et Tesla (dont le réseau Supercharger est désormais ouvert a toutes les marques) contribuent à cette densification.
          </p>

          <h3>La recharge à domicile : la solution la plus pratique</h3>
          <p>
            Malgré le développement du réseau public, la recharge à domicile reste le mode de charge principal pour 80 % des propriétaires de voitures électriques en France. L&apos;installation d&apos;une wallbox bénéficie de la TVA réduite à 5,5 % pour les logements de plus de 2 ans ; le crédit d&apos;impôt borne a pris fin pour les dépenses payées après le {CREDIT_IMPOT_BORNE.finDepenses}. Le programme Advenir subventionne également l&apos;installation de bornes en copropriété et sur les parkings d&apos;entreprises.
          </p>

          <h2>Les aides à l&apos;achat d&apos;une voiture électrique en 2026</h2>
          <p>
            Le dispositif d&apos;aides français a profondément changé depuis fin 2024. Voici les mesures en vigueur fin 2026 :
          </p>
          <ul>
            <li><strong>Prime coup de pouce CEE :</strong> elle remplace le bonus écologique depuis le {COUP_DE_POUCE.depuis}, pour une voiture neuve d&apos;au plus {eur(COUP_DE_POUCE.prixMaxTTC)} TTC ayant un score environnemental d&apos;au moins {COUP_DE_POUCE.scoreEnvironnementalMin} points. Son montant n&apos;est pas fixé par l&apos;État : il dépend de l&apos;offre de l&apos;entreprise qui la verse.</li>
            <li><strong>Prime à la conversion :</strong> supprimée le {PRIME_CONVERSION.supprimeeLe} ; la mise au rebut d&apos;un ancien véhicule n&apos;ouvre plus d&apos;aide nationale.</li>
            <li><strong>Leasing social 2026 :</strong> loyer de {eur(LEASING_SOCIAL.loyerMaxMois)} par mois au plus, sans apport, pour un revenu fiscal de référence par part d&apos;au plus {eur(LEASING_SOCIAL.rfrParPartMax)} et un trajet domicile-travail de plus de {LEASING_SOCIAL.distanceDomicileTravailMinKm} km.</li>
            <li><strong>Crédit d&apos;impôt borne de recharge :</strong> {eur(CREDIT_IMPOT_BORNE.plafond)} au plus, seulement pour les dépenses payées jusqu&apos;au {CREDIT_IMPOT_BORNE.finDepenses} ; supprimé ensuite.</li>
            <li><strong>Aides locales :</strong> certaines régions, départements et métropoles complètent les aides nationales ; leurs montants et conditions changent souvent.</li>
          </ul>

          <h2>Voiture électrique en 2027 : ce qui est daté et ce qui reste à publier</h2>
          <p>
            Au 23 novembre 2026, voici où en sont les règles de 2027 et qui doit encore publier quoi :
          </p>
          <ul>
            <li><strong>Déjà daté :</strong> la bonification « gros rouleurs » de la prime coup de pouce CEE (déciles 6 à 8, plus de 12 000 km par an) n&apos;est accordée que pour un achat ou une location engagé avant le 1er janvier 2027 et achevé avant le 1er juillet 2027 ; la prime elle-même reste ouverte jusqu&apos;au {COUP_DE_POUCE.dateLimiteEngagement} (service-public.gouv.fr, fiche F39188).</li>
            <li><strong>Loi de finances pour 2027 :</strong> le <a href="https://www.assemblee-nationale.fr/dyn/17/textes/l17t0413_texte-adopte-provisoire" rel="nofollow" className="underline">texte définitif</a>, adopté le 18 décembre 2026, ne crée pas de bonus et ne change pas le barème du malus CO2 déjà voté pour 2027. Il n&apos;est pas encore promulgué au 24 décembre 2026.</li>
            <li><strong>Montant de la prime coup de pouce :</strong> aucun barème national ; chaque entreprise signataire de la charte du ministère de la Transition écologique publie et modifie son offre quand elle veut.</li>
            <li><strong>Leasing social :</strong> les contrats de la vague 2026 courent jusqu&apos;au 31 décembre 2031 ; aucune date de fin de signature ni nouvelle vague 2027 n&apos;a été publiée à ce jour (service-public.gouv.fr, fiche F39280).</li>
            <li><strong>Prix de l&apos;électricité :</strong> le tarif réglementé évolue au 1er février sur proposition de la Commission de régulation de l&apos;énergie (CRE), publiée en janvier ; le tarif 2027 sera connu à ce moment-là.</li>
          </ul>

          <h2>Les zones a faibles émissions (ZFE) : un accélérateur de la transition</h2>
          <p>
            Les zones a faibles émissions (ZFE) constituent un levier réglementaire majeur dans la transition vers la mobilité électrique. En 2026, 43 agglomérations françaises de plus de 150 000 habitants appliquent des restrictions de circulation basées sur les vignettes Crit&apos;Air. Dans les métropoles les plus avancées comme Paris, Lyon, Grenoble ou Strasbourg, les véhicules Crit&apos;Air 3 et plus sont déjà interdits de circulation. Les véhicules Crit&apos;Air 2 seront progressivement exclus dans les années a venir.
          </p>
          <p>
            Cette évolution réglementaire rend la voiture électrique (classée Crit&apos;Air 0) non seulement un choix écologique mais aussi un investissement pragmatique. Les propriétaires de véhicules électriques bénéficient d&apos;un accès garanti et pérenne a toutes les zones de circulation, sans risque de restriction future. A cela s&apos;ajoutent des avantages concrets : stationnement gratuit ou a tarif réduit, accès aux voies de bus dans certaines agglomérations, et exemption des péages urbains la ou ils existent.
          </p>

          <h2>L&apos;avenir de la voiture électrique : perspectives 2026-2030</h2>

          <h3>Les technologies de demain</h3>
          <p>
            L&apos;innovation dans le secteur des batteries ne montre aucun signe de ralentissement. Les batteries à l&apos;état solide, attendues en production de série entre 2027 et 2028, promettent une densité énergétique supérieure de 40 % aux technologies actuelles, une charge ultra-rapide (0 à 80 % en 10 minutes) et une durée de vie allongée. Les batteries sodium-ion, déjà utilisées dans des modèles d&apos;entrée de gamme, offrent une alternative moins coûteuse et plus respectueuse de l&apos;environnement que les batteries lithium-ion traditionnelles.
          </p>
          <p>
            La recharge bidirectionnelle (V2H et V2G) se democratise également. Cette technologie permet d&apos;utiliser la batterie de votre voiture comme source d&apos;énergie pour votre domicile ou le réseau électrique, transformant le véhicule en véritable unité de stockage mobile. Plusieurs modèles commercialisés en 2026 proposent déjà cette fonctionnalité, et les tarifs de rachat d&apos;électricité par les fournisseurs s&apos;améliorent progressivement.
          </p>

          <h3>L&apos;échéance 2035 : la fin du thermique neuf en Europe</h3>
          <p>
            Le règlement européen prévoyant la fin de la vente de véhicules neufs a moteur thermique en 2035 constitue un signal clair pour l&apos;ensemble de la filière. Les constructeurs investissent massivement dans l&apos;électrification de leurs gammes et la construction de gigafactories de batteries en Europe. ACC (Stellantis-TotalEnergies-Mercedes) en France, Northvolt en Suède, CATL en Hongrie : les capacités de production de batteries européennes devraient atteindre plus de 500 GWh par an d&apos;ici 2030, réduisant la dépendance à l&apos;Asie et contribuant à la baisse continue des coûts.
          </p>
          <p>
            Pour les acheteurs de 2026, cette perspective signifie qu&apos;investir dans un véhicule électrique aujourd&apos;hui, c&apos;est anticiper une évolution inévitable et bénéficier d&apos;une valeur résiduelle soutenue par la demande croissante de véhicules propres sur le marché de l&apos;occasion.
          </p>

          <h2>Nos recommandations pour bien démarrer</h2>
          <p>
            Acheter une voiture électrique en 2026 est une décision qui mérite une préparation méthodique. Voici les étapes que nous vous recommandons :
          </p>
          <ul>
            <li>Évaluez vos besoins réels en autonomie en analysant vos trajets quotidiens et vos déplacements occasionnels.</li>
            <li>Déterminez votre budget global en intégrant les aides disponibles et le coût total de possession sur 5 ans.</li>
            <li>Vérifiez vos possibilités de recharge à domicile ou au travail, et identifiez les bornes publiques a proximité.</li>
            <li>Essayez plusieurs modèles : la conduite électrique est une expérience a part entière, et les différences de confort, de réponse et d&apos;ergonomie sont significatives d&apos;un modèle a l&apos;autre.</li>
            <li>Comparez les formules de financement (comptant, crédit, LOA, LLD) a l&apos;aide de notre calculateur pour identifier la solution la plus économique dans votre situation.</li>
            <li>Consultez nos fiches modèles détaillées et nos comparatifs pour affiner votre sélection.</li>
          </ul>
          <p>
            La transition vers la mobilité électrique est en marché, et 2026 offre un contexte particulièrement favorable pour faire le pas. Des modèles plus accessibles, un réseau de recharge mature, des aides financières généreuses et une technologie éprouvée : tous les voyants sont au vert pour rouler électrique en France. Explorez nos guides, comparez les modèles et trouvez la voiture électrique qui correspond à votre vie quotidienne.
          </p>

          <AuteurBio />

          <div style={{ marginTop: 48, padding: "24px 28px", border: "1.5px solid var(--line)", borderRadius: 16, background: "var(--paper)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 16, marginBottom: 12, color: "var(--ink)" }}>Sources et références</h3>
            <ul style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.8, margin: 0, paddingLeft: 18 }}>
              <li>Avere-France : Baromètre mensuel des immatriculations de véhicules électriques, 2025-2026</li>
              <li>Plateforme Automobile (PFA) : Tableaux de bord du marché automobile français, 2024-2026</li>
              <li>Service-Public.gouv.fr : prime coup de pouce CEE (F39188) et leasing social 2026 (F39280)</li>
              <li>ADEME : Avis technique sur les émissions de CO₂ des véhicules électriques sur le cycle de vie, 2023</li>
              <li>RTE : Bilan électrique de la France 2025, mix énergétique et facteur d&apos;émission</li>
              <li>Commission européenne : Règlement (UE) 2023/851 sur les normes CO₂ des véhicules neufs</li>
              <li>BloombergNEF : Electric Vehicle Outlook 2026, prix des batteries lithium-ion</li>
              <li>Enedis / GIREVE : Statistiques du réseau de bornes de recharge publiques en France, T1 2026</li>
              <li>EDF : Grille tarifaire réglementée heures pleines / heures creuses, mai 2026</li>
              <li>Données constructeurs : Fiches techniques officielles Renault, Peugeot, Citroën, Tesla, BYD, Hyundai-Kia, Volkswagen</li>
            </ul>
          </div>
        </div>
      </section>
      <SourcesOfficielles />
    </>
  );
}
