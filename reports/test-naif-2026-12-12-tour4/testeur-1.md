# Test naïf de guidevoitureelectrique.fr (tour 4, testeur 1) : Camille, 31 ans, Dijon

**Sa question :** quelle voiture électrique neuve à moins de 20 000 €, et combien d'aide je touche pour elle ? (revenu fiscal de référence 18 500 €, 1 part, 20 km par jour)

J'ai ouvert les 40 captures du lot, dans l'ordre. J'ai aussi ouvert deux captures de la référence facultative pour juger le premier contact : `01-accueil-1` et `02-menu-1`.

---

## 1. Concept

**Après 5 secondes (accueil `01-accueil-1`) :** « Le guide de référence de la voiture électrique en France », « 285 modèles neufs, d'occasion et utilitaires, avec le vrai prix, l'autonomie réelle et le temps de recharge ». Elle comprend tout de suite : c'est un catalogue de voitures électriques avec des chiffres honnêtes. Le bouton « Mes aides à l'achat » lui fait penser qu'on peut aussi y calculer son aide. C'est cohérent avec le résultat Google.

**Après 2 minutes :** c'est un catalogue qu'on peut filtrer (budget, type, autonomie), avec une fiche par voiture, un simulateur d'aides qui reprend le prix de la voiture choisie et des comparatifs entre deux modèles. C'est pour les particuliers qui veulent acheter une électrique. Le bénéfice concret pour elle : en quelques gestes, elle a 5 voitures sous 20 000 € et « 3 620 € … pour la Dacia Spring : prix ≈ 14 280 € ». C'est clair.

## 2. « Tout le monde peut-il comprendre ? »

