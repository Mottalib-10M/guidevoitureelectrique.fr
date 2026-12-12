# Test naïf de guidevoitureelectrique.fr, tour 7, testeur 2 : Antoine

Antoine a 41 ans et habite Clermont-Ferrand. Il a un budget de 40 000 à 46 000 €, une maison avec garage, et part en vacances à 700 km. Il cherche un SUV familial électrique avec un grand coffre, et veut savoir combien d'arrêts il fera pour les vacances et combien coûte la recharge.

J'ai ouvert les 44 images de son cas dans l'ordre. J'ai aussi ouvert `01-accueil-1` et `02-menu-1`, qui sont dans la liste facultative, pour juger le concept au premier écran.

---

## 1. Concept

**Après 5 secondes (sur `01-accueil-1`) :** « Le guide de référence de la voiture électrique en France ». Le sous-titre dit « 285 modèles neufs, d'occasion et utilitaires, avec le vrai prix, l'autonomie réelle et le temps de recharge ». Sous la barre de recherche, il y a des boutons de budget, dont « 35 à 50 000 € », et un bouton « SUV familial ». Antoine comprend tout de suite : c'est un catalogue de voitures électriques avec les vrais chiffres, et il voit un bouton qui correspond exactement à sa recherche. Le premier écran correspond à ce qu'annonçait le résultat Google.

**Après 2 minutes :** il voit plus qu'un catalogue :
- une liste qu'on peut filtrer et trier, avec le coffre affiché sur chaque carte ;
- des comparatifs entre deux modèles avec un « Verdict rapide » ;
- des fiches qui donnent le nombre d'arrêts sur autoroute ;
- un simulateur qui calcule le coût de recharge par mois et le coût d'un arrêt sur l'autoroute.

**Pour qui :** quelqu'un qui hésite à acheter une électrique et veut des chiffres concrets, sans jargon. Les encadrés « En clair : » expliquent les sigles.

**Bénéfice concret pour Antoine :** il obtient en quelques écrans les trois réponses qu'il cherche :
- **Coffre :** 585 L pour l'Enyaq.
- **Arrêts :** « Arrêts pour 700 km d'autoroute : 3 de 26 min ».
- **Recharge :** « 39 € par mois » et « 18,27 € par arrêt sur l'autoroute ».

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour l'essentiel. Ça décroche sur la cohérence des chiffres d'une page à l'autre, pas sur le vocabulaire.**

Les endroits où ça décroche :
- **Le coffre de la Tesla Model Y :** la liste triée par « Plus grand coffre » la met en tête avec « 854 L », loin devant les autres (669, 620, 585 L). Antoine se demande si c'est mesuré de la même façon, et rien ne l'explique.
- **Le coût annuel change selon la page :**
  - la fiche Enyaq dit « 382 €/an » (pour 12 000 km) ;
  - le simulateur dit « 469 €/an » (pour 14 600 km) ;
  - le bloc financement compte « 12 000 km/an ».

  Ce sont trois bases différentes pour une même voiture.
- **Les temps de charge se contredisent sur la même fiche :** « 7h30 (0-100 % sur 11 kW) » en haut, puis « Wallbox triphasé 11 kW : 5h16 » dans le tableau. La note qui l'explique est en petit gris, sous le tableau.
- **La phrase sur les arrêts commence par 600 km :** « 3 arrêts pour 600 km d'autoroute (3 pour 700 km, 4 pour 800 km) ». On lit 600 km avant les 700 km qui l'intéressent. Il comprend quand même, mais il doit relire.
- **Le vocabulaire est bien expliqué :** WLTP, kWh, kW, DC, AC et CEE sont traduits en clair. C'est un vrai point fort.

## 3. Parcours écran par écran

