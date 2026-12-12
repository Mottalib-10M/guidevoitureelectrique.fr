# Testeurs naïfs du 2026-12-12, tour 2 : guidevoitureelectrique.fr

Version testée : le site en ligne au commit de `version.txt` (corrections du tour 1 : menu, coquilles, verdicts,
aides, jargon). Captures `captures.mjs` (téléphone 390 px) du site en ligne, un cas tapé par testeur, trois agents neufs :
1. Sofia, 28 ans, petit budget (20 000 € au plus, RFR 17 500 €, 1 part) ;
2. Karim, 43 ans, famille de 4 et un chien, SUV 40 à 48 k€, 650 km en vacances ;
3. Monique, 64 ans, Zoe d'occasion 8 000 à 11 000 €.

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 petit budget | 8 | 6 | 7 |
| 2 famille | 7 | 6 | 7 |
| 3 occasion | 7 | 6 | 6 |
| **Moyenne** | **7,3** | **6,0** | **6,7** |

Seuil non atteint (Facilité et Utilité < 7 de moyenne) : corrections ci-dessous, puis tour 3 avec trois nouveaux testeurs.
Le menu ☰, les coquilles « Renaultne », la phrase « trop récente », le tableau coupé et les sigles ne sont plus relevés.

## Difficultés

| Difficulté | Testeurs | Décision |
|---|---|---|
| Verdict rapide : le chiffre du perdant écrit en premier (« 38 min contre 26 min » sous l'Enyaq) | 1, 2 | corrigé : chiffre du gagnant d'abord, « Égalité » dite |
| 285 modèles en tête, 233 plus bas | 1, 2, 3 | corrigé : « 233 des 285 modèles de notre guide sont encore vendus neufs » |
| Accents et coquilles (« aide a l'achat », « inférieur a », « A comparer », « ou vous rechargez », « genereuques », « suv-familial », « rapport qualite prix », « made in france », SoH/SOH, Zoé/Zoe) | 1, 2, 3 | corrigé : 72 lignes « a » → « à » sur motifs sûrs, étiquettes en français, segment lisible, SOH et Zoe partout |
| Simulateur d'aides : exemple Renault plutôt que le montant de sa voiture ; « Non éligible » en vert ; « décile » ; case Europe cochée d'office | 1 | corrigé en partie : « Non éligible » en gris, « décile » retiré, case Europe décochée, prix prérempli depuis la fiche (`?prix=`) ; non retenu : montant par marque (aucun barème officiel, seul l'exemple publié par Renault est sourcé) |
| Ligne LOA « Si rachat + revente » identique au coût LOA | 1 | corrigé : ligne retirée |
| Charge rapide « en option » de la Spring absente de la carte | 1 | corrigé : « borne rapide (en option) » quand la donnée le dit |
| Coffre absent des cartes, pas de tri par coffre | 2 | corrigé : coffre sur chaque carte, tri « Plus grand coffre » |
| Trajet de vacances sans réponse directe | 2 | corrigé : « N arrêts pour 600 km d'autoroute, de X min chacun » dans la fiche en bref |
| Simulateur de recharge : « 345 km » sur la carte autoroute contre 241 km sur la fiche ; 11,61 € (Base) contre 9,22 € (heures creuses) | 2 | corrigé : autonomie autoroute sur la carte, « option Base » nommée dans la fiche |
| Part de recharge à domicile imposée (80 %) dans le simulateur de recharge | 2 | non retenu pour ce tour : réglage nouveau, à voir si un autre testeur le relève |
| Pas d'entrée SUV ni aides sur l'accueil | 1, 2 | corrigé : boutons « SUV familial » et « Mes aides à l'achat » sous la recherche |
| Carte d'un modèle arrêté : « ARRÊTÉ » et « 35 100 € à partir de » | 3 | corrigé : « Plus vendue neuve » et « dernier prix neuf » |
| Fiche Zoe : « Prix neuf et occasion » sans prix d'occasion | 3 | corrigé en partie : la section dit que 35 100 € n'est pas le prix d'occasion et renvoie au guide ; non retenu : cote par génération (aucune source officielle de prix d'occasion) |
| Chiffres de la fiche = dernière version, pas la Zoe ancienne de son budget | 3 | corrigé : point « l'année, la batterie et le kilométrage » dans la liste « À vérifier » |
| SOH non expliqué dans la liste « À vérifier », seuils différents du guide | 3 | corrigé : « appelé SOH : le pourcentage de capacité qui reste », seuils 85 / 75-85 / 70 comme le guide |
| « Non (neuf seulement) » en grand et en vert | 3 | corrigé : « Aucune en occasion », en gris |
| Page décote écrite pour le vendeur ; Euro NCAP sans consigne | 3 | non retenu pour ce tour : pages rédigées, un seul testeur |
| Note « 7.5/10 » avec un point | 1 | corrigé : virgule |
