# Test utilisateur : guidevoitureelectrique.fr, persona « Gérard » (61 ans, Zoe d'occasion, 10 000 à 12 000 €)

## 1. Concept

**Après 5 secondes.** Gérard arrive sur l'accueil (`commun-*/01-accueil-1`) et lit « Le guide de référence de la voiture électrique en France ». Il pense à un site d'information sur les voitures électriques, pas à un vendeur, et ça le rassure. Le bouton « Occasion » et l'exemple « ex. « Zoe » » de la barre de recherche lui parlent tout de suite : « on peut chercher ma Zoe ».

**Après 2 minutes.** Il a compris que c'est une encyclopédie de fiches de modèles, avec des chiffres et de longs articles. Pour lui, c'est surtout un site qui parle de voitures neuves. La fiche Zoe lui donne « dernier prix neuf 35 100 € », un calcul de crédit et de location sur 35 100 € et un bouton vert « Voir les offres LOA/LLD ». Il commence à se demander si on ne cherche pas à lui vendre quelque chose.

**Est-ce clair ?** À moitié. On voit vite à qui s'adresse le site : quelqu'un qui hésite entre des électriques neuves. Pour un acheteur d'occasion, le bénéfice concret est faible :
- Gérard ne trouve nulle part, en clair, « une Zoe d'occasion vaut tant ».
- Il ne trouve pas de liste « que vérifier sur une Zoe » présentée comme une liste.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : non.** Le site est lisible pour un passionné, pas pour Gérard. Il décroche à quatre endroits :

- **Les sigles, dès la fiche.** « kWh », « 50 kW », « 10→80 % rapide », « WLTP », « Prime coup de pouce CEE », « LOA », « LLD », « TAEG », puis « SOH », « OBD », « PID Reader », « DC », « LFP », « NMC », « OTA », « SAV », « TCO » dans les guides. « SOH » n'est expliqué qu'en anglais : « (State of Health) ».
- **Le prix.** Le seul prix affiché sur la Zoe est 35 100 € neuf. Son budget est trois fois plus bas.
- **Une contradiction qui fait douter de tout.** La fiche dit « Elle est trop récente pour qu'un marché de l'occasion se soit formé ». Trois lignes plus bas, la même fiche dit « produite à Flins de 2012 au 29 mars 2024, à 419 908 exemplaires ». Le guide occasion dit ensuite « la Renault Zoé reste la voiture électrique d'occasion la plus vendue en France ».
- **Des pavés de texte très longs.** Sur téléphone, certains paragraphes occupent un écran entier.

## 3. Parcours écran par écran

