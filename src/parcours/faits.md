---
title: "Faits, allégations et présomption d'innocence"
description: "Qualifier le statut d'un fait, distinguer attribution technique, attribution par la presse et décision de justice."
ordre: 3
reference: "MODULE 3/6"
duree: "25 min"
objectifs:
  - "Attribuer à un fait l'un des huit statuts utilisés sur ce site."
  - "Expliquer pourquoi l'absence de jugement ne signifie ni culpabilité ni innocence."
  - "Présenter une personne mise en cause de façon juste : procédure, position, statut."
---

## 1. Lire

Lisez dans la charte la section **[Statut des faits](/a-propos/#statuts)** et la section **[Éthique](/a-propos/)**.

## 2. Comprendre

Un analyste ne se contente pas de dire *ce qui s'est passé* : il dit **sur quelle base** on peut l'affirmer. Sur ce site, chaque dossier et chaque événement de la [chronologie](/chronologie/) porte un statut :

{% for cle, s in site.statuts %}
- <span class="badge badge--statut-{{ cle }}">{{ s.label }}</span> : {{ s.desc }}
{% endfor %}

Ces catégories ne sont pas des degrés de gravité. Une affaire peut être **certaine sans jugement** (une opération documentée par des pièces, jamais poursuivie) ou **jugée sans être éclaircie** (une condamnation qui ne dit pas tout du réseau).

## 3. Appliquer : trois affaires, trois statuts

**Belgacom (2011-2013).** Le piratage de l'opérateur est techniquement établi, l'opération est attribuée au GCHQ britannique par des documents publiés dans la presse, mais les sources citées n'attendent ni sanction ni poursuite {% src "intercept-2018-belgacom" %}. Statut : <span class="badge badge--statut-attribue-presse">Attribution par la presse</span>. [Dossier](/dossiers/belgacom-2013/)

**Les enquêtes « chinoises » de 2020.** Un ancien diplomate européen voit la procédure le visant classée par le parquet fédéral allemand {% src "ansa-2020-sabathil" %} ; une autre personne mise en cause qualifie les allégations de « sans fondement » {% src "bt-2020-cameron" %}. Statut : <span class="badge badge--statut-classe">Classé / sans suite</span>. [Dossier](/dossiers/affaires-chinoises-2020/)

**Le Qatargate (2022-).** Des inculpations, une enquête toujours ouverte, une défense qui conteste les méthodes de l'enquête {% src "euronews-2025-kaili" %}. Statut : <span class="badge badge--statut-instruction">Enquête judiciaire en cours</span>. [Dossier](/dossiers/qatargate-2022/)

{% encadre "reflexion", "Le biais de disponibilité" %}
Les perquisitions font la une ; les classements sans suite, rarement. Un lecteur qui ne retient que les premières surestime la proportion de soupçons fondés. Nommer les personnes **et** l'issue de leur procédure est une exigence éthique autant qu'analytique. Voir la [note sur les angles morts](/analyses/angles-morts/).
{% endencadre %}

## 4. Vérifier

{% quiz "faits" %}

## À retenir

- Toujours dire **sur quelle base** un fait est affirmé : décision de justice, document officiel, enquête de presse, allégation.
- Une procédure non jugée = **présomption d'innocence**, avec la position de la personne si elle est connue.
- L'absence de poursuite ne prouve ni l'innocence ni la culpabilité : elle dit seulement qu'il n'y a pas eu de jugement.