| Fichier | Ce qu'il voit et ce qu'il croit | Compris / coince |
|---|---|---|
| `09-…-1` | « Tous les modèles électriques (285) ». Les filtres SUV et « 35 000 à 50 000 € » sont en vert. | Compris. Les boutons de budget sont coupés en « 35 000 à 50 / 000 € », c'est laid mais lisible. |
| `09-…-suite1` | Tri « Plus grand coffre », « 58 modèles trouvés », la case « voiturettes sans permis » et deux phrases d'explication. | Compris. « 58 modèles » rassure. |
| `09-…-suite2` | Tesla Model Y : 40 990 €, 415 km, **854 L**, note 9/10. Toyota bZ4X : 669 L. | Coince : 854 L lui paraît énorme. La Tesla est moins chère que l'Enyaq et meilleure partout, pourquoi aller voir ailleurs ? |
| `09-…-suite3` → `suite6` | DS N°8 620 L, **Skoda Enyaq 585 L / 43 710 €**, ë-C5 Aircross 580 L, Capri, Xpeng, Kia EV5. | Compris. Les cartes sont claires et homogènes. Il manque sur la carte l'info qu'il cherche le plus : les arrêts sur 700 km. |
| `09-…-replis-*` | Les listes Marque et Tri ouvertes. | Rien à signaler. |
| `10-…-1` / `suite1` | « Renault Scénic E-Tech vs Skoda Enyaq : quel choix en 2026 ? », photos et trois chiffres par voiture. | Compris. Il se demande pourquoi le Scénic, qu'il n'a pas vu en haut de la liste. |
| `10-…-suite2` | Tableau : « Sur autoroute à 130 km/h ≈255 / ≈241 km », **« Arrêts pour 700 km d'autoroute : 3 de 38 min / 3 de 26 min »**, puis « Même plage 10→80 % ». | **C'est exactement sa question, avec sa distance.** La ligne « Même plage » qui ramène les deux voitures à 10→80 % est bien pensée. |
| `10-…-suite3` | Coffre 545 / 585 L, poids, longueur, prime « Oui (montant selon le vendeur) », notes 9/10 et 8/10, encadré « En clair ». | Compris. |
| `10-…-suite4` | « Verdict rapide » : Scénic moins chère et plus autonome, Enyaq qui charge plus vite et a le plus grand coffre, meilleure note pour le Scénic. | Compris, utile. La phrase « elle peut donc préférer la voiture qui en gagne moins » : il se demande qui est « elle ». |
| `10-…-suite5` / `suite6` | Deux replis financement, puis un texte de synthèse : « Ces trois chiffres, prix d'entrée, autonomie réelle et temps de charge… ». | Petit accroc : le verdict juste au-dessus en donnait quatre, avec le coffre. Ensuite l'introduction rédactionnelle commence, et il décroche. |
| `11-…-1` / `suite1` | Fiche Enyaq, « Fiche en bref » : prix neuf, occasion, 345 km, ≈241 km sur autoroute, **« 3 arrêts pour 600 km… (3 pour 700 km…) de 26 min chacun »**, 585 L, prime « Oui ». | Compris, mais la phrase sur les arrêts est mal ordonnée (600 km d'abord). |
| `11-…-suite2` / `suite3` | Paragraphe dense : 3,18 €/100 km, 11,61 € la charge complète (9,22 € en heures creuses), 26 min, 7h30. | Compris, mais c'est un mur de chiffres. Antoine va vite et il survole. |
| `11-…-suite4` / `suite5` | « Coût de recharge estimé pour 12 000 km/an… **382 €/an** », lien vers le calculateur, tableau des temps de charge. | Il comprend, mais il hésite : 7h30 en haut et 5h16 pour la même borne de 11 kW dans le tableau. |
| `11-…-suite6` | Ligne « 22 kW, Si le véhicule accepte 22 kW AC », puis la note grise. | Coince : est-ce que l'Enyaq accepte 22 kW ? La page ne le dit pas. |
| `11-…-replis-suite2` / `suite3` | Financement ouvert : comptant 43 710 € (coût réel sur 4 ans 26 117 €), crédit **904 €/mois**, LOA 475 €, LLD 503 €. | Compris. Le bouton « Modifier » se voit bien. 904 €/mois fait peur, mais c'est le chiffre honnête sur 4 ans. |
| `12-…-1` | « Combien coûte la recharge… ? Répondez à 3 questions », l'Enyaq déjà choisi, « Domicile-travail ~40 km/jour » pré-coché, barre fixe « 39 € par mois ». | Compris immédiatement. Le fait que l'Enyaq soit déjà sélectionné en venant de la fiche est excellent. |
| `12-…-suite1` | « Oui, Maison ou parking privé », puis 39 €/mois, 469 €/an, 3,2 ct/km, et 39 € contre 149 € pour l'essence. | Compris, et rassurant : « Vous économisez 110 €/mois ». |
| `12-…-suite2` | « Recharge complète à domicile 9,22 € », **« Recharge rapide (autoroute) 18,27 € par arrêt »**. | C'est la réponse à son coût de vacances, mais il doit faire lui-même 3 × 18,27 €, soit environ 55 € pour l'aller. |
| `12-…-suite3` | Fourchette « Meilleur cas » 369 €, « Votre estimation » 469 €, « Pire cas » 1 045 €, essence 1 789 €/an. | Compris, et très parlant. |
| `12-…-suite4` à `suite6` | Guide rédactionnel sur les tarifs (Base 0,2001 €, heures creuses 0,1589 €), avec ses propres exemples à 15 000 km/an. | Il ne lira pas tout ça. On y voit encore une autre base de calcul (15 000 km, 450 €/an). |
| `12-…-replis-*` | Liste de modèles ouverte, puis « Hypothèses de calcul » dépliées : 80 % domicile, 15 % borne publique, 5 % rapide. | Compris, et transparent. |

## 4. Les fonctions

| Fonction | Trouvée ? | Comprise ? | Utile pour lui ? | Évidence /5 |
|---|---|---|---|---|
| Filtres type et budget | Oui, en haut | Oui | Oui | 5 |
| Tri « Plus grand coffre » | Oui | Oui | Oui, c'est son critère, mais le 854 L de la Tesla sème le doute | 4 |
| Cartes de modèles | Oui | Oui | Oui, sauf qu'il n'y a pas d'info sur les arrêts autoroute | 4 |
| Comparatif à deux modèles | Oui (par le parcours) | Oui | Très : « Arrêts pour 700 km » est sa question exacte | 4 |
| Verdict rapide | Oui | Oui | Oui | 5 |
| Fiche en bref | Oui | Oui | Oui, mais la phrase sur les arrêts est mal ordonnée | 4 |
| Tableau des temps de charge | Oui | À moitié (7h30 contre 5h16) | Moyen | 3 |
| Financement (replis) | Oui, repli vert | Oui | Oui, pour son budget | 4 |
| Simulateur de recharge | Oui (lien depuis la fiche) | Oui | Très | 5 |
| Coût par arrêt autoroute | Oui, mais en milieu de page | Oui | Oui, mais il manque le total du trajet | 3 |
| Encadrés « En clair » | Oui | Oui | Oui | 5 |
| Hypothèses de calcul | Oui (repli) | Oui | Ça rassure | 4 |

## 5. Enchaînement et navigation

- Le fil d'Ariane est présent partout (« Accueil / Comparatifs / … »). L'en-tête est stable et le menu a sept rubriques claires.
- La chaîne de la fiche vers le simulateur marche bien. Le lien « Calculer le coût de recharge de la Skoda Enyaq selon vos kilomètres » ouvre le simulateur avec l'Enyaq déjà choisi.
- **Manque 1 :** depuis la liste filtrée, rien ne propose de comparer deux modèles de la liste. Antoine arrive sur « Scénic vs Enyaq » alors que la liste lui montrait surtout la Tesla Model Y et la Toyota bZ4X.
- **Manque 2 :** le simulateur pense en « km par jour ». Le trajet de vacances n'apparaît que sous la forme d'un coût par arrêt, sans total pour 700 km.
- Sur les pages comparatif, fiche et simulateur, les blocs utiles tiennent dans les 2 ou 3 premiers écrans. Ensuite viennent de longs textes rédactionnels, ce qui est acceptable puisque l'essentiel vient avant.

## 6. Difficultés classées

1. **Le coût de recharge n'a pas la même base d'une page à l'autre** (`11-suite5` : 382 €/an pour 12 000 km ; `12-suite1` : 469 €/an pour 14 600 km ; `12-suite6` : 450 €/an pour 15 000 km).
   - **Ce qu'il vit :** « C'est combien, en vrai ? »
   - **Recommandation :** prendre la même base de kilométrage sur la fiche et dans le simulateur. Ou bien, sur la fiche, écrire : « 382 €/an pour 12 000 km tout à domicile (tarif Base). Votre cas exact : simulateur ci-dessous. »
2. **Le coffre de la Tesla Model Y à 854 L, sans explication** (`09-suite2`).
   - **Ce qu'il vit :** il doute de la mesure et donc de tout le tri.
   - **Recommandation :** préciser sur la carte, par exemple « 854 L (dont coffre avant et sous-plancher) », si c'est bien le cas, ou utiliser la même mesure pour tous les modèles.
3. **La phrase sur les arrêts commence par 600 km** (`11-suite1`).
   - **Remplacer par :** « 3 arrêts de 26 min pour 700 km d'autoroute (3 pour 600 km, 4 pour 800 km) ». Mieux encore, mettre en tête « Paris–Marseille (775 km) : 4 arrêts ».
4. **Il manque le coût total d'un grand trajet** (`12-suite2`).
   - **Ce qu'il vit :** il doit multiplier 18,27 € par 3 lui-même.
   - **Ajouter sous le bloc :** « Pour 700 km d'autoroute : 3 arrêts, environ 55 € de recharge, contre environ 86 € d'essence ». Le chiffre essence est à calculer avec les hypothèses du site (7 L/100 km à 1,75 €).
5. **7h30 contre 5h16 pour la même borne de 11 kW** (`11-suite5` / `suite6`).
   - **Ce qu'il vit :** il ne sait pas quel chiffre croire.
   - **Recommandation :** dans le tableau, afficher le temps réel du constructeur à côté du temps théorique, par exemple « 11 kW : 7h30 (théorie : 5h16) ». Et remplacer « Si le véhicule accepte 22 kW AC » par une réponse claire pour l'Enyaq : « Non sur l'Enyaq » ou « Oui en option ».
6. **Les cartes de la liste n'indiquent pas les arrêts sur autoroute** (`09-suite2` à `suite6`).
   - **Ce qu'il vit :** il doit ouvrir chaque fiche.
   - **Recommandation :** ajouter une ligne sur chaque carte : « 700 km d'autoroute : 3 arrêts de 26 min ».
7. **« Elle » est ambigu dans le verdict** (`10-suite4`).
   - **Remplacer par :** « La note globale tient compte aussi de l'habitabilité, de l'équipement et de l'agrément de conduite, que les quatre chiffres ci-dessus ne mesurent pas : vous pouvez donc préférer la voiture qui en gagne moins. »
8. **« Ces trois chiffres » alors que le verdict en donnait quatre** (`10-suite6`).
   - **Remplacer par :** « Ces quatre chiffres, prix d'entrée, autonomie réelle, temps de charge et coffre, suffisent le plus souvent à trancher. »

## 7. À garder

- Le premier écran de l'accueil, avec le bouton « SUV familial » et les boutons de budget.
- La ligne **« Arrêts pour 700 km d'autoroute »** et la ligne **« Même plage 10→80 % »** du comparatif. C'est le meilleur du site pour Antoine.
- Le « Verdict rapide » par critère.
- Les encadrés « En clair : » sous les tableaux.
- Le simulateur qui s'ouvre avec le modèle déjà choisi, la barre fixe « Votre budget recharge 39 € par mois », la comparaison avec l'essence et la fourchette meilleur cas / pire cas.
- Le bloc « Recharge rapide (autoroute) 18,27 € par arrêt ».
- Le financement présenté en « coût total réel sur 4 ans » avec la revente déduite. C'est honnête.
- Les « Hypothèses de calcul » visibles.

## 8. Notes

Clarté : 8/10
Facilité : 7/10
Utilité : 8/10

---

Je n'ai pas ouvert les autres images de la liste facultative, seulement l'accueil (premier écran) et le menu. Le chiffre essence d'environ 86 € pour 700 km est mon propre calcul, à partir des hypothèses affichées par le site, pas un chiffre qu'on voit à l'écran.