**Oui, en grande partie.** Le vocabulaire technique est expliqué sur place (« En clair : kWh = … comme la taille d'un réservoir », WLTP, DC/AC, CEE).

Ça décroche à trois endroits :
- **Le montant de la prime.** La page dit 3 620 €, mais la barre fixée en bas d'écran dit « 3 620 € à 4 830 € ». En plus, une Dacia est expliquée par un « Exemple publié par Renault ».
- **Les temps de charge** changent d'un écran à l'autre : 30 min, 28 min, 27 min.
- **Quelques mots restent opaques :** « score environnemental de 60 points », « déciles », « RFR par part », « LOA, LLD ».

## 3. Parcours écran par écran

| Fichier | Ce qu'elle comprend | Où ça coince |
|---|---|---|
| `06-modeles-20-000-prix-asc-1` | « Tous les modèles électriques (285) », le bouton « < 20 000 € » en vert : elle sait que son filtre est pris. | La recherche, 5 types et 9 boutons occupent tout l'écran, sans aucun résultat visible. Le texte d'aide est coupé : « Rechercher un modèle ou une m ». |
| `06-…-suite1` | « 5 modèles trouvés », « Réinitialiser » : rassurant. « Avec un budget, les modèles qui ne sont plus vendus neufs sont masqués » : bien. | Il faut descendre deux écrans pour voir la première voiture. Elle ne sait pas si « < 20 000 € » compte le prix avant ou après l'aide. |
| `06-…-suite2` à `suite4` | Les cartes sont lisibles : prix, autonomie réelle, coffre, charge. Dacia Spring 17 900 €, Leapmotor T03 18 300 €, Twingo 19 490 €, Nissan Pixo 19 990 €, Smart #2 19 990 € « À VENIR ». | Les notes (6/10, 8/10, 7,5/10) la font hésiter : la moins chère est aussi la moins bien notée. L'étiquette « pas cher » est sur les 5 cartes, elle n'apporte rien. « chinoise » sur la Leapmotor : a-t-elle droit à la prime ? Rien ne le dit sur la carte. |
| `06-…-suite5`, `suite6` | Un long texte « Panorama complet… ». | Elle ne le lit pas : c'est un texte de guide, pas une réponse. |
| `07-modeles-dacia-spring-1` | Le titre résume tout en une phrase : « à partir de 17 900 €, 190 km d'autonomie réelle… note 6/10 ». Clair. | — |
| `07-…-suite1` | « Fiche en bref » : « dès 3 620 € Prime à l'achat (CEE) », plus le lexique « En clair ». Le lien vers le simulateur est là. | « dès » 3 620 € : est-ce un minimum ? Elle pourrait toucher plus ? « 6 arrêts pour 600 km d'autoroute » ne la concerne pas avec 20 km par jour. |
| `07-…-suite2`, `suite3` | « 14 280 € une fois déduite la prime coup de pouce de 3 620 € affichée par Dacia » : c'est sa réponse, très bien. | « charge DC en option » : elle ne comprend pas que la charge rapide n'est peut-être pas comprise dans les 17 900 €. « Nouvelle Dacia Spring, présentée en septembre 2026 », mais la photo est « de 2024 ». |
| `07-…-suite4` à `suite6` | Le coût de recharge (« 310 €/an, soit environ 26 €/mois ») la rassure. | Le calcul porte sur 12 000 km par an. Elle en fait environ 7 300. Le tableau donne « 27 min » pour la charge rapide, la carte disait « 30 min » et le texte « 28 min ». |
| `07-…-replis-2`, `replis-3` (financement) | Comptant, crédit 370 €/mois, LOA 194 €/mois, LLD 206 €/mois : utile. | « aide à l'achat non déduite » alors que la fiche vient d'annoncer 3 620 €. « Coût total réel sur 4 ans 13 728 € » pour un achat comptant de 17 900 € la déroute. La revente est déduite, mais elle ne le comprend qu'en lisant les petites lignes. |
| `08-outils-simulateur-aides-…-1` | Le prix (17900) est déjà rempli. Elle tape 18500 et 1, et « RFR par part 18 500 € » se calcule tout seul. | Trois cases sont déjà cochées, dont « Plus de 10 km de trajet domicile-travail ». Elle fait 20 km par jour : est-ce 10 km dans chaque sens ? Elle ne sait pas si ça change sa prime. La barre du bas affiche déjà « 3 620 € à 4 830 € ». |
| `08-…-suite1` | « Vos aides en 2026 : 3 620 € … pour la Dacia Spring : prix ≈ 14 280 € » et « Leasing social : Non éligible… 18 500 € dépasse le plafond de 16 880 € ». C'est sa réponse, et elle est franche. | « Exemple publié par Renault … (Renault 5, Twingo, Renault 4) », alors qu'elle a choisi une Dacia. Le tableau « Détail des aides » redit « Exemple Renault : 3 620 € à 4 830 € ». Elle ne sait plus quel chiffre est le sien. |
| `08-…-suite2` à `suite6` | Les sources (service-public.gouv.fr) la rassurent. « Comment l'obtenir » est très concret : « avant de signer le bon de commande ». | Le texte dit « Le simulateur indique votre décile et votre catégorie », mais le résultat affiche seulement « Revenus au-dessus de 16 880 € par part ». La barre fixe « 3 620 € à 4 830 € » revient encore. |
| `09-comparatifs-citroen-e-c3-vs-dacia-spring-1` à `suite3` | Le tableau côte à côte est lisible, et le lexique « En clair » est bien placé. | L'ë-C3 coûte 20 390 €, au-dessus de son budget. Pourtant, avec une prime de 3 620 €, elle passerait sous 20 000 €. Le site ne le dit nulle part. Longueur de la Spring : « 3,85 m » dans le tableau. |
| `09-…-suite4` | « Verdict rapide » : la Spring gagne sur les 4 critères, mais « Meilleure note globale : Citroën ë-C3 (8/10 contre 6/10) ». L'explication suit. | Elle reste perplexe : pourquoi la moins bonne voiture gagne-t-elle tout ? « Charge la plus rapide » : la Spring l'emporte sans rappeler que cette charge est une option payante. |
| `09-…-suite5`, `suite6` | Le résumé chiffré est clair. | « Avec ses 3,73 mètres de longueur » contredit les 3,85 m du tableau. |

## 4. Chaque fonction

| Fonction | Trouvée | Comprise | Utile | Évidence |
|---|---|---|---|---|
| Filtre budget « < 20 000 € » | oui | oui | oui | 4/5 (résultats trop bas sur l'écran) |
| Tri « Prix croissant » | oui | oui | moyen (« Meilleure note » lui servirait mieux) | 4/5 |
| Cartes modèles | oui | oui | oui | 4/5 |
| Fiche modèle, « Fiche en bref » | oui | oui | oui | 4/5 |
| Lexique « En clair » | oui | oui | très | 5/5 |
| Financement replié (comptant, crédit, LOA, LLD) | oui, si elle l'ouvre | en partie | oui | 3/5 (« coût total réel » et « aide non déduite » troublent) |
| Simulateur d'aides prérempli | oui | oui | très | 4/5 |
| Barre fixe « Prime à l'achat (exemple Renault) » | oui, impossible à rater | non | nuisible ici | 2/5 |
| Comparatif ë-C3 contre Spring | oui | oui | moyen (hors budget) | 3/5 |
| Calcul du coût de recharge selon ses kilomètres | lien vu | oui | oui | 3/5 (non testé) |

## 5. Enchaînement et navigation

Le fil d'Ariane est présent partout. La fiche mène au simulateur avec le prix repris, et c'est le meilleur moment du parcours. Le menu a 7 rubriques claires.

Les points faibles :
- **Accueil :** les raccourcis commencent à « Moins de 25 000 € ». Il n'y en a pas pour 20 000 € alors que la page Modèles l'a.
- **Liste des modèles :** sur téléphone, les filtres repoussent les résultats deux écrans plus bas.
- **Simulateur :** rien ne mène vers les autres modèles du budget avec leur propre prime.
- **Comparatif :** la page proposée sort de son budget, sans lui signaler qu'avec la prime l'ë-C3 y rentrerait.

## 6. Difficultés classées

1. **Le simulateur (`08-…-1`, `08-…-suite1`, `08-…-suite2`) affiche deux montants.** Elle lit 3 620 € dans le résultat et « 3 620 € à 4 830 € » dans la barre fixe et dans « Détail des aides ». Elle ne sait plus combien elle touche.
   - **Recommandation :** quand un modèle est choisi, la barre et le détail affichent le montant du modèle.
   - **Texte :** « Prime à l'achat pour la Dacia Spring : 3 620 € (prix ≈ 14 280 €) ».
   - Garder « 3 620 € à 4 830 € » seulement quand aucun modèle n'est choisi.

2. **Une Dacia expliquée par un exemple Renault (`08-…-suite1`).** Elle croit à une erreur.
   - **Texte :** « Dacia fait partie du groupe Renault : la prime affichée par Dacia (3 620 €) est la même que celle de Renault pour les voitures fabriquées en Europe. »

3. **« dès 3 620 € » sur la fiche (`07-…-suite1`).** Elle se demande si elle pourrait toucher plus.
   - **Texte :** « 3 620 € de prime (offre Dacia au 11 décembre 2026) : votre montant exact selon vos revenus dans le simulateur ».

4. **Trois temps de charge rapide pour la même voiture** : 30 min (carte et comparatif), 28 min (texte), 27 min (tableau). Plus deux longueurs, 3,85 m et 3,73 m. Elle perd confiance dans les chiffres.
   - **Recommandation :** une seule valeur 10→80 % partout et une seule longueur.

5. **La charge rapide en option n'apparaît pas dans le prix (`07`, `09-…-suite4`).** Le verdict « Charge la plus rapide : Dacia Spring » la pousse vers une Spring dont la version à 17 900 € n'a peut-être pas cette charge.
   - **Texte :** « Charge rapide (option payante, non comprise dans 17 900 €) ».

6. **Le budget filtre le prix avant aide (`06`).** Elle rate l'ë-C3 (8/10, 20 390 €) et toute voiture qui passerait sous 20 000 € avec la prime.
   - **Recommandation :** sous « 5 modèles trouvés », ajouter une ligne.
   - **Texte :** « Avec la prime à l'achat, 3 autres modèles passent sous 20 000 € : voir ».

7. **Case cochée d'office « Plus de 10 km de trajet domicile-travail » (`08-…-1`).** Elle ne sait pas si ses 20 km par jour comptent, ni si la case change sa prime.
   - **Texte :** « Plus de 10 km entre domicile et travail (trajet aller) ».
   - Ajouter sous les cases : « Ces cases servent au leasing social ; elles ne changent pas la prime ». À corriger si elles changent bien la prime.

8. **Le financement de la fiche ne déduit pas l'aide (`07-…-replis-2`).** Elle voit en plus « Coût total réel 13 728 € » pour un achat à 17 900 €.
   - **Recommandation :** reprendre la prime de la fiche (3 620 €) par défaut.
   - **Texte :** « Coût après revente au bout de 4 ans : 13 728 € (vous payez 17 900 €, la voiture vaut encore environ 9 308 €) ».

## 7. À garder

- La phrase-résumé en tête de fiche : « à partir de 17 900 €, 190 km d'autonomie réelle… note 6/10 ».
- Les blocs « En clair », excellents pour une débutante.
- Le simulateur prérempli depuis la fiche, avec « RFR par part » calculé tout seul.
- Le refus franc du leasing social, chiffres à l'appui : « 18 500 € dépasse le plafond de 16 880 € ».
- « Comment l'obtenir » : « avant de signer le bon de commande », avec la liste des pièces à fournir.
- « 14 280 € une fois déduite la prime » : c'est exactement ce qu'elle voulait savoir.
- « Autonomie réelle » à côté de WLTP, et le coût de recharge en euros par mois.
- « 5 modèles trouvés », « Réinitialiser », et la phrase sur les modèles plus vendus neufs qui sont masqués.

## 8. Notes

Clarté : 8/10
Facilité : 7/10
Utilité : 7/10

*(Utilité : la réponse pour la Dacia Spring est là, 3 620 € et environ 14 280 €. Mais elle se brouille avec « 3 620 € à 4 830 € », et la prime des 4 autres modèles du budget n'est pas donnée. Facilité : elle trouve seule en moins de 2 minutes, mais en hésitant sur le montant.)*

---

Un seul cas est couvert. L'accueil et le menu n'ont été vus que sur leur premier écran, et le lien « Calculer le coût de recharge » n'a pas été suivi.
