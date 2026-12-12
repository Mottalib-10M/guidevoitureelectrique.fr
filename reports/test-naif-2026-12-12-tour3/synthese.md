# Testeurs naïfs du 2026-12-12, tour 3 : guidevoitureelectrique.fr

Version testée : le site en ligne au commit de `version.txt` (corrections du tour 2). Captures `captures.mjs`
(téléphone 390 px) du site en ligne, un cas tapé par testeur, trois agents neufs :
1. Lucas, 25 ans, 20 000 € au plus, RFR 16 000 €, 1 part ;
2. Nathalie, 46 ans, trois enfants et un chien, SUV 38 à 46 k€, 700 km en vacances ;
3. Bernard, 67 ans, Zoe d'occasion 9 000 à 12 000 €.

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 petit budget | 8 | 6 | 6 |
| 2 famille | 8 | 7 | 7 |
| 3 occasion | 7 | 6 | 7 |
| **Moyenne** | **7,7** | **6,3** | **6,7** |

Seuil non atteint (Facilité et Utilité < 7 de moyenne) : corrections ci-dessous, puis tour 4 avec trois nouveaux testeurs.

## Difficultés

| Difficulté | Testeurs | Décision |
|---|---|---|
| Simulateur ouvert depuis la Spring mais réponse « exemple Renault » ; trois montants sans le sien | 1 | corrigé : `?modele=` depuis la fiche ; prime affichée par la marque quand elle est publiée (Renault par profil, Dacia Spring 3 620 €) et prix après prime ; sinon « montant non publié par la marque » |
| Case « produits en Europe » décochée alors que la Spring l'est | 1 | corrigé : cochée selon l'origine du modèle quand on vient d'une fiche |
| Leasing social « jusqu'à 5 191 € » : aide ou loyer ? | 1 | corrigé : phrase « vous y avez droit : 200 € par mois au plus, sans apport ; l'État paie ce montant à votre place » |
| Note sur 10 inexpliquée | 1, 3 | corrigé : critères écrits sous les filtres et dans la fiche en bref |
| Prime « Oui » sans montant dans la fiche | 1 | corrigé : « dès X € » quand la marque publie un montant |
| Pas de tranche « < 20 000 € » ; « 25–35 k€ » incompris | 1, 3 | corrigé : tranche « < 20 000 € », libellés en euros |
| Coût total réel inférieur au prix (comptant) | 1 | non retenu : la revente déduite est déjà écrite sous chaque chiffre ; le bloc est désormais replié |
| Bloc financement long avant la recharge | 2 | corrigé : replié (« Voir le coût du financement… ») sur la fiche et le comparatif |
| Charge complète : 11,61 € sur la fiche, 9,22 € dans le simulateur | 2 | corrigé : la fiche donne les deux, tarif unique et heures creuses |
| Arrêts donnés pour 600 km seulement | 2 | corrigé : « 3 arrêts pour 600 km (4 pour 800 km) » |
| Étiquette « grande autonomie » sur 345 km | 2 | corrigé : étiquette montrée à partir de 400 km réels |
| Coût d'un aller de vacances dans le simulateur ; filtre « familiale » ; coffre du Model Y | 2 | non retenu pour ce tour : un seul testeur, la fiche répond déjà aux arrêts |
| Étiquette « PLUS VENDUE NEUVE » lue « la plus vendue » | 3 | corrigé : « N'est plus vendue neuve » |
| Lien vers le guide de l'occasion caché dans une phrase | 3 | corrigé : bouton « Voir les prix d'occasion et le guide complet » sous la liste « À vérifier » |
| Prix d'occasion par génération de Zoe sur la fiche | 3 | non retenu : aucune source officielle de cote d'occasion ; le guide donne ses ordres de prix |
| Euro NCAP absent de la liste « À vérifier » ; jargon du guide (OBD, PID Reader) | 3 | non retenu pour ce tour : propre à la Zoe et à un passage « pour les curieux » |
