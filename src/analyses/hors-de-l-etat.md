---
title: "Hors de l'État : le renseignement non étatique vu de Bruxelles"
description: "Évaluation : journalistes et OSINT, renseignement privé et logiciels espions, lobbys, proxys et acteurs cyber, ONG. Ce qu'ils révèlent, ce qu'ils exposent, et ce qu'ils font à un modèle belge conçu pour surveiller des États."
reference: "1007/EVAL/2026-03"
date: 2026-12-05
confiance: moderee
maj: 2026-12-05
chapo: "Question posée : que devient un modèle de renseignement pensé pour des services d'État quand une part croissante de la collecte, de l'attribution et de l'influence se fait hors de l'État ? Évaluation fondée sur des sources ouvertes et sur le corpus des dossiers de ce site, arrêtée au 5 décembre 2026."
voirAussi:
  - ["Évaluation : le modèle belge au miroir", "/analyses/modele-belge-au-miroir/"]
  - ["Note : de l'espion à l'intermédiaire", "/analyses/du-diplomate-a-l-intermediaire/"]
  - ["Note : angles morts des sources ouvertes", "/analyses/angles-morts/"]
  - ["Comparer : la rubrique", "/comparer/"]
  - ["Vulnérabilité : médias et désinformation", "/vulnerabilites/medias/"]
  - ["Évaluation nationale de vulnérabilité", "/analyses/evaluation-nationale-vulnerabilite/"]
---

## Jugements clés

{% jugement "tres-probable", "moderee", "JC1" %}
La connaissance publique de l'espionnage à Bruxelles dépend largement d'**acteurs non étatiques**. Dans le corpus de ce site, journalistes, lanceurs d'alerte et élus sont les premiers à rendre publique entre une affaire sur trois et une sur deux, et **toutes** les affaires attribuées à des États alliés ou membres de l'UE (Belgacom, câbles du BND, SWIFT, réseau hongrois).
{% endjugement %}

{% jugement "tres-probable", "moderee", "JC2" %}
L'État belge rend public **ce qu'il sanctionne** : les affaires qu'il révèle en premier correspondent toutes à une mesure coercitive (expulsion, arrestation, poursuite) visant des États non alliés, ou soupçonnés comme tels par la presse. C'est une conséquence logique de sa fonction, mais elle laisse au non-étatique le monopole de fait de la révélation des opérations alliées.
{% endjugement %}

{% jugement "tres-probable", "moderee", "JC3" %}
Aucune des cinq familles d'acteurs non étatiques n'est un **camp**. Chacune est à la fois ressource et vecteur pour le renseignement d'État : le journalisme révèle, mais la couverture de journaliste sert aux officiers ; des ONG détectent des opérations d'influence, d'autres sont ressuscitées pour leur servir de façade ; le lobbying informe les décideurs et peut glisser vers la corruption. La bonne question reste celle de ce site : **pour le compte de qui** ?
{% endjugement %}

{% jugement "probable", "moderee", "JC4" %}
Dans les opérations d'information, le **cycle d'attribution s'est inversé** : des acteurs non étatiques découvrent et nomment, les États confirment et sanctionnent ensuite. L'opération « Doppelganger » en est l'exemple le mieux documenté : une ONG bruxelloise l'expose en septembre 2022, les sanctions européennes tombent en juillet 2023.
{% endjugement %}

{% jugement "probable", "faible", "JC5" %}
Le modèle belge est **peu outillé face au renseignement privé** : la loi de 1991 encadre une profession, celle de détective, et protège les opinions des personnes visées, mais nous n'avons trouvé en sources ouvertes aucun dispositif belge propre aux sociétés étrangères d'intelligence ni aux logiciels espions qui ciblent des responsables à Bruxelles.
{% endjugement %}

{% jugement "tres-probable", "moderee", "JC6" %}
La charge de **pays hôte** s'étend au-delà des services étrangers : Bruxelles concentre aussi les cibles des logiciels espions commerciaux, des opérations d'influence par ONG et médias fictifs, et des campagnes de proxys numériques. Les institutions européennes, sans contre-espionnage propre, y répondent par leurs services informatiques.
{% endjugement %}

## 1. Qui rend public ? Ce que dit notre propre corpus

La [note sur les modes opératoires](/analyses/du-diplomate-a-l-intermediaire/) classait les affaires selon leur mode de **détection**. Nous posons ici une question voisine mais distincte : **quel acteur a, le premier, rendu l'affaire publique ?** Le codage est une construction de ce site, discutable, appliquée aux dix-huit dossiers.

<div class="tableau-defilant">

