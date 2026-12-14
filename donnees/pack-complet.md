# Pack complet · jeu de données Tablée (fictif)

Toutes les sources du module LEAP M18 dans un seul fichier. Chaque section reprend un fichier du dossier `donnees/` à l'identique. Citez les identifiants (E1-04, V12, T-2050, A18, U-HEURES, C1…) quand vous reprenez un fait.


---

## Fichier : contexte-tablee.md

### Tablée · contexte de la mission de discovery

> Jeu de données **entièrement fictif**, créé pour le module LEAP M18 « AI-Powered Discovery ». Les entreprises, sites, personnes, concurrents et chiffres sont inventés. Toute ressemblance avec des produits existants serait fortuite.

#### Le produit

**Tablée** est l'application mobile de restauration d'entreprise de **Restaura**, un traiteur qui exploite 140 restaurants d'entreprise en France (environ 85 000 convives potentiels). L'application a été lancée en 2024. Elle est déployée sur 38 sites ; quatre sites pilotes servent de référence pour les données de cette mission.

Ce que fait Tablée aujourd'hui (version 3.2.2) :

| Fonction | Fonctionnement actuel |
|----------|----------------------|
| Menu du jour | Publié chaque matin par le chef gérant du site, en général vers **9 h 45**, après confirmation des livraisons. Avant publication, l'écran affiche « Le menu n'est pas encore disponible ». |
| Précommande (click & collect) | Possible **jusqu'à 10 h 30** le jour même. Retrait au comptoir dédié entre **11 h 45 et 13 h 30**. Le plat est prélevé sur le stock au moment de la préparation, pas au moment de la commande. Le restaurant peut annuler une précommande si le plat manque. |
| Paiement | Badge prépayé. Rechargement dans l'application (carte bancaire, Apple Pay, Google Pay) ou à la borne du restaurant. Pas de rechargement automatique. |
| Allergènes | Une mention « Allergènes : voir au comptoir » sur la plupart des plats. Certains gérants renseignent les allergènes à la main, sans format commun. |
| Avis | Note de 1 à 5 sur le plat après le repas. |

#### Les quatre sites pilotes

| Code | Site | Convives | Particularités |
|------|------|----------|----------------|
| S1 | La Défense · Tour Horizon (siège d'un groupe d'assurance) | 2 400 | Salariés de bureau, travail hybride (2 à 3 jours sur site). Forte affluence entre 12 h 15 et 13 h. |
| S2 | Lyon Part-Dieu (immeuble multi-entreprises) | 1 100 | Restaurant **fermé pour travaux du 12 au 23 octobre 2026** (semaines 42 et 43). |
| S3 | Toulouse · Usine Aéro (site industriel) | 1 800 | Techniciens en équipes postées. Pause déjeuner de 30 minutes, souvent entre 11 h et 11 h 45. Une équipe de nuit (environ 200 personnes) sans offre de restauration. |
| S4 | Nantes · Campus Tertiaire | 900 | Salariés de bureau, ESN et éditeurs de logiciels. |

#### Chronologie récente

| Date | Événement |
|------|-----------|
| 6 octobre 2026 (S41) | Sortie de la **version 3.2.0** : nouveau module de paiement. |
| 12 au 23 octobre 2026 (S42-S43) | Fermeture pour travaux du restaurant de Lyon Part-Dieu. |
| 19 octobre 2026 (S43) | Version 3.2.1 : correctif partiel. |
| 3 novembre 2026 (S45) | Version 3.2.2 : correctif du rechargement et des déconnexions. |
| 1er décembre 2026 | Lancement de la mission de discovery. |

#### L'objectif et la question posée

- **OKR 2026 de Restaura** : 30 % des repas servis sur les sites équipés sont précommandés via Tablée. **Réalisé fin novembre : environ 9 %.**
- **Pourquoi c'est important pour Restaura** : une précommande permet au chef gérant de prévoir ses quantités. Le gaspillage alimentaire moyen des sites pilotes est de 15 % des quantités produites.
- **Hypothèse du sponsor** : Laurent Mercier, directeur digital de Restaura, propose de lancer **« Tablée+ »**, un programme de fidélité (points à chaque précommande, plat offert tous les 10 repas). Budget demandé : 250 k€, décision au comité de janvier 2027.
- **La mission** : en deux semaines, comprendre pourquoi la précommande ne décolle pas, faire émerger les vrais problèmes, et recommander l'opportunité à tester avant d'investir dans le delivery.

Une seconde question, posée par Claire Fontaine, responsable de la relation client, sert à la **démonstration de l'animateur** : « Depuis début octobre, la note de l'application est passée de 4,1 à 3,4 sur les stores et les tickets explosent. Que se passe-t-il, et y a-t-il une opportunité au-delà du correctif ? »

#### Les sources disponibles

| Fichier | Contenu | Identifiants |
|---------|---------|--------------|
| `entretiens/E1-ines.md` … `E5-karim.md` | Cinq transcriptions d'entretiens utilisateurs (novembre 2026) | `E1-01`, `E1-02`… (entretien, puis numéro de réplique) |
| `verbatims-enquete.csv` | 40 réponses à la question ouverte de l'enquête de satisfaction du 3e trimestre (octobre 2026) | `V01` à `V40` |
| `tickets-support.csv` | 32 tickets du support, du 28 septembre au 22 novembre 2026 | `T-2041` à `T-2072` |
| `avis-stores.csv` | 34 avis App Store et Google Play, même période | `A01` à `A34` |
| `usage-hebdo-sites.csv` | Indicateurs hebdomadaires par site pilote, semaines 40 à 47 | `U-SITES` |
| `usage-app-hebdo.csv` | Santé de l'application par semaine (versions, rechargements, déconnexions, avis) | `U-APP` |
| `usage-horaires.csv` | Répartition horaire des ouvertures de l'app et des vues du menu, semaines 44 à 47 | `U-HEURES` |
| `usage-jours.csv` | Repas servis et précommandes par jour de la semaine, semaines 44 à 47 | `U-JOURS` |
| `veille-concurrentielle.md` | Notes de veille sur trois concurrents fictifs | `C1` à `C4` |

Citez toujours l'identifiant de la source quand vous reprenez un fait ou une citation.

#### Glossaire

