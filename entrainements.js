/* Plan de vol : les règles des deux entraînements de l'accueil, le blitz chronométré et la frise.
   Points du blitz, choix des événements d'une frise et sa correction. Ce fichier ne touche pas à la page : il se teste sans navigateur. */
(function (racine) {
  'use strict';
  var DATA = racine.PDV || (racine.PDV = { packs: [], sujets: [] });
  // Blitz : 20 questions ; une bonne réponse vaut 100 points, plus jusqu'à 50 selon la vitesse et jusqu'à 50 de bonus de série ; une erreur en coûte 30.
  var BLITZ = { questions: 20, base: 100, vitesse: 50, parSerie: 10, serieMax: 50, erreur: 30 };
  // Frise : trois manches de cinq événements, chacun d'une année différente.
  var FRISE = { manches: 3, evenements: 5 };

  /** Points d'une bonne réponse au blitz. reste : part du temps encore disponible (de 0 à 1) ; serie : bonnes réponses d'affilée, celle-ci comprise. */
  function pointsBlitz(reste, serie) {
    return BLITZ.base + Math.round(BLITZ.vitesse * reste) + Math.min(BLITZ.serieMax, BLITZ.parSerie * (serie - 1));
  }
  /** Le score du blitz après une erreur : il ne descend jamais sous zéro. */
  function apresErreur(score) { return Math.max(0, score - BLITZ.erreur); }

  /** Les événements d'une frise : les premiers faits de la liste (déjà mélangée) dont l'année n'est pas encore prise, cinq au plus. */
  function choisirFrise(faits) {
    var vus = {}, sel = [];
    for (var i = 0; i < faits.length && sel.length < FRISE.evenements; i++) {
      var y = Math.floor(faits[i].y);
      if (!vus[y]) { vus[y] = 1; sel.push(faits[i]); }
    }
    return sel;
  }
  /** L'ordre exact d'une frise, du plus ancien au plus récent. */
  function ordreExact(items) { return items.slice().sort(function (a, b) { return a.y - b.y; }); }
  /** Le nombre d'événements placés au bon rang. ordre : les identifiants dans l'ordre choisi. */
  function scoreFrise(items, ordre) {
    var n = 0;
    ordreExact(items).forEach(function (f, i) { if (ordre[i] === f.id) n++; });
    return n;
  }

  DATA.entrainements = { BLITZ: BLITZ, FRISE: FRISE, pointsBlitz: pointsBlitz, apresErreur: apresErreur,
    choisirFrise: choisirFrise, ordreExact: ordreExact, scoreFrise: scoreFrise };
})(typeof window !== 'undefined' ? window : globalThis);
