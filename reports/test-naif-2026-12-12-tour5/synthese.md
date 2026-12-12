# Testeurs naïfs du 2026-12-12, tour 5 : guidevoitureelectrique.fr

Version testée : le site en ligne au commit de `version.txt` (corrections du tour 4). Captures `captures.mjs`
(téléphone 390 px) du site en ligne, un cas tapé par testeur, trois agents neufs :
1. Inès, 26 ans, moins de 20 000 €, RFR 18 500 €, 1 part ;
2. Sébastien, 42 ans, trois enfants, SUV 40 à 46 k€, 700 km en vacances ;
3. Michel, 65 ans, Zoe d'occasion 8 000 à 12 000 €.

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 petit budget | 7 | 7 | 8 |
| 2 famille | 8 | 7 | 7 |
| 3 occasion | 7 | 6 | 7 |
| **Moyenne** | **7,3** | **6,7** | **7,3** |

Seuil non atteint (Facilité 6,7, portée par le testeur occasion) : corrections ci-dessous, puis tour 6.

## Difficultés

| Difficulté | Testeurs | Décision |
|---|---|---|
| Modèle arrêté : 35 100 € en gros sur la carte, le chapeau et la fiche en bref, avant tout mot d'occasion | 3 | corrigé : carte « Occasion » avec le dernier prix neuf en petit, chapeau « plus vendue neuve, elle se trouve d'occasion », « pas un prix d'occasion » sous le chiffre |
| Prix d'occasion noyé dans le guide, après le jargon OBD | 3 | corrigé : sommaire en tête du guide (prix par modèle, batterie, pièges), outils de diagnostic repliés, bouton de la fiche qui mène droit aux prix |
| Simulateur d'aides lu comme valable pour l'occasion | 3 | corrigé : « ces aides ne concernent que les voitures neuves » en tête |
| « 3h charge domicile » lu comme une prise de garage | 3 | corrigé : « charge maison (borne 22 kW) » quand la puissance est connue |
| Arrêts pour 700 km à interpoler ; autoroute absente du comparatif | 2 | corrigé : 600, 700 et 800 km dans la fiche ; lignes « Sur autoroute » et « Arrêts pour 700 km » dans le comparatif |
| « kW : plus elle est haute, plus la recharge va vite » contredit par 165 kW en 38 min | 2 | corrigé : « puissance maximale ; comparez plutôt les minutes » |
| Mots coupés dans le tableau des temps de recharge (« Puis / sanc / e ») | 1, 2 | corrigé : césure française au lieu d'une coupe n'importe où |
| Texte d'aide de la recherche coupé | 2 | corrigé : « Modèle ou marque » |
| Prime absente des cartes, budget avant prime | 1 | non retenu pour ce tour : seules deux marques publient un montant |
| Bloc financement : aide non déduite, coût réel sous le prix | 1 | non retenu : revente déduite écrite sous chaque chiffre ; bloc replié |
| Temps et longueur de la Spring différents selon l'écran ; coffre du Model Y | 1, 2 | non retenu pour ce tour : données à revoir à la source constructeur, hors de ce chantier |
| Euro NCAP sans conseil ; pas de rubrique « Occasion » au menu | 3 | non retenu pour ce tour : propre à la Zoe ; la tuile et le bouton « Occasion » de l'accueil existent |
