# Test naïf, guidevoitureelectrique.fr, tour 6, testeur 1 : Manon (Orléans)

**Sa question :** « Quelle voiture électrique neuve à moins de 20 000 €, et combien d'aide je touche pour elle ? » Son revenu fiscal de référence est de 18 500 € pour 1 part. Elle roule 20 km par jour.

J'ai ouvert les 40 images de son cas, dans l'ordre. J'ai aussi regardé `01-accueil-1` et `02-menu-1` pour juger le premier contact : l'en-tête du lot annonce l'accueil et le menu, mais ne les liste pas.

---

## 1. Concept

**Après 5 secondes.** Le titre de l'accueil dit « Le guide de référence de la voiture électrique en France ». Le sous-titre dit « 285 modèles neufs, d'occasion et utilitaires, avec le vrai prix, l'autonomie réelle et le temps de recharge ». C'est ce que promettait le résultat Google. Elle comprend tout de suite : « un catalogue de voitures électriques avec les prix ». Elle voit la pastille « Mes aides à l'achat » et se dit : « on va aussi me parler des aides, parfait ». Le premier bouton de prix est « Moins de 25 000 € », pas « moins de 20 000 € ». Elle hésite une seconde, mais pressent que son cas sera traité.

**Après 2 minutes.** Elle a compris trois choses :
- c'est un comparateur de voitures, avec un filtre de budget ;
- chaque voiture a sa fiche, et la fiche renvoie vers un simulateur d'aides ;
- le simulateur lui donne un chiffre : 3 620 €, soit un prix d'environ 14 280 €.

Le bénéfice concret est réel. En quatre écrans, elle part de « je n'y connais rien » et arrive à « la Dacia Spring me coûte à peu près 14 280 € ». Elle sait aussi qu'elle n'a pas droit au leasing social.

**Pour qui ?** Pour quelqu'un qui achète une électrique neuve ou d'occasion, débutant compris : les encadrés « En clair » le montrent. **Le concept est clair.**

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour l'essentiel. Ça décroche sur trois points.**

1. **Le montant de l'aide.** La fiche dit « dès 3 620 € » et « Le montant de la prime dépend de vos revenus et du vendeur ». Le simulateur sort 3 620 € pile, avec la mention « Prime à l'achat affichée par Dacia ». Elle se demande si ses 18 500 € ont changé quelque chose. Elle ne peut pas le savoir. Le texte promet « Le simulateur indique votre décile et votre catégorie », mais le résultat affiche seulement « Revenus au-dessus de 16 880 € par part ». On ne voit ni « décile » ni « catégorie ».
2. **Le financement de la fiche.** On y lit « Achat comptant 17 900 € payé en une fois » puis « Coût total réel sur 4 ans 13 728 € ». Elle ne comprend pas comment payer 17 900 € peut coûter 13 728 €. La revente déduite (« 9 308 € ») n'explique pas le calcul pour elle, car 17 900 − 9 308 ne fait pas 13 728. Autre point : « aide à l'achat non déduite », alors qu'elle vient de lire 3 620 € juste au-dessus.
3. **Le jargon technique.** « kW », « DC/AC », « 10→80 % », « WLTP » et « segment B » sont expliqués dans les encadrés « En clair ». Ces encadrés sont placés après les chiffres, en gris et en petit. Sur les cartes de la liste, aucune explication : « 50 kW », « 30 min borne rapide, 10→80 % » restent opaques pour elle.

## 3. Parcours écran par écran

