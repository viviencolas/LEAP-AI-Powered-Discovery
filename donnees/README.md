# Jeu de données Tablée (fictif)

Le matériau commun du module M18 : tous les participants travaillent sur les mêmes sources, ce qui permet de comparer les synthèses et de repérer ensemble ce que l'IA a vu, raté ou inventé.

> Tout est **fictif** : entreprises, personnes, sites, concurrents et chiffres. Le jeu contient volontairement des pièges (bruit, doublons, biais d'échantillon, signal ponctuel). L'animateur les révèle au bilan ; la liste est dans [`../animateur/corrige.md`](../animateur/corrige.md).

## Commencer par

1. [`contexte-tablee.md`](contexte-tablee.md) : le produit, les sites, la chronologie, la question de la mission.
2. [`../explorateur/index.html`](../explorateur/index.html) : l'**explorateur**, une vue par source (entretiens, verbatims, tickets façon CRM, avis façon fiche de store, tableau de bord d'usage, veille), avec recherche, filtres et exports CSV. Il fonctionne ouvert en local comme sur GitHub Pages.
3. [`pack-complet.md`](pack-complet.md) : **toutes les sources dans un seul fichier** (environ 6 000 mots). C'est le fichier à joindre dans ChatGPT ou Claude, surtout avec une offre gratuite.

## Les sources

| Fichier | Type | Volume | Identifiants |
|---------|------|--------|--------------|
| [`entretiens/`](entretiens/) | Transcriptions d'entretiens (Markdown) | 5 entretiens, novembre 2026 | `E1-01` … `E5-16` |
| [`verbatims-enquete.csv`](verbatims-enquete.csv) | Question ouverte de l'enquête de satisfaction T3 | 40 réponses | `V01` … `V40` |
| [`tickets-support.csv`](tickets-support.csv) | Tickets du support, avec la catégorie, la priorité et le statut saisis par le niveau 1 | 32 tickets | `T-2041` … `T-2072` |
| [`avis-stores.csv`](avis-stores.csv) | Avis App Store et Google Play | 34 avis | `A01` … `A34` |
| [`usage-hebdo-sites.csv`](usage-hebdo-sites.csv) | Indicateurs hebdomadaires par site, semaines 40 à 47 | 32 lignes | `U-SITES` |
| [`usage-app-hebdo.csv`](usage-app-hebdo.csv) | Santé de l'application : versions, rechargements, déconnexions, avis | 8 lignes | `U-APP` |
| [`usage-horaires.csv`](usage-horaires.csv) | Ouvertures de l'app et vues du menu par tranche horaire, semaines 44 à 47 | 6 lignes | `U-HEURES` |
| [`usage-jours.csv`](usage-jours.csv) | Repas et précommandes par jour de la semaine, semaines 44 à 47 | 5 lignes | `U-JOURS` |
| [`veille-concurrentielle.md`](veille-concurrentielle.md) | Notes de veille, avec un niveau de confiance par note | 3 concurrents + repères | `C1` … `C4` |

## Selon votre outil

| Outil | Comment charger les données |
|-------|-----------------------------|
| ChatGPT (gratuit ou Plus) | Joignez `pack-complet.md` avec le bouton **+** de la zone de saisie. Avec Plus, créez un **Projet** et ajoutez-y le fichier pour le garder d'une conversation à l'autre. |
| Claude (gratuit ou Pro) | Joignez `pack-complet.md` avec le trombone. Avec Pro, créez un **Projet** et ajoutez le fichier à ses connaissances. |
| Quota d'upload atteint | Ouvrez `pack-complet.md`, copiez son contenu et collez-le dans le premier message. |
| Cursor, Claude Code ou Codex | Clonez le dépôt et ouvrez-le : les prompts citent les chemins `donnees/…` et écrivent les résultats dans `travail/`. |

## Régénérer les fichiers

Les CSV sont produits par [`../outils/generer_donnees.py`](../outils/generer_donnees.py), le pack par [`../outils/construire_pack.py`](../outils/construire_pack.py) et les données de l'explorateur par [`../outils/construire_explorateur.py`](../outils/construire_explorateur.py). Si vous modifiez une source, relancez les trois scripts :

```bash
python3 outils/generer_donnees.py
python3 outils/construire_pack.py
python3 outils/construire_explorateur.py
```

## En mission réelle

Ce jeu est fictif, ce qui permet de l'envoyer à n'importe quel outil. Avec de vraies données client, vérifiez d'abord la politique de l'entreprise et du client sur les outils d'IA autorisés, pseudonymisez les entretiens et n'envoyez jamais de données personnelles ou de données de santé dans un outil gratuit ou grand public.
