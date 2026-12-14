# D4 · Opportunité, options, décision, carte d'hypothèse et brief · sortie attendue

## L'opportunité

**« Je ne veux plus jamais être bloqué en caisse parce que mon solde est trop bas. »**
Convives qui paient au badge, en particulier les équipes postées (S3) dont la pause est courte.
Preuves : E2-08, E2-10, V06, V30, V38, T-2041, T-2063, T-2065, T-2069, A01, A29 ; environ 535 refus par semaine, stables (U-SITES). Force de la preuve : **forte** (entretiens, verbatims, tickets, avis, usage, veille).

Ce qui n'entre pas dans l'arbre : l'incident de rechargement de la version 3.2. C'est un **bug**, déjà corrigé ; il part au delivery avec un post-mortem (pourquoi les tests de non-régression du module de paiement ne l'ont pas détecté).

## D4a · Deux idées de solution (l'IA s'arrête ici)

| Idée | Impact | Confiance | Facilité | Hypothèses derrière les notes |
|------|-------:|----------:|---------:|-------------------------------|
| Recharge automatique sous un seuil | 8 | 6 | null | Impact : supprime la cause du refus. Confiance : demandée spontanément (E2-10, V30, T-2065, A01), existe chez C1, mais l'acceptation d'un prélèvement automatique n'est pas prouvée. Facilité : **null**, aucune source ne dit si le prestataire de paiement de Restaura gère les paiements récurrents. Question ouverte : « Notre prestataire de paiement permet-il un prélèvement récurrent sur carte enregistrée, et à quel coût ? » |
| Alerte « solde bas » la veille (notification) | 5 | 5 | 9 | Impact : dépend de l'action de l'utilisateur, qui « ne pense jamais à regarder son solde » (E2-10). Facilité : notifications déjà en place. |

> L'IA s'arrête et attend : « Laquelle de ces deux idées voulez-vous tester ? »

## Décision de l'animateur

« Je retiens la **recharge automatique** parce qu'elle traite la cause du refus (E2-10, V30, T-2065). Ce qui me ferait changer d'avis : si la plupart des testeurs refusent un prélèvement automatique. »

## D4b · Pour l'idée retenue

### Carte d'hypothèse

- **Nous croyons que** une recharge automatique du badge sous un seuil choisi,
- **pour** les convives qui paient au badge,
- **résoudra** les refus en caisse pour solde insuffisant.
- **Nous le saurons quand** 4 testeurs sur 5 activeront la recharge sans aide en moins d'une minute, et diront qu'ils accepteraient le prélèvement automatique.
- **Risque principal** : la **valeur** (accepter de laisser l'application prélever sa carte), puis la **viabilité** (frais de transaction).

### Brief de prototype

1. Écran Accueil : solde 3,20 €, alerte « Solde bas », bouton « Activer la recharge automatique ».
2. Écran Réglage : seuil (5 € ou 10 €), montant (20, 30 ou 50 €), carte •••• 4242, plafond mensuel 100 €.
3. Écran Confirmation : la règle en une phrase, puis une simulation de passage en caisse à 8,90 €.
4. Données fictives, aucun paiement réel.
5. Ne pas construire : connexion, historique, menu, précommande, réglages avancés.
