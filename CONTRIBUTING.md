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

## Mettre à jour la prospective (scénarios 2030)

Tout est dans `src/_data/prospective.json` ; les pages de `src/prospective/` le lisent.

- **Relire un indicateur** : modifier `etat` (`observe`, `partiel`, `absent`, `contraire`, `a-venir`), `constat` et `sources` (identifiants de `sources.json`), puis la date `dateReference`. Un état autre que `absent` ou `a-venir` doit être sourcé.
- **Ajouter un indicateur** : champs `id`, `famille` (`alliance`, `union`, `menace`, `capacite`), `pole` pour les deux axes, `scenarios`, `libelle`, `signal`, `seuil`, `ouRegarder`, `etat`, `constat`, `sources`.
- **Si un seuil est franchi** : réviser le scénario concerné et les jugements clés de `src/prospective/index.njk`.
- **Règle propre à la rubrique** : les récits datés après la date de référence sont des fictions encadrées (`{% encadre "recit", "…" %}`) qui ne prêtent aucun acte à une personne réelle ; les faits qui les rendent plausibles sont sourcés comme partout ailleurs.

Le validateur vérifie les quadrants, les pôles, les états, les scénarios et les sources.

## Ajouter ou enrichir un dossier thématique

Un dossier thématique relit plusieurs affaires sous un même angle. Il ne contient pas de fait nouveau qui ne soit sourcé comme ailleurs, et ne prête à personne plus que le dossier qui la concerne.

1. Dans `src/_data/thematiques.json`, ajoutez une entrée à `themes` : `id`, `court` (libellé de colonne), `famille` (`acteurs`, `modes` ou `cibles`), `affaires` (au moins trois identifiants d'affaires du graphe de `reseaux.json`), `acteurs` (entités du graphe à inclure), `exclure` (voisins à masquer dans le sous-graphe) et `vulnerabilites` (identifiants de `vulnerabilites.json`).
2. Créez `src/themes/<id>.md` avec `title`, `description`, `theme: <id>`, `ordre`, `reference`, `periode`, `confiance`, `maj`, `chapo`, `enBref` et `voirAussi`. Le corps suit la trame commune : « Ce que montrent les affaires », « Lecture transversale » (jugements qualifiés), un encadré `reflexion`, « Hypothèse alternative », « Ce qui manque pour juger », « Indicateurs à surveiller ».
3. Le panorama (solidité de la base, affaires, sous-graphe, failles, croisements, repères) est généré au build : rien à écrire.

Le build échoue si une affaire ou un acteur est inconnu du graphe, si un acteur n'a aucun lien dans le sous-graphe, si un domaine de vulnérabilité est inconnu, si la fiche manque, ne cite aucune source, ne formule aucun jugement ou n'a pas de section « Ce qui manque pour juger ». Les dossiers et fiches de vulnérabilité concernés affichent automatiquement un lien vers le thème.

## Ajouter un événement ou un lieu

- `src/_data/chronologie.json` : garder l'ordre chronologique ; `categorie` et `statut` doivent exister dans `site.json`.
- `src/_data/lieux.json` : coordonnées **indicatives**, champ `precision` obligatoire (bâtiment, quartier, commune…).

## Ajouter un lien au graphe des réseaux

Le graphe de la page `/reseaux/` est généré au build à partir de `src/_data/reseaux.json` (code : `lib/reseaux.js`). Trois listes :

- `affaires` : l'identifiant d'un dossier (`src/dossiers/<id>.md`) et un libellé court (`court`). Titre, date, statut et URL sont repris du dossier. Une affaire sans dossier renvoie à un ou plusieurs événements de la chronologie (`"evenements": ["AAAA-MM-JJ"]`).
- `entites` : États, services, institutions, entreprises, ONG (`type` : `etat`, `service`, `belgique`, `international`, `organisation`). **Jamais de personne physique.** Un identifiant identique à une fiche acteur (`vsse`) ou pays (`royaume-uni`) reprend automatiquement son lien et sa description.
- `liens` : une phrase factuelle et sourcée par paire d'acteurs.

```json
{
  "de": "russie",
  "vers": "voice-of-europe-2024",
  "relation": "mis-en-cause",
  "statut": "instruction",
  "texte": "Ce que disent les sources, sans conclure à la place de la justice.",
  "sources": ["euronews-2024-04-voe", ["vsse-ir-2024", "p. 15"]],
  "position": { "texte": "Ce que répondent les intéressés.", "sources": ["…"] }
}
```

Relations : `mis-en-cause`, `vecteur`, `cible`, `implique`, `enquete`, `detecte`, `riposte`, `mediation`, `revele` (vers une affaire) ; `tutelle`, `controle`, `appui` (entre deux acteurs). Statuts admis : `etabli` et `juge` (lien établi, trait plein) ; `instruction`, `attribue-presse`, `allegation`, `classe` (lien présumé, tirets). Ajoutez la `position` des intéressés quand une source la rapporte.

Le build échoue si une source est inconnue, si un lien établi ne repose sur aucune source cotée A ou B, si une mise en cause est plus affirmative que le statut du dossier, si une paire est en double ou si un acteur n'a aucun lien.

## Vérifier

```bash
npm test
```
