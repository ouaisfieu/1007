---
title: "Fédéralisme et morcellement des compétences"
description: "Facteur transversal : la sécurité, la justice et le renseignement sont fédéraux, mais les cultes, les universités, les médias, les ports et les règles d'intégrité de chaque assemblée relèvent d'autres niveaux. Chaque frontière de compétence est une couture que la menace n'a pas besoin de connaître pour en profiter."
ordre: 13
etiquette: "Facteur transversal"
maj: 2026-12-05
chapo: "Le fédéralisme n'est pas une vulnérabilité en soi : beaucoup de démocraties solides sont fédérales. Il agit comme un multiplicateur. Il multiplie les règles, les acteurs et les seuils, et donc les endroits où une protection existe d'un côté de la frontière linguistique et pas de l'autre."
enBref:
  - "Le filtrage des investissements étrangers repose sur un accord de coopération à neuf parties ; la reconnaissance des mosquées associe Régions et fédéral ; la sécurité du savoir relève des Communautés et des universités."
  - "La Belgique compte 176 zones de police locale aux politiques d'intégrité disparates ; les six zones bruxelloises fusionneront en 2028, contre l'avis des dix-neuf bourgmestres."
  - "La Stratégie nationale de sécurité 2026 associe les ministres-présidents des entités fédérées au Conseil national de sécurité élargi."
voirAussi:
  - ["Évaluation nationale de vulnérabilité", "/analyses/evaluation-nationale-vulnerabilite/"]
  - ["La matrice des vulnérabilités", "/vulnerabilites/#matrice"]
  - ["Le modèle belge au miroir", "/analyses/modele-belge-au-miroir/"]
---

## Une carte des compétences

Le tableau ci-dessous reprend, pour chaque domaine de la [matrice](/vulnerabilites/#matrice), les niveaux de pouvoir que 1007 a identifiés comme concernés dans les sources de chaque fiche. Il n'a pas valeur juridique : il montre la **dispersion**.

<div class="tableau-defilant">
<table class="matrice">
<thead><tr><th scope="col">Domaine</th><th scope="col">Niveaux de pouvoir concernés</th><th scope="col">Nombre</th></tr></thead>
<tbody>
{%- for d in vulnerabilites.domaines %}
<tr><th scope="row"><a href="{{ d.url }}">{{ d.titre }}</a></th><td class="matrice__competences">{{ d.competences | join(" · ") }}</td><td class="matrice__score">{{ d.competences.length }}</td></tr>
{%- endfor %}
</tbody>
</table>
</div>

## Ce que disent les sources

### Des accords à neuf, des coutures partout

- **Investissements étrangers** : l'accord de coopération du 30 novembre 2022 qui fonde le filtrage lie l'État fédéral, les trois Régions, les trois Communautés et deux commissions communautaires bruxelloises ; le Conseil d'État a dû rappeler que la place de ces dernières n'était pas clairement définie {% src "chambre-2023-accord-ide" %}. Le dispositif fonctionne pourtant comme un guichet unique, et a prononcé son premier refus en 2026 ([fiche ports et infrastructures](/vulnerabilites/ports-infrastructures/)).
- **Cultes** : la reconnaissance des communautés religieuses locales relève des Régions, la prise en charge des traitements des ministres du culte du fédéral {% src "cc-2025-124" %}, et l'avis de sécurité du ministre fédéral de la Justice, nourri par la VSSE, pèse sur la reconnaissance ([fiche diasporas et cultes](/vulnerabilites/diasporas-cultes/)) {% src "vrt-2020-grande-mosquee" %}.
- **Police** : les 176 zones de police locale appliquent des politiques d'intégrité disparates, et le code de déontologie de la police intégrée n'a pas progressé {% src "ce-rol-2026-be", "p. 9" %}. À Bruxelles, la loi votée le 13 mai 2026 fusionnera les six zones en une seule d'environ 6 500 policiers au 1er janvier 2028 ; les dix-neuf bourgmestres s'y opposent et leur association envisage un recours devant la Cour constitutionnelle {% src "bt-2026-police-bruxelles" %}.
- **Transparence** : la Commission européenne relève l'existence de trois régimes de publicité de l'administration et de deux organes de recours aux décisions non contraignantes, source d'insécurité juridique {% src "ce-rol-2026-be", "p. 14-15" %}.
- **Déontologie** : les compétences de la Commission fédérale de déontologie sont dispersées entre plusieurs organes {% src "ce-rol-2026-be", "p. 9-10" %}, et chaque assemblée fédérée a ses propres règles.
- **Recherche et médias** : la sécurité du savoir relève des Communautés et de l'autorégulation des universités ([fiche universités](/vulnerabilites/universites/)) ; les régulateurs des médias sont communautaires ([fiche médias](/vulnerabilites/medias/)).

### La réponse : coordonner au sommet

La Stratégie nationale de sécurité 2026 pose que l'autorité fédérale et les entités fédérées « participent pleinement » aux institutions et « coordonnent leurs mesures » {% src "sns-2026", "p. 11 et 22" %}. Elle prévoit un Conseil national de sécurité **élargi aux ministres-présidents** des Communautés et des Régions, appuyé par une cellule permanente à la Chancellerie {% src "sns-2026", "p. 25-26" %}.

## Lecture vulnérabilité

{% jugement "probable", "moderee", "J1" %}
Le fédéralisme belge **multiplie** les vulnérabilités sans en créer de nouvelles : il produit des standards inégaux (règles d'intégrité par assemblée, politiques d'intégrité par zone de police, sécurité du savoir par université), des seuils de coordination (accords de coopération, avis croisés) et des délais. Un acteur hostile n'a pas besoin de comprendre l'architecture institutionnelle belge pour en profiter : il lui suffit de chercher l'interlocuteur le moins protégé, qui sera souvent à l'échelon local ou régional.
{% endjugement %}

{% jugement "chances-egales", "faible", "J2" %}
Les exemples récents montrent que la coordination est **possible** lorsqu'elle est imposée de l'extérieur ou par une crise : le filtrage des investissements s'est construit dans le cadre d'un règlement européen, la fusion des zones bruxelloises d'une loi fédérale adoptée malgré l'opposition des communes, le Conseil national de sécurité élargi d'une stratégie révisée. Il est trop tôt pour dire si ce dernier fonctionnera comme un lieu de décision ou comme une instance d'information.
{% endjugement %}

{% encadre "reflexion", "Le revers de la médaille" %}
Le morcellement n'a pas que des inconvénients. Il fragmente aussi les **cibles** : capturer une assemblée ne donne pas accès aux autres, et une campagne de désinformation doit être déclinée en plusieurs langues pour des publics réduits ([fiche médias](/vulnerabilites/medias/)). Une évaluation honnête doit tenir les deux bouts : la Belgique est plus difficile à protéger uniformément, mais aussi plus difficile à influencer d'un seul coup.
{% endencadre %}

## Ce qui manque pour juger

- Les règles d'intégrité des parlements et gouvernements régionaux et communautaires n'ont pas été comparées systématiquement.
- Le fonctionnement réel du Conseil national de sécurité élargi n'est pas documenté publiquement.
- Le rôle des provinces et des intercommunales n'est pas traité.
