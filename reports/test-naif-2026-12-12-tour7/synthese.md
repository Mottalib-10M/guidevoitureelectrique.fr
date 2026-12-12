# Testeurs naïfs du 2026-12-12, tour 7 : guidevoitureelectrique.fr

Version testée : le site en ligne au commit de `version.txt` (corrections du tour 6). Captures `captures.mjs`
(téléphone 390 px) du site en ligne, un cas tapé par testeur, trois agents neufs :
1. Clara, 27 ans, moins de 20 000 €, RFR 18 500 €, 1 part ;
2. Antoine, 41 ans, trois enfants, SUV 40 à 46 k€, 700 km en vacances ;
3. Gisèle, 67 ans, Zoe d'occasion 8 000 à 12 000 €.

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 petit budget | 8 | 7 | 8 |
| 2 famille | 8 | 7 | 8 |
| 3 occasion | 7 | 7 | 8 |
| **Moyenne** | **7,7** | **7,0** | **8,0** |

Seuil §15.8 atteint : aucune note sous 6, chaque moyenne à 7 ou plus. Les difficultés restantes sont notées pour un
prochain passage ; aucune n'empêche un testeur de trouver sa réponse.

## Difficultés

| Difficulté | Testeurs | Décision |
|---|---|---|
| Prime absente des cartes de la liste ; ë-C3 sous 20 000 € après prime | 1 | non retenu : seules Renault et Dacia publient un montant, le reste serait inventé |
| Cases pré-cochées du simulateur d'aides ; « dès 3 620 € » ; étape suivante après le résultat | 1 | non retenu pour ce tour : le résultat donne le montant exact et le guide dit comment l'obtenir ; à reprendre au prochain passage |
| Bouton « Moins de 20 000 € » absent de l'accueil | 1 | non retenu pour ce tour : la tranche existe sur la page Modèles |
| Temps de charge et longueur de la Spring différents selon l'écran | 1 | non retenu pour ce tour : données à revoir à la source constructeur, hors de ce chantier |
| Coût de recharge sur trois bases de kilométrage (fiche, simulateur, guide) | 2 | non retenu pour ce tour : chaque chiffre dit sa base ; à aligner au prochain passage |
| Coffre du Model Y (854 L) | 2 | non retenu : donnée constructeur à vérifier à la source avant de la changer |
| Phrase des arrêts qui commence par 600 km ; total d'un trajet de 700 km | 2 | non retenu pour ce tour : le comparatif donne déjà « Arrêts pour 700 km » |
| « elle » ambigu et « ces trois chiffres » dans le comparatif | 2 | non retenu pour ce tour : relecture de forme |
| Autonomie et prix de la Zoe selon l'année ; Euro NCAP sans explication | 3 | non retenu : aucune source officielle de cote d'occasion ; mise en garde propre à la Zoe |
| Pas de rubrique « Occasion » au menu ; sigles VE, LOA/LLD | 3 | non retenu pour ce tour : titres de pages figés, le bouton et la tuile « Occasion » de l'accueil existent |
