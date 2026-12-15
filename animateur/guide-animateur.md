# Guide animateur · M18 AI-Powered Discovery

> **Durée** : 2 h, dont 71 minutes de pratique · **Public** : PO, PM, Product Designers, Développeurs · **Prérequis** : M4 Prompt Engineering · **Format** : 100 % en ligne (visioconférence), en individuel · **Groupe** : 8 à 20 participants.
>
> **Objectif** : chaque participant mène une discovery augmentée par l'IA sur le jeu de données Tablée, de la collecte des signaux à un concept prototypé et testé, en vérifiant ce que l'IA produit.

## Les supports

| Support | Fichier | Usage |
|---------|---------|-------|
| Slides | [`../supports/support-animateur.html`](../supports/support-animateur.html) | Projeté. 24 slides. Notes (N), vue présentateur avec téléprompteur (P), minuteurs (T). |
| Guide participant | [`../guide-participant/index.html`](../guide-participant/index.html) | Lien partagé à 00:02 ; c'est le fil conducteur des exercices. |
| Démo | [`../demo/README.md`](../demo/README.md) | Scénario, prompts, sorties attendues, prototype. |
| Corrigé | [`corrige.md`](corrige.md) | Attendus par exercice et pièges du jeu de données. |
| Prototype de référence | [`prototype-reference/index.html`](prototype-reference/index.html) | Pour la section optionnelle « Pour aller plus loin · Prototyper ». |
| Explorateur | [`../explorateur/index.html`](../explorateur/index.html) | Les sources, une vue par onglet : pour vérifier en direct une citation ou un chiffre. |

## Liste de contrôle · la veille (30 minutes)

- [ ] Le dépôt est accessible aux participants (public, ou participants invités) et le guide s'ouvre depuis le lien que vous partagerez (GitHub Pages ou fichier local).
- [ ] **Quotas des offres gratuites vérifiés** le jour même ou la veille : ChatGPT (fichiers joints, messages), Claude (messages), Lovable (messages par jour). Ils changent souvent ; adaptez la slide 11 si besoin.
- [ ] Testé de bout en bout avec un **compte gratuit** : joindre `pack-complet.md`, envoyer le premier message (les comptes doivent tomber juste), lancer le prompt 1.
- [ ] Démo préparée selon [`../demo/README.md`](../demo/README.md) : conversation avec le pack déjà joint, Lovable connecté, sorties attendues et `demo/prototype/index.html` ouverts dans des onglets.
- [ ] Partage d'écran testé sur la fenêtre de l'outil d'IA (pas l'écran entier), son et lien de la visio vérifiés.
- [ ] Facultatif : salles de sous-groupe préparées pour l'entraide (un participant bloqué rejoint un participant qui partage son écran).
- [ ] Message d'accueil prêt à coller : lien du guide, lien du dépôt, consigne « choisissez votre outil en haut du guide ».

## Déroulé détaillé

| Repère | Durée | Slides | Ce qui se passe | Votre rôle |
|--------|-------|--------|-----------------|------------|
| 00:00 | 10 min | 1 à 5 | Ouverture : programme, pourquoi la discovery, ce que l'IA change, le cas Tablée. | Partager le lien du guide à la slide 2. Faire choisir l'outil. |
| 00:10 | 15 min | 6 à 14 | Exposé : les quatre temps, recherche augmentée, triangulation, opportunités, personas, prototypage, test, biais, réflexes. | Rythme soutenu : environ 1 min 30 par slide. |
| 00:25 | 12 min | 15 et 16 | Démo de bout en bout. | Verbaliser chaque vérification. Plan B : sorties attendues. |
| 00:37 | 3 min | 17 | Charger les données. | Minuteur. Repérer ceux qui n'ont aucun outil fonctionnel. |
| 00:40 | 18 min | 18 | Exercice 1 · synthèse, trois citations, avocat du diable. | Suivre le chat. « Postez une citation que vous avez cherchée et ce que vous avez trouvé. » |
| 00:58 | 18 min | 19 | Exercice 2 · signaux, triangulation, recalcul. | Vérifier que l'incident 3.2 et Lyon sont écartés. |
| 01:16 | 18 min | 20 | Exercice 3 · arbre d'opportunités (top 5, l'IA s'arrête), décision du participant, personas, hypothèse, brief. | Vérifier que chacun écrit sa décision. Challenger les scores, les `null` et les personas inventés. |
| 01:34 | 14 min | 21 | Exercice 4 · carte de test (test à distance, seuils, script), relecture critique par l'IA, décision du participant. Prototype en option. | Vérifier les seuils fixés à l'avance et l'absence de questions hypothétiques. |
| 01:48 | 12 min | 22 à 24 | Bilan : restitutions dans le chat (une ligne chacun), les huit pièges, le passage au delivery (1 min), quatre questions. | Réponses dans le chat par piège. Conclure sur la réponse au sponsor. |

