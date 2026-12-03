/* Plan de vol : le grand oral. Tirage des sujets, questions du jury, temps de l'exposé, consigne du minuteur,
   corrigé type et note sur 20. Ce fichier ne touche ni à la page, ni au minuteur, ni au son : il se teste sans navigateur. */
(function (racine) {
  'use strict';
  var DATA = racine.PDV || (racine.PDV = { packs: [], sujets: [] });
  var ETAPES = ['prep', 'expo', 'quest'];
  var NOMS = { prep: 'Préparation', expo: 'Exposé', quest: 'Questions du jury' };
  var QUESTIONS = 12;          // questions tirées des listes du jury, en plus des relances propres au sujet
  var DERNIERES = 300000;      // les cinq dernières minutes de préparation, en millisecondes
  var ROMAINS = ['I', 'II', 'III', 'IV'], LETTRES = ['A', 'B', 'C', 'D'];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function melange(a, hasard) {
    var r = hasard || Math.random;
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  /**
   * Un ou deux sujets à proposer : d'abord ceux qui n'ont été ni tirés juste avant, ni déjà traités,
   * et si possible deux domaines différents. oraux : les oraux enregistrés ({ s: id du sujet }) ; dejaTires : le tirage précédent.
   */
  function tirer(sujets, oraux, dejaTires, hasard) {
    var l = melange((sujets || []).slice(), hasard), faits = {}, avant = {}, i;
    if (!l.length) return [];
    (oraux || []).forEach(function (o) { if (o.s) faits[o.s] = 1; });
    (dejaTires || []).forEach(function (s) { avant[s.id] = 1; });
    function rang(s) { return (avant[s.id] ? 2 : 0) + (faits[s.id] ? 1 : 0); }
    l.sort(function (a, b) { return rang(a) - rang(b); });
    var un = l[0], deux = null;
    for (i = 1; i < l.length; i++) if (l[i].dom !== un.dom && rang(l[i]) <= rang(un) + 1) { deux = l[i]; break; }
    if (!deux && l.length > 1) deux = l[1];
    return deux ? [un, deux] : [un];
  }

  /** Les questions du jury : les relances du sujet, puis jusqu'à douze questions prises tour à tour à chaque membre du jury. */
  function questionsJury(jury, sujet, hasard) {
    jury = jury || [];
    var out = [], i, files = jury.map(function (j) { return melange(j.q.slice(), hasard); });
    if (sujet && sujet.relances) sujet.relances.forEach(function (q, k) { out.push({ role: jury.length ? jury[k % jury.length].role : 'Jury', q: q }); });
    for (i = 0; i < QUESTIONS && jury.length; i++) {
      var k2 = i % jury.length;
      if (files[k2].length) out.push({ role: jury[k2].role, q: files[k2].shift() });
    }
    return out;
  }

  /** Le temps de l'exposé en cours (data/sujets.js : amorce, introduction, développement, conclusion). frac : part de l'exposé écoulée. */
  function tempsExpose(expose, frac) {
    var fin = 0;
    for (var k = 0; k < expose.length; k++) { fin += expose[k].part; if (frac * 100 < fin) return expose[k]; }
    return expose[expose.length - 1];
  }

  /** La consigne affichée sous le minuteur. reste : millisecondes restantes, négatives une fois le temps dépassé. */
  function consigne(etape, reste, enPause, frac, expose) {
    if (reste < 0) return 'Temps dépassé';
    if (enPause) return 'En pause';
    if (etape === 'prep') return reste < DERNIERES ? 'Dernières minutes : rédige ton amorce et ta conclusion' : '';
    if (etape === 'expo') return tempsExpose(expose, frac).aide;
    return 'Réponds en une minute, puis passe à la suivante';
  }

  /** L'exposé type d'un sujet, en HTML, dans l'ordre du cours : amorce, introduction (problématique, annonce du plan), développement, conclusion. */
  function corrige(s) {
    var h = '<h3>Amorce</h3><p class="lecture">' + esc(s.amorce) + '</p>' +
      '<h3>Introduction</h3><p class="lecture">' + esc(s.intro) + '</p>' +
      '<p class="lecture"><b>Problématique.</b> ' + esc(s.pb) + '</p>' +
      '<p class="lecture"><b>Annonce du plan.</b> ' + s.plan.map(function (p, i) { return ROMAINS[i] + '. ' + esc(p.t); }).join(' ; ') + '.</p>' +
      '<h3>Développement</h3><ol class="plan-type">';
    s.plan.forEach(function (p, i) {
      h += '<li><b>' + ROMAINS[i] + '. ' + esc(p.t) + '</b><ul>' + p.sp.map(function (x, j) { return '<li>' + LETTRES[j] + '. ' + esc(x) + '</li>'; }).join('') + '</ul></li>';
    });
    return h + '</ol><h3>Conclusion</h3><p class="lecture">' + esc(s.conclusion) + '</p>';
  }

  /** La note de l'oral : chaque critère de 0 à 5, -1 tant qu'il n'est pas noté. */
  function note(notes) {
    var total = 0, complet = true;
    notes.forEach(function (n) { if (n < 0) complet = false; else total += n; });
    return { total: total, complet: complet };
  }

  DATA.oral = { ETAPES: ETAPES, NOMS: NOMS, QUESTIONS: QUESTIONS, tirer: tirer, questionsJury: questionsJury, tempsExpose: tempsExpose,
    consigne: consigne, corrige: corrige, note: note };
})(typeof window !== 'undefined' ? window : globalThis);
