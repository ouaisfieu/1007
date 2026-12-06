---
title: "Cyber : intrusions silencieuses, attaques bruyantes"
description: "De Belgacom aux téléphones d'eurodéputés, les opérations cyber qui ont touché Bruxelles viennent d'alliés comme d'adversaires. Les plus graves sont silencieuses et découvertes tard, souvent par d'autres ; les plus visibles sont les moins préjudiciables. Et l'attribution politique reste sélective."
theme: cyber
ordre: 5
reference: "1007/THEME/CYBER"
periode: "2011-2026"
confiance: moderee
maj: 2026-12-05
chapo: "Le cyber est le seul mode opératoire où l'on retrouve, dans le corpus de 1007, à la fois des alliés, des adversaires et des entreprises privées. C'est aussi celui où l'écart est le plus grand entre ce que le public perçoit et ce qui fait réellement mal."
enBref:
  - "Trois familles d'opérations : l'interception des infrastructures (Belgacom, câbles), l'intrusion dans les administrations et chez les élus (SPF Intérieur et Défense, APT31), les logiciels espions sur les téléphones (Pegasus, Parlement européen)."
  - "La détection vient souvent de l'extérieur : le FBI pour APT31, des fuites pour Belgacom, un consortium de presse pour Pegasus."
  - "La seule attribution politique belge connue, en 2022, vise des groupes chinois ; l'intrusion attribuée au GCHQ chez Belgacom n'a jamais été attribuée officiellement."
voirAussi:
  - ["Belgacom et l'« Operation Socialist »", "/dossiers/belgacom-2013/"]
  - ["Des parlementaires belges visés par APT31", "/dossiers/apt31-parlementaires-2024/"]
  - ["Évaluation : hors de l'État", "/analyses/hors-de-l-etat/"]
  - ["Fiche : SGRS", "/acteurs/sgrs/"]
---

## Ce que montrent les affaires

### Trois familles d'opérations

**Intercepter les tuyaux.** La Belgique est un nœud de télécommunications. Selon l'enquête de *The Intercept*, le GCHQ britannique a compromis par étapes en 2011 les réseaux les plus sensibles de Belgacom en piégeant les ordinateurs de trois ingénieurs ; un incident de messagerie apparu à l'été 2012 est d'abord pris pour une panne, et l'entreprise ne comprend qu'en juin 2013 qu'elle a été piratée {% src "intercept-2018-belgacom" %}. Les documents Snowden attribuent l'opération au GCHQ en septembre 2013 {% src "lalibre-2013-belgacom" %}. En 2015, un élu autrichien affirme que le BND a intercepté pour la NSA des câbles reliant la Belgique, ce qui reste une allégation ([dossier](/dossiers/bnd-2015/)) {% src "dh-2015-bnd" %}.

**S'introduire chez les décideurs.** Le 18 juillet 2022, le gouvernement belge attribue à des groupes chinois des intrusions visant le SPF Intérieur (APT27, APT30 et APT31) et la Défense (UNC2814, dit aussi Gallium ou Softcell), les juge contraires aux normes de comportement responsable des États et demande aux autorités chinoises d'agir {% src "be-2022-cyber-chine" %}. En 2021, APT31 avait aussi ciblé des parlementaires belges critiques de Pékin ; l'acte d'accusation américain de mars 2024 indique que le groupe a visé cette année-là tous les membres européens de l'Alliance interparlementaire sur la Chine {% src "doj-2024-apt31" %}. Les élus belges ne l'apprennent qu'en avril 2024 {% src "belga-2024-apt31" %}.

**Entrer dans les téléphones.** En juillet 2021, le numéro de Charles Michel, alors Premier ministre, figure sur une liste de cibles potentielles du logiciel Pegasus, probablement sélectionnées par le Maroc, qui dément ; la présence sur la liste ne prouve pas une infection {% src "bt-2021-pegasus" %}. En février 2024, le Parlement européen annonce que des logiciels espions ont été trouvés sur les téléphones de deux membres de sa sous-commission sécurité et défense ; l'auteur n'est pas identifié {% src "bt-2024-sede" %}. La commission d'enquête du Parlement sur les logiciels espions avait conclu en 2023 à des violations graves du droit européen en Hongrie et en Pologne, et proposé un laboratoire européen indépendant capable d'examiner les appareils {% src "pe-2023-pega" %}.

### Le bruit, en contrepoint