| Écran | Ce qu'elle comprend | Ce qui coince |
|---|---|---|
| `05-modeles-20-000-prix-asc-1` | « Tous les modèles électriques (285) », filtres clairs, « < 20 000 € » en vert : son budget est pris en compte. | Les mots « Compacte », « Berline » et « Autres » ne l'aident pas. L'émoji tracteur 🚜 devant « SUV » la fait sourire. |
| `-suite1` | « 5 modèles trouvés », la Dacia Spring en premier : idéal. La phrase sur les modèles masqués rassure. | « Inclure les 14 voiturettes sans permis » : elle ne sait pas si ça la concerne. « La note sur 10 de chaque carte est la nôtre » : la phrase la rassure. |
| `-suite2` à `-suite4` | 5 cartes nettes : Spring 17 900 €, Leapmotor T03 18 300 €, Twingo E-Tech 19 490 €, Nissan Pixo 19 990 €, Smart #2 19 990 €. Les étiquettes « pas cher », « petite voiture » parlent. | **Aucune carte n'indique l'aide ni le prix après l'aide**, alors que c'est la moitié de sa question. « 50 kW / puissance borne rapide » ne veut rien dire pour elle. La Spring affiche « borne rapide (en option) », les autres non : elle ne comprend pas la différence. La Smart #2 porte la mention « À VENIR » : peut-elle l'acheter aujourd'hui ? Rien ne le dit. |
| `-suite5` / `-suite6` | Long texte « Panorama complet… ». | Elle décroche : c'est un article, pas son sujet. Rien de grave, elle est déjà partie sur une fiche. |
| `06-modeles-dacia-spring-1` | Titre, prix et note : « à partir de 17 900 €, 190 km d'autonomie réelle, note 6/10 ». Clair. | Elle s'inquiète : « 6/10 pour la moins chère, c'est mauvais ? » |
| `-suite1` | « Fiche en bref » très lisible. « dès 3 620 € Prime à l'achat (CEE) » répond à la moitié de sa question. Encadré « En clair » utile. | « dès » laisse croire qu'elle pourrait avoir plus. « 6 arrêts pour 600 km d'autoroute » ne la concerne pas avec ses 20 km par jour. |
| `-suite2` | « calculez le vôtre avec le simulateur d'aides » : elle sait quoi faire ensuite. | **Le lien vers le simulateur est en gris dans un petit texte, et ne ressemble pas à un bouton.** Elle peut le rater. |
| `-suite3` / `-suite4` | « 14 280 € une fois déduite la prime coup de pouce de 3 620 € affichée par Dacia » : la meilleure phrase de la page pour elle. | Cette phrase est enfouie au milieu du texte, sous « Présentation ». Elle devrait figurer dans la Fiche en bref. |
| `-suite5` / `-suite6` | « Coût de recharge… 310 €/an, soit environ 26 €/mois » : concret et rassurant. | Le tableau « Wallbox triphasé 22 kW / Si le véhicule accepte 22 kW AC » est du chinois pour elle. |
| `06-…-replis-suite2/3` | Le comparatif de financement est bien présenté : comptant, crédit 370 €/mois, LOA 194 €/mois, LLD 206 €/mois. | « Coût total réel sur 4 ans 13 728 € » est inférieur au prix payé : incompréhensible. « Hypothèses : aide à l'achat non déduite » alors que l'aide est connue. |
| `07-…-simulateur-aides-…-1` | Le prix 17900 est déjà rempli, elle tape son RFR et sa part. Le bandeau du bas « Prime à l'achat, Dacia Spring 3 620 € » est très clair. | Trois cases sont **déjà cochées** pour elle : « Plus de 10 km de trajet domicile-travail… », « score environnemental de 60 points ou plus », « produits en Europe ». Elle fait 20 km par jour : est-ce 10 km par trajet ? Elle ne sait pas si elle doit décocher. Elle ne sait pas non plus ce qu'est un « score environnemental ». |
| `-suite1` | « Vos aides en 2026 : 3 620 € … prix ≈ 14 280 € », « Non éligible Leasing social ». La raison est donnée : « votre revenu par part (18 500 €) dépasse le plafond de 16 880 € ». Réponse nette. | Faute : « 3 620 € est le montant **affichée** par Dacia ». « L'État ne fixe pas le montant : il dépend du vendeur » l'inquiète : touchera-t-elle vraiment 3 620 € ? |
| `-suite2` | Sources service-public.gouv.fr : rassurant. Boutons « Calculer mon financement » et « Guide complet des aides ». | « Crédit d'impôt borne de recharge : Fin pour les dépenses payées après le 31 décembre 2025 ». Elle doit relire pour comprendre que c'est fini. |
| `-suite3` à `-suite6` | Guide détaillé. « Comment l'obtenir… avant de signer le bon de commande » est **très utile** : elle n'aurait jamais su que la prime doit être engagée avant. | Les déciles (« 1 à 3 », « 4 et 5 ») ne lui disent pas dans quelle case elle tombe, et l'outil au-dessus ne le dit pas non plus. Le guide parle de « gros rouleurs des déciles 6 à 8 » sans lui dire si elle en fait partie. |
| `08-comparatifs-…-1` / `-suite1` | ë-C3 contre Spring, prix et autonomie face à face : clair. | **Elle découvre l'ë-C3 à 20 390 €**, donc hors de sa liste « < 20 000 € ». Après la prime, elle passerait pourtant sous les 20 000 €, et elle a 8/10 contre 6/10. Elle se demande ce qu'elle a raté d'autre. |
| `-suite2` / `-suite3` | Le tableau complet est lisible ligne par ligne. | Deux lignes ne sont pas comparables : « 36 min (20-80 %) » contre « 28 min (15-80 %) », et « 4h10 (0-100 % sur 11 kW) » contre « 3h35 (0-80 % sur 6,6 kW) ». La ligne « Même plage 10→80 % » corrige le premier cas, pas celui de la maison. « Prime : Oui (montant selon le vendeur) » ne donne aucun chiffre, alors que la fiche Spring en donnait un. |
| `-suite4` | « Verdict rapide » : la Spring gagne sur les 4 critères, mais la « Meilleure note globale » va à l'ë-C3. L'explication est honnête. | Elle est perplexe : « elle gagne tout mais a la moins bonne note ? » Le verdict « Charge la plus rapide » ne rappelle pas que la charge rapide de la Spring est « en option ». |
| `-suite5` / `-suite6` | Le résumé chiffré est clair. | Incohérence : la Spring mesure « 3,85 m » dans le tableau et « 3,73 mètres » dans le texte. |