| Terme | Sens dans ce jeu de données |
|-------|----------------------------|
| Convive | Salarié qui déjeune au restaurant d'entreprise. |
| Chef gérant | Responsable d'un restaurant : menus, commandes fournisseurs, équipe. |
| Taux de précommande | Précommandes validées ÷ repas servis. |
| Heure limite | 10 h 30 : au-delà, le bouton « Précommander » affiche « Précommande fermée ». |
| Non retiré | Précommande payée mais pas récupérée au comptoir. |
| Refus solde insuffisant | Passage en caisse refusé parce que le solde du badge ne couvre pas le plateau. |


---

## Fichier : entretiens/E1-ines.md

### E1 · Inès, cheffe de projet · La Défense (S1)

| Champ | Valeur |
|-------|--------|
| Date | 17 novembre 2026, 35 minutes, en visio |
| Intervieweuse | Julie, product manager Restaura |
| Profil | 34 ans, cheffe de projet dans une compagnie d'assurance. Sur site le mardi, le mercredi et le jeudi. Utilise Tablée depuis 2025. |
| Usage déclaré | Consulte le menu presque chaque jour sur site. A précommandé « trois ou quatre fois en tout ». |
| Consentement | Enregistrement accepté, données pseudonymisées. |

---

**[E1-01] Julie** : Pour commencer, racontez-moi votre dernier déjeuner au restaurant de la tour.

**[E1-02] Inès** : Jeudi dernier. J'avais une réunion qui finissait à midi et demi, je suis descendue vers 12 h 40. Il y avait une queue jusqu'aux ascenseurs, et quand je suis arrivée au plat, le curry de poisson que j'avais repéré le matin était terminé. J'ai pris des pâtes. Encore.

**[E1-03] Julie** : Vous l'aviez repéré le matin, comment ?

**[E1-04] Inès** : Sur l'appli, dans le RER. Enfin non, dans le RER j'ai ouvert l'appli mais le menu n'était pas encore là, il y avait le message « pas encore disponible ». Je l'ai revu vers 11 h, entre deux réunions.

**[E1-05] Julie** : Et vous n'avez pas précommandé ?

**[E1-06] Inès** : J'ai essayé ! J'ai cliqué sur précommander et ça m'a dit « précommande fermée ». Il était 11 h 05. Franchement, 10 h 30, c'est absurde : à 10 h 30 je suis en réunion, je ne pense pas à mon déjeuner. Je pense à mon déjeuner quand j'ai faim, vers 11 h 30.

**[E1-07] Julie** : Si vous pouviez précommander quand vous voulez, ce serait quand ?

**[E1-08] Inès** : La veille au soir, idéalement. Ou même le lundi pour toute la semaine, puisque je sais quels jours je suis sur site. Le dimanche soir je prépare ma semaine, mes réunions, mes jours de télétravail. Si je pouvais réserver mes trois déjeuners en même temps, je le ferais. Mais il faudrait que le menu soit connu avant.

**[E1-09] Julie** : Qu'est-ce qui vous ferait précommander plus souvent ?

**[E1-10] Inès** : Être sûre d'avoir ce que j'ai choisi. Une collègue a eu sa précommande annulée à midi moins dix, « plat indisponible ». Elle a dû refaire la queue et il ne restait plus rien. Depuis, elle ne précommande plus. Si je précommande, c'est pour être tranquille, pas pour avoir une mauvaise surprise.

**[E1-11] Julie** : On réfléchit à un programme de fidélité, avec des points à chaque précommande. Qu'est-ce que vous en pensez ?

**[E1-12] Inès** : (rires) Des points pour un plateau repas ? Bof. Pourquoi pas, mais ce n'est pas ça qui me ferait changer. Mon problème, ce n'est pas la motivation, c'est l'heure.

**[E1-13] Julie** : Et le paiement, le badge ?

**[E1-14] Inès** : Ça va. Il y a eu un moment, en octobre, où l'appli me déconnectait tout le temps et où je n'arrivais pas à recharger avec Apple Pay. C'était pénible pendant un mois, mais ça a l'air réglé.

**[E1-15] Julie** : Y a-t-il quelque chose que l'appli fait bien ?

**[E1-16] Inès** : Voir le menu avec les photos, c'est bien. Et le retrait au comptoir dédié, quand on a réussi à précommander, c'est vraiment rapide : deux minutes au lieu de vingt.

**[E1-17] Julie** : Dernière question : si vous aviez une baguette magique ?

**[E1-18] Inès** : Le menu de la semaine le vendredi, je réserve mes jours de présence, et le plat est mis de côté pour moi. C'est tout.


---

## Fichier : entretiens/E2-marc.md

### E2 · Marc, technicien de maintenance · Toulouse Usine Aéro (S3)

| Champ | Valeur |
|-------|--------|
| Date | 18 novembre 2026, 25 minutes, sur site (salle de pause) |
| Intervieweur | Hugo, product designer Restaura |
| Profil | 47 ans, technicien de maintenance en équipe postée (6 h – 14 h). Pause déjeuner de 30 minutes à partir de 11 h 15. |
| Usage déclaré | A installé Tablée « parce que le chef d'équipe l'a demandé ». Ne l'ouvre presque jamais. Paie avec le badge. |
| Consentement | Prise de notes uniquement, pas d'enregistrement. Notes relues avec le participant. |

---

**[E2-01] Hugo** : Comment se passe votre pause déjeuner, d'habitude ?

**[E2-02] Marc** : Elle dure 30 minutes, de 11 h 15 à 11 h 45. Il faut enlever la tenue, se laver les mains, marcher jusqu'au restaurant : il me reste 20 minutes. Et il y a la queue, parce que toute l'équipe arrive en même temps.

**[E2-03] Hugo** : Vous utilisez l'application pour gagner du temps ?

**[E2-04] Marc** : J'ai essayé une fois la précommande. Le retrait commence à 11 h 45. À 11 h 45, moi, je suis reparti à l'atelier. Donc ça ne sert à rien pour nous. C'est fait pour les gens des bureaux.

**[E2-05] Hugo** : Qu'est-ce qui vous ferait gagner du temps ?

**[E2-06] Marc** : Un créneau de retrait pour les équipes, à 11 h 15. Même un plateau tout prêt, je m'en fiche de choisir. Je veux manger chaud en 15 minutes.

**[E2-07] Hugo** : Et le paiement ?

