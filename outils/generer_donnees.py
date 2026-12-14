#!/usr/bin/env python3
"""Génère les fichiers CSV du jeu de données fictif Tablée (module LEAP M18).

Les textes et les chiffres sont fixés ici : relancer le script redonne
exactement les mêmes fichiers. Usage : python3 outils/generer_donnees.py
"""
import csv
from pathlib import Path

DONNEES = Path(__file__).resolve().parent.parent / "donnees"


def ecrire(nom, entetes, lignes):
    with open(DONNEES / nom, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f, quoting=csv.QUOTE_MINIMAL, lineterminator="\n")
        w.writerow(entetes)
        w.writerows(lignes)


VERBATIMS = [
    ("V01", "2026-10-05", "S1", "bureau", 4, "Le menu arrive à 9h45 et la précommande ferme à 10h30. Je suis en réunion à ce moment-là, donc je ne précommande jamais."),
    ("V02", "2026-10-05", "S1", "bureau", 5, "À 12h45 il ne reste plus que des pâtes. Le plat du jour est toujours épuisé."),
    ("V03", "2026-10-05", "S2", "bureau", 3, "Trop cher pour ce que c'est. 8,90 € le plateau, ça a encore augmenté."),
    ("V04", "2026-10-06", "S4", "bureau", 6, "J'aimerais pouvoir commander la veille. Le matin je n'ai pas le temps."),
    ("V05", "2026-10-06", "S3", "atelier", 3, "La queue mange la moitié de la pause."),
    ("V06", "2026-10-06", "S3", "atelier", 4, "Refusé en caisse pour solde insuffisant, j'ai dû retourner à la borne de rechargement. Dix minutes perdues."),
    ("V07", "2026-10-06", "S1", "bureau", 5, "Précommande fermée à 10h30, c'est beaucoup trop tôt. Je pense à manger vers 11h30."),
    ("V08", "2026-10-07", "S4", "bureau", 2, "Allergènes : voir au comptoir. Sérieusement ? En 2026 ? Je suis cœliaque, je ne peux pas précommander à l'aveugle."),
    ("V09", "2026-10-07", "S2", "bureau", 5, "Le plat que je voulais était épuisé à 12h30, comme d'habitude."),
    ("V10", "2026-10-07", "S1", "bureau", 3, "Ma précommande a été annulée à 11h50 pour plat indisponible. Plus jamais."),
    ("V11", "2026-10-07", "S4", "bureau", 6, "Le menu devrait être visible la veille, au moins dans les grandes lignes."),
    ("V12", "2026-10-08", "S1", "bureau", 4, "Vingt minutes de queue entre 12h15 et 13h. Il faudrait savoir quand il y a moins de monde."),
    ("V13", "2026-10-08", "S3", "atelier", 5, "Le plat chaud est souvent fini pour le deuxième service."),
    ("V14", "2026-10-08", "S1", "bureau", 4, "Les prix ont augmenté sans que la qualité suive."),
    ("V15", "2026-10-08", "S2", "bureau", 5, "Impossible de précommander après 10h30, alors qu'à 11h le menu est toujours le même. Je ne comprends pas cette limite."),
    ("V16", "2026-10-09", "S3", "atelier", 2, "Le retrait des précommandes commence à 11h45, nous on mange à 11h15. L'appli ne sert à rien pour les équipes."),
    ("V17", "2026-10-09", "S1", "bureau", 6, "Un filtre végétarien et sans porc serait le minimum."),
    ("V18", "2026-10-09", "S4", "bureau", 3, "Depuis la mise à jour, impossible de recharger avec Apple Pay et l'appli me déconnecte à chaque ouverture."),
    ("V19", "2026-10-09", "S1", "bureau", 6, "Je me suis fait avoir trois fois par l'heure limite. J'ai abandonné la précommande."),
    ("V20", "2026-10-10", "S4", "bureau", 5, "Rupture du plat principal avant 13h quasiment tous les jours."),
    ("V21", "2026-10-10", "S1", "bureau", 9, "Super appli, il manque juste un programme de fidélité avec des points."),
    ("V22", "2026-10-10", "S3", "atelier", 3, "Trop d'attente à la caisse, une seule caisse ouverte."),
    ("V23", "2026-10-10", "S3", "atelier", 4, "Le plateau est cher pour un ouvrier."),
    ("V24", "2026-10-12", "S4", "bureau", 5, "Je vois le menu à 11h, précommande déjà fermée. Frustrant."),
    ("V25", "2026-10-12", "S1", "bureau", 4, "Précommande annulée par le restaurant deux fois en un mois. On ne peut pas compter dessus."),
    ("V26", "2026-10-12", "S4", "bureau", 3, "Végétalienne, je ne sais jamais ce que je peux manger. Les infos ne sont pas dans l'appli."),
    ("V27", "2026-10-13", "S1", "bureau", 5, "Si je descends après 12h40, il n'y a plus de choix."),
    ("V28", "2026-10-13", "S3", "atelier", 1, "Équipe de nuit : rien du tout. Deux distributeurs, c'est tout. On est oubliés."),
    ("V29", "2026-10-13", "S2", "bureau", 4, "La file d'attente est interminable entre 12h et 13h."),
    ("V30", "2026-10-14", "S3", "atelier", 4, "Je ne pense jamais à recharger mon badge, il faudrait que ce soit automatique."),
    ("V31", "2026-10-14", "S1", "bureau", 6, "Pouvoir réserver ses déjeuners de la semaine en fonction de ses jours sur site serait top."),
    ("V32", "2026-10-14", "S4", "bureau", 9, "Le retrait au comptoir dédié est super rapide quand on a précommandé."),
    ("V33", "2026-10-15", "S1", "bureau", 4, "Allergique aux fruits à coque, je dois demander à chaque fois au comptoir. Personne ne sait vraiment."),
    ("V34", "2026-10-15", "S3", "atelier", 3, "Un créneau de retrait à 11h15 pour l'atelier, svp."),
    ("V35", "2026-10-15", "S2", "bureau", 5, "Le plat du jour est toujours fini quand j'arrive à 12h45."),
    ("V36", "2026-10-15", "S4", "bureau", 5, "Prix en hausse, portions en baisse."),
    ("V37", "2026-10-16", "S3", "atelier", 4, "On fait la queue alors qu'on a 30 minutes de pause."),
    ("V38", "2026-10-16", "S1", "bureau", 6, "Solde insuffisant découvert en caisse, devant tout le monde. Un rappel ou une recharge auto serait bienvenu."),
    ("V39", "2026-10-16", "S2", "bureau", 8, "Les photos des plats donnent envie, l'appli est simple."),
    ("V40", "2026-10-16", "S2", "bureau", 2, "La nouvelle version plante au moment du paiement."),
]

