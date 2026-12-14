# D4 · Opportunité, carte d'hypothèse et brief · sortie attendue

## L'opportunité

**« Je ne veux plus jamais être bloqué en caisse parce que mon solde est trop bas. »**
Convives qui paient au badge, en particulier les équipes postées (S3) dont la pause est courte.
Preuves : E2-08, E2-10, V06, V30, V38, T-2041, T-2063, T-2065, T-2069, A01, A29 ; environ 535 refus par semaine, stables (U-SITES). Force de la preuve : **forte** (entretiens, verbatims, tickets, avis, usage, veille).

Ce qui n'entre pas dans l'arbre : l'incident de rechargement de la version 3.2. C'est un **bug**, déjà corrigé ; il part au delivery avec un post-mortem (pourquoi les tests de non-régression du module de paiement ne l'ont pas détecté).

## Deux idées de solution

| Idée | Impact | Confiance | Facilité | Hypothèses derrière les notes |
|------|-------:|----------:|---------:|-------------------------------|
| Recharge automatique sous un seuil | 8 | 6 | 6 | Impact : supprime la cause du refus. Confiance : demandée spontanément (E2-10, V30, T-2065, A01), existe chez C1, mais l'acceptation d'un prélèvement automatique n'est pas prouvée. Facilité : le prestataire de paiement gère les paiements récurrents, à confirmer. |
| Alerte « solde bas » la veille (notification) | 5 | 5 | 9 | Impact : dépend de l'action de l'utilisateur, qui « ne pense jamais à regarder son solde » (E2-10). Facilité : notifications déjà en place. |

Recommandation : tester d'abord la **recharge automatique**, parce qu'elle traite la cause et que son risque principal (la valeur perçue d'un prélèvement automatique) se teste vite. Ce qui me ferait changer d'avis : si plus de la moitié des testeurs refusent d'enregistrer une carte pour un prélèvement automatique.

## Carte d'hypothèse

- **Nous croyons que** une recharge automatique du badge sous un seuil choisi,
- **pour** les convives qui paient au badge,
- **résoudra** les refus en caisse pour solde insuffisant.
- **Nous le saurons quand** 4 testeurs sur 5 activeront la recharge sans aide en moins d'une minute, et diront qu'ils accepteraient le prélèvement automatique.
- **Risque principal** : la **valeur** (accepter de laisser l'application prélever sa carte), puis la **viabilité** (frais de transaction).

## Brief de prototype

1. Écran Accueil : solde 3,20 €, alerte « Solde bas », bouton « Activer la recharge automatique ».
2. Écran Réglage : seuil (5 € ou 10 €), montant (20, 30 ou 50 €), carte •••• 4242, plafond mensuel 100 €.
3. Écran Confirmation : la règle en une phrase, puis une simulation de passage en caisse à 8,90 €.
4. Données fictives, aucun paiement réel.
5. Ne pas construire : connexion, historique, menu, précommande, réglages avancés.
