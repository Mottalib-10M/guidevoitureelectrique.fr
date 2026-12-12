# Test naïf guidevoitureelectrique.fr, tour 6, testeur 2 : Julie (SUV familial, 700 km de vacances, coût de recharge)

J'ai ouvert les 44 images du lot dans l'ordre. J'ai aussi ouvert, en référence, `01-accueil-1.png` et `02-menu-1.png` pour juger les 5 premières secondes.

## 1. Concept

**Après 5 s** (accueil) : « Le guide de référence de la voiture électrique en France », « 285 modèles neufs, d'occasion et utilitaires, avec le vrai prix, l'autonomie réelle et le temps de recharge ». Julie comprend tout de suite : c'est un catalogue de voitures électriques avec les vrais chiffres. Deux boutons collent exactement à son cas : « SUV familial » et « 35 à 50 000 € ». Elle se dit qu'elle est au bon endroit.

**Après 2 min** : elle voit trois outils. Le catalogue se filtre et se trie (« Plus grand coffre »). Le comparatif met deux modèles côte à côte, avec une ligne « Arrêts pour 700 km d'autoroute ». Le simulateur donne le coût de recharge pour sa voiture.

- **Clair ?** Oui.
- **Pour qui ?** Toute personne qui hésite à acheter une électrique.
- **Bénéfice concret** : elle obtient « 3 arrêts de 26 min » pour 700 km et « 39 € par mois » de recharge pour la Skoda Enyaq, sans calcul de sa part.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui, en grande partie.** Les sigles sont expliqués sur place dans les encadrés « En clair » (WLTP, kWh, kW, DC, AC, CEE). Ça décroche à quatre endroits :

- **Le coffre de la Tesla.** « 854 L » contre environ 580 L pour tous les autres SUV, sans explication. Elle croit que la Tesla a un coffre une fois et demie plus grand, ou bien elle doute de tout le classement.
- **Trois coûts annuels différents d'un écran à l'autre** : « 382 €/an » sur la fiche, « 469 €/an » et « 369 €/an » dans le simulateur. Les kilométrages et les hypothèses changent sans qu'elle le voie.
- **Les temps de charge à la maison se contredisent sur la fiche.** « 7h30 (0-100 % sur 11 kW) » d'un côté, « Wallbox triphasé 11 kW : 5h16 » et « Wallbox monophasé 7,4 kW : 7h50 » dans le tableau juste en dessous.
- **Le volet financement.** « Achat comptant 43 710 € », puis « Coût total réel sur 4 ans 26 117 € » : elle ne comprend pas comment payer comptant coûte moins que le prix.

## 3. Parcours écran par écran