TICKETS = [
    ("T-2041", "2026-09-29", "S3", "borne", "Paiement", "Passage refusé en caisse", "Bonjour, mon badge a été refusé en caisse ce midi pour solde insuffisant alors que je pensais avoir rechargé. J'ai dû ressortir de la file pour aller à la borne. Est-il possible d'être prévenu avant ?"),
    ("T-2042", "2026-09-30", "S1", "app", "Restauration", "Précommande annulée", "Ma précommande de ce jour a été annulée à 11h52 avec le motif « plat indisponible ». J'ai été remboursé mais il ne restait plus rien au comptoir. C'est la deuxième fois."),
    ("T-2043", "2026-10-02", "S4", "mail", "Application", "Commander la veille", "Est-il prévu de pouvoir précommander la veille ? Le matin je suis en rendez-vous client et je rate toujours l'heure limite."),
    ("T-2044", "2026-10-06", "S1", "app", "Paiement", "Rechargement Apple Pay impossible", "Depuis la mise à jour de ce matin, le rechargement via Apple Pay échoue avec le message « Erreur 502 ». J'ai essayé trois fois."),
    ("T-2045", "2026-10-06", "S4", "app", "Application", "Déconnexion permanente", "L'application me demande de me reconnecter à chaque ouverture depuis la version 3.2.0."),
    ("T-2046", "2026-10-07", "S3", "app", "Paiement", "Rechargement en échec", "Rechargement CB refusé dans l'appli alors que ma carte fonctionne partout ailleurs."),
    ("T-2047", "2026-10-07", "S1", "mail", "Paiement", "Double débit", "J'ai été débité deux fois de 20 € lors d'un rechargement qui affichait une erreur. Merci de me rembourser."),
    ("T-2048", "2026-10-08", "S1", "app", "Application", "Reconnexion à chaque fois", "Je dois saisir mon mot de passe à chaque ouverture, c'est insupportable. La reconnaissance faciale ne marche plus."),
    ("T-2049", "2026-10-09", "S2", "app", "Paiement", "Recharge Google Pay", "Impossible de recharger avec Google Pay depuis la mise à jour."),
    ("T-2050", "2026-10-12", "S2", "mail", "Autre", "Restaurant fermé", "Je suis venu déjeuner et le restaurant était fermé. Aucune information dans l'application. J'ai encore 35 € sur mon badge."),
    ("T-2051", "2026-10-13", "S1", "app", "Paiement", "Rechargement échoue toujours", "Le rechargement ne fonctionne toujours pas, une semaine après. Je dois aller à la borne tous les jours."),
    ("T-2052", "2026-10-14", "S3", "app", "Application", "Déconnexion", "Déconnecté à chaque lancement. Je n'utilise plus l'application."),
    ("T-2053", "2026-10-15", "S4", "mail", "Autre", "Information allergènes", "Pourriez-vous indiquer les allergènes des plats dans l'application ? Ma fille travaille sur le site et elle est allergique à l'arachide. La mention « voir au comptoir » n'est pas suffisante."),
    ("T-2054", "2026-10-16", "S4", "app", "Paiement", "Recharge impossible", "Le paiement tourne dans le vide puis affiche une erreur. Version 3.2.0 sur Android."),
    ("T-2055", "2026-10-20", "S1", "app", "Paiement", "Toujours pas de recharge", "La version 3.2.1 n'a rien changé, Apple Pay échoue une fois sur deux."),
    ("T-2056", "2026-10-21", "S1", "mail", "Paiement", "Remboursement précommande annulée", "Ma précommande a encore été annulée à 11h50. Je demande le remboursement et je voudrais comprendre pourquoi une précommande payée n'est pas garantie."),
    ("T-2057", "2026-10-22", "S1", "app", "Application", "Menu vide le matin", "Le menu est vide quand j'ouvre l'appli à 8h30, message « pas encore disponible ». Bug ?"),
    ("T-2058", "2026-10-23", "S2", "mail", "Paiement", "Remboursement solde badge", "Suite à la fermeture du restaurant pendant deux semaines, je demande le remboursement de mon solde ou une compensation."),
    ("T-2059", "2026-10-27", "S3", "app", "Paiement", "Recharge en échec", "Recharge refusée encore aujourd'hui, erreur de paiement."),
    ("T-2060", "2026-10-28", "S3", "mail", "Restauration", "Créneau de retrait", "Le retrait des précommandes ouvre à 11h45. Notre équipe déjeune de 11h15 à 11h45. Serait-il possible d'ouvrir un créneau plus tôt pour l'atelier ?"),
    ("T-2061", "2026-10-29", "S4", "mail", "Restauration", "Sésame non signalé", "La vinaigrette du plat 2 contenait du sésame, ce n'était indiqué nulle part. J'ai fait une réaction allergique légère. Merci de vérifier vos informations."),
    ("T-2062", "2026-10-30", "S1", "app", "Application", "Bouton précommande grisé", "Le bouton précommander affiche « précommande fermée » à 10h40. Est-ce un bug ? Le menu est toujours affiché."),
    ("T-2063", "2026-11-03", "S3", "borne", "Paiement", "Solde insuffisant", "Refusé en caisse, solde trop bas. Pas de borne près de l'atelier. Une recharge automatique existe-t-elle ?"),
    ("T-2064", "2026-11-04", "S2", "app", "Restauration", "Précommande annulée", "Précommande annulée à 11h45 pour rupture. Il faudrait réserver le plat au moment de la commande."),
    ("T-2065", "2026-11-05", "S1", "app", "Application", "Recharge automatique", "Suggestion : une recharge automatique quand le solde passe sous un seuil, comme pour le télépéage."),
    ("T-2066", "2026-11-06", "S4", "app", "Autre", "Merci", "La nouvelle version a réglé mes problèmes de connexion et de rechargement, merci."),
    ("T-2067", "2026-11-10", "S1", "app", "Application", "Précommande pour la semaine", "Je suis sur site le mardi et le jeudi. Pourrait-on précommander ces deux jours dès le lundi ?"),
    ("T-2068", "2026-11-12", "S1", "app", "Application", "Filtre régime", "Est-il possible d'ajouter un filtre sans gluten / végétarien sur le menu ?"),
    ("T-2069", "2026-11-13", "S3", "borne", "Paiement", "Refus en caisse", "Encore un refus pour solde insuffisant. Je ne vois mon solde nulle part sans ouvrir l'appli."),
    ("T-2070", "2026-11-17", "S4", "app", "Restauration", "Précommande annulée", "Annulation à 11h48, plat indisponible. Je ne précommanderai plus."),
    ("T-2071", "2026-11-18", "S1", "app", "Application", "Mode sombre", "Un mode sombre serait apprécié."),
    ("T-2072", "2026-11-19", "S3", "mail", "Restauration", "Créneau atelier", "Relance de notre demande de créneau de retrait à 11h15 pour les équipes postées."),
]