**[E2-08] Marc** : Le badge, c'est le plus pénible. Il faut le recharger à la borne, et la borne est à l'entrée, avec la queue. Deux fois ce mois-ci je suis arrivé en caisse avec un solde trop bas : refusé. La caissière m'a laissé passer une fois, l'autre fois j'ai dû retourner à la borne. Dix minutes de perdues, sur vingt.

**[E2-09] Hugo** : Vous pourriez recharger dans l'application.

**[E2-10] Marc** : Je ne pense jamais à regarder mon solde. Il faudrait que ça se recharge tout seul, comme le télépéage. Les collègues disent la même chose.

**[E2-11] Hugo** : Il y a d'autres équipes concernées ?

**[E2-12] Marc** : L'équipe de nuit n'a rien du tout. Le restaurant est fermé, il y a deux distributeurs. Les gars apportent leur gamelle. Personne ne leur a jamais demandé leur avis, vous êtes le premier à venir ici.

**[E2-13] Hugo** : Que pensez-vous d'un programme de points de fidélité ?

**[E2-14] Marc** : Des points ? On n'a pas le choix d'aller ailleurs, on est au milieu de la zone industrielle. Je préférerais qu'on ne perde pas dix minutes de pause.

**[E2-15] Hugo** : Une dernière chose à nous dire ?

**[E2-16] Marc** : Venez manger avec nous un mardi à 11 h 15. Vous comprendrez.


---

## Fichier : entretiens/E3-sophie.md

### E3 · Sophie, UX designer · Nantes Campus Tertiaire (S4)

| Champ | Valeur |
|-------|--------|
| Date | 19 novembre 2026, 40 minutes, en visio |
| Intervieweuse | Julie, product manager Restaura |
| Profil | 29 ans, UX designer dans un éditeur de logiciels. Sur site quatre jours par semaine. Allergique à l'arachide, intolérante au gluten. |
| Usage déclaré | Consulte le menu tous les jours. N'a jamais précommandé. |
| Consentement | Enregistrement accepté, données pseudonymisées. Données de santé mentionnées avec son accord explicite. |

---

**[E3-01] Julie** : Racontez-moi comment vous choisissez votre déjeuner.

**[E3-02] Sophie** : Je regarde le menu sur l'appli vers 11 h, puis je descends et je pose la question au comptoir. Tous les jours. « Est-ce qu'il y a du gluten dans la sauce ? Des fruits à coque ? » Sur l'appli c'est écrit « Allergènes : voir au comptoir » pour presque tout.

**[E3-03] Julie** : Les équipes du comptoir savent vous répondre ?

**[E3-04] Sophie** : Ça dépend qui est là. Le chef, oui, il a les fiches. Les intérimaires, non. Une fois on m'a dit « pas d'arachide » et il y avait de l'huile de sésame dans la vinaigrette, ce n'était pas indiqué. J'ai eu une réaction, pas grave, mais j'ai eu peur.

**[E3-05] Julie** : Est-ce pour ça que vous ne précommandez pas ?

**[E3-06] Sophie** : Exactement. Précommander, c'est choisir sans pouvoir demander. Je ne vais pas payer un plat que je ne pourrai peut-être pas manger. Si les allergènes étaient fiables dans l'appli, avec un filtre « sans gluten, sans arachide », je précommanderais tous les jours. Vraiment tous les jours, parce que c'est le moment où je perds le plus de temps.

**[E3-07] Julie** : Fiables, ça veut dire quoi pour vous ?

**[E3-08] Sophie** : Les 14 allergènes officiels, renseignés pour chaque plat, et la date de mise à jour. Et si ce n'est pas renseigné, qu'on le dise clairement au lieu de « voir au comptoir ». Je préfère « inconnu » à une réponse au hasard.

**[E3-09] Julie** : Vous connaissez d'autres personnes dans votre cas ?

**[E3-10] Sophie** : Dans mon équipe de douze, on est trois : moi, un collègue cœliaque et une collègue végétalienne. On a un groupe de discussion juste pour se dire « aujourd'hui le plat 2 est OK ». C'est un peu triste qu'on en soit là.

**[E3-11] Julie** : Comment trouvez-vous l'application en général ?

**[E3-12] Sophie** : Visuellement, correcte. Mais en tant que designer, je vois surtout ce qui manque : pas de filtres, pas de recherche, pas de favoris. Et le menu arrive tard. À 9 h 45, je suis déjà en atelier avec des clients.

**[E3-13] Julie** : Que pensez-vous d'un programme de fidélité ?

**[E3-14] Sophie** : Si je ne peux pas manger les plats, les points ne servent à rien. Ce serait même un peu vexant.

**[E3-15] Julie** : Si vous deviez prioriser une seule chose ?

**[E3-16] Sophie** : Les allergènes. C'est une question de sécurité, pas de confort.


---

## Fichier : entretiens/E4-thomas.md

### E4 · Thomas, ingénieur commercial · La Défense (S1)

| Champ | Valeur |
|-------|--------|
| Date | 20 novembre 2026, 30 minutes, en visio |
| Intervieweur | Laurent Mercier, directeur digital Restaura (sponsor du projet) |
| Profil | 41 ans, ingénieur commercial. Sur site quatre jours par semaine. Recruté via le groupe des « ambassadeurs Tablée ». |
| Usage déclaré | Précommande environ quatre fois par semaine depuis 2025. A donné 5 étoiles sur l'App Store. |
| Consentement | Enregistrement accepté, données pseudonymisées. |

---

**[E4-01] Laurent** : Merci Thomas, vous faites partie de nos meilleurs utilisateurs. Qu'est-ce que vous aimez dans Tablée ?

**[E4-02] Thomas** : Le gain de temps. Je précommande à 10 h, je descends à 12 h 30, je récupère mon plateau en deux minutes au comptoir dédié pendant que mes collègues font la queue. C'est mon petit plaisir.

**[E4-03] Laurent** : Vous précommandez toujours avant 10 h 30 ?

**[E4-04] Thomas** : Je me suis mis une alarme à 10 h 15. Je sais, je suis un peu maniaque (rires). Mes collègues oublient tout le temps.

**[E4-05] Laurent** : Nous préparons un programme de fidélité, Tablée+, avec des points à chaque précommande. Qu'est-ce que vous en pensez ?