## 4. Fonctions

| Fonction | Trouvée ? | Comprise ? | Utile ? | Évidence |
|---|---|---|---|---|
| Filtre budget et tri (Modèles) | Oui, mais seulement sur la page Modèles. L'accueil s'arrête à « Moins de 25 000 € ». | Oui | Très | 4/5 |
| Cartes modèles | Oui | Les prix et l'autonomie oui, les kW et le 10→80 % non | Oui, sauf l'absence de l'aide | 3/5 |
| Fiche en bref (fiche modèle) | Oui | Oui, grâce à « En clair » | Très (« dès 3 620 € ») | 4/5 |
| Lien fiche vers simulateur d'aides | Difficile : du texte gris | Oui une fois vu | Indispensable | 2/5 |
| Simulateur d'aides | Oui | Le résultat oui ; les cases pré-cochées et la catégorie non | Répond à sa question | 4/5 |
| Comparatif de financement (repli) | Oui (le repli est bien libellé) | Non : le coût total est inférieur au prix | Moyen | 2/5 |
| Comparatif de deux modèles | Oui | Oui | Utile, mais révèle une voiture que son filtre a cachée | 3/5 |
| Glossaire « En clair » | Oui | Oui | Oui, mais placé trop bas et trop petit | 3/5 |

## 5. Enchaînement et navigation

