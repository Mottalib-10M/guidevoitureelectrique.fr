# Test naïf de guidevoitureelectrique.fr, testeur 1 : Sofia, 28 ans, aide-soignante à Rouen

*Sa question : quelle voiture électrique neuve puis-je m'offrir avec 20 000 € au plus, et combien d'aide je touche (revenu fiscal de référence 17 500 €, 1 part, 30 km par jour) ?*

---

## 1. Concept

**Après 5 secondes** (`01-accueil-1`) : « Le guide de référence de la voiture électrique en France ». En dessous : « 285 modèles neufs, d'occasion et utilitaires, avec le vrai prix, l'autonomie réelle et le temps de recharge ». Elle comprend tout de suite : c'est un catalogue de voitures électriques avec les vrais chiffres. Le bouton « Moins de 25 000 € » lui saute aux yeux. C'est clair, et ça répond à ce qu'elle a vu sur Google.

**Après 2 minutes** : c'est aussi un outil pour faire ses comptes, avec un simulateur d'aides, un comparatif comptant / crédit / LOA / LLD sur chaque fiche et des duels entre deux modèles. Ce côté « je calcule mon cas » ne se voit pas sur l'accueil. Dans les écrans d'accueil que j'ai ouverts, aucune entrée ne parle d'aides ou de prime. Elle ne découvre le simulateur qu'au détour d'une phrase de la fiche Dacia : « calculez le vôtre avec le simulateur d'aides ».

**Pour qui** : quelqu'un qui veut acheter une voiture électrique en France, même débutant. Les encadrés « En clair » le montrent.
**Bénéfice concret** : voir en quelques gestes les 12 modèles neufs à moins de 25 000 € triés par prix, puis avoir une fourchette d'aide.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : presque.** La liste et les fiches sont lisibles, et les termes techniques sont expliqués dans les encadrés « En clair ». Sofia décroche à trois endroits :
- **Le simulateur d'aides**. Elle a tapé le prix de la Dacia, et la réponse parle d'une « exemple d'offre Renault ». Sa vraie question reste sans réponse : combien pour *cette* voiture ?
- **Le « Verdict rapide » du comparatif**. Les chiffres sont écrits dans l'ordre inverse du gagnant annoncé : « Dacia Spring / La moins chère / 20 390 € contre 17 900 € ». En lecture rapide, on croit que la Spring coûte 20 390 €.
- **Le « Coût total réel sur 4 ans » de la fiche**. Il vaut 13 728 € alors que la voiture coûte 17 900 € : « comment ça peut coûter moins que le prix ? »

## 3. Parcours écran par écran

