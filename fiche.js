/* Plan de vol : une fiche telle qu'elle s'affiche. Titre, date et statut, question et réponse, rappel, repère visuel
   (carte de situation, schéma ou mini-frise), « À placer à l'oral », « En savoir plus » avec son lien Wikipédia,
   date de vérification, lien de signalement. Ce fichier ne touche pas à la page : il rend du HTML et se teste sans navigateur. */
(function (racine) {
  'use strict';
  var DATA = racine.PDV || (racine.PDV = { packs: [], sujets: [] });
  var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  /** Une date « 2026-12-03 » écrite en toutes lettres : 3 décembre 2026, 1er mars 2026. */
  function dateFr(iso) {
    var p = String(iso || '').split('-'); if (p.length < 3) return '';
    var j = parseInt(p[2], 10);
    return (j === 1 ? '1er' : j) + ' ' + MOIS[parseInt(p[1], 10) - 1] + ' ' + p[0];
  }
  /** Le statut d'un événement en clair : celui que la fiche précise, sinon En cours, Trêve fragile ou Terminé. */
  function statut(f) { return f.sl || (f.st === 'cours' ? 'En cours' : f.st === 'fragile' ? 'Trêve fragile' : 'Terminé'); }
  /** La pastille de statut ; rien pour un événement terminé, sauf dans un pack qui affiche tous ses statuts. p : le pack de la fiche. */
  function pilule(f, p) {
    if (!f.st || (f.st === 'fin' && !(p || {}).statuts)) return '';
    return ' <span class="pill ' + esc(f.st) + '">' + esc(statut(f)) + '</span>';
  }
  /** Le lien Wikipédia : l'article vérifié quand la fiche donne son adresse, sinon une recherche sur le nom donné ou le titre. */
  function wikipedia(f) {
    if (/^https:\/\/fr\.wikipedia\.org\/wiki\/[^\s"<>]+$/.test(f.w || '')) return f.w;
    return 'https://fr.wikipedia.org/w/index.php?search=' + encodeURIComponent(f.w || f.t);
  }
  /** Le formulaire de signalement d'une erreur, prérempli avec la fiche. depot : le dépôt GitHub du site. */
  function signalement(f, p, depot) {
    return 'https://github.com/' + depot + '/issues/new?template=erreur-fiche.yml&title=' + encodeURIComponent('Erreur : ' + f.t) +
      '&fiche=' + encodeURIComponent(f.id + ' : ' + f.t + (p ? ' (' + p.titre + ')' : ''));
  }
  /** Le bloc « En savoir plus » : le paragraphe de contexte, puis le lien Wikipédia. */
  function plus(f) {
    return '<details class="plus"><summary data-a="plus" data-lien><span class="plus-signe" aria-hidden="true"></span>En savoir plus</summary><div class="plus-corps">' +
      (f.c ? '<p>' + esc(f.c) + '</p>' : '') + '<p class="plus-wiki"><a data-a="lien" data-lien href="' + esc(wikipedia(f)) + '" target="_blank" rel="noopener">' +
      (f.c ? 'Pour aller plus loin : Wikipédia' : 'Lire l\'article Wikipédia') + '</a></p></div></details>';
  }
  /** Les repères visuels : la carte de situation (dessinée par cartes.js une fois visible), le schéma ; à défaut des deux, la mini-frise. */
  function visuel(f) {
    var C = DATA.cartes, S = DATA.schemas;
    var carte = C && C.a(f.id) ? '<figure class="situation" data-situation="' + esc(f.id) + '"></figure>' : '', schema = S ? S.html(f.id) : '';
    return carte + (schema || (!carte && S ? S.frise(f.id) : ''));
  }
  /** La fiche en HTML. p : son pack ; o : sansTitre, sansDate, sansQ, sansA, pour ne pas répéter ce que l'écran montre déjà. */
  function html(f, p, o) {
    o = o || {};
    var h = o.sansTitre ? '' : '<p class="fait-t">' + esc(f.t) + '</p>';
    if (f.d && !o.sansDate) h += '<p class="fait-d">' + esc(f.d.charAt(0).toUpperCase() + f.d.slice(1)) + pilule(f, p) + '</p>';
    if (DATA.questions && DATA.questions.aQcm(f)) {
      if (!o.sansQ) h += '<p class="fait-q">' + esc(f.q) + '</p>';
      if (!o.sansA) h += '<p class="fait-a">' + esc(f.a) + '</p>';
    }
    h += '<p class="fait-r">' + esc(f.r) + '</p>' + visuel(f);
    if (f.o) h += '<div class="oral-bloc"><small>À placer à l\'oral</small>' + esc(f.o) + '</div>';
    h += plus(f);
    if (f.maj && p && p.maj) h += '<p class="note espace">Situation vérifiée le ' + dateFr(p.maj) + '.</p>';
    return h;
  }

  DATA.fiche = { dateFr: dateFr, statut: statut, pilule: pilule, wikipedia: wikipedia, signalement: signalement, plus: plus, visuel: visuel, html: html };
})(typeof window !== 'undefined' ? window : globalThis);