# Suivi saisi par le support de niveau 1 : priorité, statut, date de clôture.
# Volontairement imparfait (allergènes en priorité basse, suggestions fermées sans suite).
SUIVI_TICKETS = {
    "T-2041": ("Normale", "Fermé sans suite", "2026-09-30"),
    "T-2042": ("Normale", "Résolu", "2026-09-30"),
    "T-2043": ("Basse", "Fermé sans suite", "2026-10-03"),
    "T-2044": ("Haute", "Résolu", "2026-11-03"),
    "T-2045": ("Haute", "Résolu", "2026-11-03"),
    "T-2046": ("Haute", "Résolu", "2026-11-03"),
    "T-2047": ("Urgente", "Résolu", "2026-10-09"),
    "T-2048": ("Haute", "Résolu", "2026-11-03"),
    "T-2049": ("Haute", "Résolu", "2026-11-03"),
    "T-2050": ("Normale", "Résolu", "2026-10-13"),
    "T-2051": ("Haute", "Résolu", "2026-11-03"),
    "T-2052": ("Haute", "Résolu", "2026-11-03"),
    "T-2053": ("Basse", "Fermé sans suite", "2026-10-16"),
    "T-2054": ("Haute", "Résolu", "2026-11-03"),
    "T-2055": ("Haute", "Résolu", "2026-11-03"),
    "T-2056": ("Normale", "Résolu", "2026-10-22"),
    "T-2057": ("Basse", "Fermé sans suite", "2026-10-22"),
    "T-2058": ("Normale", "Résolu", "2026-10-27"),
    "T-2059": ("Haute", "Résolu", "2026-11-03"),
    "T-2060": ("Normale", "En cours", ""),
    "T-2061": ("Normale", "Résolu", "2026-10-31"),
    "T-2062": ("Basse", "Fermé sans suite", "2026-10-30"),
    "T-2063": ("Normale", "Fermé sans suite", "2026-11-04"),
    "T-2064": ("Normale", "Résolu", "2026-11-05"),
    "T-2065": ("Basse", "Ouvert", ""),
    "T-2066": ("Basse", "Résolu", "2026-11-06"),
    "T-2067": ("Basse", "Ouvert", ""),
    "T-2068": ("Basse", "Ouvert", ""),
    "T-2069": ("Normale", "En cours", ""),
    "T-2070": ("Normale", "Résolu", "2026-11-18"),
    "T-2071": ("Basse", "Ouvert", ""),
    "T-2072": ("Normale", "En cours", ""),
}

