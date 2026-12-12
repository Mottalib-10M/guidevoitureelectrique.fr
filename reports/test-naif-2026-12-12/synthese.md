# Testeurs naïfs du 2026-12-12 : guidevoitureelectrique.fr

Tour de **mesure seule** (consigne de l'éditeur : ne pas modifier le site). Version testée : le site en ligne,
commit de `version.txt` (déployé sur GitHub Pages le 2026-12-11). Captures fraîches du site en ligne, téléphone 390 px
et ordinateur 1440 px, page défilée avant capture (images paresseuses chargées). Trois agents neufs :
1. Inès, 27 ans, première électrique, 25 000 € au plus, RFR 18 000 €, 1 part (filtre < 25 000 € + tri prix, Dacia Spring, simulateur d'aides tapé, ë-C3 vs Spring) ;
2. Julien, 41 ans, famille de 4 + chien, 40 à 45 k€, vacances 700 km (filtres SUV + > 400 km, Skoda Elroq, Scénic vs Enyaq, coût de recharge) ;
3. Gérard, 61 ans, Zoe d'occasion 10 à 12 k€ (recherche « zoe », fiche Zoe, guide occasion, décote).

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 petit budget | 7 | 6 | 6 |
| 2 famille | 7 | 6 | 6 |
| 3 occasion | 6 | 5 | 6 |
| **Moyenne** | **6,7** | **5,7** | **6,0** |

Seuil §15.8 non atteint (Facilité 5 < 6 ; moyennes < 7). Aucune correction faite dans ce tour : chaque difficulté est
donc « non retenu pour ce tour (mesure seule) », avec la correction à faire au prochain tour.

## Difficultés

| Difficulté | Testeurs | Décision |
|---|---|---|
| Menu ☰ du téléphone ouvert mais vide. Vérifié : `.nav-mobile-panel` en `position: fixed` (top 64px, bottom 0) dans `.site-header` qui a `backdrop-filter: blur(12px)` ; le filtre fait de l'en-tête le bloc conteneur, le panneau a une hauteur nulle | 1, 2, 3 | non retenu pour ce tour (mesure seule) ; à corriger en priorité : sortir le panneau de l'en-tête ou retirer le backdrop-filter |
| Sigles et jargon non expliqués (kW/kWh, AC/DC, WLTP, CEE, LOA/LLD, TAEG, SOH, OBD, VE, étiquettes à tirets « grande-autonomie ») | 1, 2, 3 | non retenu pour ce tour (mesure seule) ; à corriger : mot en clair à la première occurrence, libellés « Charge sur borne rapide », « Charge à la maison » |
| « Coût total réel sur 4 ans » inférieur au prix d'achat, sans dire que la revente est déduite | 1, 2, 3 | non retenu pour ce tour (mesure seule) ; à corriger : « revente estimée déduite » sous le chiffre |
| Tableau du comparatif coupé à droite sur téléphone, sans indice de défilement | 1, 2 | non retenu pour ce tour (mesure seule) ; à corriger : libellé au-dessus des valeurs ou indice « faites glisser » |
| Verdict du comparatif contraire aux chiffres (Scénic « charge la plus rapide » à 35 min contre 26 ; Spring gagnante 4-0 mais notée 6/10 contre 8/10) | 1, 2 | non retenu pour ce tour (mesure seule) ; à corriger : verdict calculé sur la même plage 10-80 %, une ligne qui explique la note |
| Liste « < 25 000 € » triée par prix : six écrans de sans-permis et de modèles arrêtés avant une vraie voiture | 1 | non retenu pour ce tour (mesure seule) ; à corriger : sans-permis et arrêtés exclus par défaut, case « inclure les sans permis » |
| Simulateur d'aides : « Éligible » sans montant, refus du leasing social sans raison, « décile 6 → Autre ménage » | 1 | non retenu pour ce tour (mesure seule) ; à corriger : fourchette ou exemple constructeur, raison du refus en clair |
| Fiche et comparatif : « aide à l'achat 0 € » dans les hypothèses alors que le modèle est « Éligible » | 1 | non retenu pour ce tour (mesure seule) ; à corriger : annoncer « aide non déduite » ou la pré-remplir |
| Fiche Zoe : « trop récente pour qu'un marché de l'occasion se soit formé » (vérifié dans `out/`) alors que produite 2012-2024 et première électrique d'occasion en France ; aucun prix d'occasion ; financement calculé sur le prix neuf 35 100 € | 3 | non retenu pour ce tour (mesure seule) ; à corriger : phrase générique fausse pour les modèles arrêtés anciens, cote d'occasion par période, financement masqué ou recalculé pour les arrêtés |
| Pièges d'achat de la Zoe (batterie louée, prise rapide en option, SOH) noyés dans un paragraphe ; guide occasion technique (OBD, PID Reader) | 3 | non retenu pour ce tour (mesure seule) ; à corriger : encadré « À vérifier avant d'acheter » en puces |
| Coquilles : « Renaultne », « Zoen'est », « 40 a 55 kWh », « TTCpour » ; 285 contre « plus de 120 modèles » | 2, 3 | non retenu pour ce tour (mesure seule) ; à corriger : relecture (espaces perdues autour des balises) |
| Simulateur de recharge ouvert sur la Renault 5, comparaison essence seulement | 2 | non retenu pour ce tour (mesure seule) ; à corriger : « Choisissez votre modèle », option diesel |
| Coffre absent des cartes et de la fiche en bref ; long trajet (700 km) sans réponse directe | 2 | non retenu pour ce tour (mesure seule) ; à corriger : coffre en litres, autonomie autoroute dans la fiche en bref |
| Filtre « > 400 km » qui renvoie un modèle à 340 km réels (WLTP ou réel ?) | 2 | non retenu : artefact du dispositif, la fiche Elroq a été ouverte par nous et ne venait pas du résultat filtré ; préciser « autonomie réelle » sur le filtre reste une bonne idée |