| Fichier | Ce qu'elle croit ou fait | Compris / coince |
|---|---|---|
| `09-…-1` | Catalogue, filtres « SUV » et « 35 000 à 50 000 € » allumés en vert | Compris. Petite gêne : l'icône du SUV est un tracteur, celle de la berline une voiture de course. Le libellé du budget est coupé en « 35 000 à 50 / 000 € ». |
| `09-…-suite1` | « Trier par : Plus grand coffre », « 58 modèles trouvés » | Compris. Mais 58 modèles, c'est beaucoup pour quelqu'un de pressé. |
| `09-…-suite2` | 1re carte : Tesla Model Y, 40 990 €, 854 L | **Coince** : 854 L lui paraît irréel par rapport aux autres. |
| `09-…-suite3` à `suite6` | DS N°8 620 L, Enyaq 585 L, ë-C5 Aircross 580 L, Capri 572 L, G6 571 L, EV5 566 L | Compris : cartes très lisibles, six chiffres chacune. Deux remarques. La charge maison est donnée « borne 7,4 kW » pour la DS, « 10,5 kW » pour la Xpeng et « 11 kW » pour les autres, donc pas comparable. Et les cartes ne disent rien des arrêts pour un long trajet. |
| `09-…-replis` | Listes déroulantes des marques et des tris | Compris. Les tris sont clairs. |
| `10-…-1` | « Renault Scénic E-Tech vs Skoda Enyaq : quel choix en 2026 ? » | Compris. Le résumé chiffré dès le chapeau est excellent. |
| `10-…-suite1`, `suite2` | Tableau comparatif | **Point fort** : « Arrêts pour 700 km d'autoroute : 3 de 38 min / 3 de 26 min », c'est littéralement sa question. La ligne « Même plage 10→80 % » rassure : on compare la même chose. |
| `10-…-suite3`, `suite4` | Coffre 545 L contre 585 L, « Verdict rapide » | Compris. Elle hésite un peu : l'Enyaq gagne le coffre et la recharge, mais la « Meilleure note globale » va au Scénic (9/10). La phrase qui explique cet écart est honnête. |
| `10-…-suite5`, `suite6` | Replis financement, puis un long texte (« Introduction », « Design et style extérieur ») | Elle s'arrête là. Le texte est générique (« valeurs sûres », « rapport qualité-prix imbattable »). Il ne donne pas le coût de recharge du trajet. |
| `11-…-1`, `suite1` | Fiche Enyaq, « Fiche en bref » | Compris, très rassurant. Mais la ligne « 3 arrêts pour 600 km d'autoroute (3 pour 700 km, 4 pour 800 km) » se lit mal : elle doit chercher son 700 dans la parenthèse. |
| `11-…-suite2` à `suite4` | Paragraphe de synthèse, puis prix et autonomie | Compris : « 3,18 € aux 100 km », « 11,61 € pour une charge complète (9,22 € en heures creuses) ». Le texte est dense mais il contient tout. |
| `11-…-suite5` | « 382 €/an […] Calculer le coût de recharge de la Skoda Enyaq selon vos kilomètres » | Compris. Le lien vers le simulateur arrive au bon moment. |
| `11-…-suite6` | Tableau des temps de recharge | **Coince** : 11 kW donne « 5h16 » dans le tableau, mais « 7h30 » partout ailleurs. La note de bas de tableau l'explique, mais en petit, après coup. |
| `11-…-replis` | Financement : comptant, crédit, LOA, LLD | Hors de sa question. « Coût total réel 26 117 € » pour un achat comptant à 43 710 € la déroute. |
| `12-…-1` | « Combien coûte la recharge… ? Répondez à 3 questions » ; l'Enyaq est déjà choisie | Compris, rassurant : sa voiture est déjà sélectionnée. |
| `12-…-suite1` | 40 km/jour, recharge à domicile « Oui » ; résultat 39 €/mois, 469 €/an, 3,2 ct/km | Compris. « ct » est compréhensible. |
| `12-…-suite2` | « Vous économisez 110 €/mois » ; « Recharge rapide (autoroute) 18,27 € par arrêt » | Compris. Mais pour ses vacances, elle doit faire 3 × 18,27 € elle-même, et elle risque de passer à côté. |
| `12-…-suite3` | Fourchette : 369 / 469 / 1 045 / 1 789 €/an | Compris : la barre visuelle est parlante. |
| `12-…-suite4` à `suite6`, `replis` | Long guide des tarifs, « Hypothèses de calcul » | Elle ne le lira pas. Les hypothèses dépliées sont nettes (0,1589 €/kWh, 0,45 €/kWh, 80 % domicile). |

## 4. Chaque fonction

| Fonction | Trouvée | Comprise | Utile pour elle | Évidence /5 |
|---|---|---|---|---|
| Filtres type et budget | Oui | Oui | Oui | 5 |
| Tri « Plus grand coffre » | Oui | Oui | Oui, sa question n° 1 | 4 (la valeur de la Tesla fait douter) |
| Cartes modèles | Oui | Oui | Oui | 4 |
| Comparatif (ligne « Arrêts pour 700 km ») | Les captures ne montrent pas comment elle y arrive depuis la liste | Oui | Très utile, sa question n° 2 | 4 |
| Verdict rapide | Oui | Oui | Oui | 5 |
| Fiche en bref | Oui | Oui | Oui | 4 (la formule « 600 km » brouille) |
| Simulateur de coût de recharge | Oui, via le lien de la fiche | Oui | Oui, sa question n° 3 | 5 |
| Coût par arrêt sur autoroute | Oui | Oui | Partiel : il n'y a pas de total pour le trajet | 3 |
| Financement (replis) | Oui | En partie | Secondaire | 2 |
| Encadrés « En clair » | Oui | Oui | Oui | 5 |

## 5. Enchaînement et navigation

Les étapes s'enchaînent logiquement : liste, comparatif, fiche, simulateur. Le fil d'Ariane est présent partout (« Accueil / Outils / Coût de recharge »). Le simulateur arrive déjà réglé sur l'Enyaq ; c'est le meilleur moment du parcours.