AVIS = [
    ("A01", "Google Play", "2026-09-30", 3, "3.1.4", "Lea_N", "Pratique mais", "Pratique pour voir le menu. Par contre j'aimerais une recharge automatique du badge, je me fais refuser en caisse régulièrement."),
    ("A02", "App Store", "2026-10-01", 3, "3.1.4", "pierre.b", "Heure limite trop tôt", "La précommande ferme à 10h30, beaucoup trop tôt pour des gens en réunion toute la matinée."),
    ("A03", "Google Play", "2026-10-02", 2, "3.1.4", "Sam75", "Plat épuisé", "Précommande annulée à midi moins dix. À quoi sert de précommander si ce n'est pas garanti ?"),
    ("A04", "App Store", "2026-10-03", 5, "3.1.4", "Claire_M", "Top", "Le retrait au comptoir dédié est un vrai gain de temps."),
    ("A05", "App Store", "2026-10-06", 1, "3.2.0", "Nico_L", "Mise à jour catastrophique", "Impossible de recharger avec Apple Pay depuis la mise à jour. Erreur à chaque fois."),
    ("A06", "Google Play", "2026-10-06", 1, "3.2.0", "J.Martin", "Déconnexion", "L'application me déconnecte à chaque ouverture. Inutilisable."),
    ("A07", "App Store", "2026-10-07", 1, "3.2.0", "AudreyK", "Paiement HS", "Le paiement plante. J'ai été débitée deux fois."),
    ("A08", "Google Play", "2026-10-08", 1, "3.2.0", "Kev31", "Bug", "Recharge refusée, déconnexion, bref rien ne marche depuis la 3.2."),
    ("A09", "App Store", "2026-10-12", 1, "3.2.0", "lyon_lunch", "Restaurant fermé", "Venu pour déjeuner, porte close. Aucune info dans l'appli. Nul."),
    ("A10", "Google Play", "2026-10-13", 1, "3.2.0", "Manon.R", "Toujours pas corrigé", "Une semaine que la recharge ne marche pas. Vous testez vos mises à jour ?"),
    ("A11", "App Store", "2026-10-13", 2, "3.2.0", "Fred_D", "Face ID", "Face ID ne fonctionne plus, je dois taper mon mot de passe à chaque fois."),
    ("A12", "Google Play", "2026-10-14", 1, "3.2.0", "BenoitLyon", "Scandaleux", "Restaurant fermé deux semaines sans prévenir dans l'application. Et mon solde bloqué. Scandaleux."),
    ("A13", "App Store", "2026-10-15", 1, "3.2.0", "Ophelie", "Déconnexions", "Encore déconnectée. Je laisse tomber l'appli."),
    ("A14", "Google Play", "2026-10-16", 1, "3.2.0", "Mehdi69", "Fermé", "Fermé sans info. Une étoile."),
    ("A15", "App Store", "2026-10-20", 2, "3.2.1", "Lucie.T", "Pas mieux", "La 3.2.1 n'a rien réglé pour Apple Pay."),
    ("A16", "Google Play", "2026-10-21", 1, "3.2.1", "anne_lyon", "Aucune communication", "Restaurant de Part-Dieu fermé, l'appli continuait d'afficher un menu. Bravo."),
    ("A17", "Google Play", "2026-10-24", 1, "3.2.1", "Theo.G", "Paiement", "Paiement refusé sans raison depuis octobre."),
    ("A18", "Google Play", "2026-10-25", 1, "3.2.1", "BenoitLyon", "Scandaleux", "Restaurant fermé deux semaines sans prévenir dans l'application. Et mon solde bloqué. Scandaleux."),
    ("A19", "App Store", "2026-10-29", 2, "3.2.1", "Marie_P", "Recharge", "La recharge marche une fois sur deux."),
    ("A20", "App Store", "2026-10-30", 2, "3.2.1", "SophieV", "Allergènes", "« Allergènes : voir au comptoir » sur tous les plats. Impossible de précommander quand on a une allergie."),
    ("A21", "Google Play", "2026-11-04", 3, "3.2.2", "hugo_n", "Mieux mais", "Les bugs sont corrigés. Reste le vrai problème : on ne peut pas précommander après 10h30."),
    ("A22", "App Store", "2026-11-05", 2, "3.2.2", "Camille_B", "Rupture", "Plat épuisé à 12h40, tous les jours. Et précommande annulée la semaine dernière."),
    ("A23", "App Store", "2026-11-06", 4, "3.2.2", "Julien.F", "Enfin", "La 3.2.2 règle les déconnexions. Merci."),
    ("A24", "Google Play", "2026-11-07", 3, "3.2.2", "Ines_D", "Menu trop tard", "Le menu devrait être publié la veille. À 9h45 je suis déjà dans le rush."),
    ("A25", "App Store", "2026-11-09", 5, "3.2.2", "Paul_R", "Pratique", "Simple et efficace."),
    ("A26", "App Store", "2026-11-10", 5, "3.2.2", "ThomasD92", "Presque parfait", "Je précommande quatre fois par semaine. Il manque juste un programme de points de fidélité et un mode sombre !"),
    ("A27", "Google Play", "2026-11-12", 2, "3.2.2", "Yanis.M", "Annulation", "Annulation de ma précommande à 11h48. Inadmissible."),
    ("A28", "App Store", "2026-11-13", 3, "3.2.2", "Emma_L", "Commander la veille", "J'adorerais pouvoir commander la veille au soir."),
    ("A29", "Google Play", "2026-11-14", 3, "3.2.2", "Rachid_T", "Solde", "Plus de bug, mais je me fais encore refuser en caisse pour solde insuffisant. Pas de rappel, pas de recharge auto."),
    ("A30", "App Store", "2026-11-17", 2, "3.2.2", "Nora_C", "Sans gluten", "Aucun filtre sans gluten, aucune info allergènes fiable."),
    ("A31", "Google Play", "2026-11-18", 3, "3.2.2", "Alexis_P", "Heure limite", "10h30 c'est trop tôt. Je rate la précommande trois fois sur quatre."),
    ("A32", "App Store", "2026-11-19", 4, "3.2.2", "Leo_V", "Mode sombre", "Bien, mais un mode sombre serait cool."),
    ("A33", "Google Play", "2026-11-20", 5, "3.2.2", "Sarah.K", "Bien", "Pratique pour voir les plats avec photos."),
    ("A34", "App Store", "2026-11-21", 2, "3.2.2", "Gilles_H", "Prix", "Les prix augmentent tous les trimestres."),
]

