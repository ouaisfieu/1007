# 1007 — le renseignement vu de Bruxelles

**1007** (le code postal de Bruxelles-Ville, et un clin d'œil à 007) est un site pédagogique et interactif sur le renseignement, l'espionnage et l'ingérence à Bruxelles, capitale de l'UE et siège de l'OTAN.

Le site ne se contente pas de restituer : il **analyse**, à la manière d'un service d'analyse, avec des jugements clés, des probabilités estimatives et des niveaux de confiance explicites. Tout repose sur des **sources ouvertes publiées**, citées et cotées.

## Contenu de la première version

| Rubrique | Contenu |
|---|---|
| Dossiers | 18 affaires : Justus Lipsius (2003), SWIFT, BND (2015), Belgacom, Assadi, enquêtes « chinoises » 2020, APT31, expulsions russes 2021-2025, Qatargate, Creyelman, Voice of Europe, Huawei, Huy, réseau hongrois, drones 2025, SHAPE 2026, BelGaN |
| Thèmes | 9 dossiers thématiques transversaux, par commanditaire (Chine, Russie, alliés, partenaires du Golfe et du Maroc), par mode opératoire (cyber, désinformation, répression transnationale) et par cible (institutions européennes, économie et technologie). Chacun : synthèse, jugements qualifiés, hypothèse alternative, lacunes, indicateurs, puis un panorama généré au build (solidité de la base, affaires, sous-graphe des réseaux, failles exploitées, croisements, repères chronologiques) ; tableau des croisements affaires × thèmes et liste des thèmes écartés |
| Analyses | Évaluation nationale de vulnérabilité à l'ingérence et à la corruption (8 jugements clés, 13 recommandations), évaluation de fond « nid d'espions », évaluations comparées « le modèle belge au miroir » et « hors de l'État » (OSINT, privé, lobbys, proxys, ONG), surface d'attaque en chiffres, note sur les modes opératoires, note réflexive sur les angles morts, guide de vigilance |
| Acteurs | VSSE, SGRS, Comité R, OCAM, EU INTCEN, OTAN |
| Comparer | Grille comparative de 10 modèles nationaux (Belgique, France, Pays-Bas, Royaume-Uni, Allemagne, États-Unis, Autriche, Suisse, Luxembourg, Danemark) : organisation, contrôle, autorisation, registre d'influence, moyens, protection des capitales hôtes ; une fiche par pays |
| Vulnérabilités | Matrice de 12 domaines notés (exposition, fragilité, capacité de réponse) : lobbying, intégrité des décideurs, élus et entourages, financement politique, justice, lanceurs d'alerte, ports et infrastructures, finance et sanctions, diasporas et cultes, universités, médias, marchés publics ; fiches transversales sur le fédéralisme et les évaluations internationales (GRECO, OCDE, GAFI, Commission européenne) ; corpus de référence |
| Prospective | Bruxelles 2030 : quatre scénarios construits par la méthode des futurs alternatifs (deux incertitudes critiques : solidité du parapluie euro-atlantique, cohésion de l'Union face à l'ingérence), quatorze moteurs du changement, 25 indicateurs d'alerte avec seuils et état sourcé, sept jokers, test de robustesse des treize recommandations et cinq pistes nouvelles. Les récits datés après le 5 décembre 2026 sont des projections signalées comme telles |
| Cadre légal | Lois de 1991, 1998, 2010, réforme pénale 2024, Convention de Vienne |
| Méthode | Cycle du renseignement, cotation des sources, probabilités et confiance, biais, ACH |
| Parcours | 6 modules guidés « analyste débutant » avec quiz corrigés et sourcés, simulation complète et fictive (fuite « Mont des Arts ») |
| Interactif | Chronologie filtrable, carte Leaflet, recherche Pagefind, outils (calibration, cotation, matrice ACH sur cas fictif) |

## Stack

- [Eleventy 3](https://www.11ty.dev/) (générateur statique, Markdown + Nunjucks)
- [Pagefind](https://pagefind.app/) (recherche entièrement statique)
- [Leaflet](https://leafletjs.com/) + tuiles OpenStreetMap (carte)
- Aucun framework JS, aucun traceur ; JavaScript léger et progressif
- Déploiement GitHub Pages via GitHub Actions

## Développer

```bash
npm install
npm run dev        # serveur local avec rechargement : http://localhost:8080
npm run build      # site statique dans _site/ + index de recherche
npm test           # build + validation (sources, chronologie, liens internes)
```

La recherche n'est disponible qu'après `npm run build` (l'index Pagefind est généré à ce moment-là).

## Publier sur GitHub Pages

1. Dans les réglages du dépôt : **Settings → Pages → Source : « Deploy from a branch »**, branche `gh-pages`, dossier `/ (root)`.
2. Chaque push sur `main` construit, valide et publie le site sur la branche `gh-pages` (workflow `.github/workflows/deploy.yml`).
3. Chaque pull request est construite et validée sans être publiée.

Le préfixe d'URL (`/1007/`) est géré automatiquement via la variable `PATH_PREFIX`.

## Arborescence

```
src/
  _data/            données structurées
    sources.json    bibliographie (une entrée = une source cotée A–F)
    chronologie.json
    lieux.json      points de la carte
    pays.json       grille comparative (une entrée = un pays)
    vulnerabilites.json  matrice de vulnérabilité (une entrée = un domaine) et corpus
    prospective.json  scénarios 2030, moteurs, indicateurs d'alerte, test de robustesse
    glossaire.json
    site.json       navigation, statuts, catégories
  _includes/layouts gabarits (base, fiche)
  dossiers/         une affaire = un fichier Markdown
  themes/           un dossier thématique = un fichier Markdown (structure dans _data/thematiques.json)
  analyses/         produits d'analyse originaux
  comparer/         une fiche par modèle national
  vulnerabilites/   une fiche par domaine de vulnérabilité
  prospective/      scénarios 2030 (une fiche par scénario), méthode, indicateurs, jokers
  acteurs/  methode/  cadre-legal/  ...
  assets/           CSS et JS
scripts/valider.mjs contrôle qualité exécuté en CI
```

## Contribuer

Voir [CONTRIBUTING.md](CONTRIBUTING.md) et la [charte éditoriale](src/a-propos/index.md). Règle d'or : **pas de fait sans source**.

## Licences

- Code : MIT
- Contenu rédactionnel : CC BY-SA 4.0
- Les sources citées restent la propriété de leurs auteurs.
