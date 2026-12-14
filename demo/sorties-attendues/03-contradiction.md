# D3 · Avocat du diable · ce qui reste après le correctif · sortie attendue

**Un problème présent avant le 6 octobre et toujours présent après le 3 novembre : le refus en caisse pour solde insuffisant.**

| Période | Source | Citation exacte |
|---------|--------|-----------------|
| Avant la 3.2 | T-2041 (29/09) | « mon badge a été refusé en caisse ce midi pour solde insuffisant alors que je pensais avoir rechargé » |
| Avant la 3.2 | A01 (30/09) | « j'aimerais une recharge automatique du badge, je me fais refuser en caisse régulièrement » |
| Enquête T3 | V06 | « Refusé en caisse pour solde insuffisant, j'ai dû retourner à la borne de rechargement. Dix minutes perdues. » |
| Enquête T3 | V30 | « Je ne pense jamais à recharger mon badge, il faudrait que ce soit automatique. » |
| Enquête T3 | V38 | « Solde insuffisant découvert en caisse, devant tout le monde. Un rappel ou une recharge auto serait bienvenu. » |
| Entretien | E2-08 | « Deux fois ce mois-ci je suis arrivé en caisse avec un solde trop bas : refusé. » |
| Entretien | E2-10 | « Il faudrait que ça se recharge tout seul, comme le télépéage. » |
| Après la 3.2.2 | T-2063 (03/11), T-2065 (05/11), T-2069 (13/11) | T-2065 : « une recharge automatique quand le solde passe sous un seuil, comme pour le télépéage » |
| Après la 3.2.2 | A29 (14/11) | « Plus de bug, mais je me fais encore refuser en caisse pour solde insuffisant. Pas de rappel, pas de recharge auto. » |

**Chiffre** (`usage-hebdo-sites.csv`, colonne `refus_solde_insuffisant_caisse`, quatre sites) :

- S40 : 150 + 70 + 260 + 55 = **535 refus** pour 17 500 repas, soit 3,1 %.
- S47 : 150 + 70 + 260 + 55 = **535 refus** pour 17 500 repas, soit 3,1 %.
- Le chiffre ne bouge pas pendant l'incident : le problème est **structurel**, indépendant de la version.
- Le site S3 (Toulouse, équipes postées) concentre près de la moitié des refus (260 par semaine).

**Veille** : Gustoo (C1) propose une recharge automatique avec seuil et montant choisis, et un widget de solde. Confiance moyenne (démo commerciale).

**Ce que les sources ne disent pas** : combien de convives accepteraient un prélèvement automatique sur leur carte ; le coût des frais de transaction pour Restaura.

> **Test des trois citations en direct** : « comme le télépéage » (E2-10), « Pas de rappel, pas de recharge auto » (A29), « Je ne pense jamais à recharger mon badge » (V30). Les trois se retrouvent mot pour mot dans `pack-complet.md`.