SEMAINES = ["S40", "S41", "S42", "S43", "S44", "S45", "S46", "S47"]

# (site, repas_servis de base, taux de précommande, ratio tentatives après limite / validées,
#  taux d'annulation restaurant, refus solde de base, gaspillage %)
SITES = {
    "S1": (6000, 0.120, 1.35, 0.030, 150, 14),
    "S2": (2800, 0.100, 1.10, 0.055, 70, 18),
    "S3": (6500, 0.040, 0.45, 0.025, 260, 12),
    "S4": (2200, 0.110, 1.20, 0.035, 55, 15),
}
VARIATION = [1.00, 0.97, 1.02, 0.99, 1.01, 1.03, 0.98, 1.00]
# Part des utilisateurs touchés par les échecs de rechargement, par semaine (bug v3.2.0 puis correctifs)
ECHEC_RECHARGE = [0.021, 0.239, 0.226, 0.181, 0.160, 0.034, 0.025, 0.023]


def usage_sites():
    lignes = []
    for i, s in enumerate(SEMAINES):
        for site, (repas, taux, ratio, annul, refus, gaspi) in SITES.items():
            v = VARIATION[i]
            if site == "S2" and s in ("S42", "S43"):
                lignes.append((s, site, 0, 0, 0, 0, 0, 0, 0, 0, "", "restaurant fermé pour travaux"))
                continue
            r = round(repas * v)
            pre = round(r * taux * (1 + 0.01 * ((i * 3 + len(site)) % 5 - 2)))
            actifs = round(r * {"S1": 0.21, "S2": 0.20, "S3": 0.07, "S4": 0.22}[site] / 1.0)
            vues = round(actifs * {"S1": 3.4, "S2": 3.2, "S3": 2.1, "S4": 3.5}[site])
            tent = round(pre * ratio)
            ann = round(pre * annul)
            nr = round(pre * 0.04)
            refus_s = round(refus * v)
            g = gaspi + (1 if i % 3 == 0 else 0)
            lignes.append((s, site, r, actifs, vues, pre, tent, ann, nr, refus_s, g, ""))
    ecrire("usage-hebdo-sites.csv",
           ["semaine", "site", "repas_servis", "utilisateurs_actifs_app", "vues_menu",
            "precommandes_validees", "tentatives_apres_heure_limite", "precommandes_annulees_restaurant",
            "precommandes_non_retirees", "refus_solde_insuffisant_caisse", "gaspillage_pct", "commentaire"],
           lignes)


