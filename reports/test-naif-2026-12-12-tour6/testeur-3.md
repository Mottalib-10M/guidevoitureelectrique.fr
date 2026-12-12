# Test naïf : guidevoitureelectrique.fr, tour 6, testeur 3 (Roger, 68 ans, cherche une Zoe d'occasion entre 8 000 et 12 000 €)

J'ai ouvert les 40 images du lot dans l'ordre, puis aucune de la référence facultative.

## 1. Concept

**Après 5 secondes** (accueil `01-accueil-1`, ou la page Modèles `13-modeles-zoe-1` s'il arrive directement) : « C'est un guide des voitures électriques en France, avec les prix. » Le titre « Le guide de référence de la voiture électrique en France » et le sous-titre « 285 modèles neufs, d'occasion et utilitaires, avec le vrai prix… » sont nets. Il voit aussi tout de suite un bouton « Occasion » et une tuile « Occasion – Zoe, Leaf, i3, e-Golf… » avec la photo de la Zoe rouge : il se sent au bon endroit.

**Après 2 minutes** : « On tape le nom de la voiture, on a sa fiche, et pour l'occasion on me dit ce qu'il faut vérifier. Ça ne vend rien. » Rien ne ressemble à de la vente : aucun bouton « acheter », aucun formulaire de contact, et la mention « Gratuits, sans inscription » est rassurante. Pour sa méfiance, c'est un bon point.

- **Clair ?** Oui pour le principe. Moins pour la langue : le site est écrit pour quelqu'un qui connaît déjà les kWh, le WLTP, les segments B et C.
- **Pour qui ?** Pour un acheteur de voiture électrique, surtout neuve. L'occasion existe, mais comme un cas à part (« N'EST PLUS VENDUE NEUVE »).
- **Bénéfice concret pour Roger** : la liste « À vérifier avant d'acheter une Renault Zoe d'occasion » et une fourchette de prix d'occasion dans le guide.

## 2. Tout le monde peut-il comprendre ?

**Verdict : à moitié.** Roger obtient l'essentiel (quoi vérifier, ordre de prix), mais en traversant beaucoup de mots qu'il ne comprend pas, et le prix de SA Zoe n'est pas dit clairement.

