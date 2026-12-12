# Testeurs naïfs du 2026-12-12, tour 4 : guidevoitureelectrique.fr

Version testée : le site en ligne au commit de `version.txt` (corrections du tour 3). Captures `captures.mjs`
(téléphone 390 px) du site en ligne, un cas tapé par testeur, trois agents neufs :
1. Camille, 31 ans, moins de 20 000 €, RFR 18 500 €, 1 part ;
2. Thomas, 39 ans, deux enfants et un labrador, SUV 40 à 45 k€, 750 km en vacances ;
3. Josette, 66 ans, Zoe d'occasion 8 000 à 12 000 €.

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 petit budget | 8 | 7 | 7 |
| 2 famille | 8 | 7 | 7 |
| 3 occasion | 7 | 6 | 7 |
| **Moyenne** | **7,7** | **6,7** | **7,0** |

Seuil non atteint (Facilité 6,7) : corrections ci-dessous, puis tour 5 avec trois nouveaux testeurs.

## Difficultés

| Difficulté | Testeurs | Décision |
|---|---|---|
| Simulateur : 3 620 € pour la Spring, mais « 3 620 € à 4 830 € » dans la barre et le détail, et un paragraphe Renault | 1 | corrigé : un seul montant (celui de la marque) dans le résultat, le détail et la barre quand le modèle est connu |
| Recherche « zoe » : le résultat deux écrans sous les filtres | 3 (et 1 pour les filtres) | corrigé : une recherche par nom replie les filtres (bouton « Afficher les filtres ») |
| « Aucune en occasion » lu « aucune Zoe d'occasion » | 3 | corrigé : « Pas de prime pour l'occasion » |
| Recharge à la maison : 7h30 sur 11 kW dans le texte, 5h16 dans le tableau | 2 | corrigé : le tableau dit qu'il donne des temps théoriques et rappelle le temps annoncé par la marque |
| Tableau des temps de recharge coupé à droite sur téléphone | 2 | corrigé : cellules plus serrées, texte qui passe à la ligne |
| « 26,10 € pour une charge complète » sur autoroute, pas le coût d'un arrêt | 2 | corrigé : coût d'un arrêt de 10 à 80 % en premier, la charge complète à côté |
| Prix d'occasion de la Zoe hors de la fiche | 3 | non retenu : aucune source officielle de cote d'occasion ; la fiche renvoie au guide par un bouton |
| Euro NCAP sans conseil ; jargon du guide (VE, OBD) | 3 | non retenu pour ce tour : propre à la Zoe et au passage « pour les curieux » |
| Budget filtré avant prime ; charge rapide en option non signalée dans le verdict ; longueur 3,85 / 3,73 m ; temps 27 / 28 / 30 min | 1 | non retenu pour ce tour : un seul testeur ; données à revoir à la source |
| Arrêts pour SON trajet (750 km) ; coffre du Model Y ; autoroute absente des cartes | 2 | non retenu pour ce tour : 600 et 800 km déjà donnés, un seul testeur |