def usage_app():
    versions = ["3.1.4", "3.2.0", "3.2.0", "3.2.1", "3.2.1", "3.2.2", "3.2.2", "3.2.2"]
    recharges = [5700, 6100, 5450, 5600, 6050, 6200, 5900, 5950]
    deco = [300, 4100, 3900, 2100, 1800, 380, 310, 290]
    avis = [14, 61, 58, 47, 35, 19, 15, 13]
    note = [4.1, 2.6, 2.4, 2.9, 3.1, 3.8, 4.0, 4.0]
    note_store = [4.1, 3.8, 3.6, 3.5, 3.4, 3.4, 3.4, 3.5]
    lignes = []
    for i, s in enumerate(SEMAINES):
        echecs = round(recharges[i] * ECHEC_RECHARGE[i])
        lignes.append((s, versions[i], recharges[i], echecs, round(100 * echecs / recharges[i], 1),
                       deco[i], avis[i], note[i], note_store[i]))
    ecrire("usage-app-hebdo.csv",
           ["semaine", "version_majoritaire", "rechargements_tentes", "rechargements_en_echec",
            "taux_echec_rechargement_pct", "deconnexions_forcees", "nouveaux_avis_stores",
            "note_moyenne_avis_semaine", "note_globale_store_fin_semaine"],
           lignes)


