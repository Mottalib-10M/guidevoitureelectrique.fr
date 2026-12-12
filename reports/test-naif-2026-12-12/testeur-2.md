# Test utilisateur de guidevoitureelectrique.fr, testeur 2 : Julien, 41 ans, Nantes, famille de 4 et un chien, budget 40 000 à 45 000 €

Je suis Julien. J'ai tapé ma question dans Google et cliqué sur « guidevoitureelectrique.fr ». Je ne connais rien d'autre du site.

## 1. Concept

**Après 5 secondes (accueil)** : « Le guide de référence de la voiture électrique en France », avec en dessous « 285 modèles neufs, d'occasion et utilitaires, avec le vrai prix, l'autonomie réelle et le temps de recharge ». Je comprends tout de suite que c'est un catalogue comparatif de voitures électriques, et pas un concessionnaire. Le bouton « Chercher » et les pastilles de budget me disent quoi faire. Une chose me manque en haut de page : rien ne parle de famille, de SUV ou de long trajet. Ma tranche, c'est « 35 à 50 000 € ».

**Après 2 minutes** : c'est un site de fiches, de comparatifs et de calculateurs (financement, recharge), avec une note sur 10 par modèle. L'outil de recharge répond exactement à ma deuxième question. Pour la première (« laquelle tient la route pour nous »), je n'ai que des chiffres à comparer moi-même. Aucun conseil n'est adapté à ma situation.

- **Pour qui ?** Toute personne qui hésite à passer à l'électrique, surtout pour comparer des chiffres.
- **Bénéfice concret** : l'autonomie réelle à côté du WLTP, le coût de recharge chiffré par mois, le coffre dans les comparatifs.
- **Clair ?** Oui pour le concept. C'est moins clair pour savoir comment obtenir *ma* réponse.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour l'idée générale, non pour les chiffres.** On décroche à plusieurs endroits :
- **Le vocabulaire technique.** Sur chaque carte : « kW » contre « kWh », « charge rapide max », « 10→80 % rapide ». Dans le comparatif : « Charge rapide DC », « Charge AC », « WLTP ». Ailleurs : « Prime coup de pouce CEE », « LOA », « LLD », « TAEG ». Rien n'explique ces mots là où ils apparaissent.
- **Les étiquettes en format technique** : « grande-autonomie », « charge-ultra-rapide », « 7-places ». On dirait des mots-clés informatiques.
- **Le financement.** « Achat comptant 36 460 € payé en une fois » puis « Coût total réel sur 4 ans 22 637 € ». Je paie 36 460 € et la voiture me coûte 22 637 € ? Je pense ensuite que la revente est déduite, mais ce n'est écrit nulle part dans la carte.
- **Ma vraie question, 700 km jusqu'aux Landes.** Elle n'est traitée nulle part directement. Je dois déduire moi-même le nombre d'arrêts à partir d'une phrase noyée dans la fiche Elroq : « Sur autoroute à 130 km/h, l'autonomie peut descendre à environ 238 km ».

## 3. Parcours écran par écran

### Téléphone (390 px)

