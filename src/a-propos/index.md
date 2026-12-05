---
title: "Charte éditoriale"
layout: layouts/fiche.njk
type: charte
surtitre: "À propos"
description: "Ce qu'est 1007, ce qu'il n'est pas, et les règles qu'il s'impose : sources, statuts, probabilités, confiance, éthique."
chapo: "1007 (le code postal de Bruxelles-Ville et un clin d'œil à un célèbre agent) est un projet pédagogique indépendant. Il traite le renseignement comme un objet d'étude, en s'imposant les standards de rigueur qu'il décrit."
maj: 2026-12-05
---

## Ce que 1007 est, et n'est pas

- **Est** : un site de vulgarisation et d'analyse fondé **exclusivement sur des sources ouvertes publiées**, chacune citée et liée.
- **N'est pas** : un service de renseignement, une source d'informations confidentielles, ni un outil d'enquête sur des personnes privées. Aucune information non publique n'y est publiée, aucune adresse privée, aucune spéculation nominative.

## Règle n° 1 : pas de fait sans source

Chaque fait est relié à une ou plusieurs sources via un appel de note cliquable ; la liste complète figure sur la page [Sources](/sources/). Une source non vérifiable n'est pas utilisée. Le code du site **refuse de se construire** si une source citée n'existe pas dans la bibliographie.

<h2 id="fiabilite">Fiabilité des sources</h2>

Chaque source porte une lettre, adaptée du [code de l'Amirauté](/methode/sources/) :

| Code | Signification |
|---|---|
| **A** | Document officiel primaire (loi, jugement, rapport public d'un service ou d'un organe de contrôle) |
| **B** | Média ou agence reconnus, enquête documentée, ONG spécialisée reconnue |
| **C** | Source secondaire, encyclopédie collaborative, ONG engagée |
| **D** | Partie intéressée : utile pour sa position, insuffisante seule |

<h2 id="statuts">Statut des faits</h2>

Chaque dossier et chaque entrée de la chronologie porte un statut :

{% for cle, s in site.statuts %}
- <span class="badge badge--statut-{{ cle }}">{{ s.label }}</span> : {{ s.desc }}
{% endfor %}

<h2 id="confiance">Jugements, probabilités et confiance</h2>

Les passages d'analyse sont **séparés** des faits et présentés dans des encadrés « jugement », qui portent :

- une **probabilité estimative** sur l'échelle en sept niveaux de l'ICD 203 {% src "icd-203" %} ;
- un **niveau de confiance** (élevée, modérée, faible) qui qualifie la solidité de la base du jugement.

Voir la [fiche méthode](/methode/probabilites/). Ces jugements sont ceux de la rédaction de 1007 : ils sont argumentés, réfutables, et peuvent être contestés.

## Éthique

- **Présomption d'innocence** : toute personne visée par une procédure non jugée est présentée comme telle, avec sa position lorsqu'elle est connue.
- **Pas de personnes privées** : seules sont nommées des personnes publiques ou des personnes dont le nom a été largement rendu public dans le cadre d'une procédure ou d'une enquête de presse reconnue.
- **Défensif, pas offensif** : les modes opératoires sont décrits pour aider à les **reconnaître**, jamais pour les reproduire.
- **Fiction signalée** : les cas d'exercice sont fictifs et explicitement marqués comme tels.
- **Projections signalées** : les scénarios de la rubrique [Prospective](/prospective/) décrivent des futurs possibles, pas des prévisions. Leurs récits sont encadrés comme des fictions, ne prêtent aucun acte à une personne réelle, et les pages portent un marquage « projection ».
- **Corrections** : toute erreur signalée est corrigée, et la date de mise à jour est indiquée sur chaque fiche.

## Contribuer

Le code et le contenu sont sur [GitHub](https://github.com/ouaisfieu/1007). Les propositions de correction, de nouvelles sources ou de nouveaux dossiers sont bienvenues, dans le respect de cette charte. Le fichier `CONTRIBUTING.md` du dépôt explique comment ajouter une fiche.