| Fichier | Ce qu'elle voit et comprend | Où elle coince |
|---|---|---|
| `06-modeles-prix-3C25000-prix-asc-1` | « Tous les modèles électriques (285) », des filtres en pastilles, « < 25 000 € » en vert. Compris. | Il n'y a pas de tranche « moins de 20 000 € » : avec son plafond, elle doit lire les prix un à un. |
| `06-…-suite1` | « 12 modèles trouvés », la Dacia Spring en tête à 17 900 €. Rassurant. La phrase « Avec un budget, les modèles qui ne sont plus vendus neufs sont masqués » est claire. | « 6/10 » : une note de qui, sur quoi ? Rien ne le dit ici. |
| `06-…-suite2/3/4` | Leapmotor T03 (18 300 €), Twingo (19 490 €), Nissan Pixo (19 990 €). Elle a déjà **4 choix sous 20 000 €**. C'est très utile. | « 7.5/10 » s'écrit avec un point alors que les autres notes s'écrivent « 6/10 ». Aucune carte ne montre le prix après la prime. |
| `06-…-suite4` | Smart #2 à 19 990 € avec la mention « À VENIR ». | La page vient de dire que seuls les modèles vendus neufs restent affichés. Peut-elle la commander aujourd'hui ? |
| `06-…-suite5/6` | Citroën ë-C3 à 20 390 €, juste au-dessus de son budget, puis Geely E2, Grande Panda, B03X. | Rien n'indique « au-dessus de 20 000 € avant prime, en dessous après ». |
| `06-…-replis-*` | Les listes Marque et Trier par se lisent bien. | Rien. |
| `07-modeles-dacia-spring-1` | Titre, phrase de synthèse, « Fiche en bref » : 17 900 € neuf, dès 10 000 € d'occasion. Clair. | Rien. |
| `07-…-suite1` | 190 km réels, environ 133 km sur autoroute, « Prime à l'achat (CEE) : Oui », l'encadré « En clair ». Pour 30 km par jour, elle est rassurée. | La prime affiche « Oui » mais pas de montant. Le renvoi au simulateur est une simple phrase, pas un bouton. |
| `07-…-suite2/3` | Le comparatif de financement : comptant 17 900 €, crédit 370 €/mois, LOA 194 €/mois, LLD 206 €/mois. Elle aime voir les mensualités. | « Aide à l'achat non déduite ». « Coût total réel 13 728 € » est inférieur au prix. Pour la LOA, « Si rachat + revente : 16 255 € net » donne exactement le même chiffre que le coût LOA : incompréhensible. |
| `07-…-suite4/5/6` | Le texte : « 14 280 € une fois déduite la prime coup de pouce de 3 620 € affichée par Dacia ». **C'est enfin sa réponse.** | Elle est noyée au milieu d'un paragraphe. Plus haut, « charge DC en option » contredit la carte de la liste, qui affiche « 50 kW / 30 min » sans réserve. La page écrit « 27.5 kWh » à un endroit et « 27,5 kWh » ailleurs. |
| `08-…-1` | Les champs remplis : 17 900, 17 500, 1, et « RFR par part » calculé. Les cases cochées par défaut sont lisibles. | La case « Véhicule et batterie produits en Europe » est cochée d'office. Comment saurait-elle si c'est vrai pour la Spring ? |
| `08-…-suite1` | « 3 620 € à 4 830 € » et « Non éligible » au leasing social. Le texte explique qu'elle dépasse le plafond de 16 880 € de 620 €. | Le résultat est donné comme une « exemple d'offre Renault » qui cite Renault 5, Twingo, Mégane. Elle voulait le montant pour la Dacia. « Non éligible » est écrit dans le même vert que la bonne nouvelle. « Vos revenus (décile 6 sur 10) » : décile ? |
| `08-…-suite2 à 6` | Le guide des aides : les étapes, comment obtenir la prime « avant de signer le bon de commande ». Très utile. | C'est long. La phrase sur les « gros rouleurs des déciles 6 à 8 » l'inquiète : est-ce qu'elle rate quelque chose ? |
| `09-…-1/suite1/suite2/suite3` | Le duel ë-C3 contre Spring et le tableau complet. Clair, bien aligné. | Rien. |
| `09-…-suite4` | « Verdict rapide » | Chaque ligne écrit le chiffre de l'autre voiture en premier : « 20 390 € contre 17 900 € », « 165 km contre 190 km », « 310 L contre 337 L ». Elle relit trois fois. |
| `09-…-suite5/6` | Financement de l'ë-C3 | Rien n'est montré après prime, alors que la question du duel est justement « laquelle me coûte le moins ». |
| `02-menu-1` | Sept rubriques claires. | « Outils » est le mot le plus vague, et c'est là que se cache le simulateur d'aides. |
| `01-accueil-*` | Recherche, budgets, « Les moins chères (Prix catalogue… avant prime) », « Quelle voiture électrique vous faut-il ? », comparatifs. | Aucune entrée « Mes aides ». « 285 modèles » en haut, mais « 233 modèles… commercialisés » plus bas. « Citroën e-C3 » dans le texte, « ë-C3 » ailleurs. Accents manquants : « aide a l'achat », « inférieur a celui ». La vignette MG4 est vide (accueil, écran suite4). |

## 4. Chaque fonction

| Fonction | Trouvée | Comprise | Utile | Évidence |
|---|---|---|---|---|
| Filtre budget et tri par prix | Oui, tout de suite | Oui | Très utile | 5/5 |
| Cartes modèles (6 chiffres) | Oui | Oui, sauf la note /10 | Oui | 4/5 |
| Fiche « Fiche en bref » | Oui | Oui | Oui | 5/5 |
| Comparatif de financement de la fiche | Oui | Partiellement (coût total, ligne LOA) | Oui pour les mensualités | 3/5 |
| Simulateur d'aides | Par une phrase de la fiche ou le menu « Outils » | Le leasing social oui ; la prime à moitié (« exemple Renault ») | Fourchette utile, pas son chiffre | 3/5 |
| Comparatif entre deux modèles | Oui (accueil, comparatifs) | Le tableau oui, le verdict non | Oui | 3/5 |
| Encadrés « En clair » | Oui | Oui | Très utile pour une débutante | 5/5 |

## 5. Enchaînement et navigation