Les attaques les plus visibles sont d'une autre nature. Le réseau prorusse NoName057(16), démantelé en partie en juillet 2025, recrutait ses participants par messagerie ; environ 4 000 utilisateurs auraient téléchargé un logiciel leur permettant de prendre part à ses attaques par déni de service {% src "eurojust-2025-noname" %}. La VSSE juge ce type d'attaques contre des sites belges « plus gênantes que réellement préjudiciables » {% src "vsse-ir-2025", "p. 10-11" %}. Côté défense, le SGRS signale plus de 19 000 cyberincidents enregistrés en 2024, dont plus de 1 100 à haut risque {% src "sgrs-ra-2025", "p. 31" %}.

### La réponse

Depuis le 18 octobre 2024, la Belgique applique pleinement la directive européenne NIS2, la première des États membres selon le Centre pour la cybersécurité : le nombre de secteurs concernés passe de 7 à 18, et au moins 2 500 organisations doivent signaler leurs incidents significatifs au CCB {% src "ccb-2024-nis2" %}. L'Union demande en outre de protéger les infrastructures critiques par une cryptographie résistante aux ordinateurs quantiques au plus tard fin 2030 {% src "ce-2025-pqc" %}.

## Lecture transversale

{% jugement "presque-certain", "elevee", "J1" %}
Des administrations belges, des élus et des infrastructures établies en Belgique ont été visés par des opérations cyber attribuées à **plusieurs États**, adversaires comme alliés. Le jugement repose sur une attribution officielle belge (2022), un acte d'accusation américain (2024), et des documents Snowden que l'enquête de presse de 2018 recoupe avec des sources proches de l'enquête belge (Belgacom).
{% endjugement %}

{% jugement "tres-probable", "moderee", "J2" %}
La détection des opérations les plus graves vient **souvent de l'extérieur** de la cible et arrive **tard** : près de deux ans pour Belgacom, qui a d'abord cru à une panne ; trois ans entre le ciblage d'APT31 et l'information des élus, découvert par le FBI. Les intrusions efficaces sont conçues pour ne pas être vues.
{% endjugement %}

{% jugement "probable", "faible", "J3" %}
L'{% terme "attribution", "attribution politique" %} belge est sélective : exercée en 2022 contre des groupes chinois, elle n'a jamais été rendue publique pour l'intrusion attribuée au GCHQ, pourtant documentée et plus coûteuse pour sa victime, qui a remplacé des milliers d'ordinateurs {% src "intercept-2018-belgacom" %}. Le coût diplomatique pèse vraisemblablement autant que la solidité de la preuve.
{% endjugement %}

{% encadre "reflexion", "La perception inversée" %}
Ce qui fait la une (sites publics rendus inaccessibles quelques heures, revendications sur messagerie) est ce qui cause le moins de dommage. Ce qui en cause le plus (un opérateur compromis pendant deux ans, des élus surveillés sans le savoir) ne se voit que lorsqu'un tiers le révèle. Une opinion qui jugerait la menace cyber à son volume médiatique se tromperait deux fois : en surestimant le bruit, et en sous-estimant le silence. La même erreur guette l'analyste qui compte les incidents : 19 000 incidents enregistrés disent l'activité des défenseurs autant que celle des attaquants.
{% endencadre %}

## Hypothèse alternative

L'inégalité de traitement entre attributions (J3) peut aussi s'expliquer par la **nature de la preuve** : en 2022, les services belges disposaient de leurs propres constatations sur leurs propres réseaux, alors que l'attribution de Belgacom repose sur des documents fuités qu'un gouvernement peut difficilement invoquer officiellement. Cette lecture est compatible avec les faits publics ; elle n'explique pas l'absence de toute réaction officielle depuis 2018.

## Ce qui manque pour juger

- L'identité de l'auteur et la nature des logiciels trouvés sur les téléphones des eurodéputés en 2024.
- Une analyse établissant si le téléphone de l'ancien Premier ministre a effectivement été infecté.
- Les conclusions de l'enquête du parquet fédéral sur Belgacom, ouverte en 2013.
- Une statistique publique des incidents notifiés au CCB depuis l'entrée en vigueur de NIS2.

## Indicateurs à surveiller

- Une nouvelle attribution officielle belge, et l'État qu'elle vise.
- La création du laboratoire européen d'examen des appareils proposé par la commission PEGA.
- Les premiers bilans publics de NIS2 en Belgique.
- L'état d'avancement de la migration post-quantique des infrastructures critiques, à l'échéance de 2030.