| Dossier | Statut | Premier acteur à rendre l'affaire publique | Catégorie |
|---|---|---|---|
| [Justus Lipsius (2003)](/dossiers/justus-lipsius-2003/) | Non attribué | Conseil de l'UE, après une inspection de sécurité {% src "statewatch-2003-bugs" %} | Institution visée |
| [SWIFT (2006)](/dossiers/swift-2006/) | Établi | Presse américaine {% src "pi-swift" %} | **Non étatique** |
| [Belgacom (2013)](/dossiers/belgacom-2013/) | Attribution par la presse | Documents d'Edward Snowden publiés par *Der Spiegel*, après la plainte de l'entreprise {% src "lalibre-2013-belgacom" %} | **Non étatique** |
| [BND (2015)](/dossiers/bnd-2015/) | Allégation | Un élu autrichien, en conférence de presse au Parlement européen {% src "dh-2015-bnd" %} | **Non étatique** (élu) |
| [Assadi (2018)](/dossiers/assadi-2018-2023/) | Jugé | Autorités belges, françaises et allemandes {% src "aljazeera-2021-assadi" %} | État belge et partenaires |
| [Chine (2020)](/dossiers/affaires-chinoises-2020/) | Classé | Perquisitions de la justice allemande ; enquête belgo-britannique révélée par *De Standaard* {% src "euobs-2020-sabathil" %} {% src "bt-2020-cameron" %} | Mixte |
| [Expulsions (2022)](/dossiers/expulsions-russes-2022/) | Établi | Gouvernement belge {% src "belga-2022-expulsions" %} | État belge |
| [Qatargate (2022)](/dossiers/qatargate-2022/) | Enquête en cours | Justice belge, après plus d'un an de travail de la VSSE {% src "reuters-2022-qatar" %} | État belge |
| [Creyelman (2023)](/dossiers/creyelman-2023/) | Attribution par la presse | *Financial Times*, *Le Monde*, *Der Spiegel*, sur la foi d'une « source de sécurité occidentale » {% src "rtbf-2023-creyelman" %} | **Non étatique** (alimenté par un service) |
| [Voice of Europe (2024)](/dossiers/voice-of-europe-2024/) | Enquête en cours | Autorités tchèques {% src "euronews-2024-03-voe" %} | État étranger |
| [APT31 (2024)](/dossiers/apt31-parlementaires-2024/) | Attribution par la presse | Justice américaine (acte d'accusation de mars 2024) {% src "doj-2024-apt31" %} | État étranger |
| [Huawei (2025)](/dossiers/huawei-2025/) | Enquête en cours | Justice belge et, le même jour, *Le Soir*, *Knack*, Follow the Money et Reporters United {% src "eunews-2025-huawei" %} | Mixte |
| [Huy (2025)](/dossiers/huy-2025/) | Allégation | Consortium ICIJ « China Targets » {% src "lavenir-2025-huy" %} | **Non étatique** |
| [Hongrie (2025)](/dossiers/hongrie-2025/) | Attribution par la presse | Consortium Direkt36, *Der Spiegel*, *De Tijd* {% src "direkt36-2025-hongrie" %} | **Non étatique** |
| [Ambassade russe (2025)](/dossiers/ambassade-russe-2025/) | Attribution par la presse | Consortium EUobserver, *De Morgen*, *Humo*, *Le Monde*, RFE/RL {% src "bt-2025-russes" %} | **Non étatique** (confirmé par des sources de services) |
| [Drones (2025)](/dossiers/drones-2025/) | Non attribué | Signalements multiples, puis services {% src "vsse-ir-2025", "p. 9" %} | Autre |
| [SHAPE (2026)](/dossiers/shape-2026/) | Enquête en cours | Parquet fédéral {% src "lalibre-2026-shape" %} | État belge |
| [BelGaN (2026)](/dossiers/belgan-2026/) | Enquête en cours | Parquet fédéral {% src "euronews-2026-belgan" %} | État belge |

</div>

**Décompte** : 7 affaires sur 18 rendues publiques d'abord par des acteurs non étatiques (9 en comptant les cas mixtes), 5 par l'État belge (6 avec Huawei), 2 par des États étrangers, 1 par l'institution visée, 1 sans révélateur unique.

Trois observations s'en dégagent :

1. **Les alliés ne sont révélés que hors de l'État.** Les quatre affaires attribuées à des États alliés ou membres de l'UE (Royaume-Uni pour Belgacom, Allemagne et États-Unis pour les câbles, États-Unis pour SWIFT, Hongrie à la Commission) ont toutes été rendues publiques par la presse, un lanceur d'alerte ou un élu. Aucune par l'État belge.
2. **L'État belge révèle quand il agit.** Ses cinq révélations correspondent à une expulsion, une arrestation ou une poursuite, et visent des acteurs non alliés (Iran, Russie, et des États soupçonnés par la presse dans les autres cas).
3. **La frontière est poreuse.** Deux révélations « non étatiques » reposent explicitement sur des sources de services (Creyelman, ambassade russe), et la presse a publié l'affaire Huawei le jour même des perquisitions. Les services utilisent aussi les journalistes pour rendre publiques des informations qu'ils ne peuvent pas assumer eux-mêmes : c'est le filtre de la « fuite orientée » décrit dans la [note sur les angles morts](/analyses/angles-morts/).

## 2. Cinq familles, deux visages

| Famille | Visage « ressource » | Visage « menace » | À Bruxelles | Encadrement belge identifié |
|---|---|---|---|---|
| [OSINT et journalisme](#osint) | Révélation, attribution, contrôle des États | Fuites orientées ; fausse bannière journalistique | Hongrie, Huy, ambassade russe ; agents chinois se présentant comme journalistes (2020) | Liberté de la presse ; journalistes exclus de la loi sur les détectives |
| [Renseignement privé](#prive) | Recherche de menaces, criblage, expertise technique | Logiciels espions vendus à des États | Pegasus (2021), logiciels espions au Parlement européen (2024) | Loi de 1991 sur les détectives ; rien de spécifique identifié sur les logiciels espions |
| [Lobbys](#lobbys) | Information et expertise pour les décideurs | Zone grise entre lobbying, ingérence et corruption | Plus de 12 000 inscrits au registre de l'UE ; Huawei | Registre de l'UE ; pas de registre belge de l'influence étrangère identifié |
| [Proxys et cyber](#proxys) | Chercheurs et plateformes qui détectent | Exécutants à la tâche, hacktivistes, sociétés écrans | APT31, attaques par déni de service, agents « jetables » | Incrimination de l'ingérence (2024) ; coopération judiciaire européenne |
| [ONG et think tanks](#ong) | Détection d'opérations d'influence, veille sur les libertés | Façades ressuscitées, couvertures | Indian Chronicles, Doppelganger | Pas de règle spécifique identifiée |

<h3 id="osint">OSINT et journalisme d'investigation</h3>

Le cas fondateur de l'OSINT d'investigation est l'identification, en septembre 2018, de l'un des suspects de l'empoisonnement de Salisbury comme colonel du GRU par Bellingcat et The Insider. La méthode mêle sources ouvertes (annuaires d'anciens élèves, galeries photo) et **bases de données russes fuitées**, ainsi que des extraits de dossiers de passeport fournis par des sources {% src "bellingcat-2018-chepiga" %}. L'« open source » n'est donc pas toujours ouvert au sens strict : c'est un point à garder en tête quand on lit une attribution non étatique.

À Bruxelles, le journalisme d'investigation transfrontalier est devenu le principal révélateur des opérations alliées et intra-européennes (voir le tableau ci-dessus). Le même métier sert aussi de couverture : l'enquête belgo-britannique de 2020 visait des informations transmises à deux agents chinois **se présentant comme journalistes** {% src "bt-2020-cameron" %}.

<h3 id="prive">Renseignement privé, intelligence économique et logiciels espions</h3>

Le renseignement privé recouvre des métiers très différents, du détective à la société de cybersécurité. La Belgique encadre le premier par une loi du 19 juillet 1991 : autorisation préalable du ministre de l'Intérieur, interdiction de collecter des informations sur les convictions politiques, religieuses, philosophiques ou syndicales, la santé ou l'origine des personnes, et confidentialité au profit du seul client ; les journalistes en sont exclus lorsqu'ils exercent leur profession {% src "loi-detectives-1991" %}.

Cette loi protège bien les citoyens contre un enquêteur privé trop curieux. Elle n'a pas été pensée pour le marché qui inquiète aujourd'hui : celui des **logiciels espions** vendus à des États. En juillet 2021, le consortium Pegasus Project, auquel participaient *Le Soir* et *Knack*, révèle que le numéro de Charles Michel, alors Premier ministre belge, figurait sur une liste de cibles potentielles, probablement sélectionnées par le Maroc, qui dément ; la présence sur la liste ne prouve pas une infection {% src "bt-2021-pegasus" %}. En février 2024, le Parlement européen annonce que des logiciels espions ont été trouvés sur les téléphones de deux membres de sa sous-commission sécurité et défense ; l'auteur n'est pas identifié, et l'institution invite les membres à confier leurs appareils à ses services informatiques {% src "bt-2024-sede" %}.

La commission d'enquête du Parlement européen sur les logiciels espions (PEGA) a conclu en 2023 à des violations graves du droit européen en Hongrie et en Pologne, décrit Chypre comme une plaque tournante de l'exportation, et proposé notamment un laboratoire technologique européen indépendant capable d'examiner les appareils {% src "pe-2023-pega" %}.

<h3 id="lobbys">Lobbys et représentants d'intérêts</h3>

Plus de 12 000 représentants d'intérêts sont inscrits au registre de transparence de l'UE, devenu de fait obligatoire en 2021 pour rencontrer les décideurs des institutions {% src "registre-transparence" %}. Le lobbying est une activité légitime de collecte et de transmission d'information politique, ce qui en fait un **rôle de couverture idéal** ([note sur la surface d'attaque](/analyses/surface-d-attaque/)). La VSSE elle-même décrit l'activité de lobbying de Huawei comme située dans « une zone grise entre lobbying, ingérence et corruption » {% src "vsse-ir-2025", "p. 12-13" %}, et précise que les officiers chinois peuvent utiliser comme couverture des groupes de réflexion réels, des sociétés ou des universités {% src "vsse-ir-2025", "p. 15" %}.

La réponse européenne passe par la transparence : la directive sur la représentation d'intérêts pour le compte de pays tiers, dont les États membres ont adopté leur position le 2 décembre 2026, prévoit des registres nationaux interconnectés et la publication des informations clés {% src "bt-2026-directive" %}. Voir la comparaison des registres américain, britannique et français dans l'[évaluation comparative](/analyses/modele-belge-au-miroir/).

<h3 id="proxys">Proxys et acteurs cyber</h3>

Les États délèguent de plus en plus l'exécution. La VSSE a décrit le recrutement par la Russie d'agents « freelance » via Telegram, payés en cryptomonnaies {% src "vsse-ir-2024", "p. 8-9" %}, puis l'apparition en 2025 d'agents « jetables » aux missions encore de faible portée, et des attaques par déni de service contre des sites belges jugées « plus gênantes que réellement préjudiciables » {% src "vsse-ir-2025", "p. 10-11" %}.

Deux formes de délégation se distinguent :

- **la sous-traitance technique** : selon l'acte d'accusation américain de 2024, le groupe APT31 relevait d'un programme de cyberespionnage du ministère chinois de la Sécurité d'État, et a visé en 2021 tous les membres européens de l'Alliance interparlementaire sur la Chine {% src "doj-2024-apt31" %}, dont des élus belges ([dossier](/dossiers/apt31-parlementaires-2024/)) ;
- **la mobilisation de masse** : le réseau prorusse NoName057(16), démantelé en partie en juillet 2025 par une opération coordonnée par Eurojust et Europol, recrutait ses soutiens par messagerie ; environ 4 000 utilisateurs auraient téléchargé un logiciel leur permettant de participer aux attaques, et plus de 100 serveurs ont été neutralisés {% src "eurojust-2025-noname" %}.

{% encadre "reflexion", "Le proxy, cauchemar de l'attribution" %}
Le proxy offre au commanditaire un « déni plausible », selon l'expression employée à propos des intermédiaires dans l'[évaluation de fond](/analyses/nid-d-espions/) {% src "vsse-ir-2024", "p. 8-9" %}. Il déplace aussi la réponse : quand l'exécutant est un particulier recruté en ligne, c'est la police et la justice, plus que le renseignement, qui interviennent. L'incrimination belge de l'ingérence en 2024 et le projet autrichien de 2026 sur le recrutement « à la tâche » ([fiche Autriche](/comparer/autriche/)) répondent à cette mutation.
{% endencadre %}

<h3 id="ong">ONG et think tanks</h3>

Bruxelles accueille une ONG devenue un acteur central de la détection des opérations d'influence : **EU DisinfoLab**. En décembre 2020, son enquête « Indian Chronicles » décrit une opération de quinze ans au service d'intérêts indiens, visant l'UE à Bruxelles et l'ONU à Genève : au moins dix ONG disparues accréditées à l'ONU ressuscitées, des centaines de faux médias, l'usurpation du nom de personnalités, dont un ancien président du Parlement européen, et onze eurodéputés auteurs ou signataires de tribunes dans un média fictif ; le rapport publie le droit de réponse des organisations mises en cause {% src "disinfolab-2020-indian" %}.

En septembre 2022, la même ONG expose « Doppelganger », une opération russe de clonage de sites de grands médias européens. La suite illustre l'inversion du cycle d'attribution (JC4) : attribution à deux sociétés russes par Meta en décembre 2022, confirmation par l'agence française VIGINUM en juin 2023, **sanctions de l'UE** en juillet 2023, puis du Trésor américain en mars 2024 {% src "disinfolab-doppelganger" %}.

Le visage inverse existe aussi : les ONG ressuscitées d'Indian Chronicles en sont un exemple, et les think tanks réels peuvent servir de couverture {% src "vsse-ir-2025", "p. 15" %}. Les ONG de veille, enfin, sont aussi des sources de ce site (Statewatch, Privacy International).

## 3. Ce que le non-étatique fait au modèle belge

{% jugement "probable", "moderee", "J7" %}
Le modèle belge de 1998 répartit les rôles entre des **services qui savent** et des **autorités qui décident**. Le non-étatique introduit un troisième rôle, celui de **ceux qui rendent public**, qui ne figure dans aucune loi. Ce rôle est indispensable à la démocratie (il est souvent le seul à exposer les opérations alliées), mais il est aussi exploité par les services, qui y font passer ce qu'ils ne peuvent pas assumer, et par les adversaires, qui en imitent les formes (faux médias, fausses ONG).
{% endjugement %}

Trois conséquences pratiques en découlent pour un service de pays hôte :

- **la sensibilisation devient une mission centrale** : les institutions et les élus sont visés par des acteurs que le contre-espionnage classique ne voit pas venir (logiciels espions, proxys, faux médias), comme le Comité R le recommandait déjà pour les élus face à l'ingérence {% src "comiter-ingerence-fin" %} ;
- **la coopération avec le non-étatique devient un sujet** : la VSSE dit coopérer « étroitement avec de nombreuses organisations tant publiques que privées » {% src "vsse-ir-2025", "p. 18" %} ; les modalités de cette coopération ne sont pas publiques ;
- **la loyauté du révélateur ne se présume pas** : une enquête de presse peut être alimentée par un service ([Creyelman](/dossiers/creyelman-2023/)), une ONG peut être une façade ; la cotation des sources reste la règle ([méthode](/methode/sources/)).

## 4. Et 1007 ?

{% encadre "reflexion", "Autocritique : ce site est lui-même un acteur non étatique" %}
- **Dépendance** : près de la moitié de nos dossiers ont été rendus publics d'abord par la presse. Notre image de Bruxelles hérite donc des choix éditoriaux des rédactions et des fuites qu'elles reçoivent.
- **Méthodes héritées** : nous ne citons que des sources publiées, mais certaines s'appuient sur des données fuitées (comme l'enquête Bellingcat de 2018) ou sur des sources de services anonymes. Nous héritons de leurs choix éthiques sans les avoir faits.
- **Effet de miroir** : en décrivant les modes opératoires, nous pourrions aider ceux qui les emploient. La [charte](/a-propos/) nous oblige à rester défensifs : reconnaître, pas reproduire.
- **Effet d'autorité** : un site qui « cote » et « évalue » imite les formes d'un service. Il doit rester réfutable, et c'est pourquoi chaque jugement porte sa probabilité et sa confiance.
{% endencadre %}

## Hypothèses alternatives

{% encadre "reflexion", "« Le non-étatique n'est qu'un relais de l'État »" %}
On peut lire le tableau de la section 1 autrement : la presse ne révèle pas, elle **relaie** des informations que des services lui transmettent. Les cas Creyelman et ambassade russe vont dans ce sens. Mais cette lecture n'explique pas les affaires Belgacom (fuite d'un lanceur d'alerte contre les services) ou Hongrie (enquête de longue haleine d'un média indépendant), ni les révélations d'ONG comme Indian Chronicles. Elle nuance JC1 sans l'invalider : la part réellement autonome du non-étatique est plus faible que le décompte brut, mais elle existe et porte précisément sur les cas que les États ne veulent pas révéler.
{% endencadre %}

## Ce qui ferait évoluer cette évaluation

- Une affaire d'espionnage allié révélée par une autorité belge (JC1, JC2).
- La transposition de la directive européenne sur l'influence des pays tiers, et le choix éventuel de la Belgique d'aller plus loin (JC5).
- La mise en place d'un dispositif européen d'examen des appareils des élus, comme le proposait la commission PEGA (JC6).
- Des précisions publiques de la VSSE sur sa coopération avec le secteur privé et la société civile.

## Lacunes

Cette évaluation ne traite pas des grandes plateformes numériques, pourtant décisives dans l'attribution des opérations d'information (Meta dans le cas Doppelganger), ni des cabinets d'intelligence économique qui travaillent pour des entreprises sans lien avec un État. Le codage « qui rend public ? » ne porte que sur les dix-huit dossiers de ce site, eux-mêmes biaisés vers les affaires médiatisées.