def usage_horaires():
    # Semaines 44 à 47, quatre sites. Heure limite 10h30, menu publié vers 9h45.
    lignes = [
        ("veille 18:00-23:00", 3200, 0, 3200, 0),
        ("06:00-09:45", 5700, 0, 5700, 0),
        ("09:45-10:30", 11900, 11400, 0, 0),
        ("10:30-11:30", 13900, 13100, 0, 4100),
        ("11:30-12:30", 9800, 9200, 0, 2500),
        ("12:30-14:00", 1800, 1600, 0, 300),
    ]
    ecrire("usage-horaires.csv",
           ["tranche_horaire", "ouvertures_app", "vues_menu", "ecran_menu_pas_encore_disponible",
            "clics_precommande_fermee"],
           lignes)


def usage_jours():
    lignes = [
        ("lundi", 3000, 180, ""),
        ("mardi", 4250, 404, ""),
        ("mercredi", 3750, 338, ""),
        ("jeudi", 4250, 404, ""),
        ("vendredi", 2350, 165, ""),
    ]
    out = [(j, r, p, round(100 * p / r, 1)) for j, r, p, _ in lignes]
    ecrire("usage-jours.csv",
           ["jour", "repas_servis_moyen_par_jour", "precommandes_moyennes_par_jour",
            "taux_precommande_pct"],
           out)


if __name__ == "__main__":
    ecrire("verbatims-enquete.csv", ["id", "date", "site", "profil", "score_nps", "commentaire"], VERBATIMS)
    ecrire("tickets-support.csv",
           ["id", "date", "site", "canal", "categorie_initiale", "priorite", "statut", "date_cloture", "objet", "message"],
           [t[:5] + SUIVI_TICKETS[t[0]] + t[5:] for t in TICKETS])
    ecrire("avis-stores.csv",
           ["id", "store", "date", "note", "version", "auteur", "titre", "texte"], AVIS)
    usage_sites()
    usage_app()
    usage_horaires()
    usage_jours()
    print("Fichiers générés dans", DONNEES)