Le fil est bon : liste filtrée, fiche, simulateur avec le prix déjà rempli (elle n'a rien à recopier), puis comparatif. Le fil d'Ariane (« Accueil / Dacia / Dacia Spring ») est présent partout. Le menu à 7 rubriques est sobre ; « Outils » est un peu vague pour trouver les aides, mais la pastille de l'accueil compense.

Il y a trois ruptures :
- l'accueil ne propose pas « moins de 20 000 € » ;
- le passage de la fiche au simulateur passe par un lien discret ;
- l'aide disparaît dans la liste et dans le comparatif, alors qu'elle est chiffrée sur la fiche et dans le simulateur.

Le comparatif ë-C3 contre Spring la fait aussi sortir de son budget sans le signaler.

## 6. Difficultés classées

1. **L'aide est absente de la liste filtrée** (`05-…-suite2` à `-suite4`). Elle doit ouvrir chaque fiche pour savoir combien elle touche. *Recommandation :* sous le prix de chaque carte, ajouter une ligne « ≈ 14 280 € après prime affichée par Dacia ». Ou proposer un tri ou filtre « prix après prime ».
2. **Son filtre cache l'ë-C3** (`05` puis `08`). L'ë-C3, notée 8/10, passerait sous 20 000 € après la prime, mais le filtre utilise le prix catalogue. *Recommandation :* filtrer sur le prix après prime, ou ajouter sous la liste « Juste au-dessus de votre budget, mais sous 20 000 € après prime : Citroën ë-C3 (20 390 €) ».
3. **Rien n'indique si le montant dépend de son revenu** (`06-suite1` puis `07-suite1`). La fiche dit « dès 3 620 € » et « dépend de vos revenus », puis le simulateur donne exactement 3 620 €. *Texte de remplacement :* « Votre catégorie : autres ménages (revenu par part au-dessus de 16 880 €). Pour vous, Dacia affiche 3 620 € (relevé du 11 décembre 2026). »
4. **Les cases sont pré-cochées** (`07-1`). Elle ne sait pas si elle les remplit. *Recommandation :* les décocher par défaut, ou les reformuler. Par exemple : « Votre trajet domicile-travail fait plus de 10 km (aller simple) ». Et pour le score : « Score environnemental de 60 points ou plus (déjà vérifié pour la Dacia Spring) ».
5. **Le coût total sur 4 ans est inférieur au prix** (`06-replis-suite2/3`). *Texte de remplacement :* « Ce que la voiture vous aura vraiment coûté en 4 ans, une fois revendue environ 9 308 € (recharge et entretien compris) : 13 728 € ». La ligne doit dire ce qu'elle inclut. Il faudrait aussi déduire l'aide connue par défaut.
6. **Le lien vers le simulateur n'est pas assez visible** (`06-suite2`). *Recommandation :* un bouton vert dans la Fiche en bref, sous « dès 3 620 € » : « Calculer mon aide pour la Dacia Spring ».
7. **Le jargon des cartes** (`05-suite2`). *Texte de remplacement :* « 30 min pour recharger de 10 à 80 % sur borne rapide » au lieu de « 30 min / borne rapide, 10→80 % ». Retirer « 50 kW » des cartes, ou l'expliquer.
8. **Des erreurs qui entament la confiance.** « le montant affichée » (`07-suite1`) doit devenir « le montant affiché ». Il faut aligner 3,85 m et 3,73 m (`08`). Le verdict « Charge la plus rapide » doit ajouter « (charge rapide en option sur la Spring) ». La carte Smart #2 « À VENIR » doit dire si elle peut se commander.

## 7. À garder

- Le filtre budget plus le tri « Prix croissant » : 5 résultats nets, la moins chère en premier.
- Le prix repris automatiquement de la fiche vers le simulateur.
- Le bandeau bas « Prime à l'achat, Dacia Spring 3 620 € », lisible en permanence.
- « prix ≈ 14 280 € » dans le résultat, et la raison du refus du leasing social, chiffrée (« 18 500 € dépasse le plafond de 16 880 € »).
- « Comment l'obtenir… avant de signer le bon de commande ».
- Les encadrés « En clair », la Fiche en bref et le coût de recharge en €/mois.
- Le Verdict rapide qui assume que la note globale peut contredire les 4 chiffres.

## 8. Notes

Clarté : 8/10
Facilité : 7/10
Utilité : 8/10

---

Je n'ai ouvert que les images de son cas, plus `01-accueil-1` et `02-menu-1` ; je n'ai pas regardé la suite de l'accueil ni le simulateur ouvert seul (`03`).
