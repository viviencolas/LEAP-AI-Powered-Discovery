# Tablée · contexte de la mission de discovery

> Jeu de données **entièrement fictif**, créé pour le module LEAP M18 « AI-Powered Discovery ». Les entreprises, sites, personnes, concurrents et chiffres sont inventés. Toute ressemblance avec des produits existants serait fortuite.

## Le produit

**Tablée** est l'application mobile de restauration d'entreprise de **Restaura**, un traiteur qui exploite 140 restaurants d'entreprise en France (environ 85 000 convives potentiels). L'application a été lancée en 2024. Elle est déployée sur 38 sites ; quatre sites pilotes servent de référence pour les données de cette mission.

Ce que fait Tablée aujourd'hui (version 3.2.2) :

| Fonction | Fonctionnement actuel |
|----------|----------------------|
| Menu du jour | Publié chaque matin par le chef gérant du site, en général vers **9 h 45**, après confirmation des livraisons. Avant publication, l'écran affiche « Le menu n'est pas encore disponible ». |
| Précommande (click & collect) | Possible **jusqu'à 10 h 30** le jour même. Retrait au comptoir dédié entre **11 h 45 et 13 h 30**. Le plat est prélevé sur le stock au moment de la préparation, pas au moment de la commande. Le restaurant peut annuler une précommande si le plat manque. |
| Paiement | Badge prépayé. Rechargement dans l'application (carte bancaire, Apple Pay, Google Pay) ou à la borne du restaurant. Pas de rechargement automatique. |
| Allergènes | Une mention « Allergènes : voir au comptoir » sur la plupart des plats. Certains gérants renseignent les allergènes à la main, sans format commun. |
| Avis | Note de 1 à 5 sur le plat après le repas. |

## Les quatre sites pilotes

| Code | Site | Convives | Particularités |
|------|------|----------|----------------|
| S1 | La Défense · Tour Horizon (siège d'un groupe d'assurance) | 2 400 | Salariés de bureau, travail hybride (2 à 3 jours sur site). Forte affluence entre 12 h 15 et 13 h. |
| S2 | Lyon Part-Dieu (immeuble multi-entreprises) | 1 100 | Restaurant **fermé pour travaux du 12 au 23 octobre 2026** (semaines 42 et 43). |
| S3 | Toulouse · Usine Aéro (site industriel) | 1 800 | Techniciens en équipes postées. Pause déjeuner de 30 minutes, souvent entre 11 h et 11 h 45. Une équipe de nuit (environ 200 personnes) sans offre de restauration. |
| S4 | Nantes · Campus Tertiaire | 900 | Salariés de bureau, ESN et éditeurs de logiciels. |

## Chronologie récente

| Date | Événement |
|------|-----------|
| 6 octobre 2026 (S41) | Sortie de la **version 3.2.0** : nouveau module de paiement. |
| 12 au 23 octobre 2026 (S42-S43) | Fermeture pour travaux du restaurant de Lyon Part-Dieu. |
| 19 octobre 2026 (S43) | Version 3.2.1 : correctif partiel. |
| 3 novembre 2026 (S45) | Version 3.2.2 : correctif du rechargement et des déconnexions. |
| 1er décembre 2026 | Lancement de la mission de discovery. |

## L'objectif et la question posée

- **OKR 2026 de Restaura** : 30 % des repas servis sur les sites équipés sont précommandés via Tablée. **Réalisé fin novembre : environ 9 %.**
- **Pourquoi c'est important pour Restaura** : une précommande permet au chef gérant de prévoir ses quantités. Le gaspillage alimentaire moyen des sites pilotes est de 15 % des quantités produites.
- **Hypothèse du sponsor** : Laurent Mercier, directeur digital de Restaura, propose de lancer **« Tablée+ »**, un programme de fidélité (points à chaque précommande, plat offert tous les 10 repas). Budget demandé : 250 k€, décision au comité de janvier 2027.
- **La mission** : en deux semaines, comprendre pourquoi la précommande ne décolle pas, faire émerger les vrais problèmes, et recommander l'opportunité à tester avant d'investir dans le delivery.

Une seconde question, posée par Claire Fontaine, responsable de la relation client, sert à la **démonstration de l'animateur** : « Depuis début octobre, la note de l'application est passée de 4,1 à 3,4 sur les stores et les tickets explosent. Que se passe-t-il, et y a-t-il une opportunité au-delà du correctif ? »

## Les sources disponibles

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

## Glossaire

| Terme | Sens dans ce jeu de données |
|-------|----------------------------|
| Convive | Salarié qui déjeune au restaurant d'entreprise. |
| Chef gérant | Responsable d'un restaurant : menus, commandes fournisseurs, équipe. |
| Taux de précommande | Précommandes validées ÷ repas servis. |
| Heure limite | 10 h 30 : au-delà, le bouton « Précommander » affiche « Précommande fermée ». |
| Non retiré | Précommande payée mais pas récupérée au comptoir. |
| Refus solde insuffisant | Passage en caisse refusé parce que le solde du badge ne couvre pas le plateau. |
