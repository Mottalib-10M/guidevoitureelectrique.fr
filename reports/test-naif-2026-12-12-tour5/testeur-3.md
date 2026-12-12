# Test naïf : guidevoitureelectrique.fr, tour 5, testeur 3

**Persona** : Michel, 65 ans, retraité SNCF à Poitiers, cherche une Renault Zoe d'occasion entre 8 000 et 12 000 €.

---

## 1. Concept

**Après 5 secondes** (accueil, `01-accueil-1`) : « Le guide de référence de la voiture électrique en France. 285 modèles neufs, d'occasion et utilitaires, avec le vrai prix… » Michel comprend que c'est un guide sur les voitures électriques, et le mot « d'occasion » est là dès le sous-titre. Il remarque aussi les boutons « Occasion » et « Mes aides à l'achat ». Rien n'a l'air d'une boutique, ce qui le rassure.

Dans son cas, pourtant, il arrive sur la page Modèles avec « zoe » tapé (`13-modeles-zoe-1`). Le premier chiffre qu'il lit en gras est **« 35 100 € dernier prix neuf »**. Sa première pensée : « 35 000 € ? Je n'ai pas ce budget, ce n'est pas pour moi. » Le bandeau « N'EST PLUS VENDUE NEUVE » et l'étiquette « occasion » le retiennent un peu.

**Après 2 minutes** : sur la fiche Zoe, il comprend que c'est un site d'information qui explique quoi vérifier. La liste « À vérifier avant d'acheter une Renault Zoe d'occasion » est exactement ce qu'il cherchait. Son prix d'occasion, en revanche, il ne l'a toujours pas. Il le trouvera seulement dans le guide de l'occasion, au 5e écran.

- **Pour qui ?** Toute personne qui hésite à acheter une électrique, neuve ou d'occasion. Le site est surtout taillé pour le neuf.
- **Bénéfice concret pour Michel** : la liste de vérifications (batterie louée, certificat batterie, prise de charge rapide, année) et une fourchette de prix (6 000 à 14 000 €) cachée dans le guide.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour l'essentiel, mais Michel décroche à quatre endroits.**