Les exercices s'enchaînent à l'heure, même si tout le monde n'a pas fini : ne sacrifiez pas l'exercice 4, qui transforme l'analyse en test. Le prototypage est optionnel et peut se faire après la session.

La pratique obligatoire totalise 71 minutes : chargement des données (3), exercices 1 à 3 (18 chacun), exercice 4 (14).

## Points d'intervention

- **00:46** · premier tour : tout le monde a-t-il une synthèse avec des identifiants ? Sinon, faire relancer : « Reprends en citant l'identifiant de chaque source. »
- **00:52** · le test des trois citations : demander dans le chat « Qui a trouvé une citation inexacte ? » Noter les cas pour le bilan.
- **01:08** · le piège du lundi et du vendredi : si quelqu'un conclut à un problème produit, le renvoyer vers `usage-jours.csv` (taux) et la note C4.
- **01:24** · la décision : l'IA doit présenter un top 5 et s'arrêter. Si elle choisit seule, faire rappeler la consigne. Si la fidélité est en tête, faire compter les sources distinctes (E4, V21, A26, probablement une seule personne) et relire C1. Puis chacun écrit « Je retiens… parce que… ».
- **01:40** · exercice 4 : rappeler que le prompt 9 liste des remarques sans réécrire la carte ; c'est le participant qui décide. Vigilance : seuils écrits après coup, questions « Utiliseriez-vous… ? », public limité aux salariés de bureau.
- **01:46** · ceux qui ont fini peuvent ouvrir la section optionnelle « Prototyper le concept ».

## Plans B

| Problème | Solution |
|----------|----------|
| Un participant n'a aucun compte ou son outil est bloqué | Salle de sous-groupe avec un participant qui partage son écran pour les exercices 1 à 3 ; à l'exercice 4, il rédige sa carte de test à partir du guide. |
| Quota d'upload atteint | Coller le contenu du pack dans le message. |
| Quota de messages atteint | Changer d'outil : le pack et les prompts sont les mêmes partout. Coller le dernier résultat pour garder le fil. |
| Lovable à court de quota | Claude (artifact) ou ChatGPT (canvas), même prompt ; sinon prototype de référence. |
| Réseau ou outil d'IA en panne pour tout le groupe | Démo sur les sorties attendues ; exercices 1 et 2 à la main sur le pack (repérage des pains et des pièges par petits groupes) ; exercice 4 sur papier ou dans un document partagé, à partir des exemples du guide. |
| Groupe en retard de plus de 10 minutes | Raccourcir l'exercice 3 aux prompts 5 et 7 et à la décision (sauter les personas) ; garder les 14 minutes de l'exercice 4. |

## Conseils d'animation

- Le message le plus important du module n'est pas « l'IA va vite », c'est « **vérifiez** ». Célébrez publiquement chaque erreur de l'IA repérée par un participant.
- Ne donnez pas la réponse attendue pendant les exercices : renvoyez vers l'indice du guide ou vers une source précise (« relisez E4-01 »).
- Plusieurs recommandations sont défendables à l'exercice 3. Évaluez le raisonnement (preuves, hypothèses, ce qui ferait changer d'avis), pas le choix.
- Sur la confidentialité : rappeler qu'ici tout est fictif, et qu'en mission on applique la politique de Devoteam et du client sur les outils d'IA.