Ce qui manque :
- Sur les cartes de la liste, on ne voit ni bouton « Comparer » ni lien vers un comparatif. Le passage de la liste au comparatif Scénic contre Enyaq n'est pas visible dans les captures.
- La liste ne donne pas les arrêts pour 700 km. Le simulateur, lui, ne parle pas du trajet de vacances.
- Le menu (Modèles, Marques, Comparatifs, Guides, Recharge, Acheter, Outils) est clair, mais « Acheter » et « Guides » se recouvrent un peu.

## 6. Difficultés classées

1. **Tesla Model Y « 854 L » (`09-…-suite2`).**
   - **Vécu** : elle croit que le coffre est hors norme, ou bien que le tri est faux.
   - **Recommandation** : préciser ce que le chiffre compte, par exemple « 854 L (coffre + coffre avant, banquette en place) », ou afficher le même type de mesure pour tous les modèles.
2. **Le coût du trajet de vacances n'existe nulle part (`12-…-suite2`).**
   - **Vécu** : elle voit « 18,27 € par arrêt » et doit calculer seule.
   - **Recommandation** : ajouter une ligne « Un trajet de 700 km d'autoroute : 3 arrêts de 26 min, environ 55 € de recharge rapide ».
3. **« 3 arrêts pour 600 km d'autoroute (3 pour 700 km, 4 pour 800 km) » (`11-…-suite1`).**
   - **Vécu** : elle doit chercher son 700 dans la parenthèse.
   - **Texte de remplacement** : « 3 arrêts de 26 min pour 700 km d'autoroute (3 pour 600 km, 4 pour 800 km) ». C'est aussi la distance utilisée dans le comparatif.
4. **Temps de charge à la maison contradictoires (`11-…-suite5` et `suite6`).**
   - **Vécu** : 7h30 sur la carte et le résumé, 5h16 dans le tableau pour la même borne de 11 kW.
   - **Recommandation** : remonter la note au-dessus du tableau, ou intituler la colonne « Temps théorique (minimum) ».
5. **Trois coûts annuels différents (fiche « 382 €/an », simulateur « 469 €/an », « Meilleur cas 369 €/an »).**
   - **Vécu** : elle ne sait pas lequel retenir.
   - **Recommandation** : sur la fiche, écrire « 382 €/an pour 12 000 km au tarif Base, voir le simulateur pour votre cas ».
6. **Achat comptant « 26 117 € coût total réel » sous un prix de 43 710 € (`11-…-replis-suite2`).**
   - **Vécu** : incompréhensible au premier coup d'œil.
   - **Texte de remplacement** : « Ce que la voiture vous aura vraiment coûté en 4 ans, une fois revendue environ 22 729 € ».
7. **Libellés et icônes des filtres (`09-…-1`).**
   - **Vécu** : un tracteur pour « SUV », une voiture de course pour « Berline », « 35 000 à 50 / 000 € » coupé en deux lignes, le badge « coupe » sans accent.
   - **Recommandation** : une icône de voiture neutre, « 35 à 50 k€ » sur une ligne, « coupé ».
8. **58 résultats sans critère « familial » (`09-…-suite1`).**
   - **Vécu** : la liste est longue pour quelqu'un de pressé ; les badges « familiale » sont visibles mais on ne peut pas filtrer dessus.
   - **Recommandation** : ajouter un filtre « Familiale / 5 places, grand coffre ».

## 7. À garder

- Les boutons d'accueil « SUV familial » et « 35 à 50 000 € ».
- Les cartes à six chiffres (prix, autonomie réelle, coffre, kW, minutes 10→80 %, charge maison).
- La ligne « Arrêts pour 700 km d'autoroute » du comparatif.
- La ligne « Même plage 10→80 % », qui remet les deux voitures à égalité.
- Le « Verdict rapide » et sa phrase honnête sur la note globale.
- Les encadrés « En clair ».
- Le simulateur déjà réglé sur le modèle, avec ses 3 questions et un résultat immédiat (« 39 € par mois », « 18,27 € par arrêt »).
- Les « Hypothèses de calcul » visibles.

## 8. Notes

Clarté : 8/10
Facilité : 7/10
Utilité : 8/10

Pour Julie : la Skoda Enyaq coche le coffre, ses 3 arrêts de 26 min pour 700 km et ses 39 € par mois. Elle trouve tout cela seule, mais doute un moment à cause des 854 L de la Tesla et doit calculer elle-même le coût du trajet (environ 55 €).

Limites : je n'ai pas vu le reste de l'accueil ni comment on passe de la liste au comparatif ; les pages longues sont coupées au-delà de 6 écrans.