- **Les gros chiffres du neuf.** « 35 100 € » apparaît trois fois en grand (la carte de résultat, le sous-titre de la fiche, le « Fiche en bref » en vert) avant toute mention d'un prix d'occasion.
- **Les sigles.** SOH, WLTP, kWh, kW, CEE, DC/AC, Combo, Euro NCAP, VE, RFR, LOA/LLD, TCO, CAFE, PFA. Plusieurs sont expliqués (l'encadré « En clair », SOH, WLTP), mais pas tous : Euro NCAP, Combo, VE, TCO, CAFE ne le sont pas.
- **Le guide de l'occasion.** Avant la fourchette de prix, il faut traverser un long passage technique : « prise OBD », « Leaf Spy », « clé OBD Renault avec la plateforme PID Reader », « Recurrent EV Battery Report ». Michel lit lentement et risque d'abandonner là.
- **La page Modèles.** Après l'unique résultat, elle enchaîne sur un long texte général (« segment B », « segment C », berlines premium) sans rapport avec sa question.

## 3. Parcours écran par écran

| Fichier | Ce qu'il voit | Compris / coince |
|---|---|---|
| `13-modeles-zoe-1` | Une recherche « zoe », « 1 modèle trouvé », une Zoe rouge, « N'EST PLUS VENDUE NEUVE », « 6/10 » | **Compris** : c'est bien sa voiture. « Fiches complètes… calculateur de financement intégré » ne lui parle pas. |
| `13-modeles-zoe-suite1` | La carte : 35 100 € dernier prix neuf, 315 km, 338 L, 50 kW, 56 min, 3h, les étiquettes « citadine », « fabriquée en France », « occasion » | **Coince** : 35 100 € l'effraie. Il ne sait pas ce que sont « 50 kW » ni « 10→80 % ». « 3h charge domicile » lui fait croire qu'une prise de maison suffit en 3 heures. Il y a ensuite un grand vide blanc, puis « Panorama complet… » : il peut croire que la page est finie, ou que la suite parle de sa Zoe. |
| `13-modeles-zoe-suite2` à `suite6` | Un texte général sur les segments, les SUV, les berlines premium (Porsche Taycan…) | **Coince** : aucun rapport avec sa question. « segment B », « WLTP », « kWh/100 km » sans explication à cet endroit. Il perd du temps. |
| `13-modeles-zoe-replis-1` à `suite3` | Identiques aux précédentes | Rien de plus pour lui. |
| `14-modeles-renault-zoe-1` | La fiche Zoe, « dernier prix neuf 35 100 € », l'encadré « Modèle arrêté : plus vendu neuf en France » | **Compris et rassurant** : « Le prix indiqué est le dernier prix catalogue, pas un prix d'occasion. La fiche reste utile pour acheter d'occasion ». C'est le meilleur écran pour lui. |
| `14-…-suite1` | Le « Fiche en bref » : 35 100 € encore, « ≈ 221 km sur autoroute à 130 km/h », « 3 arrêts pour 600 km d'autoroute », « Pas de prime pour l'occasion — Prime à l'achat (CEE) » | **Partiel** : l'autoroute ne le concerne pas (trajets en ville). « Pas de prime pour l'occasion » est clair et honnête. L'encadré « En clair » (kWh = réservoir) l'aide vraiment. |
| `14-…-suite2` | « À vérifier avant d'acheter une Renault Zoe d'occasion » : les points 1 à 3 | **Très bien compris** : « Demandez le contrat », « Sans ce papier, n'achetez pas », « regardez sous la trappe ». Des phrases simples et des gestes concrets. |
| `14-…-suite3` | Le point 4, le bouton vert « Voir les prix d'occasion et le guide complet », puis le texte | **Compris** : le bouton promet son prix et il appuie dessus. Le texte qui suit (« 109 ch », « tarif réglementé unique (option Base) ») est plus lourd. |
| `14-…-suite4` | « courant continu, dit DC », « 3h (0-100 % sur 22 kW) », l'histoire de la Zoe, les trois batteries (22, 41, 52 kWh) | **Partiel** : il apprend que les batteries ont changé selon l'année, ce qui est utile. Il ne sait pas si sa prise de garage fait 22 kW (non) ; personne ne le lui dit. |
| `14-…-suite5` | La prise Combo en option à 1 000 €, la batterie louée jusqu'en 2021, « zéro étoile à l'Euro NCAP en décembre 2021 » | **Inquiète** : « zéro étoile », c'est dangereux ? Aucun conseil derrière (quelles années éviter, que regarder). « Euro NCAP » n'est pas expliqué. |
| `14-…-suite6` | « Prix neuf et occasion » : « faute de cote officielle, comparez plusieurs annonces… Notre guide de l'occasion donne des ordres de prix par modèle » | **Déçu** : la section s'appelle « Prix … occasion » mais ne donne aucun prix. Il est renvoyé ailleurs. |
| `15-…-guide-1` | « Acheter une voiture électrique d'occasion : guide complet », les puces « Qu'est-ce qu'un VE ? »… | **Compris**. « VE » dans le fil d'Ariane et « (SOH) » dans le sous-titre lui restent obscurs. Pas de sommaire pour sauter aux prix. |
| `15-…-suite1` | L'introduction : « parfois inférieurs à 10 000 euros pour les plus anciens » | **Rassuré** : son budget est réaliste. |
| `15-…-suite2` / `suite3` | Le SOH expliqué (« état de santé… en pourcentage »), puis OBD, Leaf Spy, PID Reader, Recurrent | **Le début est compris** (« Le plus simple : demandez au vendeur un certificat »). **La suite coince** : c'est du jargon pour bricoleurs. Il risque d'arrêter de lire ici. |
| `15-…-suite4` | « la Renault Zoe reste la voiture électrique d'occasion la plus vendue… première génération (2013-2019) avec batterie de 22 ou 41 kWh se trouvent entre 6 000 et 14 000 euros », loyer batterie de 70 à 120 €/mois | **C'est sa réponse.** Il ne sait pas pour autant ce qu'il aura pour 10 000 € : une 22 ou une 41 kWh ? Quelle année ? Et la Zoe 52 kWh (2019 et après) n'a aucun prix. |
| `15-…-suite5` / `suite6` | Leaf, Tesla, e-208, Kona, puis les points à vérifier pendant l'essai (« freinage régénératif », « borne de recharge AC ») | Utile en partie. « Freinage régénératif » est expliqué par le geste (« en levant le pied »), ce qui est bien. |
| `02-menu-1` | Modèles, Marques, Comparatifs, Guides, Recharge, Acheter, Outils, chacun avec un « + » | **Hésite** : l'occasion est-elle dans « Acheter » ou dans « Guides » ? Aucune rubrique « Occasion » visible. (Le parcours annonce des rubriques dépliées mais la capture les montre fermées : je n'ai pas vu leur contenu.) |
| `01-accueil-1` | Le titre, la recherche (texte d'aide coupé : « Un modèle, une marque… ( »), les boutons de budget, « Occasion » | **Clair**. Le bouton « Occasion » est son chemin. Les tranches de budget commencent à « Moins de 25 000 € », rien n'approche ses 8 000 à 12 000 €. |
| `01-accueil-suite1` / `suite2` | « Les plus recherchées », « Les moins chères » (Dacia Spring 17 900 €) | Tout est neuf : « les moins chères » coûtent plus que son budget. |
| `01-accueil-suite3` | Les tuiles « Quelle voiture électrique vous faut-il ? », dont **« Occasion — Zoe, Leaf, i3, e-Golf… »** avec une Zoe rouge | **Très parlant** pour lui : c'est la bonne porte. Elle arrive pourtant au 4e écran. |
| `01-accueil-suite4` à `suite8` | Les comparatifs (tous des modèles neufs), « Les outils pour décider » (« LOA ou LLD ? »), les marques, les guides populaires | « LOA ou LLD » ne lui dit rien. Aucun guide occasion dans « Guides populaires ». |
| `01-accueil-suite9` à `suite12` | Un long texte : « PFA », « Avere-France », « normes CAFE », « TCO », des fautes (« reserve aux passionnes », « eux-memes », « a 360 degrés », « prêt a franchir », « inférieur a celui ») | Pas lu. Les fautes d'accents donnent une impression de négligence à un lecteur attentif comme lui. |
| `03-outils-simulateur-aides-1` | Le simulateur d'aides : « Revenu fiscal de référence », « RFR par part », « score environnemental », bandeau du bas « Prime à l'achat (exemple Renault) 3 620 € à 4 830 € » | **Trompeur pour lui** : il peut croire qu'il touchera près de 4 000 € sur sa Zoe d'occasion. Il faut avoir retenu le « Pas de prime pour l'occasion » de la fiche pour comprendre que non. |

## 4. Chaque fonction

| Fonction | Trouvée ? | Comprise ? | Utile pour Michel ? | Évidence /5 |
|---|---|---|---|---|
| Recherche par nom (« zoe ») | Oui | Oui, « 1 modèle trouvé » | Oui | 4/5 |
| Carte de résultat | Oui | En partie (kW, 10→80 %) | Moyenne : le prix neuf trompe | 3/5 |
| Encadré « Modèle arrêté » | Oui | Oui | Oui, il désamorce le 35 100 € | 4/5 |
| « Fiche en bref » | Oui | En partie | Faible (autoroute, prix neuf) ; l'encadré « En clair » est utile | 3/5 |
| Liste « À vérifier avant d'acheter » | Oui | Oui | **Très utile** | 5/5 |
| Bouton « Voir les prix d'occasion et le guide complet » | Oui | Oui | Oui, mais le prix est loin dans la page d'arrivée | 4/5 |
| Section « Prix neuf et occasion » de la fiche | Oui | Oui | Décevante : aucun prix | 2/5 |
| Guide de l'occasion | Oui | Le début oui, le milieu non | Oui, la fourchette 6 000 à 14 000 € s'y trouve | 3/5 |
| Puces en tête du guide | Oui | Oui | Non : aucune ne mène aux prix ni à la Zoe | 2/5 |
| Tuile « Occasion » de l'accueil | Oui (4e écran) | Oui | Très bonne porte d'entrée | 3/5 (trop bas) |
| Menu | Oui | Les rubriques oui, le contenu non vu | Incertain : pas de rubrique « Occasion » | 2/5 |
| Simulateur d'aides | Oui | Non (RFR, parts, CEE) | Non, et trompeur pour un achat d'occasion | 1/5 |

## 5. Enchaînement et navigation

- **Bon enchaînement** : recherche, puis fiche, puis liste de vérifications, puis bouton vers le guide. Le chemin est logique et le bouton vert dit ce qu'il fait.
- **Rupture 1** : la section « Prix neuf et occasion » de la fiche renvoie au guide sans donner de chiffre. Le guide ne mène pas directement à la Zoe : pas d'ancre, pas de sommaire. Michel doit faire défiler quatre écrans, jargon OBD compris.
- **Rupture 2** : sous l'unique résultat de la page Modèles, un grand vide blanc puis un long texte général. On ne sait pas où « s'arrête » la réponse.
- **Fils d'Ariane** présents et lisibles (« Accueil / Renault / Renault Zoe »), ce qui rassure.
- **Incohérence** sur les seuils batterie, présente à la fois sur la fiche et dans le guide : « au-dessus de 85 % c'est bon ; entre 75 et 85 %… ; sous 70 %, usée ». Que faire entre 70 et 75 % ? Michel le remarquera s'il a un chiffre précis en main.
- **Incohérence** sur la recharge : la fiche annonce « 3h charge domicile » mais précise ailleurs « 3h (0-100 % sur 22 kW) ». Une prise de maison ordinaire ne fait pas 22 kW. Michel croira qu'il rechargera en 3 heures dans son garage.

## 6. Difficultés classées

1. **Aucun prix d'occasion sur la carte ni sur la fiche** (`13-modeles-zoe-suite1`, `14-…-1`, `14-…-suite1`, `14-…-suite6`).
   - **Vécu** : 35 100 € trois fois en gros, il pense « trop cher pour moi ». La section « Prix neuf et occasion » ne donne pas de chiffre.
   - **Recommandation** : pour les modèles arrêtés, mettre une fourchette d'occasion en tête. Par exemple : « **D'occasion : environ 6 000 à 14 000 €** selon l'année et la batterie (dernier prix neuf : 35 100 €) ». Sur la carte, remplacer « 35 100 € dernier prix neuf » par « 6 000–14 000 € d'occasion ».
2. **La fourchette de prix est noyée dans le guide** (`15-…-suite2` à `suite4`).
   - **Vécu** : il doit traverser OBD, Leaf Spy, PID Reader et Recurrent avant d'arriver à la Zoe.
   - **Recommandation** : ajouter en haut du guide un sommaire ou un tableau « Prix d'occasion par modèle » (Zoe 22 kWh / 41 kWh / 52 kWh, par année), et faire pointer le bouton de la fiche directement sur la ligne Zoe. Rejeter les outils OBD en fin de section, sous le titre « Pour les bricoleurs ».
3. **Simulateur d'aides trompeur pour l'occasion** (`03-outils-simulateur-aides-1`).
   - **Vécu** : il voit « Prime à l'achat 3 620 € à 4 830 € » et croit y avoir droit.
   - **Recommandation** : ajouter en tête du simulateur : « Les aides ne concernent que les voitures **neuves**. Vous achetez d'occasion ? Il n'y a pas de prime. »
4. **« Zéro étoile à l'Euro NCAP » sans conseil** (`14-…-suite5`).
   - **Vécu** : il s'inquiète sans savoir quoi faire.
   - **Recommandation** : « Euro NCAP (le test de sécurité européen) a donné zéro étoile à la Zoe restylée de 2021. Les Zoe vendues à partir de 2022 ont le freinage d'urgence automatique : demandez-le au vendeur. »
5. **« 3h charge domicile » trompeur** (`13-…-suite1`, `14-…-suite4`).
   - **Vécu** : il pense recharger en 3 heures sur sa prise de garage.
   - **Recommandation** : remplacer par « 3h sur borne murale 22 kW ; environ 24 h sur prise ordinaire » (chiffre à vérifier), ou « charge domicile : voir détail ».
6. **Texte général sous le résultat de recherche** (`13-modeles-zoe-suite1` à `suite6`).
   - **Vécu** : il lit les segments B et C, les SUV, les Porsche, en pensant que ça le concerne.
   - **Recommandation** : quand une recherche a des résultats, réduire ce texte ou le placer derrière un repli « En savoir plus sur les catégories de voitures ». Supprimer le grand vide blanc.
7. **Sigles non expliqués** (fiche, guide, accueil).
   - **Vécu** : il bute sur VE, Combo, Euro NCAP, LOA/LLD, TCO, CAFE.
   - **Recommandation** : écrire « voiture électrique » au lieu de « VE » dans les titres et le fil d'Ariane (« Acheter une voiture électrique d'occasion »). « Prise Combo de charge rapide » devient « prise de charge rapide (dite Combo) ». « Comptant, crédit, LOA ou LLD ? » devient « Payer comptant, à crédit ou en location ? ».