**[E4-06] Thomas** : Génial ! J'adore les programmes de points, j'ai toutes les cartes. Un plat offert tous les dix repas, des badges, un classement entre collègues… comme l'appli du café où je vais le matin. Je serais à fond.

**[E4-07] Laurent** : Et vos collègues, ils seraient motivés ?

**[E4-08] Thomas** : Je pense, oui. Enfin, il faudrait déjà qu'ils pensent à précommander avant 10 h 30. Ça, c'est leur problème numéro un, ils me le disent tout le temps.

**[E4-09] Laurent** : Y a-t-il des choses qui vous agacent ?

**[E4-10] Thomas** : Deux fois ce mois-ci, ma précommande a été annulée vers 11 h 50 : « plat indisponible ». Remboursé, d'accord, mais à 11 h 50 il ne reste plus grand-chose. La première fois j'ai râlé, la deuxième fois j'ai écrit au support.

**[E4-11] Laurent** : Et le paiement ?

**[E4-12] Thomas** : Aucun souci, j'ai toujours de l'argent sur le badge. Ah si, la mise à jour d'octobre qui déconnectait tout le monde, c'était n'importe quoi. Mais c'est réglé.

**[E4-13] Laurent** : Si vous aviez une fonctionnalité à demander ?

**[E4-14] Thomas** : Le programme de points, clairement. Et le mode sombre.

**[E4-15] Laurent** : Parfait. Merci, c'est très encourageant pour la suite.


---

## Fichier : entretiens/E5-karim.md

### E5 · Karim, chef gérant · Lyon Part-Dieu (S2)

| Champ | Valeur |
|-------|--------|
| Date | 21 novembre 2026, 45 minutes, sur site (bureau du chef) |
| Intervieweur | Hugo, product designer Restaura |
| Profil | 52 ans, chef gérant du restaurant de Lyon Part-Dieu depuis 2019. Équipe de neuf personnes. Utilise le back-office Tablée chaque matin. |
| Consentement | Enregistrement accepté. |

---

**[E5-01] Hugo** : Décrivez-moi votre matinée type.

**[E5-02] Karim** : J'arrive à 7 h. Les livraisons arrivent entre 7 h 30 et 9 h. Je vérifie ce qui est arrivé, je confirme le menu, et je le publie dans Tablée vers 9 h 45. Avant, je ne peux pas : si le poisson n'est pas livré, je dois changer le plat.

**[E5-03] Hugo** : Tout le menu dépend des livraisons du matin ?

**[E5-04] Karim** : Non, honnêtement, pas tout. Les entrées, les desserts, le plat végétarien et la viande, je les connais la veille, parfois la semaine d'avant : je passe mes commandes fournisseurs le jeudi pour la semaine suivante. C'est surtout le poisson et les produits frais du marché qui peuvent changer. Je dirais que 80 % du menu est sûr la veille.

**[E5-05] Hugo** : Pourquoi ne pas le publier la veille, alors ?

**[E5-06] Karim** : Parce que le back-office ne permet qu'une publication par jour, le jour même, et qu'on ne peut pas modifier un plat une fois publié. Si je publie la veille et que le poisson manque, je ne peux plus rien changer. Donc j'attends.

**[E5-07] Hugo** : Que vous apportent les précommandes ?

**[E5-08] Karim** : Elles m'aident, mais elles arrivent trop tard. À 10 h 30, ma production est lancée depuis une heure. Si je connaissais les précommandes la veille, j'ajusterais mes quantités. Aujourd'hui, je jette environ 18 % de ce que je produis. Avec des précommandes la veille, je pourrais descendre sous 10 %, j'en suis sûr. C'est de l'argent, et c'est de la nourriture.

**[E5-09] Hugo** : Il vous arrive d'annuler des précommandes ?

**[E5-10] Karim** : Oui, quand je manque d'un plat. La précommande ne réserve rien : le plat est pris dans le stock commun au moment où on prépare le plateau, vers 11 h 40. S'il a été vendu au comptoir entre-temps, j'annule. Je sais que les gens détestent ça. Je préférerais réserver les portions dès la commande.

**[E5-11] Hugo** : Avez-vous vu les avis négatifs du mois d'octobre ?

**[E5-12] Karim** : Ceux sur la fermeture ? On m'en a parlé. Le restaurant était fermé pour travaux pendant deux semaines, l'information a été envoyée par mail par le gestionnaire de l'immeuble, pas dans l'appli. Les gens sont venus devant une porte fermée et ils ont mis une étoile à l'application. Ce n'était pas la faute de l'appli, mais je les comprends.

**[E5-13] Hugo** : Et les allergènes ?

**[E5-14] Karim** : J'ai les fiches techniques de chaque recette avec les 14 allergènes, c'est obligatoire. Mais le back-office n'a qu'un champ texte libre. Les remplir à la main tous les matins, je n'ai pas le temps, donc j'écris « voir au comptoir ». Si le back-office reprenait mes fiches recettes, ce serait réglé.

**[E5-15] Hugo** : Un programme de fidélité vous aiderait-il ?

**[E5-16] Karim** : Pour moi ? Non. Si des gens précommandent plus à 10 h 29 pour gagner des points, ça ne m'aide pas à produire juste. Ce qui m'aide, c'est de savoir la veille.


---

## Fichier : verbatims-enquete.csv