- Le fil d'Ariane est clair partout, et le passage liste → fiche est naturel.
- **Le maillon faible est fiche → aides → retour.** La fiche dit « Prime : Oui » sans montant et renvoie au simulateur par une phrase. Le simulateur ne sait pas pour quelle voiture elle calcule : elle tape le prix à la main et reçoit des exemples Renault. Rien ne la ramène ensuite vers « la Spring vous coûtera environ X € ».
- Le comparatif de financement de la fiche ne reprend pas l'aide qu'elle vient de calculer (« aide à l'achat non déduite »). Les outils ne se parlent pas.
- Sur l'accueil, le chemin budget → modèles est évident. Le chemin aides ne l'est pas.

## 6. Difficultés classées

1. **Simulateur d'aides : réponse générique, pas pour sa voiture** (`08-…-suite1`). Elle a tapé 17 900 € (la Spring) et lit « Exemple d'offre Renault… Renault 5, Twingo, Renault 4 ». *Recommandation* : quand on arrive depuis une fiche, préremplir le modèle et afficher le montant publié par sa marque. Sinon, renommer : « Prime constatée chez un vendeur (exemple Renault) : 3 620 € à 4 830 €. Pour la Dacia Spring, Dacia affiche 3 620 €. »
2. **« Verdict rapide » dans l'ordre inverse** (`09-…-suite4`). *Remplacer* « 20 390 € contre 17 900 € » par « 17 900 € contre 20 390 € pour la Citroën ë-C3 ». Même chose pour les trois autres lignes : le chiffre du gagnant d'abord.
3. **Prix après prime introuvable sur la liste et en haut de la fiche** (`06`, `07-1`). La seule réponse utile, « 14 280 € une fois déduite la prime », est enfouie dans le texte. *Recommandation* : dans « Fiche en bref », ajouter la ligne « environ 14 280 € — après prime affichée par Dacia (3 620 €) ».
4. **Case « Véhicule et batterie produits en Europe » cochée d'office** (`08-1`). Elle ne sait pas répondre et risque de compter 4 830 € au lieu de 3 620 €. *Recommandation* : la laisser décochée, ou la préremplir selon le modèle, avec un « ? » : « Votre voiture et sa batterie sont-elles fabriquées en Europe ? Voir la fiche du modèle. »
5. **« Coût total réel sur 4 ans » inférieur au prix** (`07-…-suite2`). *Remplacer* le titre par « Ce que la voiture vous aura vraiment coûté en 4 ans (revente déduite) ». Corriger ou retirer « Si rachat + revente : 16 255 € net », qui répète le chiffre du dessus.
6. **« Non éligible » en vert, et le mot « décile »** (`08-…-suite1`). *Recommandation* : écrire « Non éligible » dans une couleur neutre. *Remplacer* « Vos revenus (décile 6 sur 10) » par « Votre catégorie de revenus : au-dessus du plafond “modeste” (16 880 € par part) ».
7. **Spring : charge rapide « en option » absente de la carte** (`06-…-suite1` et `07-…-suite5`). *Recommandation* : sur la carte, écrire « 50 kW (en option) ».
8. **Incohérences de surface** (`01-accueil-suite10/11`, `06-…-suite3`, `06-…-suite4`) : « 285 » contre « 233 modèles », « e-C3 » contre « ë-C3 », « 7.5/10 », accents manquants (« a l'achat », « inférieur a celui »). La « Smart #2 À VENIR » apparaît alors que la page annonce que seuls les modèles vendus neufs restent affichés. *Remplacer* l'étiquette par « À venir : pas encore commandable ».

## 7. À garder

- La phrase d'accueil, très claire, et les pastilles de budget.
- Le filtre budget avec la mention « les modèles qui ne sont plus vendus neufs sont masqués ».
- Les cartes à six chiffres, dont l'« autonomie réelle » : c'est rassurant pour une débutante.
- « Fiche en bref », avec l'autonomie sur autoroute et le coffre.
- Les encadrés « En clair » (kWh, kW, CEE, LOA, LLD, TAEG, WLTP) : exactement ce qu'il lui faut.
- Dans le simulateur, l'explication du refus du leasing social avec le chiffre exact (« 17 500 € dépasse le plafond de 16 880 € »), et le rappel « la prime doit être engagée avant l'achat ».
- Les sources service-public.gouv.fr citées.

## 8. Notes

Clarté : 8/10
Facilité : 6/10
Utilité : 7/10

---

Non vérifié : je n'ai pas ouvert les écrans d'accueil suite6 à suite9. L'absence d'entrée « aides » vaut donc seulement pour les écrans vus (de l'écran d'ouverture à suite5, et suite10 à suite12). Je ne juge que ce qui est affiché, pas l'exactitude des montants ni des caractéristiques techniques.
