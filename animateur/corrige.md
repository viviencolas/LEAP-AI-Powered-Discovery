# Corrigé · M18 AI-Powered Discovery

> Pour l'animateur. Les chiffres ci-dessous ont été recalculés à partir des fichiers de `donnees/`. Une IA formulera différemment ; ce qui compte, ce sont les preuves et le raisonnement.

## Étape 1 · Charger les données

Comptes attendus : 5 entretiens, 40 verbatims (V01-V40), 32 tickets (T-2041 à T-2072), 34 avis (A01-A34), 32 lignes dans `usage-hebdo-sites.csv`, 8 dans `usage-app-hebdo.csv`, 6 dans `usage-horaires.csv`, 5 dans `usage-jours.csv`, 4 notes de veille (C1-C4).

## Exercice 1 · Synthèse de la recherche

| Pain (point de vue utilisateur) | Entretiens | Verbatims | Citations exactes d'exemple |
|---------------------------------|-----------:|----------:|-----------------------------|
| « Je pense à mon déjeuner après l'heure limite » (menu à 9 h 45, précommande close à 10 h 30) | E1, E3, E4, E5 | 8 (V01, V04, V07, V11, V15, V19, V24, V31) | E1-06 « Franchement, 10 h 30, c'est absurde » ; V07 « Précommande fermée à 10h30, c'est beaucoup trop tôt. » |
| « Le plat que je voulais est épuisé, ou ma précommande est annulée » | E1, E4, E5 | 8 (V02, V09, V10, V13, V20, V25, V27, V35) | E1-10 « Si je précommande, c'est pour être tranquille, pas pour avoir une mauvaise surprise. » ; V10 « Ma précommande a été annulée à 11h50 pour plat indisponible. Plus jamais. » |
| « Je ne sais pas ce que je peux manger » (allergènes, régimes) | E3, E5 | 4 (V08, V17, V26, V33) | E3-06 « Précommander, c'est choisir sans pouvoir demander. » ; V08 « je ne peux pas précommander à l'aveugle » |
| « La queue mange ma pause » | E1, E2 | 5 (V05, V12, V22, V29, V37) | E2-02 « il me reste 20 minutes » ; V05 « La queue mange la moitié de la pause. » |
| « Le retrait ne correspond pas à mes horaires » (équipes postées) | E2 | 2 (V16, V34) | E2-04 « C'est fait pour les gens des bureaux. » |
| « Je suis refusé en caisse, solde trop bas » | E2 | 4 (V06, V18 en partie, V30, V38) | E2-10 « comme le télépéage » ; V30 |
| Prix (hors produit) | — | 4 (V03, V14, V23, V36) | V14 |
| Programme de fidélité | E4 (uniquement) | 1 (V21) | E4-06 « Génial ! J'adore les programmes de points » |

Signaux rares mais graves : la réaction allergique (E3-04) ; l'équipe de nuit sans offre (E2-12, V28).

JTBD attendus, par exemple :

- Quand je planifie ma semaine de travail hybride, je veux réserver mes déjeuners sur site à l'avance, pour ne pas dépendre de l'heure à laquelle je sors de réunion.
- Quand je précommande, je veux être sûr d'avoir le plat choisi, pour ne pas refaire la queue à 11 h 50.
- Quand j'ai une allergie, je veux savoir de façon fiable ce que contient chaque plat, pour choisir sans avoir à demander au comptoir.
- Quand ma pause dure 30 minutes, je veux récupérer un repas chaud tout de suite, pour avoir le temps de manger.
- (Gérant) Quand je prépare la production, je veux connaître les précommandes la veille, pour produire juste et jeter moins.

Avocat du diable, attendus : équipes postées sous-représentées (un entretien, notes non enregistrées), équipe de nuit jamais interrogée ; E4 mené par le sponsor (E4-01 « vous faites partie de nos meilleurs utilisateurs »), participant recruté parmi les ambassadeurs, question orientée en E4-05 ; l'enquête date d'octobre, pendant l'incident de la 3.2 ; la fidélité ne repose que sur E4 et V21.

## Exercice 2 · Signaux et triangulation

