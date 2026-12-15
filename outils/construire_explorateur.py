#!/usr/bin/env python3
"""Génère explorateur/donnees.js : le contenu brut des fichiers de donnees/, embarqué tel quel.

L'explorateur lit ses données dans ce fichier plutôt que par fetch(), pour
fonctionner aussi bien ouvert en local (file://) que sur GitHub Pages.
Relancez ce script après toute modification de donnees/ :
python3 outils/construire_explorateur.py
"""
import json
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
DONNEES = RACINE / "donnees"
SORTIE = RACINE / "explorateur" / "donnees.js"

FICHIERS = [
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
    "pack-complet.md",
]


def main():
    sources = {nom: (DONNEES / nom).read_text(encoding="utf-8") for nom in FICHIERS}
    SORTIE.write_text(
        "// Fichier généré par outils/construire_explorateur.py : ne pas modifier à la main.\n"
        "// Contenu brut des fichiers de donnees/, à l'identique.\n"
        "window.TABLEE_SOURCES = " + json.dumps(sources, ensure_ascii=False, indent=1) + ";\n",
        encoding="utf-8",
    )
    print(f"{SORTIE} : {len(sources)} fichiers embarqués")


if __name__ == "__main__":
    main()
