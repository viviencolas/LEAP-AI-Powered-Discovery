# D5 · Prototype · sortie attendue

Le prototype de référence est [`../prototype/index.html`](../prototype/index.html) : un seul fichier HTML, sans dépendance, à ouvrir dans un navigateur. Il reproduit ce qu'un outil comme Lovable, Claude (artifact) ou ChatGPT (canvas) produit à partir du prompt D5.

| Écran | Contenu | Interaction |
|-------|---------|-------------|
| 1 · Accueil | Solde du badge à 3,20 €, alerte « Solde bas : vous risquez d'être refusé en caisse », menu du jour en aperçu (non cliquable). | « Activer la recharge automatique » ouvre l'écran 2. |
| 2 · Réglage | Seuil (5 € ou 10 €), montant (20, 30 ou 50 €), carte •••• 4242, plafond mensuel de 100 €, texte d'explication mis à jour selon les choix. | « Activer » ouvre l'écran 3 ; « Retour » revient à l'écran 1. |
| 3 · Confirmation | Rappel de la règle choisie, simulation de passage en caisse à 8,90 € : recharge déclenchée, paiement accepté, nouveau solde. | « Simuler un passage en caisse » joue la simulation ; « Modifier » revient à l'écran 2 ; « Terminer » revient à l'accueil avec le badge « Recharge auto activée ». |

## Ce qu'on vérifie avant de tester

- Les trois écrans s'enchaînent et chaque bouton mène quelque part.
- Le texte de l'écran 3 reprend bien les choix de l'écran 2 (seuil et montant).
- Rien d'autre n'a été construit : pas de connexion, pas d'historique, pas de menu cliquable.

## Ce qu'une IA ajoute souvent sans qu'on le demande

Un écran de connexion, un historique des transactions, un mode sombre, des graphiques. Supprimez-les ou ignorez-les : ils allongent le test et détournent l'attention du concept.
