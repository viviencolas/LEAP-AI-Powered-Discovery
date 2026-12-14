# Démo animateur · « La note de l'application chute »

Douze minutes, en direct, de bout en bout : des avis et tickets bruts jusqu'à un concept prototypé et testé avec un volontaire. La démo utilise le **même jeu de données** que les participants, mais une **autre question** : elle montre la méthode sans donner la réponse des exercices.

> **La question** (Claire Fontaine, responsable de la relation client de Restaura) : « Depuis début octobre, la note de l'application est passée de 4,1 à 3,4 sur les stores et les tickets explosent. Que se passe-t-il, et y a-t-il une opportunité au-delà du correctif ? »

## Ce que la démo doit faire passer

1. L'IA trie et compte vite ; **l'humain vérifie** (citations, chiffres, doublons).
2. Un signal a trois destinations : le **bruit** (fermeture de Lyon, doublon), le **delivery** (le bug de la 3.2, déjà corrigé), la **discovery** (le problème structurel qui reste).
3. Une opportunité se formule comme un problème utilisateur ; **l'IA présente les options, l'humain choisit** ; le choix se traduit en **hypothèse testable**, et se teste avec un **prototype minimal** et un **humain**.

## Préparation (la veille, 15 minutes)

| À préparer | Détail |
|------------|--------|
| Outil d'analyse | Une conversation ChatGPT ou Claude **avec `donnees/pack-complet.md` déjà joint** et le premier message du guide (étape 1.2) déjà envoyé. Avec une offre gratuite, ouvrez-la le matin même pour ne pas épuiser le quota. |
| Outil de prototype | Lovable connecté, un projet vide prêt. Plan B : un artifact Claude, ou `demo/prototype/index.html` ouvert dans un onglet. |
| Sorties attendues | Les fichiers de [`sorties-attendues/`](sorties-attendues/) ouverts dans un onglet : si l'outil est lent ou s'égare, vous les montrez et commentez. |
| Fichiers source | `donnees/pack-complet.md` ouvert dans un éditeur, pour le test des trois citations (Ctrl+F). |
| Volontaire | Prévenez une personne de la salle qu'elle testera le prototype à la fin (sans lui montrer avant). |

## Déroulé minute par minute

| Temps | Étape | Prompt | Ce que vous verbalisez |
|-------|-------|--------|------------------------|
| 00:00–02:00 | 1 · Trier | D1 | « L'IA compte vite. Mais regardez : elle doit séparer ce qui concerne l'app de ce qui ne la concerne pas. » |
| 02:00–04:00 | 2 · Quantifier | D2 | « Je recalcule un chiffre devant vous. » |
| 04:00–06:00 | 3 · Contredire | D3 | « Je cherche ce qui existait avant le bug. Et je vérifie trois citations. » |
| 06:00–08:00 | 4 · Décider | D4a, votre choix, D4b | « Le bug n'est pas une opportunité : il part au delivery. L'IA me présente les options ; c'est moi qui choisis. » |
| 08:00–11:00 | 5 · Prototyper | D5 | « Trois écrans, pas un de plus. » |
| 11:00–12:00 | 6 · Tester | D6 | « Je me tais et j'observe. » Puis la carte d'apprentissage. |

## Les prompts

### D1 · Trier · 2 min

```text
Démo · question de la relation client : depuis début octobre, la note de
l'application est passée de 4,1 à 3,4 sur les stores et les tickets
explosent. Que se passe-t-il ?
Sources : avis-stores.csv et tickets-support.csv.

1. Regroupe par problème réel les avis de 1 ou 2 étoiles et les tickets
   datés du 6 octobre 2026 ou après.
2. Pour chaque groupe : nombre d'avis, nombre de tickets, première et
   dernière date, deux identifiants d'exemple.
3. Signale les avis qui ne concernent pas l'application elle-même, et
   les doublons (même auteur, même texte).
Présente un tableau.
```

Sortie attendue : [`sorties-attendues/01-tri.md`](sorties-attendues/01-tri.md). À vérifier à voix haute : la fermeture de Lyon est-elle isolée ? A18 est-il repéré comme doublon de A12 ?

### D2 · Quantifier · 2 min

```text
Croise ces groupes avec usage-app-hebdo.csv et usage-hebdo-sites.csv,
semaine par semaine (S40 à S47).
1. Quand le problème de rechargement et les déconnexions commencent-ils
   et finissent-ils ? Relie-les aux versions.
2. Montre l'évolution du taux d'échec de rechargement et des
   déconnexions forcées, avec le calcul détaillé pour la semaine S41.
3. La fermeture de Lyon explique-t-elle une partie des avis 1 étoile ?
   Sur quelles semaines ?
Conclus : ce qui est ponctuel, ce qui ne l'est pas.
```

Sortie attendue : [`sorties-attendues/02-quantification.md`](sorties-attendues/02-quantification.md). **Vérification en direct** : S41, 1 458 ÷ 6 100 = 23,9 %. Montrez la ligne dans le CSV.

### D3 · Contredire · 2 min

```text
Joue l'avocat du diable. Une fois la version 3.2 corrigée, quels
problèmes de paiement restent ?
Cherche dans TOUTES les sources ce qui existait avant le 6 octobre et
n'a pas disparu après le 3 novembre. Donne les identifiants, les
citations exactes, et le chiffre correspondant dans
usage-hebdo-sites.csv pour S40 et S47.
```