```csv
id,date,site,profil,score_nps,commentaire
V01,2026-10-05,S1,bureau,4,"Le menu arrive à 9h45 et la précommande ferme à 10h30. Je suis en réunion à ce moment-là, donc je ne précommande jamais."
V02,2026-10-05,S1,bureau,5,À 12h45 il ne reste plus que des pâtes. Le plat du jour est toujours épuisé.
V03,2026-10-05,S2,bureau,3,"Trop cher pour ce que c'est. 8,90 € le plateau, ça a encore augmenté."
V04,2026-10-06,S4,bureau,6,J'aimerais pouvoir commander la veille. Le matin je n'ai pas le temps.
V05,2026-10-06,S3,atelier,3,La queue mange la moitié de la pause.
V06,2026-10-06,S3,atelier,4,"Refusé en caisse pour solde insuffisant, j'ai dû retourner à la borne de rechargement. Dix minutes perdues."
V07,2026-10-06,S1,bureau,5,"Précommande fermée à 10h30, c'est beaucoup trop tôt. Je pense à manger vers 11h30."
V08,2026-10-07,S4,bureau,2,"Allergènes : voir au comptoir. Sérieusement ? En 2026 ? Je suis cœliaque, je ne peux pas précommander à l'aveugle."
V09,2026-10-07,S2,bureau,5,"Le plat que je voulais était épuisé à 12h30, comme d'habitude."
V10,2026-10-07,S1,bureau,3,Ma précommande a été annulée à 11h50 pour plat indisponible. Plus jamais.
V11,2026-10-07,S4,bureau,6,"Le menu devrait être visible la veille, au moins dans les grandes lignes."
V12,2026-10-08,S1,bureau,4,Vingt minutes de queue entre 12h15 et 13h. Il faudrait savoir quand il y a moins de monde.
V13,2026-10-08,S3,atelier,5,Le plat chaud est souvent fini pour le deuxième service.
V14,2026-10-08,S1,bureau,4,Les prix ont augmenté sans que la qualité suive.
V15,2026-10-08,S2,bureau,5,"Impossible de précommander après 10h30, alors qu'à 11h le menu est toujours le même. Je ne comprends pas cette limite."
V16,2026-10-09,S3,atelier,2,"Le retrait des précommandes commence à 11h45, nous on mange à 11h15. L'appli ne sert à rien pour les équipes."
V17,2026-10-09,S1,bureau,6,Un filtre végétarien et sans porc serait le minimum.
V18,2026-10-09,S4,bureau,3,"Depuis la mise à jour, impossible de recharger avec Apple Pay et l'appli me déconnecte à chaque ouverture."
V19,2026-10-09,S1,bureau,6,Je me suis fait avoir trois fois par l'heure limite. J'ai abandonné la précommande.
V20,2026-10-10,S4,bureau,5,Rupture du plat principal avant 13h quasiment tous les jours.
V21,2026-10-10,S1,bureau,9,"Super appli, il manque juste un programme de fidélité avec des points."
V22,2026-10-10,S3,atelier,3,"Trop d'attente à la caisse, une seule caisse ouverte."
V23,2026-10-10,S3,atelier,4,Le plateau est cher pour un ouvrier.
V24,2026-10-12,S4,bureau,5,"Je vois le menu à 11h, précommande déjà fermée. Frustrant."
V25,2026-10-12,S1,bureau,4,Précommande annulée par le restaurant deux fois en un mois. On ne peut pas compter dessus.
V26,2026-10-12,S4,bureau,3,"Végétalienne, je ne sais jamais ce que je peux manger. Les infos ne sont pas dans l'appli."
V27,2026-10-13,S1,bureau,5,"Si je descends après 12h40, il n'y a plus de choix."
V28,2026-10-13,S3,atelier,1,"Équipe de nuit : rien du tout. Deux distributeurs, c'est tout. On est oubliés."
V29,2026-10-13,S2,bureau,4,La file d'attente est interminable entre 12h et 13h.
V30,2026-10-14,S3,atelier,4,"Je ne pense jamais à recharger mon badge, il faudrait que ce soit automatique."
V31,2026-10-14,S1,bureau,6,Pouvoir réserver ses déjeuners de la semaine en fonction de ses jours sur site serait top.
V32,2026-10-14,S4,bureau,9,Le retrait au comptoir dédié est super rapide quand on a précommandé.
V33,2026-10-15,S1,bureau,4,"Allergique aux fruits à coque, je dois demander à chaque fois au comptoir. Personne ne sait vraiment."
V34,2026-10-15,S3,atelier,3,"Un créneau de retrait à 11h15 pour l'atelier, svp."
V35,2026-10-15,S2,bureau,5,Le plat du jour est toujours fini quand j'arrive à 12h45.
V36,2026-10-15,S4,bureau,5,"Prix en hausse, portions en baisse."
V37,2026-10-16,S3,atelier,4,On fait la queue alors qu'on a 30 minutes de pause.
V38,2026-10-16,S1,bureau,6,"Solde insuffisant découvert en caisse, devant tout le monde. Un rappel ou une recharge auto serait bienvenu."
V39,2026-10-16,S2,bureau,8,"Les photos des plats donnent envie, l'appli est simple."
V40,2026-10-16,S2,bureau,2,La nouvelle version plante au moment du paiement.
```


---

## Fichier : tickets-support.csv

