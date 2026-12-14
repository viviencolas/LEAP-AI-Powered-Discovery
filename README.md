# LEAP · M18 · AI-Powered Discovery

Module de formation interne Devoteam, programme **LEAP**, phase 03 *Product Leadership*.

> **Accélérer et fiabiliser la découverte produit grâce à l'IA** : comprendre plus vite les utilisateurs, faire émerger les vrais problèmes et valider les opportunités avant d'investir dans le delivery.

| | |
|---|---|
| **Durée** | 2 h, dont 68 minutes de pratique individuelle |
| **Public** | PO, PM, Product Designers, Développeurs |
| **Prérequis** | M4 Prompt Engineering |
| **Objectif** | Mener une discovery produit augmentée par l'IA, de la collecte des signaux à la validation d'une opportunité, en gardant un regard critique sur ses résultats. |
| **Outils** | Une offre gratuite ou un abonnement individuel suffit : ChatGPT (gratuit ou Plus, Codex inclus dans Plus), Claude (gratuit ou Pro, Claude Code inclus dans Pro), Cursor, Lovable (offre gratuite). |
| **Format** | Présentiel ou à distance, 8 à 20 participants, test de concept en binôme |

## Ce que couvre le module

1. **Recherche utilisateur augmentée** : synthèse d'entretiens, de verbatims et de tickets support, avec citations sourcées et vérifiées.
2. **Analyse de signaux** : avis, tickets, données d'usage et veille concurrentielle, triangulation, séparation du ponctuel et du structurel.
3. **Hypothèses, opportunités et personas** : arbre d'opportunités, priorisation ICE, proto-personas sourcés, cartes d'hypothèse.
4. **Prototypage rapide et test de concept** : Lovable, Claude, ChatGPT, Cursor, Claude Code ou Codex, puis test en binôme et carte d'apprentissage.
5. **Limites et biais** : huit biais rencontrés dans le jeu de données, cinq réflexes de vérification, l'humain au cœur de la décision.

## Contenu du dépôt

```
.
├── index.html                          Page d'accueil (liens vers le guide, les slides, la démo)
├── guide-participant/index.html        Guide participant (HTML autonome)
├── explorateur/                        Explorateur du jeu de données (mini site statique, une vue par source)
├── supports/support-animateur.html     Slides de l'animateur, avec notes, téléprompteur et vue présentateur
├── demo/                               Démo de bout en bout jouée par l'animateur
│   ├── README.md                       Scénario minute par minute et les six prompts
│   ├── sorties-attendues/              Sorties de référence de chaque étape
│   └── prototype/index.html            Prototype de la démo (recharge automatique)
├── donnees/                            Jeu de données fictif Tablée, commun à tous
│   ├── README.md                       Mode d'emploi et identifiants
│   ├── contexte-tablee.md              Le produit, les sites, la question de la mission
│   ├── pack-complet.md                 Toutes les sources dans un seul fichier (à joindre au chat)
│   ├── entretiens/                     5 transcriptions d'entretiens
│   ├── verbatims-enquete.csv           40 verbatims d'enquête
│   ├── tickets-support.csv             32 tickets
│   ├── avis-stores.csv                 34 avis
│   ├── usage-*.csv                     4 extraits de données d'usage
│   └── veille-concurrentielle.md       Notes de veille sur 3 concurrents fictifs
├── animateur/
│   ├── guide-animateur.md              Liste de contrôle, déroulé détaillé, plans B
│   ├── corrige.md                      Attendus par exercice et les huit pièges du jeu de données
│   └── prototype-reference/index.html  Prototype de référence (plan B de l'exercice 4)
├── outils/                             Scripts qui régénèrent les CSV, le pack et les données de l'explorateur
└── assets/                             Logos Devoteam et Devoteam | LEAP
```

## Déroulé de la session

