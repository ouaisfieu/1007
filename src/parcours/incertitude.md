---
title: "Dire l'incertitude"
description: "Exprimer une probabilité avec des mots calibrés, et la distinguer du niveau de confiance."
ordre: 4
reference: "MODULE 4/6"
duree: "25 min"
objectifs:
  - "Utiliser l'échelle de probabilité estimative en sept niveaux."
  - "Distinguer probabilité (est-ce vraisemblable ?) et confiance (sur quelle base ?)."
  - "Reconnaître une formulation inutilisable : « il n'est pas exclu que »."
---

## 1. Lire

Lisez la fiche **[Probabilités estimatives et niveaux de confiance](/methode/probabilites/)** (6 minutes).

## 2. Mesurer sa propre perception

Avant d'aller plus loin, faites l'exercice de **[calibration](/outils/#calibration)** : indiquez la probabilité que vous associez à sept expressions courantes. La plupart des gens ne tombent pas dans les fourchettes officielles, et surtout ne donnent pas les mêmes valeurs que leurs collègues. C'est exactement le constat de Sherman Kent en 1964 : des mots comme « probable » étaient compris de façon si différente que certaines estimations devenaient inutilisables {% src "kent-1964" %}.

## 3. Comprendre

L'échelle de ce site reprend les sept bandes de la directive américaine ICD 203 {% src "icd-203" %} :

<div class="echelle" aria-label="Échelle de probabilité estimative">
{% for cle, p in probaEchelle %}<div style="--i: {{ loop.index }}"><strong>{{ p.label }}</strong><br>{{ p.range }}</div>{% endfor %}
</div>

Chaque jugement porte aussi un **niveau de confiance** ({% terme "confiance" %}), qui dit tout autre chose : la solidité de la base.

| | Confiance élevée | Confiance faible |
|---|---|---|
| **Probable** | Plusieurs sources solides convergent vers une conclusion qui garde une part d'incertitude | Une seule source, cohérente : le jugement peut basculer demain |
| **Improbable** | On a de bonnes raisons de penser que non | On penche pour non, sans base solide |

## 4. Appliquer : lire deux jugements du site

Dans le **[dossier Justus Lipsius](/dossiers/justus-lipsius-2003/)**, le jugement J1 est « probable, confiance faible » : il repose sur une seule source publique de l'époque {% src "statewatch-2003-bugs" %}. Dans le **[dossier Belgacom](/dossiers/belgacom-2013/)**, le jugement J2 (la menace ne se limite pas aux États adversaires) est « presque certain, confiance élevée » : il s'appuie sur une enquête documentée et des documents publiés {% src "intercept-2018-belgacom" %} {% src "lalibre-2013-belgacom" %}.

{% encadre "reflexion", "Pourquoi s'engager ?" %}
« Il n'est pas exclu que » ne peut jamais être démenti, donc n'apprend rien au lecteur. « Probable (55-80 %) » peut se révéler faux : c'est ce qui le rend **utile** et **réfutable**.
{% endencadre %}

## 5. Vérifier

{% quiz "incertitude" %}

## À retenir

- Un mot de probabilité = **une fourchette chiffrée**, la même pour tous.
- **Probabilité** et **confiance** sont indépendantes ; un bon jugement donne les deux.
- Un jugement utile est un jugement **qui peut se révéler faux**.