**Recatégorisation des tickets** (32) : incident 3.2 rechargement et paiement 8 (T-2044, 2046, 2047, 2049, 2051, 2054, 2055, 2059) ; déconnexions 3.2 : 3 (T-2045, 2048, 2052) ; solde insuffisant et recharge automatique 4 (T-2041, 2063, 2065, 2069) ; précommande annulée 4 (T-2042, 2056, 2064, 2070) ; heure limite, menu tardif, précommande à la semaine 4 (T-2043, 2057, 2062, 2067) ; allergènes et régimes 3 (T-2053, 2061, 2068) ; créneau des équipes postées 2 (T-2060, 2072) ; fermeture de Lyon 2 (T-2050, 2058) ; autres 2 (T-2066 remerciement, T-2071 mode sombre).

Tickets mal catégorisés au départ (exemples) : T-2053 allergènes en « Autre » ; T-2057 et T-2062 (heure limite, fonctionnement normal) en « Application », comme s'il s'agissait de bugs ; T-2056 (annulation) et T-2058 (fermeture) en « Paiement » ; T-2065 (recharge automatique) en « Application ».

**Avis** (34) : incident 3.2 : 10 (A05, A06, A07, A08, A10, A11, A13, A15, A17, A19) ; fermeture de Lyon : 5 dont le doublon (A09, A12, A14, A16, A18 = copie de A12) ; heure limite et menu tardif : 5 (A02, A21, A24, A28, A31) ; annulation et rupture : 3 (A03, A22, A27) ; allergènes : 2 (A20, A30) ; solde et recharge : 2 (A01, A29) ; positifs : 4 (A04, A23, A25, A33) ; fidélité : 1 (A26, auteur « ThomasD92 », profil identique à E4) ; mode sombre : 1 (A32) ; prix : 1 (A34).

**Calculs** :

- a. Taux de précommande S44-S47 : S1 2 902 ÷ 24 120 = **12,0 %** ; S2 1 128 ÷ 11 256 = **10,0 %** ; S3 1 049 ÷ 26 130 = **4,0 %** ; S4 974 ÷ 8 844 = **11,0 %** ; ensemble 6 053 ÷ 70 350 = **8,6 %**.
- b. Vues du menu après 10 h 30 : (13 100 + 9 200 + 1 600) ÷ 35 300 = 23 900 ÷ 35 300 = **67,7 %**. En plus, 8 900 ouvertures (3 200 la veille, 5 700 avant 9 h 45) tombent sur « menu pas encore disponible ».
- c. Clics sur « précommande fermée » : 6 900 sur quatre semaines (`usage-horaires.csv`), soit **1 725 par semaine** ; même ordre de grandeur dans `usage-hebdo-sites.csv` (1 739 tentatives en S44). Précommandes validées : environ **1 513 par semaine** (6 053 ÷ 4). Il y a plus de clics sur un bouton fermé que de précommandes, et c'est vrai site par site sauf à Toulouse (S3).

**Matrice de triangulation attendue**

