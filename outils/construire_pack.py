#!/usr/bin/env python3
"""Assemble donnees/pack-complet.md : toutes les sources Tablée dans un seul fichier.

Le pack sert aux participants qui travaillent dans un chat (ChatGPT, Claude)
avec une offre gratuite : un seul fichier à joindre au lieu de onze.
Usage : python3 outils/construire_pack.py
"""
from pathlib import Path

DONNEES = Path(__file__).resolve().parent.parent / "donnees"

ORDRE = [
    "contexte-tablee.md",
    "entretiens/E1-ines.md",
    "entretiens/E2-marc.md",
    "entretiens/E3-sophie.md",
    "entretiens/E4-thomas.md",
    "entretiens/E5-karim.md",
    "verbatims-enquete.csv",
    "tickets-support.csv",
    "avis-stores.csv",
    "usage-hebdo-sites.csv",
    "usage-app-hebdo.csv",
    "usage-horaires.csv",
    "usage-jours.csv",
    "veille-concurrentielle.md",
]


def main():
    parties = [
        "# Pack complet · jeu de données Tablée (fictif)\n",
        "Toutes les sources du module LEAP M18 dans un seul fichier. "
        "Chaque section reprend un fichier du dossier `donnees/` à l'identique. "
        "Citez les identifiants (E1-04, V12, T-2050, A18, U-HEURES, C1…) quand vous reprenez un fait.\n",
    ]
    for nom in ORDRE:
        contenu = (DONNEES / nom).read_text(encoding="utf-8").strip()
        parties.append(f"\n---\n\n## Fichier : {nom}\n")
        if nom.endswith(".csv"):
            parties.append(f"```csv\n{contenu}\n```\n")
        else:
            parties.append(("\n" + contenu).replace("\n# ", "\n### ").replace("\n## ", "\n#### ").strip() + "\n")
    sortie = DONNEES / "pack-complet.md"
    sortie.write_text("\n".join(parties), encoding="utf-8")
    texte = sortie.read_text(encoding="utf-8")
    print(f"{sortie} : {len(texte.split())} mots, {len(texte)} caractères")


if __name__ == "__main__":
    main()