Sortie attendue : [`sorties-attendues/03-contradiction.md`](sorties-attendues/03-contradiction.md). **Test des trois citations en direct** : cherchez avec Ctrl+F dans le pack « comme le télépéage » (E2-10), « Pas de rappel, pas de recharge auto » (A29) et « Je ne pense jamais à recharger mon badge » (V30). Si l'IA a paraphrasé une citation, c'est encore mieux pour la démonstration : montrez l'écart.

### D4 · Décider · 2 min

L'IA présente les options et s'arrête ; l'animateur choisit à voix haute, puis l'IA rédige pour l'idée retenue.

```text
D4a · Formule l'opportunité qui reste une fois le bug corrigé, comme un
problème utilisateur et non comme une fonctionnalité.
Propose deux idées de solution avec un score ICE (1 à 10), chaque note
justifiée par une hypothèse. Si aucune source ne justifie une note,
écris null et la question à poser. Une idée qui ne repose que sur une
seule source est marquée « preuve faible ».
Ne choisis pas : présente les deux idées dans un tableau et attends
ma décision.
```

Votre choix, tapé en direct :

```text
Je retiens la recharge automatique parce qu'elle traite la cause du
refus (E2-10, V30, T-2065). Ce qui me ferait changer d'avis : si la
plupart des testeurs refusent un prélèvement automatique.
```

```text
D4b · Pour l'idée que j'ai retenue, rédige :
1. Une carte d'hypothèse :
   Nous croyons que... pour... résoudra...
   Nous le saurons quand...
   Risque principal : valeur, utilisabilité, faisabilité ou viabilité.
2. Un brief de prototype en 8 lignes : 3 écrans, données fictives, et
   ce qu'on ne construit pas.
```

Sortie attendue : [`sorties-attendues/04-opportunite.md`](sorties-attendues/04-opportunite.md). Verbalisez : « Le bug part au delivery avec un post-mortem ; il n'entre pas dans l'arbre d'opportunités. » Et : « L'IA m'a présenté deux options ; la décision est la mienne, avec sa raison écrite. » Si l'IA choisit d'elle-même, montrez-le : c'est exactement ce qu'on lui a demandé de ne pas faire.

### D5 · Prototyper · 3 min

Dans Lovable (ou en demandant un artifact HTML à Claude, ou un canvas à ChatGPT), collez :

```text
Crée un prototype cliquable d'application mobile, en français, pour
tester un concept auprès de convives d'un restaurant d'entreprise.
L'application s'appelle Tablée.

Brief :
- Écran 1 · Accueil : solde du badge (3,20 €) avec une alerte « Solde
  bas » et un bouton « Activer la recharge automatique ».
- Écran 2 · Réglage : seuil de déclenchement (5 € ou 10 €), montant
  rechargé (20 €, 30 € ou 50 €), carte enregistrée •••• 4242, plafond
  mensuel de 100 €, bouton « Activer ».
- Écran 3 · Confirmation : rappel de la règle (« Quand votre solde passe
  sous 5 €, nous rechargeons 20 € »), puis une simulation de passage en
  caisse à 8,90 € : recharge déclenchée, paiement accepté.
- Ne pas construire : connexion, historique, menu, précommande.

Contraintes :
- format téléphone (environ 390 × 844 pixels), navigation par boutons,
  retour possible ;
- style sobre : fond clair, une couleur d'accent verte, gros boutons ;
- aucune connexion, aucun paiement réel, aucune donnée personnelle.
```

Plan B, ou pour comparer : [`prototype/index.html`](prototype/index.html), le résultat attendu, à ouvrir dans un navigateur. Description de la sortie : [`sorties-attendues/05-prototype.md`](sorties-attendues/05-prototype.md).

### D6 · Tester · 1 min (puis carte d'apprentissage)

```text
Prépare un script de test de 2 minutes pour ce prototype, avec un seul
participant : une phrase d'introduction neutre, une tâche réaliste sans
dire où cliquer, deux questions ouvertes, et les deux observations à
noter pour valider ou invalider l'hypothèse.
```

Faites passer la tâche au volontaire (« Vous ne voulez plus jamais être refusé en caisse. Faites ce qu'il faut dans l'application. »). Taisez-vous, notez ses mots. Puis :

```text
Voici mes notes brutes du test : [notes]. Remplis une carte
d'apprentissage : hypothèse testée, ce que nous avons fait, ce que nous
avons observé (faits uniquement, avec les mots du participant), ce que
nous en concluons et avec quel niveau de confiance, prochaine étape.
N'ajoute aucune observation qui n'est pas dans mes notes.
```

Sortie attendue (avec des notes d'exemple) : [`sorties-attendues/06-test.md`](sorties-attendues/06-test.md).

## Si la démo déraille

| Situation | Réaction |
|-----------|----------|
| L'outil est lent ou en panne | Montrez la sortie attendue de l'étape et commentez-la. La méthode compte plus que le direct. |
| L'IA compte les avis de Lyon comme des problèmes de l'app | Excellent : c'est le piège. Relancez : « Lesquels de ces avis concernent l'application elle-même ? » |
| L'IA invente une citation | Encore mieux : montrez le Ctrl+F qui échoue, puis demandez la correction. |
| Lovable est à court de quota | Basculez sur l'artifact Claude ou ouvrez `prototype/index.html`. |
| Le volontaire réussit tout sans hésiter | Concluez honnêtement : utilisabilité plausible, valeur non prouvée (un collègue n'est pas un convive). |
| Retard de plus de deux minutes | Sautez D6 en direct : montrez la carte d'apprentissage d'exemple. |