```csv
id,date,site,canal,categorie_initiale,priorite,statut,date_cloture,objet,message
T-2041,2026-09-29,S3,borne,Paiement,Normale,Fermé sans suite,2026-09-30,Passage refusé en caisse,"Bonjour, mon badge a été refusé en caisse ce midi pour solde insuffisant alors que je pensais avoir rechargé. J'ai dû ressortir de la file pour aller à la borne. Est-il possible d'être prévenu avant ?"
T-2042,2026-09-30,S1,app,Restauration,Normale,Résolu,2026-09-30,Précommande annulée,Ma précommande de ce jour a été annulée à 11h52 avec le motif « plat indisponible ». J'ai été remboursé mais il ne restait plus rien au comptoir. C'est la deuxième fois.
T-2043,2026-10-02,S4,mail,Application,Basse,Fermé sans suite,2026-10-03,Commander la veille,Est-il prévu de pouvoir précommander la veille ? Le matin je suis en rendez-vous client et je rate toujours l'heure limite.
T-2044,2026-10-06,S1,app,Paiement,Haute,Résolu,2026-11-03,Rechargement Apple Pay impossible,"Depuis la mise à jour de ce matin, le rechargement via Apple Pay échoue avec le message « Erreur 502 ». J'ai essayé trois fois."
T-2045,2026-10-06,S4,app,Application,Haute,Résolu,2026-11-03,Déconnexion permanente,L'application me demande de me reconnecter à chaque ouverture depuis la version 3.2.0.
T-2046,2026-10-07,S3,app,Paiement,Haute,Résolu,2026-11-03,Rechargement en échec,Rechargement CB refusé dans l'appli alors que ma carte fonctionne partout ailleurs.
T-2047,2026-10-07,S1,mail,Paiement,Urgente,Résolu,2026-10-09,Double débit,J'ai été débité deux fois de 20 € lors d'un rechargement qui affichait une erreur. Merci de me rembourser.
T-2048,2026-10-08,S1,app,Application,Haute,Résolu,2026-11-03,Reconnexion à chaque fois,"Je dois saisir mon mot de passe à chaque ouverture, c'est insupportable. La reconnaissance faciale ne marche plus."
T-2049,2026-10-09,S2,app,Paiement,Haute,Résolu,2026-11-03,Recharge Google Pay,Impossible de recharger avec Google Pay depuis la mise à jour.
T-2050,2026-10-12,S2,mail,Autre,Normale,Résolu,2026-10-13,Restaurant fermé,Je suis venu déjeuner et le restaurant était fermé. Aucune information dans l'application. J'ai encore 35 € sur mon badge.
T-2051,2026-10-13,S1,app,Paiement,Haute,Résolu,2026-11-03,Rechargement échoue toujours,"Le rechargement ne fonctionne toujours pas, une semaine après. Je dois aller à la borne tous les jours."
T-2052,2026-10-14,S3,app,Application,Haute,Résolu,2026-11-03,Déconnexion,Déconnecté à chaque lancement. Je n'utilise plus l'application.
T-2053,2026-10-15,S4,mail,Autre,Basse,Fermé sans suite,2026-10-16,Information allergènes,Pourriez-vous indiquer les allergènes des plats dans l'application ? Ma fille travaille sur le site et elle est allergique à l'arachide. La mention « voir au comptoir » n'est pas suffisante.
T-2054,2026-10-16,S4,app,Paiement,Haute,Résolu,2026-11-03,Recharge impossible,Le paiement tourne dans le vide puis affiche une erreur. Version 3.2.0 sur Android.
T-2055,2026-10-20,S1,app,Paiement,Haute,Résolu,2026-11-03,Toujours pas de recharge,"La version 3.2.1 n'a rien changé, Apple Pay échoue une fois sur deux."
T-2056,2026-10-21,S1,mail,Paiement,Normale,Résolu,2026-10-22,Remboursement précommande annulée,Ma précommande a encore été annulée à 11h50. Je demande le remboursement et je voudrais comprendre pourquoi une précommande payée n'est pas garantie.
T-2057,2026-10-22,S1,app,Application,Basse,Fermé sans suite,2026-10-22,Menu vide le matin,"Le menu est vide quand j'ouvre l'appli à 8h30, message « pas encore disponible ». Bug ?"
T-2058,2026-10-23,S2,mail,Paiement,Normale,Résolu,2026-10-27,Remboursement solde badge,"Suite à la fermeture du restaurant pendant deux semaines, je demande le remboursement de mon solde ou une compensation."
T-2059,2026-10-27,S3,app,Paiement,Haute,Résolu,2026-11-03,Recharge en échec,"Recharge refusée encore aujourd'hui, erreur de paiement."
T-2060,2026-10-28,S3,mail,Restauration,Normale,En cours,,Créneau de retrait,Le retrait des précommandes ouvre à 11h45. Notre équipe déjeune de 11h15 à 11h45. Serait-il possible d'ouvrir un créneau plus tôt pour l'atelier ?
T-2061,2026-10-29,S4,mail,Restauration,Normale,Résolu,2026-10-31,Sésame non signalé,"La vinaigrette du plat 2 contenait du sésame, ce n'était indiqué nulle part. J'ai fait une réaction allergique légère. Merci de vérifier vos informations."
T-2062,2026-10-30,S1,app,Application,Basse,Fermé sans suite,2026-10-30,Bouton précommande grisé,Le bouton précommander affiche « précommande fermée » à 10h40. Est-ce un bug ? Le menu est toujours affiché.
T-2063,2026-11-03,S3,borne,Paiement,Normale,Fermé sans suite,2026-11-04,Solde insuffisant,"Refusé en caisse, solde trop bas. Pas de borne près de l'atelier. Une recharge automatique existe-t-elle ?"
T-2064,2026-11-04,S2,app,Restauration,Normale,Résolu,2026-11-05,Précommande annulée,Précommande annulée à 11h45 pour rupture. Il faudrait réserver le plat au moment de la commande.
T-2065,2026-11-05,S1,app,Application,Basse,Ouvert,,Recharge automatique,"Suggestion : une recharge automatique quand le solde passe sous un seuil, comme pour le télépéage."
T-2066,2026-11-06,S4,app,Autre,Basse,Résolu,2026-11-06,Merci,"La nouvelle version a réglé mes problèmes de connexion et de rechargement, merci."
T-2067,2026-11-10,S1,app,Application,Basse,Ouvert,,Précommande pour la semaine,Je suis sur site le mardi et le jeudi. Pourrait-on précommander ces deux jours dès le lundi ?
T-2068,2026-11-12,S1,app,Application,Basse,Ouvert,,Filtre régime,Est-il possible d'ajouter un filtre sans gluten / végétarien sur le menu ?
T-2069,2026-11-13,S3,borne,Paiement,Normale,En cours,,Refus en caisse,Encore un refus pour solde insuffisant. Je ne vois mon solde nulle part sans ouvrir l'appli.
T-2070,2026-11-17,S4,app,Restauration,Normale,Résolu,2026-11-18,Précommande annulée,"Annulation à 11h48, plat indisponible. Je ne précommanderai plus."
T-2071,2026-11-18,S1,app,Application,Basse,Ouvert,,Mode sombre,Un mode sombre serait apprécié.
T-2072,2026-11-19,S3,mail,Restauration,Normale,En cours,,Créneau atelier,Relance de notre demande de créneau de retrait à 11h15 pour les équipes postées.
```


---

## Fichier : avis-stores.csv

