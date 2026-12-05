---
title: "Test de robustesse : les recommandations face aux quatre futurs"
description: "Les treize recommandations de l'évaluation nationale de vulnérabilité, et cinq pistes nouvelles tirées des scénarios, éprouvées contre les quatre futurs de Bruxelles en 2030 : lesquelles tiennent partout, lesquelles dépendent du futur."
reference: "1007/PROSP/2030-R"
ordre: 7
date: 2026-12-05
maj: 2026-12-05
chapo: "Une bonne décision n'est pas celle qui parie sur le bon futur, mais celle qui tient dans plusieurs. Ce test confronte chaque mesure aux quatre scénarios et sépare les mesures robustes de celles qui dépendent de l'avenir."
voirAussi:
  - ["Les quatre futurs", "/prospective/"]
  - ["Évaluation nationale de vulnérabilité : les recommandations", "/analyses/evaluation-nationale-vulnerabilite/#recommandations"]
  - ["Tableau de bord des indicateurs d'alerte", "/prospective/indicateurs/"]
---

## La méthode

Le test consiste à placer chaque mesure dans chacun des quatre futurs et à se demander : *dans ce monde-là, réduit-elle une vulnérabilité centrale, aide-t-elle sans être décisive, n'a-t-elle guère d'effet, ou risque-t-elle de se retourner contre son objectif ?* Une mesure qui reste utile dans les quatre futurs est **robuste** : on peut la lancer sans savoir lequel adviendra. Une mesure décisive dans un seul futur est une **option** : on la prépare, et on la déclenche si les [indicateurs](/prospective/indicateurs/) montrent que ce futur se dessine.

Les notes sont des jugements de la rédaction de 1007, argumentés par les scénarios. Elles se lisent ainsi :

{% for cle, n in prospective.notesRobustesse %}
- **{{ n.symbole }} {{ n.label }}** : {{ n.desc }}
{% endfor %}

## Les treize recommandations de l'évaluation nationale

{% set mesures = prospective.robustesse %}
{% include "prospective-robustesse.njk" %}

{% jugement "probable", "moderee", "RB1" %}
Les recommandations de l'évaluation nationale sont **presque toutes robustes** : douze sur treize restent au moins utiles dans les quatre futurs. C'est logique, car elles portent sur la prévention, la transparence et les moyens de la justice, qui réduisent la vulnérabilité quel que soit l'adversaire. La seule réserve concerne R11 : dans « Ville ouverte », la pression pousserait à revenir aux interdictions, que les juges ont déjà annulées lorsqu'elles n'étaient pas étayées.
{% endjugement %}

{% jugement "probable", "moderee", "RB2" %}
Ce que les scénarios changent, c'est l'**ordre des priorités**. Seule R5 (moyens de la chaîne répressive) est décisive dans les quatre futurs ; R6 (briefings de sécurité des mandataires) et R8 (agents exposés et intégrité portuaire) le sont dans trois. Le Comité R avait demandé en 2024 que ces briefings soient mis en place dans les six mois {% src "comiter-ingerence-fin", "p. 18" %}.
{% endjugement %}

## Cinq pistes que les scénarios font apparaître

L'évaluation nationale portait sur les vulnérabilités d'aujourd'hui. Les scénarios en révèlent d'autres, propres aux futurs envisagés. Ces pistes sont des propositions de 1007, sans mandat ni information privilégiée.

{% set mesures = prospective.pistes %}
{% include "prospective-robustesse.njk" %}

- **P1** répond à un risque que la Belgique ne peut pas mesurer seule : sa dépendance au renseignement américain. C'est une **option** : décisive si le parapluie se fissure, presque inutile sinon. Elle se prépare, elle ne se déclenche pas.
- **P2** a une échéance concrète : les élections fédérales, régionales et européennes de 2029, puis les communales et provinciales de 2030 {% src "cdr-2026-calendrier" %}. Avant les élections de 2024, le Conseil national de sécurité avait mis en garde contre des ingérences {% src "vrt-2024-cns-elections" %}, mais le dispositif et son bilan ne sont pas publics, à notre connaissance.
- **P3** suit une échéance européenne : engager la transition fin 2026, protéger les infrastructures critiques au plus tard fin 2030 {% src "ce-2025-pqc" %}.
- **P4** découle du réarmement : l'objectif de 5 % du PIB pour la défense et la sécurité {% src "nato-2025-lahaye" %} multiplie les marchés, les fournisseurs et les passages entre administration et industrie, dans un domaine déjà jugé vulnérable ([marchés publics](/vulnerabilites/marches-publics/)).
- **P5** s'appuie sur la fusion des zones de police bruxelloises au 1er janvier 2028 {% src "bt-2026-police-bruxelles" %}, qui crée un interlocuteur unique pour les institutions internationales.

{% encadre "info", "Par où commencer" %}
Au {{ prospective.dateReference | dateFr }}, les indicateurs placent Bruxelles entre « Le bastion » et « L'Europe seule ». Dans ces deux futurs, les mesures décisives communes sont **R5** (moyens de la justice), **R8** (agents exposés et ports), **R9** (sécurité du savoir), **P3** (migration post-quantique) et **P4** (intégrité de l'effort de défense). Avec **R6** et **P2**, qui protègent les élus et les scrutins de 2029 et 2030 et deviennent décisives si l'Union se divise, elles forment un socle qui ne dépend pas du futur qui se réalisera.
{% endencadre %}