| Écran | Compris | Ce qui coince |
|---|---|---|
| `01-cas3-recherche-zoe-1` (mobile et bureau) | Gérard tape « zoe ». Le titre « Tous les modèles électriques (285) » est clair. | Les filtres « Budget » commencent à « < 25 000 € » : rien pour son budget. Les filtres n'ont pas de choix « occasion ». |
| `01-…-suite1` | « 1 modèle trouvé ». La photo rouge et le badge « ARRÊTÉ » sont compris. L'étiquette « occasion » le rassure. | « 35 100 € à partir de » : il croit que c'est le prix d'une Zoe. « 52 kWh », « 50 kW charge rapide max », « 56 min 10→80 % rapide » restent incompris. Rien n'indique que la carte se clique. |
| `01-…-suite2/3` (mobile) | — | Un grand blanc, puis « Panorama complet… » avec « plus de 120 modèles disponibles ». Le titre annonçait 285 : incohérence. Accents manquants : « 40 a 55 kWh », « ocean », « équipes de batteries ». Ça fait négligé. |
| `02-cas3-fiche-renault-zoe-1` | Le titre, la photo et « Modèle arrêté : plus vendu neuf en France » sont compris. « La fiche reste utile pour un achat d'occasion » le rassure. | Coquille « Renaultne le propose plus ». « Les alternatives plus bas sont en vente » : il ne comprend pas cette phrase. |
| `02-…-suite1` (fiche en bref) | « 315 km autonomie réelle » est compris. | « Dernier prix neuf 35 100 € » ne lui sert à rien. « Prime coup de pouce CEE : Non » est incompris. « 6/10 Notre note » : il ne sait pas si c'est bien ou mauvais pour une occasion. |
| `02-…-suite2/3` (financement) | Il comprend vaguement qu'il s'agit de façons de payer. | Le calcul porte sur 35 100 € neuf, pour un modèle arrêté. « Achat comptant 35 100 € », puis « Coût total réel sur 4 ans 21 984 € » : il ne comprend pas comment le total peut être plus bas que le prix. « LOA », « LLD », « TAEG 4,9 % » restent incompris. Le bouton vert « Voir les offres LOA/LLD pour ce modèle » réveille sa peur qu'on lui vende quelque chose. |
| `02-…-suite3/4` (texte) | — | « tarif réglementé », « cycle WLTP » restent incompris. « Elle est trop récente pour qu'un marché de l'occasion se soit formé » : il n'y croit plus. |
| `02-…-suite4/5` (présentation) | C'est **le meilleur passage pour lui**, et il est noyé dans le texte : vérifier la prise de charge rapide « à vérifier sur la trappe », la batterie louée jusqu'en 2021, « demandez le certificat d'état de santé (SOH) », « zéro étoile à l'Euro NCAP ». | Aucune mise en forme : ce sont ses trois pièges principaux et ils ne ressortent pas. « Prix neuf et occasion » ne donne **aucun prix d'occasion**, seulement « La Renault Zoen'est plus vendue neuve » (coquille). |
| `03-cas3-guide-occasion-1` | Le titre « Acheter une voiture électrique d'occasion » correspond exactement à sa question. « Mis à jour le 11 décembre 2026 » le rassure. | Les boutons de raccourci « Qu'est-ce qu'un VE ? », « Bilan marché 2025-2026 » : il ne sait pas que « VE » veut dire véhicule électrique. Il n'y a pas de sommaire de la page. |
| `03-…-suite1/2/3` | « Un SOH de 90 % signifie que la batterie a conservé 90 % » est compris. Les seuils « supérieur à 85 % … bon », « inférieur à 70 % … fin de vie » sont très utiles. « Méfiez-vous des vendeurs qui refusent » lui parle. | « prise OBD », « PID Reader », « Recurrent EV Battery Report », « tension des cellules » : il est perdu. Il ne sait pas **comment** obtenir ce SOH, ni chez qui, ni pour combien. |
| `03-…-suite4` | « la Renault Zoé … entre 6 000 et 14 000 euros » : c'est **la seule réponse chiffrée** du parcours. L'alerte sur la location de batterie « 70 et 120 euros par mois » est très utile. | La fourchette « première génération (2013-2019) avec batterie de 22 ou 41 kWh » ne dit pas laquelle il aura pour 10 000 à 12 000 €, ni ce que valent les Zoe 52 kWh de 2019 à 2024. « Zoé » s'écrit avec accent ici et sans accent sur la fiche. |
| `03-…-suite5` et bureau `suite2` (points à vérifier) | Freinage, chargeur, chauffage, pneus, dessous de caisse : utile. | Tout est en paragraphes. « freinage régénératif », « borne de recharge AC », « pompe à chaleur » restent incompris. |
| `04-cas3-decote-1` | Le titre est à peu près compris, mais « décote » n'est pas son mot (il pense « prix »). | Les boutons de raccourci « Prix & TCO », « LOA / LLD » : sigles. |
| `04-…-suite1/2` | « une Renault Zoe de même millésime n'en conserve que 32 à 40 % » : il comprend que la Zoe perd vite de sa valeur. | Il ne sait pas faire le calcul (40 % de quoi ?). Pour un acheteur c'est plutôt une bonne nouvelle, mais la page est écrite pour un vendeur : « maximiser votre prix de revente ». |
| `04-…-suite3/4/5` | « Comment préserver votre SoH » : charger entre 20 et 80 %, utile après l'achat. | « SoH » s'écrit autrement que « SOH » ailleurs. « DC », « LFP », « NMC », « Short Range », « Long Range », « OTA » restent incompris. Bureau `suite2` : « valeur résiduelle a chuté de 15 à 20 % … lorsque la Renault 5 E-Tech a été annoncée » l'inquiète sans lui dire s'il doit en profiter. |
| `commun-mobile/02-menu-1` | La croix de fermeture est visible. | **Le menu ouvert ne montre aucun lien** : on voit l'accueil dessous, sans liste de rubriques. Sur téléphone, il ne peut pas atteindre « Guides » ou « Acheter » par le menu. |