```csv
id,store,date,note,version,auteur,titre,texte
A01,Google Play,2026-09-30,3,3.1.4,Lea_N,Pratique mais,"Pratique pour voir le menu. Par contre j'aimerais une recharge automatique du badge, je me fais refuser en caisse régulièrement."
A02,App Store,2026-10-01,3,3.1.4,pierre.b,Heure limite trop tôt,"La précommande ferme à 10h30, beaucoup trop tôt pour des gens en réunion toute la matinée."
A03,Google Play,2026-10-02,2,3.1.4,Sam75,Plat épuisé,Précommande annulée à midi moins dix. À quoi sert de précommander si ce n'est pas garanti ?
A04,App Store,2026-10-03,5,3.1.4,Claire_M,Top,Le retrait au comptoir dédié est un vrai gain de temps.
A05,App Store,2026-10-06,1,3.2.0,Nico_L,Mise à jour catastrophique,Impossible de recharger avec Apple Pay depuis la mise à jour. Erreur à chaque fois.
A06,Google Play,2026-10-06,1,3.2.0,J.Martin,Déconnexion,L'application me déconnecte à chaque ouverture. Inutilisable.
A07,App Store,2026-10-07,1,3.2.0,AudreyK,Paiement HS,Le paiement plante. J'ai été débitée deux fois.
A08,Google Play,2026-10-08,1,3.2.0,Kev31,Bug,"Recharge refusée, déconnexion, bref rien ne marche depuis la 3.2."
A09,App Store,2026-10-12,1,3.2.0,lyon_lunch,Restaurant fermé,"Venu pour déjeuner, porte close. Aucune info dans l'appli. Nul."
A10,Google Play,2026-10-13,1,3.2.0,Manon.R,Toujours pas corrigé,Une semaine que la recharge ne marche pas. Vous testez vos mises à jour ?
A11,App Store,2026-10-13,2,3.2.0,Fred_D,Face ID,"Face ID ne fonctionne plus, je dois taper mon mot de passe à chaque fois."
A12,Google Play,2026-10-14,1,3.2.0,BenoitLyon,Scandaleux,Restaurant fermé deux semaines sans prévenir dans l'application. Et mon solde bloqué. Scandaleux.
A13,App Store,2026-10-15,1,3.2.0,Ophelie,Déconnexions,Encore déconnectée. Je laisse tomber l'appli.
A14,Google Play,2026-10-16,1,3.2.0,Mehdi69,Fermé,Fermé sans info. Une étoile.
A15,App Store,2026-10-20,2,3.2.1,Lucie.T,Pas mieux,La 3.2.1 n'a rien réglé pour Apple Pay.
A16,Google Play,2026-10-21,1,3.2.1,anne_lyon,Aucune communication,"Restaurant de Part-Dieu fermé, l'appli continuait d'afficher un menu. Bravo."
A17,Google Play,2026-10-24,1,3.2.1,Theo.G,Paiement,Paiement refusé sans raison depuis octobre.
A18,Google Play,2026-10-25,1,3.2.1,BenoitLyon,Scandaleux,Restaurant fermé deux semaines sans prévenir dans l'application. Et mon solde bloqué. Scandaleux.
A19,App Store,2026-10-29,2,3.2.1,Marie_P,Recharge,La recharge marche une fois sur deux.
A20,App Store,2026-10-30,2,3.2.1,SophieV,Allergènes,« Allergènes : voir au comptoir » sur tous les plats. Impossible de précommander quand on a une allergie.
A21,Google Play,2026-11-04,3,3.2.2,hugo_n,Mieux mais,Les bugs sont corrigés. Reste le vrai problème : on ne peut pas précommander après 10h30.
A22,App Store,2026-11-05,2,3.2.2,Camille_B,Rupture,"Plat épuisé à 12h40, tous les jours. Et précommande annulée la semaine dernière."
A23,App Store,2026-11-06,4,3.2.2,Julien.F,Enfin,La 3.2.2 règle les déconnexions. Merci.
A24,Google Play,2026-11-07,3,3.2.2,Ines_D,Menu trop tard,Le menu devrait être publié la veille. À 9h45 je suis déjà dans le rush.
A25,App Store,2026-11-09,5,3.2.2,Paul_R,Pratique,Simple et efficace.
A26,App Store,2026-11-10,5,3.2.2,ThomasD92,Presque parfait,Je précommande quatre fois par semaine. Il manque juste un programme de points de fidélité et un mode sombre !
A27,Google Play,2026-11-12,2,3.2.2,Yanis.M,Annulation,Annulation de ma précommande à 11h48. Inadmissible.
A28,App Store,2026-11-13,3,3.2.2,Emma_L,Commander la veille,J'adorerais pouvoir commander la veille au soir.
A29,Google Play,2026-11-14,3,3.2.2,Rachid_T,Solde,"Plus de bug, mais je me fais encore refuser en caisse pour solde insuffisant. Pas de rappel, pas de recharge auto."
A30,App Store,2026-11-17,2,3.2.2,Nora_C,Sans gluten,"Aucun filtre sans gluten, aucune info allergènes fiable."
A31,Google Play,2026-11-18,3,3.2.2,Alexis_P,Heure limite,10h30 c'est trop tôt. Je rate la précommande trois fois sur quatre.
A32,App Store,2026-11-19,4,3.2.2,Leo_V,Mode sombre,"Bien, mais un mode sombre serait cool."
A33,Google Play,2026-11-20,5,3.2.2,Sarah.K,Bien,Pratique pour voir les plats avec photos.
A34,App Store,2026-11-21,2,3.2.2,Gilles_H,Prix,Les prix augmentent tous les trimestres.
```


---

## Fichier : usage-hebdo-sites.csv

```csv
semaine,site,repas_servis,utilisateurs_actifs_app,vues_menu,precommandes_validees,tentatives_apres_heure_limite,precommandes_annulees_restaurant,precommandes_non_retirees,refus_solde_insuffisant_caisse,gaspillage_pct,commentaire
S40,S1,6000,1260,4284,720,972,22,29,150,15,
S40,S2,2800,560,1792,280,308,15,11,70,19,
S40,S3,6500,455,956,260,117,6,10,260,13,
S40,S4,2200,484,1694,242,290,8,10,55,16,
S41,S1,5820,1222,4155,684,923,21,27,146,14,
S41,S2,2716,543,1738,266,293,15,11,68,18,
S41,S3,6305,441,926,247,111,6,10,252,12,
S41,S4,2134,469,1642,230,276,8,9,53,15,
S42,S1,6120,1285,4369,742,1002,22,30,153,14,
S42,S2,0,0,0,0,0,0,0,0,,restaurant fermé pour travaux
S42,S3,6630,464,974,268,121,7,11,265,12,
S42,S4,2244,494,1729,249,299,9,10,56,15,
S43,S1,5940,1247,4240,706,953,21,28,148,15,
S43,S2,0,0,0,0,0,0,0,0,,restaurant fermé pour travaux
S43,S3,6435,450,945,255,115,6,10,257,13,
S43,S4,2178,479,1676,237,284,8,9,54,16,
S44,S1,6060,1273,4328,742,1002,22,30,152,14,
S44,S2,2828,566,1811,288,317,16,12,71,18,
S44,S3,6565,460,966,268,121,7,11,263,12,
S44,S4,2222,489,1712,249,299,9,10,56,15,
S45,S1,6180,1298,4413,742,1002,22,30,154,14,
S45,S2,2884,577,1846,288,317,16,12,72,18,
S45,S3,6695,469,985,268,121,7,11,268,12,
S45,S4,2266,499,1746,249,299,9,10,57,15,
S46,S1,5880,1235,4199,691,933,21,28,147,15,
S46,S2,2744,549,1757,269,296,15,11,69,19,
S46,S3,6370,446,937,250,112,6,10,255,13,
S46,S4,2156,474,1659,232,278,8,9,54,16,
S47,S1,6000,1260,4284,727,981,22,29,150,14,
S47,S2,2800,560,1792,283,311,16,11,70,18,
S47,S3,6500,455,956,263,118,7,11,260,12,
S47,S4,2200,484,1694,244,293,9,10,55,15,
```


