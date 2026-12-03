# Contribuer à Plan de vol

Merci de ton aide. Le plus utile, dans l'ordre : signaler une erreur, proposer une fiche, améliorer le code.

## Signaler une erreur dans une fiche

Dans l'application, le lien « Signaler une erreur » sous la fiche ouvre un signalement prérempli. Indique ce qui est faux, la correction proposée et une source publique que tout le monde peut consulter.

## Proposer ou modifier une fiche

Les fiches sont dans `data/`, un fichier par pack. Il en existe deux sortes.

Une fiche datée : l'application fabrique elle-même les questions (quel événement, quelle année).

```js
{ id: "op-serval", g: "Afrique", y: 2013, y2: 2014, d: "11 janvier 2013 - juillet 2014",
  t: "Opération Serval (Mali)",
  r: "Deux ou trois phrases : ce qui s'est passé, les noms et les chiffres clés.",
  o: "Une phrase à placer à l'oral : l'enjeu, la portée." }
```

Une fiche à question écrite : tu fournis la question, la bonne réponse et au moins trois mauvaises réponses plausibles.

```js
{ id: "og-art15", g: "Constitution et décision", t: "Le chef des armées",
  q: "Quel article de la Constitution fait du président de la République le chef des armées ?",
  a: "L'article 15", x: ["L'article 5", "L'article 20", "L'article 35"],
  r: "L'explication affichée après la réponse.",
  o: "Facultatif : la phrase à placer à l'oral." }
```

| Champ | Rôle |
| --- | --- |
| `id` | Identifiant unique, préfixé par le pack (`fr-`, `cf-`, `om-`, `pm-`, `oi-`, `gp-`, `af-`, `ae-`, `op-`, `pg-`, `og-`, `nu-`, `cm-`, `st-`, `ar-`, `rl-`, `tc-`, `ci-`). Ne change jamais un identifiant existant : il porte la progression des utilisateurs. |
| `g` | Groupe affiché dans la liste des fiches. Les fiches d'un même groupe se suivent. |
| `t` | Titre court, en forme d'événement pour une fiche datée. |
| `y`, `y2`, `d` | Année de début (nombre), année de fin (`null` si c'est en cours), date en toutes lettres. |
| `q`, `a`, `x` | Question, bonne réponse, mauvaises réponses de même forme que la bonne. |
| `r`, `o` | Résumé, puis phrase « à placer à l'oral ». |
| `st`, `sl` | Statut d'un conflit ou d'une opération : `cours`, `fragile` ou `fin`, et son libellé. |
| `maj` | `1` si la fiche décrit une situation qui évolue : la date de vérification du pack s'affiche alors. |
| `c` | Le paragraphe « En savoir plus », 300 à 1 100 signes : le contexte (causes, déroulement, portée) qui complète le résumé. Obligatoire dans les packs ; facultatif dans le pack d'actualité. |
| `w` | Facultatif : le titre de l'article Wikipédia vers lequel pointe « En savoir plus » (à défaut, le titre de la fiche). |
| `trou` | Facultatif, pour une citation : le texte de la citation avec le mot à retrouver entre crochets, par exemple `« Impossible n'est pas [français] »`. Plusieurs réponses acceptées : `[vingt\|20]`. |
| `v` | Facultatif : d'autres formes acceptées quand la réponse s'écrit au lieu de se choisir, par exemple `["Bonaparte"]` pour Napoléon Ier. Le nom de famille, le grade et les petites fautes de frappe sont déjà acceptés. |

Règles de rédaction :

- uniquement des informations publiques, tirées de sources que chacun peut consulter. Rien de classifié, rien d'issu de documents internes ;
- des faits datés et vérifiables, sur un ton neutre. Pas de prise de position partisane ;
- des phrases courtes, écrites avec tes propres mots : ne recopie pas une source ;
- pour un fait récent, cite la source dans ta demande et mets à jour le champ `maj` du pack ;
- un paragraphe « En savoir plus » donne le contexte (causes, déroulement, portée) en un seul paragraphe, sans répéter le résumé ;
- une citation doit être exacte et sourcée ; si son attribution est douteuse, dis-le dans le résumé.

Avant d'envoyer :

```bash
node --test tests/donnees.test.mjs   # vérifie le format des fiches
npm run sw                           # met à jour la liste des fichiers hors connexion
npm test                             # tout vérifier, si tu as installé Playwright
```

## Proposer un sujet de grand oral

Les sujets sont dans `data/sujets.js`. Chaque corrigé suit la méthode du cours : une amorce, une introduction, un développement en deux parties de deux sous-parties, une conclusion.

| Champ | Contenu |
|---|---|
| `amorce` | Un fait, une date ou une citation qui fait entrer dans le sujet. |
| `intro` | L'introduction : définition des termes, cadre (période, espace, acteurs). |
| `pb` | La problématique. |
| `plan` | Deux parties `{ t, sp }` ; `sp` contient deux sous-parties. |
| `conclusion` | La réponse à la problématique, puis une ouverture qui commence par « Ouverture : ». |
| `refs`, `pieges`, `relances` | Au moins quatre références datées, deux pièges, trois questions du jury. |

`node --test tests/donnees.test.mjs` vérifie ce format.

## Modifier le code

- L'application est écrite en JavaScript simple, sans framework ni compilation : `index.html`, `styles.css`, `app.js` (écrans, navigation), et des modules à part : `seance.js` (calcul des séances), `questions.js` (fabrication des questions), `fiche.js` (affichage d'une fiche), `oral.js` (règles du grand oral), `entrainements.js` (blitz et frise), `formats.js` (questions à écrire et leur correction), `suivi.js` (calculs du carnet), `graph.js` (graphiques), `synchro.js` et `synchronisation.js` (synchronisation par code, puis vue de l'application), `actualites.js` (cartes d'actualités). Une nouvelle fonction se range de préférence dans un module testable sans navigateur, comme `seance.js`, `questions.js` ou `suivi.js`.
- Ajoute ou adapte un test dans `tests/` pour tout changement de comportement.
- Garde l'interface en français, les textes courts, et respecte les réglages d'accessibilité (contrastes, navigation au clavier, animations désactivables).
- Lance `npm run sw` puis `npm test` avant d'ouvrir ta demande de fusion.

## Comment les propositions sont traitées

Les mainteneurs relisent chaque signalement et chaque demande de fusion, vérifient les sources, puis intègrent, demandent une précision ou expliquent un refus. Une fiche intégrée est publiée pour tous les utilisateurs à la mise à jour suivante.

## Conduite

Reste courtois et factuel. Les attaques personnelles, les propos discriminatoires et le militantisme n'ont pas leur place ici.
