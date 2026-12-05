# Contribuer à 1007

Merci ! Le site est conçu pour grandir. Avant tout, lisez la [charte éditoriale](src/a-propos/index.md).

## Règles non négociables

1. **Pas de fait sans source** publiée et accessible. Pas de source inventée, pas de « on dit que ».
2. **Présomption d'innocence** : toute procédure non jugée est présentée comme telle, avec la position des personnes visées.
3. **Pas de personnes privées**, pas d'adresses privées, pas d'informations non publiques.
4. **Séparer faits et analyse** : les jugements vont dans des encadrés `jugement`.
5. **Défensif** : on décrit les modes opératoires pour les reconnaître, pas pour les reproduire.

## Ajouter une source

Dans `src/_data/sources.json`, ajoutez une entrée :

```json
"identifiant-court": {
  "court": "Libellé court, date",
  "titre": "Titre exact de l'article ou du document",
  "editeur": "Média ou institution",
  "date": "AAAA-MM-JJ",
  "type": "officiel | juridique | academique | presse | ong | encyclopedie | partie",
  "fiabilite": "A | B | C | D",
  "langue": "fr",
  "url": "https://…",
  "note": "facultatif"
}
```

Puis citez-la dans un texte avec `{% src "identifiant-court" %}` ou, avec une précision, `{% src "identifiant-court", "p. 12" %}`. La liste des sources s'affiche automatiquement en bas de page. Le build échoue si l'identifiant n'existe pas.

## Ajouter un dossier

Créez `src/dossiers/mon-affaire-AAAA.md` :

```markdown
---
title: "Titre de l'affaire (AAAA)"
description: "Une phrase de résumé."
date: AAAA-MM-JJ          # date de référence (tri)
periode: "Texte libre"
acteurs: ["…"]
statut: etabli            # voir src/_data/site.json → statuts
confiance: moderee        # elevee | moderee | faible
maj: AAAA-MM-JJ
enBref:
  - "Point clé 1"
voirAussi:
  - ["Libellé", "/chemin/"]
---

## Les faits
Texte factuel sourcé {% src "id" %}.

## Lecture renseignement
{% jugement "probable", "moderee", "J1" %}
Un jugement argumenté.
{% endjugement %}
```

Probabilités disponibles : `presque-impossible`, `tres-improbable`, `improbable`, `chances-egales`, `probable`, `tres-probable`, `presque-certain`.

Autres shortcodes : `{% encadre "info|attention|reflexion", "Titre" %}…{% endencadre %}` et `{% terme "id-du-glossaire" %}`.

## Ajouter un pays à la grille comparative

1. Ajoutez une entrée dans `src/_data/pays.json` avec les champs `id`, `nom`, `url` (`/comparer/<id>/`), `famille`, `architecture`, `controle`, `autorisation`, `registre`, `moyens` et `sources` (identifiants de `sources.json`). Pour un pays qui accueille des organisations internationales, ajoutez `capitaleHote` (`ville`, `protectionPenale`, `posture`).
2. Créez la fiche `src/comparer/<id>.md` (champs `title`, `description`, `ordre`, `famille`, `maj`, `enBref`, `voirAussi`), avec au moins une source citée.
3. Une case sans source vérifiée s'écrit « Non documenté ici. » : un trou visible vaut mieux qu'un chiffre invérifiable.

Le validateur vérifie la présence des champs, l'existence de la fiche et celle des sources.

## Ajouter un événement ou un lieu

- `src/_data/chronologie.json` : garder l'ordre chronologique ; `categorie` et `statut` doivent exister dans `site.json`.
- `src/_data/lieux.json` : coordonnées **indicatives**, champ `precision` obligatoire (bâtiment, quartier, commune…).

## Vérifier

```bash
npm test
```