Où ça décroche :
- **Sigles** : « kW », « kWh », « WLTP », « SOH », « CEE », « VE », « DC/AC », « Euro NCAP », « LOA ou LLD », « TCO », « normes CAFE », « segment B ». Certains sont expliqués (le bloc « En clair : kWh = … », « SOH : le pourcentage de capacité qui reste »), d'autres non (« VE » dans le fil d'Ariane et le bouton « Qu'est-ce qu'un VE ? », « Euro NCAP », « LOA ou LLD »).
- **Le premier chiffre en gros sur la fiche Zoe est « 35 100 € »**. Même avec « (pas un prix d'occasion) » écrit en petit dessous, Roger risque de croire qu'une Zoe coûte 35 000 € et de partir.
- **Le prix d'occasion est loin** : il faut aller dans le guide et descendre environ 4 écrans pour lire « entre 6 000 et 14 000 euros ».

## 3. Parcours écran par écran

| Capture | Ce que Roger croit / fait | Compris / coince |
|---|---|---|
| `13-modeles-zoe-1` | Il a tapé « zoe ». Il voit « 1 modèle trouvé » et la Zoe rouge avec l'étiquette « N'EST PLUS VENDUE NEUVE ». | **Compris.** Petit trouble : le titre reste « Tous les modèles électriques (285) » alors qu'il n'y en a qu'un. « calculateur de financement intégré » : il ne voit pas ce que c'est. « Inclure les 14 voiturettes sans permis » ne le concerne pas, il l'ignore. |
| `13-modeles-zoe-suite1` | Carte Zoe : « Occasion / dernier prix neuf 35100 € », « 315 km », « 338 L », « 50 kW », « 56 min », « 3h charge maison (borne 22 kW) ». | **Coince.** « Occasion » écrit à la place d'un prix, c'est bien, mais le seul chiffre en euros est 35 100 €. « 50 kW puissance borne rapide » et « 10→80 % » ne lui disent rien. Il comprend « 315 km ». Ensuite vient un grand blanc, qui fait penser que la page est finie. |
| `13-modeles-zoe-suite1` à `suite6` | Long texte « Panorama complet… », « segment B », « WLTP », SUV, « berlines premium… Porsche Taycan ». | **Décroche.** Rien sur la Zoe d'occasion. Il remonte ou abandonne cette page. Il ne doit pas rater que c'est la carte qu'il faut toucher, et rien ne lui dit « appuyez pour voir la fiche ». |
| `13-modeles-zoe-replis-*` | Identique aux captures sans replis. | Pas de repli à ouvrir sur cette page, rien à ajouter. |
| `14-modeles-renault-zoe-1` | Fiche « Renault Zoe ». L'encadré « Modèle arrêté : plus vendu neuf en France… Le prix indiqué est le dernier prix catalogue, pas un prix d'occasion. La fiche reste utile pour acheter d'occasion : voir les points à vérifier juste en dessous et notre guide de l'occasion. » | **Compris, et rassurant.** C'est exactement ce qu'il fallait lui dire. Une seule hésitation : « batterie 52 kWh » dans le chapeau. |
| `14-…-suite1` | « Fiche en bref » : « 35100 € » en très gros, « ≈ 221 km Sur autoroute à 130 km/h », « 3 arrêts pour 600 km d'autoroute… de 56 min chacun ». | **Coince.** Roger fait de petits trajets à Montauban et ne fera jamais 600 km d'autoroute. Ce bloc parle à un autre que lui. Le 35 100 € en vert gras reste le chiffre qui frappe. « Pas de prime pour l'occasion », c'est clair, mais « (CEE) » ne l'est pas, même avec l'explication en petit gris. |
| `14-…-suite2` | « À vérifier avant d'acheter une Renault Zoe d'occasion » : 1. batterie achetée ou louée, 2. certificat (SOH) avec les seuils 85 / 75-85 / 70 %, 3. prise de charge rapide sous la trappe, 4. année, batterie, kilométrage. | **Très bien compris.** C'est la réponse à la moitié de sa question. Phrases simples et actions concrètes : « Demandez le contrat », « Sans ce papier, n'achetez pas », « regardez sous la trappe ». |
| `14-…-suite3` | Point 4, puis le bouton vert « Voir les prix d'occasion et le guide complet », puis un paragraphe technique (109 ch, WLTP, 17,5 kWh, « 10,41 € pour une charge complète »). | **Compris.** Le bouton vert annonce clairement les prix d'occasion, il appuie. Le paragraphe suivant est trop technique pour lui. |
| `14-…-suite4` à `suite5` | Historique : « 22 kWh… 41 kWh (Z.E. 40) en 2016, puis 52 kWh… 2019 », « prise Combo… option à 1 000 € », « batterie pouvait être louée jusqu'à début 2021 », « zéro étoile à l'Euro NCAP en décembre 2021 ». | **À moitié.** Il retient « batterie louée » et « prise en option ». « Zéro étoile » l'inquiète sans qu'il comprenne ce qu'est l'Euro NCAP, ni s'il doit éviter les Zoe de 2021-2022. |
| `14-…-suite6` | « Prix neuf et occasion » : « faute de cote officielle, comparez plusieurs annonces… Notre guide de l'occasion donne des ordres de prix par modèle. » | **Compris, mais déçu** : toujours pas de prix sur la fiche. |
| `15-guides-…-1` | « Acheter une voiture électrique d'occasion : guide complet… », « Mis à jour le 12 décembre 2026 ». Sommaire : « les prix d'occasion par modèle (Zoe, Leaf, Tesla…) ». | **Compris.** La date récente rassure et le lien « prix d'occasion par modèle (Zoe…) » est le bon. Le fil d'Ariane « Acheter un VE d'occasion » et le bouton « Qu'est-ce qu'un VE ? » font buter sur « VE ». |
| `15-…-suite1` | Introduction : « parfois inférieurs à 10 000 euros pour les plus anciens ». | Compris, encourageant pour son budget. |
| `15-…-suite2` à `suite3` | SOH expliqué, « demandez au vendeur un certificat de batterie, un document d'une page ». | **Compris.** Cela recoupe la fiche et le rassure par la cohérence. |
| `15-…-suite3` à `suite4` | « la Renault Zoe… première génération (2013-2019) avec batterie de 22 ou 41 kWh se trouvent entre 6 000 et 14 000 euros », location de batterie « entre 70 et 120 euros par mois ». | **La réponse prix, enfin.** Mais il ne sait pas ce qu'il aura pour 8 000 à 12 000 € : une 22 ou une 41 kWh, de quelle année, avec combien de km d'autonomie ? Et quel prix pour une Zoe de 2019 et après (52 kWh) ? Rien. |
| `15-…-suite5` à `suite6` | Tesla, Kona, puis « Les points à vérifier lors de l'essai » : freinage régénératif, chargeur embarqué, « borne de recharge AC », pompe à chaleur, pneus. | **À moitié.** « Freinage régénératif », « AC » et « pompe à chaleur » ne lui disent rien. L'idée de tester le chauffage, il la comprend. |
| `15-…-replis-*` | Repli « Pour les curieux » ouvert : « prise OBD », « PID Reader », « Leaf Spy », « Recurrent EV Battery Report ». | Incompréhensible pour lui, mais c'est replié et annoncé « pour les curieux ». Il n'est pas gêné. |
| `02-menu-1` | Modèles, Marques, Comparatifs, Guides, Recharge, Acheter, Outils. | **Compris.** Il irait dans « Acheter » ou « Guides », mais aucune rubrique ne dit « Occasion ». |
| `01-accueil-1` | Titre, recherche, boutons de budget, « Occasion ». | **Très clair.** Le texte d'aide de la recherche est coupé : « Un modèle, une marque… ( ». |
| `01-accueil-suite1/2` | Cartes « Renault 5 E-Tech 28 490 € », « Dacia Spring 17 900 € ». | Compris, mais ce sont des voitures neuves, pas pour lui. |
| `01-accueil-suite3/4` | Tuiles « Quelle voiture électrique vous faut-il ? » dont « Occasion – Zoe, Leaf… ». | **Le meilleur point d'entrée pour Roger.** |
| `01-accueil-suite4` à `suite6` | « Comparatifs populaires » : plusieurs vignettes ont une moitié grise vide. | **Inquiète** : « le site est cassé ? Il manque des photos. » |
| `01-accueil-suite6` | « Les outils pour décider » : « Comptant, crédit, LOA ou LLD ? ». | Il ne comprend pas « LOA ou LLD ». « Guide d'achat » lui parle. |
| `01-accueil-suite10` à `suite12` | Long texte : « normes CAFE », « TCO », immatriculations, part de marché. | Décroche totalement. Il n'y va pas. |

## 4. Chaque fonction

| Fonction | Trouvée ? | Comprise ? | Utile pour lui ? | Évidence /5 |
|---|---|---|---|---|
| Recherche par nom (« zoe ») | Oui, en haut | Oui | Oui | 5 |
| Carte résultat Zoe | Oui | En partie (35 100 € trompeur, kW / min) | Oui, c'est le passage vers la fiche | 3 |
| Encadré « Modèle arrêté » | Oui | Oui | Oui, il désamorce le prix neuf | 4 |
| « Fiche en bref » | Oui | En partie | Faible (autoroute, arrêts) | 2 |
| « À vérifier avant d'acheter une Zoe d'occasion » | Oui | Oui | **Très utile** | 5 |
| Bouton « Voir les prix d'occasion et le guide complet » | Oui | Oui | Oui | 4 |
| Guide de l'occasion, partie prix | Après défilement | Oui | Oui, mais une fourchette large et sans le détail par version | 3 |
| Repli « Pour les curieux » | Oui | Non | Non, mais il n'est pas gêné | 3 |
| Tuile « Occasion » de l'accueil | Oui | Oui | Oui | 4 |
| Filtres (« Afficher les filtres… ») | Vu | Oui | Inutile pour son cas | 3 |
| Outils (LOA/LLD, recharge) | Vu | Non (sigles) | Non | 2 |
| Menu ☰ | Oui | Oui | Moyen : pas d'entrée « Occasion » | 3 |

## 5. Enchaînement et navigation

- Le chemin recherche « zoe » → fiche → encadré « Modèle arrêté » → liste à vérifier → bouton vert → guide de l'occasion est **logique et bien relié**. Chaque écran renvoie vers le suivant, sans impasse.
- **Rupture sur la page Modèles** : après l'unique carte viennent un grand blanc puis un long article qui n'a rien à voir avec la Zoe. Roger peut croire la page finie ou se perdre dans le texte.
- **Le bouton vert promet « les prix d'occasion »**, mais il arrive en haut d'un long guide. Il faut repérer le lien « les prix d'occasion par modèle (Zoe, Leaf, Tesla…) » ou descendre environ 4 écrans. La promesse n'est tenue qu'après effort.
- **Incohérence de chiffres** : la fiche annonce 315 km et 52 kWh, mais avec son budget, d'après le guide, il trouvera plutôt une Zoe de 22 ou 41 kWh. Le point 4 le signale (« une voiture plus ancienne a souvent une batterie plus petite »), sans dire combien de km il aura.
- **« 3h charge maison (borne 22 kW) »** : Roger comprendra « 3 h chez moi ». Rien de ce qui est visible ne dit ce que donne une prise ordinaire à la maison.

## 6. Difficultés classées

1. **Fiche Zoe, `14-…-suite1` : le 35 100 € en très gros.**
   - Ce qu'il vit : « C'est 35 000 € ? Pas pour moi. » Il risque de partir avant la liste à vérifier.
   - À faire : pour un modèle arrêté, mettre en tête de la Fiche en bref la fourchette d'occasion et descendre le prix neuf en petit.
   - Texte proposé : « D'occasion : environ 6 000 à 14 000 € selon l'année et la batterie » puis, en petit, « Dernier prix neuf : 35 100 € ».

2. **Guide, `15-…-suite3/4` : pas de prix par version.**
   - Ce qu'il vit : « Avec 8 000 à 12 000 €, j'ai quelle Zoe ? » Il n'a pas de réponse.
   - À faire : un petit tableau Zoe, repris sur la fiche.
   - Texte proposé : « 22 kWh (2013-2016) : ~ … € ; 41 kWh (2016-2019) : ~ … € ; 52 kWh (2019-2024) : ~ … € », avec pour chaque ligne les km réels.

3. **Fiche, `14-…-suite1` : un bloc autoroute qui ne le concerne pas.**
   - Ce qu'il vit : « 3 arrêts pour 600 km » ne veut rien dire pour ses petits trajets.
   - À faire : pour les citadines d'occasion, remplacer ce bloc par l'usage en ville.
   - Texte proposé : « En ville et alentour : environ 315 km, soit une semaine de petits trajets sans recharger. »

4. **Page Modèles, `13-modeles-zoe-suite1` : un grand blanc puis un article hors sujet.**
   - Ce qu'il vit : il croit la page finie, ou il lit des paragraphes sur les SUV et les Porsche.
   - À faire : sous un résultat unique, ajouter un lien direct, et masquer l'article quand une recherche est faite.
   - Texte proposé : « Voir la fiche Renault Zoe et ce qu'il faut vérifier d'occasion → ».

5. **Partout : les sigles « VE », « Euro NCAP », « LOA ou LLD », « AC/DC », « CEE ».**
   - Ce qu'il vit : il bute et se sent exclu.
   - À faire : écrire les mots en entier.
   - Textes proposés : « Acheter une voiture électrique d'occasion » au lieu de « Acheter un VE d'occasion » ; « Qu'est-ce qu'une voiture électrique ? » ; « Achat comptant, crédit ou location ? » au lieu de « Comptant, crédit, LOA ou LLD ? » ; « Note de sécurité (Euro NCAP) : 0 étoile ».

6. **Fiche, `14-…-suite5` : « zéro étoile à l'Euro NCAP » sans conseil.**
   - Ce qu'il vit : il est inquiet mais ne sait pas quoi faire.
   - À faire : ajouter une conséquence pratique.
   - Texte proposé : « Les Zoe vendues de fin 2019 à 2021 ont une protection réduite en cas de choc latéral ; préférez si possible une Zoe de 2022 ou après, ou une plus ancienne. » Ce conseil est à vérifier par le site, car je ne le déduis que du texte visible.

7. **Carte et fiche : « 3h charge maison (borne 22 kW) ».**
   - Ce qu'il vit : il croit qu'il chargera en 3 h sur sa prise.
   - À faire : donner aussi le temps sur une prise ordinaire.
   - Texte proposé : « 3 h sur une borne puissante ; sur une prise normale de la maison, comptez une nuit ou plus. »

8. **Accueil, `01-accueil-suite4` à `suite6` : vignettes de comparatifs à moitié grises.**
   - Ce qu'il vit : « Il manque des photos, le site est-il sérieux ? »
   - À faire : mettre une photo ou retirer la case vide.

Point annexe : le texte d'aide de la recherche de l'accueil est coupé (« Un modèle, une marque… ( »). Il faut le raccourcir, par exemple « Ex. : Zoe, Clio, Tesla ».

## 7. À garder

- L'encadré « Modèle arrêté : plus vendu neuf en France… pas un prix d'occasion… voir les points à vérifier juste en dessous ». Il est honnête et oriente bien.
- La liste « À vérifier avant d'acheter une Renault Zoe d'occasion » : 4 points, des verbes d'action, « Sans ce papier, n'achetez pas ». C'est le meilleur moment du parcours.
- Le bouton vert « Voir les prix d'occasion et le guide complet ».
- La phrase « La batterie est-elle achetée ou louée ? » et le coût de la location « entre 70 et 120 euros par mois ».
- Le bloc « En clair : kWh = … comme la taille d'un réservoir » : il en faudrait plus de ce genre.
- « Mis à jour le 12 décembre 2026 » et « Gratuits, sans inscription » : ils rassurent un lecteur méfiant.
- La tuile « Occasion – Zoe, Leaf, i3, e-Golf… » sur l'accueil.
- Les replis « Pour les curieux » : ils cachent bien le jargon technique.

## 8. Notes

Clarté : 7/10
Facilité : 6/10
Utilité : 7/10

---
Ce que je n'ai pas fait : je n'ai ouvert aucune image de la « Référence facultative ».

Ce qui reste à vérifier : le conseil sur l'Euro NCAP (difficulté 6) et la charge sur une prise de la maison (difficulté 7) sont des suggestions. Je les déduis seulement du texte visible, il faut les contrôler avant de les publier.