8. **L'occasion est peu visible depuis l'accueil et le menu** (`01-accueil-1`, `01-accueil-suite3`, `02-menu-1`).
   - **Vécu** : la tuile « Occasion » n'arrive qu'au 4e écran, et le menu n'a pas de rubrique « Occasion ».
   - **Recommandation** : ajouter une tranche « Moins de 15 000 € (occasion) » parmi les boutons de budget, et une rubrique « Occasion » dans le menu. Au passage, corriger les fautes d'accents du texte d'accueil (« réservé aux passionnés », « eux-mêmes », « à 360 degrés », « prêt à franchir », « inférieur à celui »).

## 7. À garder

- L'encadré **« Modèle arrêté : plus vendu neuf en France »** : honnête, clair, il désamorce le prix neuf.
- La liste **« À vérifier avant d'acheter une Renault Zoe d'occasion »** : phrases courtes, gestes concrets (« Demandez le contrat », « Sans ce papier, n'achetez pas », « regardez sous la trappe »). C'est le cœur de la réponse à Michel.
- **« Pas de prime pour l'occasion »**, dit franchement.
- L'encadré **« En clair »** : « kWh = … comme la taille d'un réservoir ».
- **« Le plus simple : demandez au vendeur un certificat de batterie »** dans le guide.
- Le bouton vert **« Voir les prix d'occasion et le guide complet »**.
- La tuile **« Occasion — Zoe, Leaf, i3, e-Golf… »** avec la photo de la Zoe.
- Aucune publicité ni appel à acheter visible, ce qui rassure ce lecteur méfiant. Le « Gratuits, sans inscription » des outils aussi.

## 8. Notes

Clarté : 7/10
Facilité : 6/10
Utilité : 7/10

*Pourquoi* : sur la clarté, l'accueil dit dès le premier écran ce qu'est le site et mentionne l'occasion, mais l'entrée par la recherche affiche d'abord un prix neuf qui égare. Sur la facilité, il trouve la liste à vérifier en moins d'une minute, mais pour le prix il hésite et fait défiler longtemps, à travers du jargon. Sur l'utilité, la liste de vérifications répond à sa question. La fourchette de prix (6 000 à 14 000 €) existe, mais elle n'est ni rattachée à une année ni à une batterie, et la Zoe 52 kWh n'a pas de prix.

---

Je n'ai pas ouvert les 97 images de la « Référence facultative ». Le menu est capturé fermé alors que le parcours l'annonce déplié : je n'ai donc pas pu juger le contenu des rubriques « Acheter » et « Guides ».
