---
title: "Probabilités estimatives et niveaux de confiance"
description: "Dire « probable » ne suffit pas : comment les analystes expriment l'incertitude, et pourquoi ils distinguent probabilité et confiance."
ordre: 3
maj: 2026-12-05
---

## Le problème

En 1964, Sherman Kent, figure fondatrice de l'analyse à la CIA, constate que des mots comme « probable » ou « possible » sont compris de façon très différente selon les lecteurs, au point de rendre certaines estimations inutilisables {% src "kent-1964" %}. Sa solution : associer chaque terme à une **fourchette chiffrée**.

## L'échelle utilisée sur ce site

Nous reprenons les sept bandes de la directive américaine ICD 203 sur les standards analytiques {% src "icd-203" %} :

<div class="echelle" aria-label="Échelle de probabilité estimative">
{% for cle, p in probaEchelle %}<div style="--i: {{ loop.index }}"><strong>{{ p.label }}</strong><br>{{ p.range }}</div>{% endfor %}
</div>

Testez votre propre perception des mots avec l'[outil de calibration](/outils/#calibration).

## Probabilité ≠ confiance

Un jugement de ce site porte **deux** indications :

- la **probabilité** : quelle est la vraisemblance de ce que j'affirme ?
- la **confiance** : sur quelle base solide repose ce jugement ? Qualité et nombre des sources, cohérence, part de raisonnement.

{% jugement "probable", "faible", "Exemple" %}
On peut juger qu'un événement est **probable** tout en ayant une **confiance faible**, parce qu'on ne dispose que d'une seule source, même cohérente. Le lecteur sait alors que ce jugement peut basculer à la prochaine information.
{% endjugement %}

| Confiance | Signification sur ce site |
|---|---|
| **Élevée** | Plusieurs sources indépendantes et de qualité (A/B) convergent ; peu d'hypothèses alternatives crédibles |
| **Modérée** | Sources crédibles mais limitées ou non entièrement recoupées ; part d'interprétation significative |
| **Faible** | Source unique, fragmentaire ou contestée ; jugement largement fondé sur un raisonnement |

{% encadre "reflexion", "Pourquoi s'imposer cette discipline ?" %}
Parce qu'elle rend l'analyse **réfutable** : un jugement « très probable » qui se révèle faux engage son auteur, alors qu'un « il n'est pas exclu que » ne l'engage jamais. Elle protège aussi le lecteur contre la confusion entre ce que l'on sait et ce que l'on pense.
{% endencadre %}
