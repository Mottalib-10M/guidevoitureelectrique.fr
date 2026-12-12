# Test naïf guidevoitureelectrique.fr, tour 4, testeur 3 : Josette, 66 ans, Angers, cherche une Zoe d'occasion entre 8 000 et 12 000 €

J'ai ouvert les 40 images du lot, dans l'ordre. Je n'ai ouvert aucune image de la référence facultative.

## 1. Concept

**Après 5 secondes** (`01-accueil-1`) : « C'est un guide sur les voitures électriques en France. » Le titre « Le guide de référence de la voiture électrique en France » est clair. Le bouton « Occasion » est visible dès le premier écran, et ça la rassure : « Il y a un coin pour moi. » Rien ne cherche à lui vendre quelque chose (pas de « Demander un devis »), et sa méfiance retombe.

**Après 2 minutes** : « C'est un catalogue de toutes les voitures électriques, avec une fiche par voiture et des conseils. Pour la Zoe, ils me disent quoi regarder avant d'acheter. Mais le prix qu'ils mettent en gros, 35 100 €, ce n'est pas le mien. »

- **Pour qui** : celui qui achète une voiture électrique, surtout neuve. L'occasion est traitée, mais à côté.
- **Bénéfice concret pour elle** : la liste « À vérifier avant d'acheter une Renault Zoe d'occasion ». C'est exactement sa question.
- **Ce qui manque** : le prix d'occasion de la Zoe. Il n'apparaît que dans le guide, au 4e écran, au milieu d'un paragraphe.

## 2. Tout le monde peut-il comprendre ?

**Verdict : oui pour l'essentiel sur la fiche Zoe. Non dès qu'elle quitte la liste « À vérifier ».**

