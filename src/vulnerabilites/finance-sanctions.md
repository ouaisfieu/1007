---
title: "Place financière, sanctions et blanchiment"
description: "Euroclear concentre en Belgique le risque juridique et politique des avoirs russes immobilisés ; le GAFI juge le dispositif anti-blanchiment conforme sur le papier mais sous-doté, avec des angles morts sur les cryptoactifs."
ordre: 8
domaine: finance-sanctions
maj: 2026-12-05
chapo: "La Belgique héberge des infrastructures de la finance mondiale sans commune mesure avec sa taille. Cela en fait un pays hôte au sens financier : les conflits des autres se règlent, en partie, sur son sol et à ses risques."
enBref:
  - "Environ 185 milliards d'euros d'avoirs de la banque centrale russe sont immobilisés chez Euroclear, à Bruxelles ; selon une étude de l'Institut Egmont, les risques juridiques et financiers de leur utilisation étaient « fortement concentrés en Belgique »."
  - "Le GAFI relève en 2025 un « manque persistant de ressources » contre le blanchiment et l'absence d'autorité chargée d'agréer et de superviser les prestataires de services sur cryptoactifs."
  - "La VSSE a créé un pool de renseignement financier pour suivre l'argent de l'ingérence, notamment en cryptomonnaies."
voirAussi:
  - ["Évaluation nationale de vulnérabilité", "/analyses/evaluation-nationale-vulnerabilite/"]
  - ["SWIFT et le Trésor américain (2006)", "/dossiers/swift-2006/"]
  - ["Moyens d'enquête et de sanction", "/vulnerabilites/justice/"]
  - ["Financement des partis et des campagnes", "/vulnerabilites/financement-politique/"]
---

## Ce que disent les sources

### Euroclear et les avoirs russes

Le dépositaire central Euroclear, établi à Bruxelles, détient l'essentiel des avoirs russes immobilisés depuis 2022 : environ **185 milliards d'euros** d'investissements de la banque centrale russe, sur quelque 290 milliards de fonds russes immobilisés au total {% src "egmont-2026-euroclear", "p. 4-5" %}. Une étude publiée par l'Institut Egmont en mai 2026 retrace le débat sur leur utilisation au profit de l'Ukraine. La Belgique, écrit son auteur, se trouve dans une position « exposée de manière unique », en tant qu'État hôte d'Euroclear et partie prenante de sa gouvernance {% src "egmont-2026-euroclear", "p. 4" %}.

Le gouvernement belge a rejeté le projet de « prêt de réparation » en invoquant des risques de violation du droit international, de contentieux massifs et d'atteinte à la réputation de la zone euro. La crainte principale était une demande russe en dommages et intérêts de plusieurs centaines de milliards d'euros, éventuellement fondée sur un traité bilatéral d'investissement de 1989 hérité de l'Union soviétique : si elle aboutissait, « la Belgique serait de fait en faillite » {% src "egmont-2026-euroclear", "p. 6" %}. En décembre 2025, le projet a été abandonné au profit d'un emprunt européen de 90 milliards d'euros pour 2026 et 2027 ; l'auteur conclut que les bénéfices politiques étaient partagés mais que les risques juridiques et financiers étaient « fortement concentrés en Belgique » {% src "egmont-2026-euroclear", "p. 10" %}.

### Le dispositif anti-blanchiment

L'évaluation mutuelle du GAFI publiée le 16 décembre 2025 juge le cadre belge largement conforme sur le plan technique, mais d'une efficacité à améliorer « significativement ». Elle relève un « manque persistant de ressources », des superviseurs qui sanctionnent rarement, une supervision non financière fragmentée, une détection faible des transferts de type hawala et des actifs virtuels, et l'absence d'autorité désignée pour agréer et superviser les prestataires de services sur actifs virtuels (recommandation 15, seule notée « non conforme »). Les négociants en diamants figurent parmi les secteurs dont la supervision doit être renforcée. La cellule de renseignement financier (CTIF) répond largement aux besoins opérationnels, mais ses outils informatiques sont insuffisants. La Belgique est placée en suivi renforcé {% src "gafi-2025-belgique" %}.

### Suivre l'argent de l'ingérence

Le Comité R note que les fonds destinés à l'ingérence peuvent transiter par des structures étrangères complexes ou des cryptomonnaies {% src "comiter-ingerence-fin", "p. 3-5" %}. La VSSE a constitué un pool de renseignement financier, reconnu en 2023, qui travaille avec le SPF Finances, la CTIF et la Banque nationale, et développe des méthodes propres aux cryptomonnaies {% src "comiter-ingerence-fin", "p. 12" %}.

## Lecture vulnérabilité

{% jugement "tres-probable", "moderee", "J1" %}
Euroclear fait de la Belgique le dépositaire d'un **risque géopolitique disproportionné** : les décisions se prennent à vingt-sept, mais le contentieux, la pression diplomatique et le risque financier se concentrent sur un seul État. C'est un levier de coercition potentiel pour la Russie, et une source de pression entre partenaires européens. Les sources consultées décrivent un risque juridique et financier ; elles ne documentent pas d'opération hostile visant directement Euroclear.
{% endjugement %}

{% jugement "probable", "moderee", "J2" %}
Les faiblesses relevées par le GAFI et par le Comité R **convergent** sur un point : les cryptoactifs. L'un constate qu'aucune autorité ne supervise leurs prestataires, l'autre qu'ils peuvent servir à financer une ingérence. Ce trou est commun au blanchiment criminel et à l'argent d'État ; le combler sert les deux objectifs.
{% endjugement %}

{% encadre "reflexion", "Pays hôte, au sens financier" %}
[SWIFT](/dossiers/swift-2006/) en 2006, Euroclear depuis 2022 : deux infrastructures établies en Belgique se sont retrouvées au centre de conflits qui n'étaient pas belges, l'un sur l'accès américain aux données financières, l'autre sur les avoirs russes. Le concept de {% terme "capitale-hote" %}, utilisé par 1007 pour les institutions de l'UE et de l'OTAN, vaut aussi pour la finance : la Belgique en assume les risques sans en maîtriser seule les décisions.
{% endencadre %}

## Ce qui manque pour juger

- Les mesures de sécurité propres à Euroclear et à SWIFT relèvent de ces entreprises et de leurs superviseurs, et ne sont pas publiques.
- L'application des sanctions européennes (contournement, secteur diamantaire anversois) n'a pas été analysée en détail.
- Le suivi des recommandations du GAFI ne sera public qu'au fil du processus de suivi renforcé.

## Pistes

Voir les recommandations **R5** (moyens de la répression) et **R7** (suivre l'argent autour des élus) de l'[évaluation](/analyses/evaluation-nationale-vulnerabilite/#recommandations).