| Repère | Durée | Activité |
|--------|-------|----------|
| 00:00 | 10 min | Ouverture : pourquoi la discovery, ce que l'IA change, le cas Tablée |
| 00:10 | 15 min | Exposé : les quatre temps de la discovery augmentée, outils, limites et biais |
| 00:25 | 12 min | Démo de bout en bout : « la note de l'application chute », des avis bruts au concept testé |
| 00:37 | 3 min | Étape 1 · Ouvrir son outil et charger les données |
| 00:40 | 15 min | Étape 2 · Exercice 1 · Synthèse de la recherche utilisateur |
| 00:55 | 15 min | Étape 3 · Exercice 2 · Analyse et triangulation des signaux |
| 01:10 | 15 min | Étape 4 · Exercice 3 · Opportunités, hypothèses et proto-personas |
| 01:25 | 20 min | Étape 5 · Exercice 4 · Prototyper le concept et le tester en binôme |
| 01:45 | 15 min | Bilan : restitutions, les pièges du jeu de données, questions pour ancrer |

## Animer la session

1. **La veille** : suivre la liste de contrôle de [`animateur/guide-animateur.md`](animateur/guide-animateur.md), en particulier la vérification des quotas des offres gratuites et un essai complet avec un compte gratuit.
2. **Préparer la démo** selon [`demo/README.md`](demo/README.md).
3. **Pendant la session** : projeter [`supports/support-animateur.html`](supports/support-animateur.html) et partager le lien du [guide participant](guide-participant/index.html).
4. **Au bilan** : s'appuyer sur [`animateur/corrige.md`](animateur/corrige.md) pour révéler les pièges.

### Ouvrir les fichiers HTML

Les deux fichiers HTML sont autonomes : double-cliquez dessus, ou servez le dépôt pour que les liens relatifs (données, démo) s'ouvrent dans le navigateur :

```bash
python3 -m http.server 8000
# puis http://localhost:8000/
```

Le dépôt peut aussi être publié tel quel avec GitHub Pages (branche `main`, dossier racine).

### Raccourcis des slides

| Touche | Action |
|--------|--------|
| ← → | Slide précédente ou suivante (et étapes des slides à révélation progressive) |
| N | Notes de l'animateur sous la slide |
| P | Vue présentateur dans une autre fenêtre : slide courante et suivante, téléprompteur, chronomètre, minutage |
| F | Plein écran |
| T | Démarrer ou arrêter le minuteur de la slide |
| ? | Aide |

Ajoutez `?check` à l'URL des slides pour lister les slides dont le contenu déborde.

## Le jeu de données

Pour le parcourir, ouvrez l'**[explorateur](explorateur/index.html)** : un mini site statique, sans étape de build, avec un onglet par source (entretiens, verbatims, tickets façon CRM, avis façon fiche de store, tableau de bord d'usage avec exports CSV, veille). Il lit `explorateur/donnees.js`, généré à partir de `donnees/` par `outils/construire_explorateur.py` : les données affichées sont exactement celles des fichiers.

Tout le module repose sur **Tablée**, une application fictive de restauration d'entreprise : la précommande plafonne à 9 % des repas au lieu de 30 %, et le sponsor veut lancer un programme de fidélité à 250 k€. Le jeu contient volontairement du bruit et des biais (incident de version, avis hors sujet, doublon, entretien orienté, segment absent, corrélation trompeuse, signal rare mais grave). Voir [`donnees/README.md`](donnees/README.md).

Pour modifier les données, éditez les sources puis régénérez :

```bash
python3 outils/generer_donnees.py   # CSV
python3 outils/construire_pack.py   # pack-complet.md
python3 outils/construire_explorateur.py   # explorateur/donnees.js
```

## Conventions

L'identité visuelle (couleurs, typographie, cartes, pastilles, en-tête avec le logo Devoteam | LEAP) reprend celle du site du programme [LEAP](https://leap-devoteam.lovable.app/programme#module-18). La structure du guide (sélecteur d'outil, jalons, attendus, vérifications, indices, suivi de progression) et le moteur des slides (notes, téléprompteur, vue présentateur, minuteurs) reprennent ceux du guide et des supports de la semaine *Agentic SDLC* (dépôt `ai-shift-sdlc-workshop`). Tout le contenu est en français ; les données sont entièrement fictives.