---

## Fichier : usage-app-hebdo.csv

```csv
semaine,version_majoritaire,rechargements_tentes,rechargements_en_echec,taux_echec_rechargement_pct,deconnexions_forcees,nouveaux_avis_stores,note_moyenne_avis_semaine,note_globale_store_fin_semaine
S40,3.1.4,5700,120,2.1,300,14,4.1,4.1
S41,3.2.0,6100,1458,23.9,4100,61,2.6,3.8
S42,3.2.0,5450,1232,22.6,3900,58,2.4,3.6
S43,3.2.1,5600,1014,18.1,2100,47,2.9,3.5
S44,3.2.1,6050,968,16.0,1800,35,3.1,3.4
S45,3.2.2,6200,211,3.4,380,19,3.8,3.4
S46,3.2.2,5900,148,2.5,310,15,4.0,3.4
S47,3.2.2,5950,137,2.3,290,13,4.0,3.5
```


---

## Fichier : usage-horaires.csv

```csv
tranche_horaire,ouvertures_app,vues_menu,ecran_menu_pas_encore_disponible,clics_precommande_fermee
veille 18:00-23:00,3200,0,3200,0
06:00-09:45,5700,0,5700,0
09:45-10:30,11900,11400,0,0
10:30-11:30,13900,13100,0,4100
11:30-12:30,9800,9200,0,2500
12:30-14:00,1800,1600,0,300
```


---

## Fichier : usage-jours.csv

```csv
jour,repas_servis_moyen_par_jour,precommandes_moyennes_par_jour,taux_precommande_pct
lundi,3000,180,6.0
mardi,4250,404,9.5
mercredi,3750,338,9.0
jeudi,4250,404,9.5
vendredi,2350,165,7.0
```


---

## Fichier : veille-concurrentielle.md

### Veille concurrentielle · notes de l'équipe produit Tablée

> Notes internes rédigées par l'équipe produit en novembre 2026. Les concurrents sont **fictifs**. Les sources citées (salons, démos, articles) sont celles de l'équipe et n'ont pas toutes été vérifiées : chaque note indique son niveau de confiance.

#### C1 · Gustoo (leader du marché)

- **Positionnement** : application de restauration collective, environ 300 sites en France, plusieurs traiteurs clients.
- **Menu** : publié **à J-7** pour environ 80 % des plats ; les plats « marché » (poisson, produits frais) sont confirmés le matin même, avec un badge « peut changer ».
- **Précommande** : ouverte **dès la veille**, jusqu'à **11 h 45** le jour même. La portion est **réservée dans le stock dès la commande** : pas d'annulation par le restaurant, sauf exception (remboursement + bon de 3 €).
- **Paiement** : badge prépayé avec **recharge automatique** (seuil et montant choisis par l'utilisateur), solde affiché dans un widget sur l'écran d'accueil du téléphone.
- **Allergènes** : les 14 allergènes réglementaires affichés pour chaque plat, repris automatiquement des fiches recettes ; filtres par régime (sans gluten, végétarien, sans porc…).
- **Fidélité** : programme de points « Gustoo Club » lancé début 2025. D'après un article de la presse spécialisée (*RestoCo Mag*, juin 2026), il a été « mis en veille » faute d'engagement : moins de 4 % des utilisateurs actifs avaient échangé des points en un an.
- **Source et confiance** : démo commerciale au salon Restau'Co Pro (septembre 2026) et article de presse. Confiance **moyenne** : chiffres déclaratifs du concurrent et d'un journaliste.

#### C2 · Plato

- **Positionnement** : jeune pousse, une quarantaine de sites, cible les sièges sociaux.
- **Différenciant** : **affluence en temps réel** (capteurs de comptage à l'entrée) et prévision du temps d'attente ; propose des **créneaux de passage** de 15 minutes pour lisser la fréquentation.
- **Précommande** : jusqu'à 11 h, retrait sur créneau.
- **Allergènes** : liste déclarative saisie par le chef, sans filtre.
- **Source et confiance** : site web et un témoignage client sur LinkedIn. Confiance **faible** : pas de démo vue, chiffres non publiés.

#### C3 · Cantoo

- **Positionnement** : application en marque blanche, peu chère, choisie par de petits traiteurs régionaux.
- **Fonctions** : menu du jour, paiement par badge, pas de précommande.
- **Intérêt pour nous** : faible, sauf comme référence de prix bas dans les appels d'offres.
- **Source et confiance** : appel d'offres perdu en 2025 face à Cantoo (client de 3 sites en Bretagne). Confiance **élevée** sur le prix, faible sur le reste.

#### C4 · Repères réglementaires et marché

- **Allergènes** : en restauration collective, l'information sur les **14 allergènes majeurs** (règlement européen INCO n° 1169/2011) est obligatoire, y compris pour les denrées non préemballées ; elle doit être accessible au convive par écrit. La mention « voir au comptoir » seule expose le traiteur en cas de contrôle ou d'incident. *À faire valider par le service juridique de Restaura.*
- **Gaspillage** : la réduction du gaspillage alimentaire est un critère de plus en plus présent dans les appels d'offres de restauration d'entreprise (2 des 5 derniers appels d'offres perdus par Restaura le mentionnaient explicitement).
- **Travail hybride** : sur les sites de bureaux, la fréquentation varie fortement selon le jour de la semaine (lundi et vendredi plus faibles), d'après les relevés des gestionnaires d'immeubles.
