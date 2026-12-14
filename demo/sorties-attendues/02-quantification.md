# D2 · Quantification semaine par semaine · sortie attendue

Source : `usage-app-hebdo.csv` (U-APP) et `usage-hebdo-sites.csv` (U-SITES).

| Semaine | Version | Rechargements tentés | En échec | Taux d'échec | Déconnexions forcées | Note moyenne des avis | Note globale du store |
|---------|---------|---------------------:|---------:|-------------:|---------------------:|----------------------:|----------------------:|
| S40 | 3.1.4 | 5 700 | 120 | 2,1 % | 300 | 4,1 | 4,1 |
| S41 | 3.2.0 | 6 100 | 1 458 | 23,9 % | 4 100 | 2,6 | 3,8 |
| S42 | 3.2.0 | 5 450 | 1 232 | 22,6 % | 3 900 | 2,4 | 3,6 |
| S43 | 3.2.1 | 5 600 | 1 014 | 18,1 % | 2 100 | 2,9 | 3,5 |
| S44 | 3.2.1 | 6 050 | 968 | 16,0 % | 1 800 | 3,1 | 3,4 |
| S45 | 3.2.2 | 6 200 | 211 | 3,4 % | 380 | 3,8 | 3,4 |
| S46 | 3.2.2 | 5 900 | 148 | 2,5 % | 310 | 4,0 | 3,4 |
| S47 | 3.2.2 | 5 950 | 137 | 2,3 % | 290 | 4,0 | 3,5 |

**Calcul pour S41** : 1 458 rechargements en échec ÷ 6 100 tentés = 0,239, soit **23,9 %** (contre 120 ÷ 5 700 = 2,1 % en S40).

**Faits**

1. Les échecs de rechargement et les déconnexions commencent en S41, semaine de sortie de la 3.2.0 (6 octobre). La 3.2.1 (S43) les réduit à peine ; la 3.2.2 (S45, 3 novembre) les ramène au niveau de S40.
2. La note moyenne des avis de la semaine remonte à 4,0 dès S46. La note globale du store reste à 3,4-3,5 : elle est une moyenne cumulée qui garde la trace des semaines d'incident.
3. La fermeture de Lyon tombe en S42-S43 (`usage-hebdo-sites.csv`, S2 à 0 repas). Elle coïncide avec les avis A09, A12, A14, A16 et le doublon A18 : 5 des 8 avis 1 étoile de l'échantillon datés de ces deux semaines (4 si l'on retire le doublon).

**Conclusion**

- **Ponctuel** : l'incident de la version 3.2 (corrigé) et la fermeture de Lyon (terminée). Ni l'un ni l'autre n'est une opportunité produit.
- **À creuser** : y a-t-il des problèmes de paiement qui existaient avant l'incident et qui restent après ? (étape D3)