## 4. Chaque fonction

| Fonction | Trouvée | Comprise | Utile pour lui | Évidence /5 |
|---|---|---|---|---|
| Recherche sur l'accueil (« ex. « Zoe » ») | Oui | Oui | Oui | 5 |
| Bouton « Occasion » de l'accueil | Oui | Oui | Probablement (non testé) | 4 |
| Filtres de la page Modèles (budget, autonomie) | Oui | Oui | Non : rien sous 25 000 €, pas de filtre occasion | 3 |
| Carte du modèle (résultat) | Oui | En partie : le prix neuf est pris pour son prix | Faible | 3 |
| « Fiche en bref » | Oui | En partie (sigles) | Faible : prix neuf, prime | 3 |
| Comparatif de financement | Oui | Non (LOA, LLD, TAEG, total plus bas que le prix) | Nulle pour un achat d'occasion comptant | 2 |
| « Voir les offres LOA/LLD », « Assurer ce modèle » | Oui | Oui | Non, et ça l'inquiète | 2 |
| Texte de présentation (pièges Zoe) | Seulement s'il lit tout | Oui, sauf les sigles | **Très utile** | 2 |
| Guide occasion | Oui | Moyennement | Oui : SOH, fourchette de prix, location de batterie | 3 |
| Guide décote | Oui | Difficilement | Moyen : une seule ligne Zoe | 2 |
| Menu sur téléphone | Le bouton oui | — | Le menu s'affiche vide | 1 |

## 5. Enchaînement et navigation

- **Ordinateur.** Le menu du haut (« Modèles, Marques, Comparatifs, Guides, Recharge, Acheter, Outils ») est lisible et reste affiché quand on fait défiler la page. Le fil d'Ariane est clair. En revanche, rien ne relie les pages entre elles pour son besoin :
  - la fiche Zoe n'envoie pas visiblement vers le guide occasion ;
  - le guide occasion n'envoie pas vers la fiche Zoe.

  Gérard doit deviner que le guide occasion se trouve sous « Guides », et que la décote se trouve sous « Acheter », pas sous « Guides ».
- **Téléphone.**
  - Le menu ouvert ne montre aucun lien (`02-menu-1`) : c'est bloquant.
  - Sur la page Modèles, il faut faire défiler un écran de filtres avant de voir le résultat.
  - Un grand blanc sépare le résultat du texte (`suite2`).
  - Les pavés de texte sont interminables : plus de 25 lignes par paragraphe.
- **D'un écran à l'autre, les incohérences s'accumulent :**
  - 285 ou 120 modèles ;
  - « Zoe » ou « Zoé » ;
  - « SOH » ou « SoH » ;
  - « pas de marché de l'occasion » ou « l'occasion la plus vendue ».

## 6. Difficultés classées