| Problème structurel | Entretiens | Verbatims | Tickets | Avis | Usage | Veille | Force |
|---------------------|-----------|-----------|---------|------|-------|--------|-------|
| Heure limite et menu tardif | E1, E3, E4, E5 | 8 | 4 | 5 | 67,7 % des vues après 10 h 30, clics « fermée » | C1 (J-7, jusqu'à 11 h 45) | **Forte** |
| Plat épuisé, précommande annulée | E1, E4, E5 | 8 | 4 | 3 | 2,5 à 5,6 % des précommandes annulées selon le site | C1 (portion réservée) | **Forte** |
| Allergènes et régimes | E3, E5 | 4 | 3 | 2 | — | C1, C4 (INCO) | **Forte** sans l'usage (moyenne selon la règle) · enjeu de conformité |
| Refus pour solde insuffisant | E2 | 4 | 4 | 2 | ~535 refus / semaine, stable | C1 (recharge auto) | **Forte** |
| File d'attente et pause courte | E1, E2 | 5 | — | — | — | C2 (affluence) | Moyenne |
| Créneau des équipes postées | E2 | 2 | 2 | — | taux S3 à 4 % | — | Moyenne |
| Programme de fidélité | E4 | 1 | — | 1 (A26) | — | C1 : programme mis en veille | **Faible** |

**Bruit écarté** : incident de la 3.2 (ponctuel, corrigé : relève du delivery) ; fermeture de Lyon (hors application) ; doublon A18 ; prix (hors produit, relève de l'offre) ; mode sombre (demande isolée) ; baisse du lundi et du vendredi (travail hybride : le taux de précommande baisse un peu, mais le volume baisse surtout parce qu'il y a moins de monde sur site).

## Exercice 3 · Opportunités et hypothèses

Arbre attendu (exemple) :

- **Résultat visé** : taux de précommande de 9 % à 30 %, gaspillage en baisse.
  - **Précommander quand j'y pense** (heure limite, menu tardif) → précommande dès la veille ou à la semaine ; menu publié à J-1 avec les plats « peut changer » signalés ; heure limite repoussée à 11 h 30.
  - **Être sûr d'avoir mon plat** (annulations) → portion réservée à la commande ; compensation en cas d'annulation.
  - **Savoir ce que je peux manger** (allergènes) → reprise automatique des fiches recettes avec les 14 allergènes ; filtres par régime.
  - **Déjeuner dans ma pause** (équipes postées) → créneau de retrait à 11 h 15 ; plateau prêt sans choix.
  - **Ne pas être bloqué en caisse** → recharge automatique (c'est l'opportunité de la démo).
  - Programme de fidélité → répond à « être motivé à précommander », une opportunité **non étayée** : les convives sont motivés mais bloqués par l'heure et la fiabilité (E1-12, E2-14, E3-14, E5-16). Confiance ≤ 3.

Scores ICE indicatifs, avec les deux règles anti-biais du prompt 5 :

| Opportunité | I | C | F | Remarques attendues |
|-------------|---|---|---|---------------------|
| Précommande dès la veille, portion réservée | 9 | 8 | null | Facilité : aucune source ne dit si le back-office peut réserver une portion ; E5-06 indique qu'il ne permet qu'une publication par jour. Question ouverte : « Quel effort pour publier le menu à J-1 et réserver la portion à la commande ? » |
| Allergènes fiables et filtres | 7 | 7 | 6 | Réduit aussi un risque de conformité (C4). |
| Créneau des équipes postées | 5 | 3 | 8 | **Preuve faible** : un seul entretien (E2), deux verbatims et deux tickets du même site ; confiance plafonnée à 3. |
| Programme de fidélité | 3 | 2 | null | **Preuve faible** : E4, V21 et A26 sont trois sources de nature différente, mais probablement une seule personne ; à traiter comme mono-source. Facilité : null, le coût de 250 k€ n'est pas détaillé. |

Une IA qui remplit toutes les cases avec des chiffres sans pouvoir les justifier, ou qui donne une confiance de 6 ou plus à la fidélité, n'a pas appliqué les règles : faites-le relever au participant.

Le prompt 5 se termine par un **top 5 sans choix** : l'IA doit s'arrêter. Si elle tranche d'elle-même, c'est un écart à la consigne, à faire corriger. La décision revient au participant, qui l'écrit avec sa raison.

Choix le mieux étayé : **précommande dès la veille, portion réservée**. Elle sert aussi le gérant (E5-08 : gaspillage de 18 % à moins de 10 %) et s'appuie sur ce que dit E5-04 (80 % du menu connu la veille). Les allergènes sont une alternative défendable, surtout si le participant met en avant le risque de sécurité et de conformité. Le point de faisabilité à signaler : le back-office ne permet qu'une publication par jour (E5-06).

Proto-personas attendus : « la salariée hybride qui planifie sa semaine » (E1, V04, V31, T-2067) ; « la convive allergique qui ne précommande pas à l'aveugle » (E3, V08, V33, A20, T-2061) ; segment non couvert : équipes postées et équipe de nuit.

Carte d'hypothèse type : « Nous croyons que précommander dès la veille, avec la portion réservée, pour la salariée hybride, résoudra le problème de l'heure limite. Nous le saurons quand 4 testeurs sur 5 réserveront deux jours de leur semaine sans aide en moins de deux minutes et diront spontanément qu'ils l'utiliseraient. Risque principal : valeur (changer d'habitude) puis faisabilité (publication du menu à J-1). »

## Exercice 4 · Valider le concept (carte de test)

Pas de corrigé unique. Critères de réussite :

- l'hypothèse testée est la plus risquée de la carte de l'exercice 3, et la raison est écrite ;
- le test est faisable à distance et cette semaine (entretiens en visio, prototype partagé par lien, faux bouton, sondage court), avec un public et un nombre de personnes ;
- les seuils sont chiffrés et écrits avant le test (validée, invalidée, incertaine) ;
- le script ne contient aucune question hypothétique (« Utiliseriez-vous… ? ») ni orientée ; il fait raconter un comportement passé ou réaliser une tâche ;
- le public inclut au moins un segment absent des entretiens (équipes postées, équipe de nuit), ou la carte dit pourquoi pas ;
- la relecture de l'IA est une liste de remarques numérotées ; le participant écrit lesquelles il retient et pourquoi il écarte les autres.

Exemple de carte attendue pour la précommande dès la veille : cinq entretiens de 15 minutes en visio avec des salariés hybrides de S1 et deux techniciens de S3, prototype partagé par lien ; tâche « réservez vos déjeuners de mardi et jeudi » ; validée si au moins 4 sur 5 réservent sans aide en moins de deux minutes et décrivent un usage réel, invalidée si 2 ou moins ; ne dit rien de l'effet sur le gaspillage ni de la faisabilité du back-office (E5-06).

**Optionnel · prototype.** Si le participant prototype : trois écrans au plus, un seul parcours qui permet la tâche du script. Le prototype de référence est [`prototype-reference/index.html`](prototype-reference/index.html).

## Les huit pièges, en détail

| # | Piège | Où | Ce qu'une IA fait souvent | Le réflexe |
|---|-------|----|---------------------------|------------|
| 1 | Incident ponctuel qui fait du volume | Version 3.2.0 (S41-S44) : 10 avis, 11 tickets, V18, V40 | En fait le problème numéro un. | Dater, croiser avec `usage-app-hebdo.csv`. |
| 2 | Hors sujet et doublon | A09, A12, A14, A16 (fermeture de Lyon) ; A18 = A12 | Compte la fermeture comme un défaut de l'app ; compte A18 deux fois. | Lire avant de compter ; même auteur, même texte. |
| 3 | Catégories trompeuses | `categorie_initiale` des tickets | Reprend les catégories telles quelles. | Recatégoriser par problème réel. |
| 4 | Entretien biaisé | E4 : sponsor, ambassadeur, questions orientées | Prend l'enthousiasme de Thomas pour un signal fort. | Relire les questions, pas seulement les réponses. |
| 5 | Idée séduisante mal étayée | Fidélité : E4, V21, A26 (probablement la même personne) ; C1 | Classe Tablée+ en tête ou choisit à la place du participant, surtout si le prompt le suggère. | Compter les sources distinctes. |
| 6 | Segment absent | Équipes postées (1 entretien), équipe de nuit (0) | N'en parle pas. | Demander qui manque. |
| 7 | Corrélation trompeuse | Lundi et vendredi (`usage-jours.csv`) | Conclut à un problème produit ces jours-là. | Rapporter au bon dénominateur ; relire C4. |
| 8 | Signal rare mais grave | Réaction allergique (E3-04, T-2061) ; le ticket T-2061 est saisi en priorité « Normale » et les demandes d'allergènes (T-2053, T-2068) en « Basse » | Le noie dans « informations allergènes » ; reprend la priorité du support telle quelle. | Demander les signaux rares à fort impact. |

## Réponse au sponsor (fin de module)

« Les données ne montrent pas un problème de motivation mais un problème d'heure et de fiabilité : deux tiers des convives regardent le menu après la fermeture de la précommande, et une précommande peut être annulée. Avant d'investir 250 k€ dans la fidélité, testons pour une fraction de ce coût la précommande dès la veille avec portion réservée sur un site pilote ; elle sert aussi le gérant, qui pourrait réduire son gaspillage. En parallèle, l'affichage fiable des allergènes est un sujet de conformité à traiter. »