| Écran | Compris | Coince |
|---|---|---|
| `commun-mobile/01-accueil-1` | Titre clair, recherche, pastilles de budget. | Pas de pastille « Familiale » ou « SUV » en haut. Le texte d'exemple de la recherche est coupé : « Un modèle, une marque… ( ». |
| `01-accueil-suite1` à `suite2` | « Les plus recherchées » et « Les moins chères » en cartes qui défilent sur le côté (la carte suivante dépasse, je comprends qu'on peut glisser). | Que des citadines au début (R5, Spring), pas mon besoin. |
| `01-accueil-suite2` à `suite3` | « Quelle voiture électrique vous faut-il ? » puis la tuile **« Familiales, SUV 5 à 7 places »**. C'est exactement ma porte d'entrée. | Elle arrive au 3e ou 4e écran. Je risque de ne pas la voir si je cherche tout de suite. |
| `01-accueil-suite4` | « Comparatifs populaires ». | Les trois premiers sont R5 contre citadines, rien pour une famille. |
| `02-menu-1` | La croix montre que le menu est ouvert. | **Le menu ouvert n'affiche aucune rubrique** : on voit l'accueil derrière, sans aucun lien. Je ne sais pas comment naviguer. C'est bloquant. |
| `cas2-mobile/01-…-1` | « Tous les modèles électriques (285) ». Filtres SUV et « > 400 km » allumés en vert. | « Autonomie min. » : c'est le WLTP ou le réel ? |
| `01-…-suite1` | « 55 modèles trouvés », bouton « Réinitialiser ». Clair. | Tri « Note ↓ » : la flèche est peu parlante. |
| `01-…-suite2` à `suite5` | Cartes très lisibles : prix, autonomie réelle, temps de charge. | Le tri par note fait remonter EV9 (65 400 €), EX60 (67 500 €), IONIQ 9 (70 850 €), Q6 (70 900 €), hors budget. Je dois penser à ajouter « 35-50 k€ ». Certaines cartes ont un **contour vert** (Tesla, EV6, EX60, IONIQ 9, Porsche) : je crois que c'est un label « recommandé » mais rien ne l'explique. Le coffre n'est pas indiqué sur les cartes, alors que c'est mon critère n°1. |
| `02-…elroq-1` | « Skoda Elroq : à partir de 36 460 €, 340 km d'autonomie réelle ». Très clair. | J'avais filtré « > 400 km » et je tombe sur une voiture à 340 km. Est-ce que c'est en WLTP, le filtre ? En plus elle est classée « SUV-COMPACT » : assez grande pour 4 et un chien ? |
| `02-…-suite1` à `suite3` | « Fiche en bref » nette. Financement en 4 cartes : achat comptant, crédit, LOA, LLD. | « Prime coup de pouce CEE : Oui », sans dire combien. « Coût total réel 22 637 € » pour un achat à 36 460 € : incompréhensible sans explication. Deux boutons commerciaux (« Voir les offres LOA/LLD », « Assurer ce modèle »). |
| `02-…-suite3` à `suite5` | Texte sur l'autonomie réelle contre WLTP : rassurant et honnête. « 238 km » sur autoroute, « 374 €/an » de recharge à domicile. **C'est ici qu'est ma réponse**, mais en plein texte. | « coffre généreux » : sans le chiffre en litres. |
| `03-…comparatif-1` et `suite1` | Titre clair, prix et autonomie réelle de chaque modèle. | — |
| `03-…-suite1` et `suite2` (tableau) | Coffre 545 L contre 585 L : enfin le chiffre que je voulais. | **La colonne Skoda est coupée à droite** (« SKODA EN », « Union europée », « 15,9 kWh… »). Rien n'indique qu'on peut faire glisser le tableau. |
| `03-…-suite3` (verdict) | Résumé lisible. | « Charge la plus rapide : Renault Scénic E-Tech » alors que le tableau donne 35 min pour le Scénic et 26 min pour l'Enyaq. Ça me fait douter du reste. |
| `03-…-suite4` et `suite5` | Financement du Scénic. | C'est long : deux blocs de financement à la suite avant la conclusion. |
| `04-…recharge-1` et `suite1` | « Répondez à 3 questions » : parfait, c'est ma question. Le « Oui, maison » est déjà coché. | **Le véhicule par défaut est la Renault 5**, pas mon SUV. Si je ne change pas la liste, le chiffre « 37 €/mois » n'est pas le mien. |
| `04-…-suite1` et `suite2` | « 37 € par mois », « Vous économisez 112 €/mois ». Très parlant. | Comparé à « l'essence » : je roule au diesel, la comparaison n'est pas la mienne. Rien sur le prix d'installation d'une borne. |
| `04-…-suite2` et `suite3` | « Recharge rapide (autoroute) 18,00 € pour 250 km ». Utile pour les vacances. Fourchette meilleur cas / pire cas : claire. | « Charge rapide (10→80 %) : 30 min (15-80 %) » et « Charge à domicile (0→100 %) : 3h45 (10-100 %…) » : deux plages différentes sur la même ligne. « Votre estimation : 80 % domicile + bornes » alors que j'ai juste dit « Oui ». |
| `04-…-suite4` et `suite5` | Guide des tarifs, sérieux. | Coquille « TTCpour ». Long texte, que je ne lirai pas. |

### Ordinateur (1440 px)

Même contenu, avec deux différences :
- Le menu du haut (Modèles, Marques, Comparatifs, Guides, Recharge, Acheter, Outils) est visible et rassurant. « Recharge » et « Outils » sont tous deux candidats pour mon calcul, et je ne sais pas lequel choisir.
- Les filtres tiennent sur un seul écran, le tableau du comparatif est complet et les 4 cartes de financement sont côte à côte. **C'est nettement plus confortable que sur téléphone.**

## 4. Chaque fonction

| Fonction | Trouvée ? | Comprise ? | Utile pour moi ? | Évidence /5 |
|---|---|---|---|---|
| Recherche (accueil) | Oui | Oui | Moyen : je ne connais pas les noms de modèles. | 4 |
| Pastilles de budget (accueil) | Oui | Oui | Oui (35 à 50 000 €) | 4 |
| Tuile « Familiales » | Tard (3e ou 4e écran) | Oui | Très | 3 |
| Filtres type / budget / autonomie | Oui | Oui | Très | 4 |
| Tri par note | Oui | Plutôt | Fait remonter des modèles hors budget | 3 |
| Cartes modèles | Oui | Oui, sauf kW/kWh | Oui, mais sans le coffre | 4 |
| Fiche modèle, « Fiche en bref » | Oui | Oui | Oui, mais sans coffre ni autoroute en résumé | 4 |
| Comparatif de financement | Oui | Partiellement (coût total sous le prix) | Moyen | 2 |
| Comparatif de deux modèles | Oui | Oui | Très (coffre, autonomie) | 4 sur ordinateur, 3 sur téléphone |
| Verdict rapide | Oui | Oui | Contredit le tableau | 3 |
| Simulateur de coût de recharge | Oui | Oui | Très, une fois le véhicule changé | 4 |
| Menu (téléphone) | Le bouton, oui | Non : il s'ouvre vide | Bloquant | 1 |

## 5. Enchaînement et navigation

- **Téléphone :**
  - Le fil d'Ariane (« Accueil / Skoda / Skoda Elroq ») m'aide à me situer.
  - Mais le menu ouvert est vide, donc je n'ai que le retour arrière et le logo pour circuler.
  - Le tableau comparatif est coupé sans indice qu'on peut le faire glisser.
  - Les pages sont très longues, avec deux blocs de financement de suite dans le comparatif.
- **Ordinateur :** la navigation est claire et le menu reste visible en haut.
- **Liens qui manquent entre les pages :**
  - Depuis la fiche Elroq, pas de bouton visible pour « calculer ma recharge avec ce modèle » ou « comparer avec… ».
  - L'outil de recharge ne reprend pas le véhicule que je viens de consulter : il revient à la R5.

## 6. Difficultés classées

**1. Menu du téléphone vide** (`commun-mobile/02-menu-1`)
- Vécu : j'appuie sur le menu, la croix apparaît, mais aucune rubrique ne s'affiche. Je suis perdu.
- Recommandation : afficher la liste Modèles, Marques, Comparatifs, Guides, Recharge, Acheter, Outils sur un fond qui couvre la page.

**2. Le simulateur de recharge s'ouvre sur la Renault 5** (`04-cas2-outil-cout-recharge-1`)
- Vécu : je risque de garder « 37 €/mois » comme si c'était mon chiffre.
- Recommandation : reprendre le dernier modèle consulté, ou laisser la liste vide avec l'indication « Choisissez votre modèle ».
- Texte au-dessus du résultat : « Calcul pour : Renault 5 E-Tech. Changez de modèle en haut pour avoir votre chiffre. »

**3. Pas de réponse au long trajet** (fiche, comparatif, outil)
- Vécu : ma question « 700 km jusqu'aux Landes » n'a pas de case. Il faut déduire les arrêts depuis « 238 km » noyés dans le texte.
- Recommandation : ajouter dans « Fiche en bref » une case « Autonomie autoroute 130 km/h : 238 km » et une ligne « Trajet de 700 km : environ 3 arrêts de 26 min ».

**4. Verdict contraire au tableau** (`03-…-suite3`, bureau `03-…-suite2`)
- Vécu : on m'écrit « Charge la plus rapide : Renault Scénic E-Tech » alors que le tableau dit 35 min contre 26 min. Je perds confiance.
- Recommandation : baser ce verdict sur le temps de charge à plage égale, ou le renommer.
- Texte de remplacement : « Puissance de charge la plus élevée ».
- Aussi : afficher les deux temps sur la même plage, 10-80 %.

**5. « Coût total réel sur 4 ans » plus bas que le prix d'achat** (`02-…-suite1`)
- Vécu : 36 460 € payés, 22 637 € de coût total. Je n'y comprends rien.
- Texte de remplacement sous le chiffre : « Ce qu'il vous en coûte vraiment : prix payé, plus recharge, assurance et entretien, moins la revente estimée au bout de 4 ans. »

**6. Le coffre absent des cartes et de la fiche en bref** (`01-…`, `02-…`)
- Vécu : c'est mon critère n°1. Je ne le trouve en litres que dans le comparatif. La fiche Elroq dit seulement « coffre généreux ».
- Recommandation : ajouter « Coffre : xxx L » sur les cartes des SUV et familiales, et dans la « Fiche en bref ».

**7. Tableau comparatif coupé sur téléphone** (`03-…-suite1` et `suite2`)
- Vécu : la colonne Skoda est tronquée.
- Recommandation : deux colonnes de valeurs sans la colonne de libellés (libellé au-dessus de chaque ligne), ou une ombre et l'indication « Faites glisser → ».

**8. Vocabulaire non expliqué** (partout)
- Vécu : « kW » et « kWh », « DC » et « AC », « WLTP », « CEE », « LOA/LLD », « TAEG », plus les étiquettes à tirets.
- Recommandations :
  - « Charge rapide DC » → « Charge sur borne rapide (autoroute) »
  - « Charge AC » → « Charge à la maison (borne 11 kW) »
  - « Prime coup de pouce CEE » → « Aide à l'achat (prime énergie) »
  - « grande-autonomie » → « Grande autonomie »
  - Ajouter une info-bulle « ? » sur WLTP, LOA et LLD.

Hors classement :
- Le filtre « > 400 km » renvoie à la fiche d'une voiture à 340 km réels (préciser « autonomie WLTP » ou « réelle » sur le filtre).
- La comparaison se fait avec l'essence alors que je roule au diesel (proposer « Diesel » à côté).
- Le contour vert de certaines cartes n'est pas expliqué.

## 7. À garder

- Le titre de l'accueil et la phrase « avec le vrai prix, l'autonomie réelle et le temps de recharge ».
- « Autonomie réelle » à côté du WLTP, avec l'explication honnête (« comptez plutôt 340 km, soit 25 % de moins »).
- Les filtres à pastilles, le compteur « 55 modèles trouvés » et « Réinitialiser ».
- La « Fiche en bref » en 5 chiffres.
- Le simulateur « Répondez à 3 questions » : « 37 € par mois », « Vous économisez 112 €/mois », et la fourchette meilleur cas / pire cas.
- « Recharge rapide (autoroute) 18,00 € pour 250 km » : concret pour les vacances.
- Le tableau comparatif avec le coffre en litres.
- La tuile « Familiales, SUV 5 à 7 places » sur l'accueil.

## 8. Notes

Clarté : 7/10
Facilité : 6/10
Utilité : 6/10

---
Je n'ai pas ouvert les images de référence facultatives : rien ne demandait de vérification. Le constat du menu vide sur téléphone repose sur une seule capture et mérite d'être revérifié sur le site avant correction.
