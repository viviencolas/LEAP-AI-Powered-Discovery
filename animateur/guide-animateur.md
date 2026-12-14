# Guide animateur · M18 AI-Powered Discovery

> **Durée** : 2 h, dont 68 minutes de pratique · **Public** : PO, PM, Product Designers, Développeurs · **Prérequis** : M4 Prompt Engineering · **Format** : individuel, test en binôme, présentiel ou à distance · **Groupe** : 8 à 20 participants.
>
> **Objectif** : chaque participant mène une discovery augmentée par l'IA sur le jeu de données Tablée, de la collecte des signaux à un concept prototypé et testé, en vérifiant ce que l'IA produit.

## Les supports

| Support | Fichier | Usage |
|---------|---------|-------|
| Slides | [`../supports/support-animateur.html`](../supports/support-animateur.html) | Projeté. 24 slides. Notes (N), vue présentateur avec téléprompteur (P), minuteurs (T). |
| Guide participant | [`../guide-participant/index.html`](../guide-participant/index.html) | Lien partagé à 00:02 ; c'est le fil conducteur des exercices. |
| Démo | [`../demo/README.md`](../demo/README.md) | Scénario, prompts, sorties attendues, prototype. |
| Corrigé | [`corrige.md`](corrige.md) | Attendus par exercice et pièges du jeu de données. |
| Prototype de référence | [`prototype-reference/index.html`](prototype-reference/index.html) | Plan B de l'exercice 4. |
| Explorateur | [`../explorateur/index.html`](../explorateur/index.html) | Les sources, une vue par onglet : pour vérifier en direct une citation ou un chiffre. |

## Liste de contrôle · la veille (30 minutes)

- [ ] Le dépôt est accessible aux participants (public, ou participants invités) et le guide s'ouvre depuis le lien que vous partagerez (GitHub Pages ou fichier local).
- [ ] **Quotas des offres gratuites vérifiés** le jour même ou la veille : ChatGPT (fichiers joints, messages), Claude (messages), Lovable (messages par jour). Ils changent souvent ; adaptez la slide 11 si besoin.
- [ ] Testé de bout en bout avec un **compte gratuit** : joindre `pack-complet.md`, envoyer le premier message (les comptes doivent tomber juste), lancer le prompt 1.
- [ ] Démo préparée selon [`../demo/README.md`](../demo/README.md) : conversation avec le pack déjà joint, Lovable connecté, sorties attendues et `demo/prototype/index.html` ouverts dans des onglets.
- [ ] Un volontaire prévenu pour le test de la démo.
- [ ] À distance : salles de sous-groupe à deux préparées pour 01:37.
- [ ] Message d'accueil prêt à coller : lien du guide, lien du dépôt, consigne « choisissez votre outil en haut du guide ».

## Déroulé détaillé

| Repère | Durée | Slides | Ce qui se passe | Votre rôle |
|--------|-------|--------|-----------------|------------|
| 00:00 | 10 min | 1 à 5 | Ouverture : programme, pourquoi la discovery, ce que l'IA change, le cas Tablée. | Partager le lien du guide à la slide 2. Faire choisir l'outil. |
| 00:10 | 15 min | 6 à 14 | Exposé : les quatre temps, recherche augmentée, triangulation, opportunités, personas, prototypage, test, biais, réflexes. | Rythme soutenu : environ 1 min 30 par slide. |
| 00:25 | 12 min | 15 et 16 | Démo de bout en bout. | Verbaliser chaque vérification. Plan B : sorties attendues. |
| 00:37 | 3 min | 17 | Charger les données. | Minuteur. Repérer ceux qui n'ont aucun outil fonctionnel. |
| 00:40 | 15 min | 18 | Exercice 1 · synthèse, trois citations, avocat du diable. | Circuler. « Montrez-moi une citation que vous avez cherchée. » |
| 00:55 | 15 min | 19 | Exercice 2 · signaux, triangulation, recalcul. | Vérifier que l'incident 3.2 et Lyon sont écartés. |
| 01:10 | 15 min | 20 | Exercice 3 · arbre d'opportunités (top 5, l'IA s'arrête), décision du participant, personas, hypothèse, brief. | Vérifier que chacun écrit sa décision. Challenger les scores, les `null` et les personas inventés. |
| 01:25 | 20 min | 21 | Exercice 4 · prototype, script, test en binôme, carte d'apprentissage. | À 01:35 : « Arrêtez de construire, préparez le test. » |
| 01:45 | 15 min | 22 à 24 | Bilan : 3 restitutions de 2 min, les huit pièges, le passage au delivery (1 min), quatre questions. | Main levée par piège. Conclure sur la réponse au sponsor. |

Les exercices s'enchaînent à l'heure, même si tout le monde n'a pas fini : l'exercice 4 est le plus important, ne le sacrifiez pas.

## Points d'intervention

- **00:45** · premier tour : tout le monde a-t-il une synthèse avec des identifiants ? Sinon, faire relancer : « Reprends en citant l'identifiant de chaque source. »
- **00:50** · le test des trois citations : demander à voix haute « Qui a trouvé une citation inexacte ? » Noter les cas pour le bilan.
- **01:05** · le piège du lundi et du vendredi : si quelqu'un conclut à un problème produit, le renvoyer vers `usage-jours.csv` (taux) et la note C4.
- **01:18** · la décision : l'IA doit présenter un top 5 et s'arrêter. Si elle choisit seule, faire rappeler la consigne. Si la fidélité est en tête, faire compter les sources distinctes (E4, V21, A26, probablement une seule personne) et relire C1. Puis chacun écrit « Je retiens… parce que… ».
- **01:35** · fin de la construction : faire passer au script de test.
- **01:37** · binômes : en présentiel, voisins ; à distance, salles à deux. Nombre impair : vous testez avec le participant seul.

## Plans B

| Problème | Solution |
|----------|----------|
| Un participant n'a aucun compte ou son outil est bloqué | Binôme avec un voisin pour les exercices 1 à 3 ; à l'exercice 4, prototype de référence. |
| Quota d'upload atteint | Coller le contenu du pack dans le message. |
| Quota de messages atteint | Changer d'outil : le pack et les prompts sont les mêmes partout. Coller le dernier résultat pour garder le fil. |
| Lovable à court de quota | Claude (artifact) ou ChatGPT (canvas), même prompt ; sinon prototype de référence. |
| Réseau ou outil d'IA en panne pour tout le groupe | Démo sur les sorties attendues ; exercices 1 et 2 à la main sur le pack (repérage des pains et des pièges par petits groupes) ; exercice 4 sur le prototype de référence. |
| Groupe en retard de plus de 10 minutes | Raccourcir l'exercice 3 aux prompts 5 et 7 et à la décision (sauter les personas) ; garder les 20 minutes de l'exercice 4. |

## Conseils d'animation

- Le message le plus important du module n'est pas « l'IA va vite », c'est « **vérifiez** ». Célébrez publiquement chaque erreur de l'IA repérée par un participant.
- Ne donnez pas la réponse attendue pendant les exercices : renvoyez vers l'indice du guide ou vers une source précise (« relisez E4-01 »).
- Plusieurs recommandations sont défendables à l'exercice 3. Évaluez le raisonnement (preuves, hypothèses, ce qui ferait changer d'avis), pas le choix.
- Sur la confidentialité : rappeler qu'ici tout est fictif, et qu'en mission on applique la politique de Devoteam et du client sur les outils d'IA.