1. **Fiche Zoe, « Elle est trop récente pour qu'un marché de l'occasion se soit formé ».** Vécu : il croit qu'il n'y a pas de Zoe d'occasion, alors qu'il en cherche une, et il ne fait plus confiance au site. Recommandation : supprimer la phrase et la remplacer par « La Zoe est l'électrique d'occasion la plus répandue en France : on en trouve de 6 000 à 20 000 € selon l'année et la batterie. »
2. **Fiche Zoe, « Prix neuf et occasion » sans aucun prix d'occasion.** Vécu : il ne trouve pas la réponse à « à quel prix ». Recommandation : un tableau de cote par période et par batterie (22, 41, 52 kWh), avec la mention « batterie louée ou achetée ». Par exemple : « Zoe 52 kWh (2019-2024) : de X à Y € ; Zoe 41 kWh (2016-2019) : … ».
3. **Fiche Zoe, le bloc de financement sur 35 100 € et le bouton vert « Voir les offres LOA/LLD ».** Vécu : sujet hors de propos pour lui, et il a l'impression qu'on veut lui vendre quelque chose. Recommandation : sur les modèles arrêtés, masquer le calcul de financement ou le recalculer sur un prix d'occasion. Remplacer le bouton par « Voir notre guide pour acheter une Zoe d'occasion ».
4. **Fiche Zoe, les pièges propres à la Zoe noyés dans un paragraphe** (prise de charge rapide en option, batterie louée, SOH, Euro NCAP). Vécu : il risque de passer à côté de l'essentiel. Recommandation : un encadré « Avant d'acheter une Zoe d'occasion, vérifiez : » avec des puces :
   - « 1. La batterie est-elle achetée ou louée ? (louée = 70 à 120 €/mois en plus) » ;
   - « 2. Demandez le certificat d'état de la batterie : au-dessus de 85 %, c'est bon » ;
   - « 3. Ouvrez la trappe : y a-t-il la prise de charge rapide ? » ;
   - « 4. Année et batterie (22, 41 ou 52 kWh) ».
5. **Menu du téléphone (`02-menu-1`), aucun lien affiché.** Vécu : il est bloqué pour aller ailleurs que l'accueil. Recommandation : corriger l'affichage du menu ouvert.
6. **Partout, les sigles non expliqués.** Vécu : il décroche. Recommandation : écrire les mots en entier à la première occurrence. Par exemple :
   - « SOH (état de santé de la batterie, en % de sa capacité neuve) » ;
   - « kWh (taille de la batterie, comme la taille d'un réservoir) » ;
   - « LOA (location avec option d'achat) » ;
   - « VE (véhicule électrique) ».
7. **Guide occasion, « comment obtenir le SOH » expliqué en termes d'outils techniques (OBD, PID Reader).** Vécu : il ne sait pas quoi demander concrètement. Recommandation : « Demandez au vendeur un certificat de batterie (le garage Renault ou un service de diagnostic peut le fournir). Sans ce papier, n'achetez pas. »
8. **Fautes et coquilles** : « Renaultne », « Zoen'est », « 40 a 55 », « ocean », « équipes de batteries », 285 ou 120 modèles. Vécu : il juge le site négligé, et donc moins fiable. Recommandation : relecture.

## 7. À garder

- Le ton neutre d'un guide, sans publicité tapageuse.
- La date « Mis à jour le 11 décembre 2026 ».
- L'exemple « ex. « Zoe » » dans la recherche, et le bouton « Occasion » sur l'accueil.
- Le badge « ARRÊTÉ » et l'encadré « Modèle arrêté… la fiche reste utile pour un achat d'occasion ».
- « 315 km autonomie réelle » : un chiffre concret et honnête.
- Dans le guide occasion :
  - l'explication du SOH par l'exemple « 40 kWh neuf → 36 kWh » ;
  - les seuils 85 % et 70 % ;
  - « Méfiez-vous des vendeurs qui refusent… » ;
  - l'alerte sur la location de batterie (« 70 et 120 euros par mois »).
- Sur la fiche, les points Zoe :
  - la prise de charge rapide « à vérifier sur la trappe » ;
  - la batterie louée jusqu'en 2021 ;
  - l'Euro NCAP.

  Il faut seulement les mettre en valeur.

## 8. Notes

Clarté : 6/10
Facilité : 5/10
Utilité : 6/10

Les éléments de réponse existent (fourchette 6 000 à 14 000 €, SOH, batterie louée, prise de charge rapide), mais ils sont dispersés dans trois pages de texte dense. La fiche Zoe, elle, donne un prix neuf et affirme qu'il n'y a pas de marché de l'occasion. Gérard y arrive en hésitant beaucoup, et la contradiction peut lui faire abandonner.

---
Je n'ai pas ouvert les images de « Référence facultative » : aucun point ne l'exigeait. La page derrière le bouton « Occasion » de l'accueil n'est pas dans les captures, donc je ne l'ai pas jugée. Le menu vide sur téléphone vient d'une seule capture : à revérifier en vrai avant de corriger.