Là où ça décroche :
- **Le gros chiffre « 35 100 € »** répété partout : la carte, le chapeau de la fiche, la « Fiche en bref ». Elle risque de croire que la Zoe est hors de son budget avant de lire l'encadré gris.
- **« Aucune en occasion »** en gros caractères gris. Elle le lit comme « il n'y a aucune Zoe en occasion ». Le sous-titre « Prime à l'achat (CEE) » est en petit et ne corrige pas ce premier sens.
- **Les sigles** : « VE » (fil d'Ariane, titres, boutons), WLTP, kWh, kW, DC/AC, SOH, OBD, « PID Reader », « Leaf Spy », « Recurrent EV Battery Report », « segment B », CAFE, TCO, PFA. Le pavé « En clair » de la fiche est une bonne idée, mais il n'explique que kWh, kW et CEE.
- **Le guide de l'occasion** est un long texte de magazine sans intertitre « Prix ». Elle lit lentement et s'arrêtera avant le passage Zoe.

## 3. Parcours écran par écran

| Fichier | Ce qu'elle voit / pense | Compris / coince |
|---|---|---|
| `14-modeles-zoe-1` | « Tous les modèles électriques (285) ». Elle a tapé « zoe » et voit Type, Budget, Autonomie… mais pas de résultat. | **Coince** : « Ça n'a rien trouvé ? » Le résultat est deux écrans plus bas, sous tout le bloc de filtres. |
| `14-modeles-zoe-suite1` | « 1 modèle trouvé », photo rouge, bandeau « N'EST PLUS VENDUE NEUVE », « 6/10 », « 35 100 € dernier prix neuf ». | Compris qu'elle a trouvé sa voiture. **Inquiète** : « Plus vendue, elle n'aura plus de pièces ? » et « 35 100 €, c'est trop cher. » |
| `14-modeles-zoe-suite2` | Fin de la carte : « 50 kW puissance borne rapide », « 56 min borne rapide, 10→80 % », étiquette « occasion ». Ensuite un grand blanc, puis « Panorama complet… ». | L'étiquette « occasion » rassure. Les kW et « 10→80 % » lui échappent. Le grand blanc lui fait croire que c'est fini. |
| `14-modeles-zoe-suite3` à `suite6` | Long texte sur les « segments », « segment B », « 250 à 400 km WLTP », « kWh/100 km », SUV, berlines. | **Décroche** : rien sur la Zoe d'occasion. Elle remonte ou abandonne. |
| `14-modeles-zoe-replis-1` à `suite3` | Mêmes écrans, avec les listes « Marque » et « Trier par » ouvertes (Prix croissant, Meilleure note…). | Compris, mais inutile pour elle. |
| `15-modeles-renault-zoe-1` | Fiche : « Renault Zoe : dernier prix neuf 35 100 €… batterie 52 kWh, note 6/10 ». Encadré « Modèle arrêté : plus vendu neuf en France… pas un prix d'occasion… voir les points à vérifier juste en dessous et notre guide de l'occasion ». | **Compris** grâce à l'encadré. C'est le premier écran qui lui parle vraiment. Le crédit photo « CC BY-SA 3.0 DE » est du chinois pour elle, sans gêne. |
| `15-…-suite1` | « Fiche en bref » : 35 100 €, 315 km, « ≈ 221 km sur autoroute à 130 km/h », « 3 arrêts pour 600 km d'autoroute », 50 kW, 338 L, 6/10, **« Aucune en occasion »**. | Autoroute et arrêts : « ça ne me concerne pas, je fais mes courses. » **« Aucune en occasion » est mal compris.** |
| `15-…-suite2` | « En clair : kWh = … comme la taille d'un réservoir ». Puis « À vérifier avant d'acheter une Renault Zoe d'occasion » : 1. batterie achetée ou louée ; 2. certificat d'état de la batterie, « Sans ce papier, n'achetez pas » ; 3. prise de charge rapide. | **Très bien compris.** C'est sa réponse. Seul « SOH » est un sigle de plus, mais il est expliqué. |
| `15-…-suite3` | 4. « L'année, la batterie et le kilométrage… garantie batterie restante (souvent 8 ans ou 160 000 km) ». Bouton vert « Voir les prix d'occasion et le guide complet ». | Compris. Le bouton promet les prix : elle appuie. Le texte suivant (« 109 ch… WLTP… tarif réglementé unique (option Base)… 10,41 € pour une charge complète ») est trop technique, mais « environ 3,5 € aux 100 km » lui parle. |
| `15-…-suite4`, `suite5` | « courant continu, dit DC… alternatif, dit AC… sur 22 kW ». Historique : « Flins… 419 908 exemplaires… 22 kWh, 41 kWh (Z.E. 40)… phase 2 de 2019… zéro étoile à l'Euro NCAP… airbag latéral de tête ». | Lecture pénible. **« Zéro étoile » l'inquiète vraiment** (sécurité), mais rien ne lui dit quoi faire de cette information : quelle année éviter ? |
| `15-…-suite6` | « Prix neuf et occasion : … Ce n'est pas son prix d'occasion : faute de cote officielle, comparez plusieurs annonces… Notre guide de l'occasion donne des ordres de prix par modèle. » | Compris, mais **frustrée** : « Donc vous ne me dites pas le prix. » Elle est renvoyée ailleurs une deuxième fois. |
| `16-…-guide-1` | « Acheter un VE d'occasion », « Mis à jour le 12 décembre 2026 ». Chapeau : « comment vérifier la batterie (SOH), meilleurs modèles, prix du marché… ». Boutons « Qu'est-ce qu'un VE ? », « Bilan marché 2025-2026 ». | « VE ? » non expliqué. La date récente rassure. Aucun bouton « Prix » ni « Zoe » parmi les raccourcis. |
| `16-…-suite1` | « parfois inférieurs à 10 000 euros pour les plus anciens ». | **Rassure** sur son budget. |
| `16-…-suite2`, `suite3` | SOH, « Le plus simple : demandez au vendeur un certificat de batterie » (en gras). Puis « prise OBD », « clé OBD Renault avec la plateforme PID Reader », « Recurrent EV Battery Report », « tension des cellules ». | Le gras est retenu. Le reste la noie. Seuils 85 / 75 / 70 % : compris, et cohérents avec la fiche. |
| `16-…-suite4` | « la Renault Zoe reste la voiture électrique d'occasion la plus vendue… première génération (2013-2019) avec batterie de 22 ou 41 kWh se trouvent entre 6 000 et 14 000 euros… loyer mensuel de la batterie (entre 70 et 120 euros par mois) ». | **Enfin sa réponse sur le prix**, mais au milieu d'un paragraphe. Elle ne sait pas si, à 8 000 €, elle aura une 22 ou une 41 kWh, ni ce que ça change pour ses trajets. Rien sur les Zoe 52 kWh d'après 2019. |
| `16-…-suite5`, `suite6` | Nissan Leaf, Tesla, e-208, Kona… puis « Les points à vérifier lors de l'essai » : « freinage régénératif », « borne de recharge AC », « puissance nominale du chargeur embarqué ». | Hors sujet, puis trop technique pour un essai qu'elle fera seule. |
| `02-menu-1` | Modèles, Marques, Comparatifs, Guides, Recharge, Acheter, Outils. | Lisible. Elle appuierait sur « Acheter », mais rien ne dit « Occasion ». |
| `01-accueil-1` à `suite12` | Recherche + boutons (« Occasion », « Mes aides à l'achat »), « Les plus recherchées », « Les moins chères », « Quelle voiture électrique vous faut-il ? » avec la carte « Occasion — Zoe, Leaf, i3, e-Golf… » et la photo de la Zoe, comparatifs, « Les outils pour décider — Gratuits, sans inscription. », marques, guides, puis un long texte (CAFE, TCO, PFA, Avere). | La carte « Occasion » avec la Zoe est la meilleure porte pour elle. « Gratuits, sans inscription » rassure. Le long texte du bas ne sera pas lu. |
| `03-modeles-1` | Même page Modèles, vide. | Compris. |

## 4. Fonctions

| Fonction | Trouvée ? | Comprise ? | Utile pour elle ? | Évidence /5 |
|---|---|---|---|---|
| Recherche « zoe » sur Modèles | Oui | Oui, mais le résultat est caché sous les filtres | Oui | 3 |
| Bouton / carte « Occasion » de l'accueil | Oui, premier écran et carte avec photo de Zoe | Oui | Oui (le chemin probable) | 4 |
| Filtres Budget (« < 20 000 € »…) | Oui | **Mal compris** : elle croira que c'est son budget d'occasion, alors que ce sont des prix neufs, et la Zoe disparaîtrait | Non, c'est même un piège | 2 |
| Fiche Zoe, encadré « Modèle arrêté » | Oui | Oui | Oui | 4 |
| « Fiche en bref » | Oui | Partiellement (« Aucune en occasion » mal lu, autoroute inutile) | Faible | 2 |
| « À vérifier avant d'acheter une Renault Zoe d'occasion » | Oui, 3e écran de la fiche | Oui, très clair | **Très utile** : c'est sa réponse | 5 |
| Bouton « Voir les prix d'occasion et le guide complet » | Oui | Oui | Promesse à moitié tenue : le prix est noyé | 3 |
| Guide de l'occasion | Oui | En partie (jargon) | Moyennement : la fourchette 6 000 à 14 000 € existe mais est difficile à trouver | 2 |
| Note « 6/10 » | Oui | Oui (« La note sur 10… est la nôtre ») | Peu | 3 |
| Menu | Oui | Oui | Pas d'entrée « Occasion » | 3 |

## 5. Enchaînement et navigation

- **Le chemin Modèles → fiche Zoe → guide se suit bien.** Chaque page renvoie à la suivante, avec le fil d'Ariane (« Accueil / Renault / Renault Zoe »).
- **Elle est renvoyée deux fois pour le prix** : l'encadré gris, puis « Prix neuf et occasion », l'envoient au guide, où il faut encore lire 4 écrans de texte. C'est la principale perte de temps.
- **Page Modèles** : après une recherche, le résultat n'est pas visible sur l'écran affiché. Sous la carte, un grand blanc puis un long texte font croire que la page est finie ou hors sujet.
- **Ce qui ne va pas ensemble d'un écran à l'autre** :
  - le prix mis en avant est un prix neuf (35 100 €) sur un site qui promet « le vrai prix » à l'accueil ;
  - le guide parle de « première génération (2013-2019) » avec 22 ou 41 kWh, alors que la fiche dit « sur le marché depuis 2012 » et « 52 kWh à partir de la phase 2 de 2019 ». Elle ne sait pas dans quelle case se trouve une Zoe de 2019 ;
  - la fiche annonce « 56 min » en borne rapide, puis précise que beaucoup de Zoe d'occasion n'ont pas cette prise.

## 6. Difficultés classées

1. **Pas de prix d'occasion sur la fiche Zoe** (`15-…-1`, `suite1`, `suite6`)
   - **Vécu** : « 35 100 € ? Hors budget… Ah non, c'est le prix neuf. Mais alors combien ? » Elle est renvoyée au guide.
   - **Recommandation** : mettre la fourchette du guide directement sur la fiche, à la place du « 35 100 € » dans la « Fiche en bref » pour un modèle arrêté.
   - **Texte** : « Prix d'occasion constaté : environ 6 000 à 14 000 € selon l'année et la batterie (22 ou 41 kWh). Les Zoe de 2020 et après (52 kWh) coûtent plus cher. »
2. **« Aucune en occasion » se lit comme « aucune Zoe d'occasion »** (`15-…-suite1`)
   - **Texte** : « Prime à l'achat : aucune pour une voiture d'occasion ».
3. **Résultat de recherche invisible** (`14-modeles-zoe-1`)
   - **Vécu** : elle tape « zoe » et ne voit rien.
   - **Recommandation** : afficher « 1 modèle trouvé » et la carte juste sous le champ de recherche, ou replier les filtres quand une recherche est tapée.
4. **Le filtre Budget est un piège pour l'occasion** (`14-modeles-zoe-1`)
   - **Texte** : « Budget (prix neuf) ». Ajouter à côté un bouton « Voitures d'occasion ».
5. **Le prix de la Zoe est enfoui dans le guide** (`16-…-suite4`)
   - **Recommandation** : un tableau court en haut du guide (modèle, années, batterie, prix d'occasion, autonomie réelle) et un raccourci « Prix par modèle » parmi les boutons du haut.
6. **Sigles non expliqués** : « VE », OBD, PID Reader, Leaf Spy, AC/DC, WLTP (`16-…-1`, `suite3`, `suite6`, `15-…-suite3`, `suite4`)
   - **Texte** : « Acheter une voiture électrique d'occasion » au lieu de « Acheter un VE d'occasion ».
   - **Recommandation** : replier le paragraphe « Pour les curieux… OBD… » sous « Pour aller plus loin ».
7. **« Zéro étoile à l'Euro NCAP » sans conseil pratique** (`15-…-suite5`)
   - **Vécu** : la sécurité, c'est ce qui l'inquiète le plus.
   - **Texte** : « Sécurité : les Zoe vendues de fin 2019 à 2021 ont perdu un airbag ; à partir de 2022, le freinage d'urgence automatique est de série. Si possible, préférez une Zoe de 2022 ou après. »
8. **Bandeau « N'EST PLUS VENDUE NEUVE » seul** (`14-modeles-zoe-suite1`)
   - **Vécu** : il fait craindre l'absence de pièces et d'entretien.
   - **Texte** : « Arrêtée en 2024 — très répandue en occasion ». Une ligne sur l'entretien rassurerait (le site n'en dit rien sur ces écrans).

## 7. À garder

- La liste **« À vérifier avant d'acheter une Renault Zoe d'occasion »** : numérotée, concrète (« regardez sous la trappe de charge »), avec la consigne nette « Sans ce papier, n'achetez pas ». C'est le meilleur du site pour elle.
- L'encadré gris **« Modèle arrêté »**, qui dit honnêtement que le prix n'est pas un prix d'occasion.
- **« En clair : kWh = … comme la taille d'un réservoir »**. Le principe est à étendre.
- **« Gratuits, sans inscription »**, aucune pression commerciale, « Mis à jour le 12 décembre 2026 », crédits photo : tout cela inspire confiance.
- La carte d'accueil **« Occasion — Zoe, Leaf, i3, e-Golf… »** avec la photo de la Zoe, et le bouton « Occasion » dès le premier écran.
- « environ 3,5 € aux 100 km » : un chiffre qui parle à une retraitée.

## 8. Notes

Clarté : 7/10
Facilité : 6/10
Utilité : 7/10

Clarté : elle sait dès l'accueil que c'est un guide de la voiture électrique, mais comprend seulement sur la fiche que l'occasion est traitée à part. Facilité : elle arrive à la liste de vérification en hésitant (résultat caché, grand blanc), et au prix seulement en fouillant le guide. Utilité : la partie « que vérifier » répond pleinement ; la partie « combien » est générale (6 000 à 14 000 € pour 22 ou 41 kWh), sans lui dire ce que valent ses 8 000 à 12 000 €.

Le test s'appuie uniquement sur les captures du lot. Je n'ai ouvert aucune image de référence facultative, et les pages coupées après 6 écrans peuvent contenir plus loin un tableau de prix que je n'ai pas vu.
