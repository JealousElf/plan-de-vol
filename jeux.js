/* Plan de vol : les quiz de l'Atlas, à part de la séance du jour. Des parties de dix questions sur la carte du monde
   (capitales, drapeaux, formes, dirigeants, organisations, bases aériennes) et sur l'organigramme, du président de la République
   aux commandements de l'armée de l'Air et de l'Espace (titulaires, postes, sigles, rattachements, sièges), tirées des données de l'application. Rien n'entre dans le suivi des révisions :
   seul le meilleur score de chaque quiz est gardé, sur l'appareil. Tout sauf brancher() se teste sans navigateur. */
(function (racine) {
  'use strict';
  var DATA = racine.PDV || (racine.PDV = { packs: [], sujets: [] });
  var N = 10, CLE = 'pdv.jeux.v1';
  var JEUX = {
    carte: { titre: 'Carte du monde', sous: 'Capitales, drapeaux, formes, dirigeants, organisations, bases aériennes',
      recette: ['capitale', 'pays', 'drapeau', 'drapeau', 'forme', 'dirigeant', 'dirigeant', 'organisation', 'base', 'base'] },
    // rares : les types aux sujets les moins nombreux sont tirés d'abord (chacun trouve une case libre), puis les questions sont mélangées
    orga: { titre: 'Organigramme de l\'armée de l\'Air et de l\'Espace', sous: 'Du président de la République aux commandements de l\'armée de l\'Air et de l\'Espace : titulaires, postes, sigles, rattachements, sièges',
      recette: ['siege', 'rattachement', 'rattachement', 'sigle', 'sigle', 'poste', 'poste', 'titulaire', 'titulaire', 'titulaire'], rares: true }
  };
  /* Les organisations du quiz : leur code dans carte/pays.js et la fin de la question « Lequel de ces États est… ». */
  var ORGS = [['otan', 'membre de l\'OTAN'], ['ue', 'membre de l\'Union européenne'], ['brics', 'membre des BRICS'], ['ocs', 'membre de l\'Organisation de coopération de Shanghai'],
    ['g7', 'membre du G7'], ['g20', 'membre du G20'], ['aes', 'membre de l\'Alliance des États du Sahel'], ['ccg', 'membre du Conseil de coopération du Golfe'],
    ['p5', 'membre permanent du Conseil de sécurité de l\'ONU'], ['nuc', 'doté de l\'arme nucléaire, de façon déclarée']];
  var ARMEES = ['terre', 'marine', 'aae'];   // avec la DGA et le SGA, les seules mauvaises réponses sûres des questions de rattachement

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    }).replace(/ ([;:!?»])/g, ' $1').replace(/« /g, '« ');
  }
  function cle(s) { return String(s || '').toLowerCase().trim(); }
  function maj1(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function min1(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function hasard(alea, n) { return Math.min(n - 1, Math.floor(alea() * n)); }
  function melanger(l, alea) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = hasard(alea, i + 1), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function tirer(l, alea) { return l.length ? l[hasard(alea, l.length)] : null; }
  /** Trois intrus, tous différents de la bonne réponse et entre eux, pris d'abord parmi les proches ; null s'il n'y en a pas assez. */
  function intrus(bon, proches, tous, alea) {
    var r = [], vus = {};
    vus[cle(bon)] = true;
    [melanger(proches, alea), melanger(tous, alea)].forEach(function (l) {
      l.forEach(function (x) { if (r.length < 3 && x && !vus[cle(x)]) { vus[cle(x)] = true; r.push(x); } });
    });
    return r.length === 3 ? r : null;
  }
  /** Une question à quatre choix. ref : ce qu'elle interroge (un pays, une base, une case), pour ne pas le reposer dans la partie. */
  function qcm(type, ref, q, sujet, bon, proches, tous, alea, plus) {
    var faux = intrus(bon, proches, tous, alea), o;
    if (!faux) return null;
    o = melanger([bon].concat(faux), alea);
    plus = plus || {};
    return { type: type, ref: ref, q: q, sujet: sujet || '', fig: plus.fig || '', opts: o, bon: o.indexOf(bon), expl: plus.expl || '' };
  }

  /* ---------- la carte du monde (carte/pays.js, cartes.js, carte/bases.js) ---------- */
  /** Les États du quiz : ceux que l'application juge importants, et les membres des grandes organisations. */
  function etats() {
    var P = DATA.pays, C = DATA.cartes, l = {}, k;
    if (!P || !C) return [];
    for (k in P.retenir) if (P.etats[k]) l[k] = 1;
    ['p5', 'g7', 'g20', 'otan', 'ue', 'brics', 'ocs', 'aes', 'nuc', 'ccg'].forEach(function (o) { C.membres(o).forEach(function (c) { if (P.etats[c]) l[c] = 1; }); });
    return Object.keys(l).sort();
  }
  function nom(c) { return DATA.pays.etats[c][0]; }
  function capitale(c) { var x = DATA.pays.etats[c][1]; return /[(;,]/.test(x) ? null : x; }   // les capitales discutées ou multiples ne sont pas demandées
  function proches(c, l) { var r = DATA.cartes.regionDe(c); return l.filter(function (x) { return x !== c && DATA.cartes.regionDe(x) === r; }); }
  function dirigeants(c) {
    return DATA.cartes.chefs(c).filter(function (d) { return d[1] && !/,| et |collégiale/.test(d[1]) && !/^(Présidence|Coprinces)$/.test(d[0]); });
  }
  function base(b) { return b.d + ' ' + b.nom; }
  function siege(b) { var m = /^Siège (d[^;,.]+?)(?: depuis [^;,.]+)?\s*[;,.]/.exec(b.r || ''); return m ? m[1].trim() : null; }
  var CARTE = {
    capitale: function (alea) {
      var l = etats().filter(capitale), c = tirer(l, alea);
      return c && qcm('capitale', 'pays:' + c, 'Quelle est la capitale de ce pays ?', nom(c), capitale(c), proches(c, l).map(capitale), l.map(capitale), alea);
    },
    pays: function (alea) {
      var l = etats().filter(capitale), c = tirer(l, alea);
      return c && qcm('pays', 'pays:' + c, 'De quel pays est-ce la capitale ?', capitale(c), nom(c), proches(c, l).map(nom), l.map(nom), alea);
    },
    drapeau: function (alea) {
      var l = etats(), c = tirer(l, alea);
      return c && qcm('drapeau', 'pays:' + c, 'À quel pays appartient ce drapeau ?', '', nom(c), proches(c, l).map(nom), l.map(nom), alea,
        { fig: '<img class="jeu-drapeau" src="carte/drapeaux/' + c.toLowerCase() + '.svg" alt="Le drapeau à reconnaître" width="168" height="126" decoding="async">' });
    },
    forme: function (alea) {
      var l = etats().filter(function (c) { return DATA.monde && DATA.monde.d[c]; }), c = tirer(l, alea), k = c && capitale(c);
      return c && qcm('forme', 'pays:' + c, 'Quel est ce pays, en couleur sur la carte ?', '', nom(c), proches(c, l).map(nom), l.map(nom), alea,
        { fig: DATA.cartes.situation(null, { p: c, muet: true }), expl: k ? 'Capitale : ' + k + '.' : '' });
    },
    dirigeant: function (alea) {
      var l = etats().filter(function (c) { return dirigeants(c).length; }), c = tirer(l, alea), d, meme = [], tous = [];
      if (!c) return null;
      d = tirer(dirigeants(c), alea);
      l.forEach(function (x) { dirigeants(x).forEach(function (y) { if (x !== c) { tous.push(y[1]); if (y[0] === d[0]) meme.push(y[1]); } }); });
      return qcm('dirigeant', 'pays:' + c, 'Qui occupe ce poste ?', d[0] + ', ' + nom(c), d[1], meme, tous, alea);
    },
    organisation: function (alea) {
      var o = tirer(ORGS, alea), m = DATA.cartes.membres(o[0]), l = etats(), oui = l.filter(function (c) { return m.indexOf(c) >= 0; }),
        non = l.filter(function (c) { return m.indexOf(c) < 0 && !(o[0] === 'nuc' && c === 'IL'); }), c = tirer(oui, alea);   // Israël n'a jamais déclaré son arsenal
      return c && qcm('organisation', 'org:' + o[0], 'Lequel de ces États est ' + o[1] + ' ?', '', nom(c), [], non.map(nom), alea);
    },
    base: function (alea) {
      var B = (DATA.cartes.bases && DATA.cartes.bases()) || [], sorte = tirer(['numero', 'unite', 'siege'], alea), b, u, tous = B.map(base);
      function voisines(x) { return B.filter(function (y) { return y !== x && y.z === x.z; }); }
      if (!B.length) return null;
      if (sorte === 'numero') {
        b = tirer(B.filter(function (x) { return x.d.indexOf('BA ') === 0; }), alea);
        return qcm('base', 'base:' + b.id, 'Où se trouve cette base aérienne ?', 'Base aérienne ' + b.d.slice(3), b.nom, voisines(b).map(function (x) { return x.nom; }), B.map(function (x) { return x.nom; }), alea,
          { expl: base(b) + ', ' + b.o + (DATA.cartes.appareils(b).length ? ' : ' + DATA.cartes.appareils(b).join(', ') : '') + '.' });
      }
      if (sorte === 'unite') {
        u = [];
        B.forEach(function (x) { x.u.forEach(function (y) { if (/«|^Patrouille/.test(y)) u.push([y, x]); }); });
        u = tirer(u, alea); b = u[1];
        return qcm('base', 'base:' + b.id, 'Quelle base aérienne accueille cette unité ?', u[0], base(b), voisines(b).filter(function (x) { return x.u.length; }).map(base), tous, alea, { expl: base(b) + ', ' + b.o + '.' });
      }
      b = tirer(B.filter(siege), alea);
      return b && qcm('base', 'base:' + b.id, 'Quelle base aérienne est le siège ' + siege(b) + ' ?', '', base(b), voisines(b).map(base), tous, alea, { expl: base(b) + ', ' + b.o + '.' });
    }
  };

  /* ---------- l'organigramme des armées (organigramme.js) ---------- */
  function cases() { return (DATA.organigramme && DATA.organigramme.CASES) || {}; }
  /** Les cases du quiz : le chemin du président de la République jusqu'au CEMAAE, puis les huit cases placées sous lui. */
  function parcours() { var O = DATA.organigramme, K = cases(); return O && K.aae ? O.chemin('aae').concat(K.aae.e || []) : []; }
  function ids(filtre) { var K = cases(); return parcours().filter(function (k) { return K[k] && filtre(K[k], k); }); }
  function freres(k) { var O = DATA.organigramme, p = O.parent(k), l = parcours(); return p ? (cases()[p].e || []).filter(function (x) { return x !== k && l.indexOf(x) >= 0; }) : []; }
  function sens(c) { return /^(CEM|AL)/.test(c.s) ? maj1(c.p) : c.t; }   // CEMAAE, ALFAN : un chef ; les autres sigles : un organisme
  function titulaire(c) { return c.g ? (/^[aeiouéè]/i.test(c.g) ? 'l\'' : 'le ') + min1(c.g) + ' ' + c.n : c.n; }
  function ville(c) { return c.ou.split(' (')[0].split(',')[0]; }
  var ORGA = {
    titulaire: function (alea) {
      var K = cases(), l = ids(function (c) { return c.p; }), k = tirer(l, alea), c = K[k];
      return k && qcm('titulaire', 'case:' + k, 'Qui est ' + c.p + ' ?', '', c.n, freres(k).filter(function (x) { return K[x].p; }).map(function (x) { return K[x].n; }),
        l.map(function (x) { return K[x].n; }), alea, { expl: c.q + '.' });
    },
    poste: function (alea) {
      var K = cases(), l = ids(function (c) { return c.p; }), k = tirer(l, alea), c = K[k];
      return k && qcm('poste', 'case:' + k, 'Quel poste occupe ' + titulaire(c) + ' ?', '', maj1(c.p), freres(k).filter(function (x) { return K[x].p; }).map(function (x) { return maj1(K[x].p); }),
        l.map(function (x) { return maj1(K[x].p); }), alea, { expl: c.q + '.' });
    },
    sigle: function (alea) {
      var K = cases(), l = ids(function (c) { return c.s; }), k = tirer(l, alea), c = K[k];
      return k && qcm('sigle', 'case:' + k, 'Que désigne le sigle ' + c.s + ' ?', '', sens(c), freres(k).filter(function (x) { return K[x].s; }).map(function (x) { return sens(K[x]); }),
        l.map(function (x) { return sens(K[x]); }), alea, { expl: c.r[0] });
    },
    rattachement: function (alea) {
      var K = cases(), O = DATA.organigramme, l = ids(function (c, x) { var p = O.parent(x); return x !== 'cema' && (p === 'cema' || ARMEES.indexOf(p) >= 0); }), k = tirer(l, alea), p = k && O.parent(k);
      // Jamais une autorité de la même chaîne parmi les mauvaises réponses (le CEMA commande aussi les forces en opérations) : une autre armée, la DGA ou le SGA.
      var autres = ARMEES.concat(['dga', 'sga']).filter(function (x) { return x !== p && x !== k && K[x]; }).map(function (x) { return ARMEES.indexOf(x) >= 0 ? K[x].c : K[x].t; });
      return k && qcm('rattachement', 'case:' + k, 'Sous quelle autorité se trouve : ' + K[k].t + ' ?', '', K[p].c, [], autres, alea, { expl: K[p].sous + '.' });
    },
    siege: function (alea) {
      var K = cases(), l = ids(function (c) { return c.ou && !/Paris|Balard|Élysée|,.*,/.test(c.ou); }), k = tirer(l, alea), c = K[k];
      return k && qcm('siege', 'case:' + k, 'Dans quelle ville siège : ' + c.t + ' ?', '', ville(c), [], l.map(function (x) { return ville(K[x]); }), alea, { expl: c.ou + '.' });
    }
  };

  /* ---------- une partie ---------- */
  function generer(jeu, type, alea, vus) {
    var g = (jeu === 'orga' ? ORGA : CARTE)[type], q, i;
    for (i = 0; g && i < 30; i++) { q = g(alea); if (q && !vus[q.ref]) { vus[q.ref] = 1; return q; } }
    return null;
  }
  /** Une partie de dix questions : la recette du quiz, mélangée. */
  function partie(jeu, alea) {
    var J = JEUX[jeu], vus = {}, qs = [], n = 0, q;
    alea = alea || Math.random;
    if (!J) return null;
    (J.rares ? J.recette : melanger(J.recette, alea)).forEach(function (t) { q = generer(jeu, t, alea, vus); if (q) qs.push(q); });
    while (qs.length < N && n++ < 40) { q = generer(jeu, tirer(J.recette, alea), alea, vus); if (q) qs.push(q); }
    if (J.rares) qs = melanger(qs, alea);
    return { jeu: jeu, qs: qs, i: 0, rep: null, score: 0, rates: [], vus: vus, record: null };
  }
  /** Une autre question à la place de la question en cours (un drapeau introuvable hors connexion). */
  function remplacer(p, alea) {
    var J = JEUX[p.jeu], types = J.recette.filter(function (t) { return t !== 'drapeau'; }), q = generer(p.jeu, tirer(types, alea || Math.random), alea || Math.random, p.vus);
    if (q && p.rep === null) p.qs[p.i] = q;
    return !!q;
  }
  function repondre(p, i) {
    var q = p.qs[p.i];
    if (!q || p.rep !== null || i < 0 || i >= q.opts.length) return false;
    p.rep = i;
    if (i === q.bon) p.score++; else p.rates.push(q);
    return true;
  }
  /** Passe à la question suivante ; à la fin, garde le meilleur score. */
  function suivante(p) {
    if (p.rep === null) return;
    p.i++; p.rep = null;
    if (p.i >= p.qs.length && p.record === null) {
      var r = records(); p.record = r[p.jeu] || 0;
      if (p.score > p.record) { r[p.jeu] = p.score; ecrire(r); }
    }
  }
  function records() { try { return JSON.parse(racine.localStorage.getItem(CLE) || '{}') || {}; } catch (e) { return {}; } }
  function ecrire(r) { try { racine.localStorage.setItem(CLE, JSON.stringify(r)); } catch (e) { /* stockage absent */ } }

  /* ---------- affichage ---------- */
  function accueil() {
    var r = records();
    return '<h2>Quiz de l\'Atlas</h2><p class="note">Des parties de dix questions, à part de la séance du jour : elles ne comptent pas dans ton suivi.</p>' +
      '<div class="jeux-choix">' + Object.keys(JEUX).map(function (k) {
        return '<button type="button" class="jeu-choix" data-jeu="' + k + '"><span class="jeu-nom">' + esc(JEUX[k].titre) + '</span><span class="jeu-sous">' + esc(JEUX[k].sous) + '</span>' +
          '<span class="jeu-record">' + (r[k] ? 'Meilleur score : ' + r[k] + ' sur ' + N : 'Pas encore joué') + '</span></button>';
      }).join('') + '</div>';
  }
  function question(p) {
    var q = p.qs[p.i], fait = p.rep !== null, dernier = p.i === p.qs.length - 1, h;
    h = '<div class="jeu-tete"><span>' + esc(JEUX[p.jeu].titre) + '</span><span>Question ' + (p.i + 1) + ' sur ' + p.qs.length + '</span></div>' +
      '<div class="jeu-barre" aria-hidden="true"><span style="width:' + Math.round(100 * p.i / p.qs.length) + '%"></span></div>' +
      '<p class="jeu-q" id="jeu-q" tabindex="-1">' + esc(q.q) + '</p>' + (q.sujet ? '<p class="jeu-sujet">' + esc(q.sujet) + '</p>' : '') +
      (q.fig ? '<div class="jeu-fig">' + q.fig + '</div>' : '') + '<div class="opts jeu-opts">';
    q.opts.forEach(function (o, i) {
      var cl = 'opt';
      if (fait) { if (i === q.bon) cl += ' juste'; else if (i === p.rep) cl += ' faux'; }
      h += '<button type="button" class="' + cl + '" data-jeu-rep="' + i + '"' + (fait ? ' disabled' : '') + '><span class="k">' + (i + 1) + '</span><span>' + esc(o) + '</span></button>';
    });
    h += '</div>';
    if (fait) {
      h += '<div class="jeu-retour" aria-live="polite"><p><b>' + (p.rep === q.bon ? 'Bonne réponse.' : 'Mauvaise réponse.') + '</b>' + (p.rep === q.bon ? '' : ' La bonne : ' + esc(q.opts[q.bon]) + '.') + '</p>' +
        (q.expl ? '<p class="jeu-expl">' + esc(q.expl) + '</p>' : '') +
        '<button type="button" class="btn primaire large" data-jeu-suite>' + (dernier ? 'Voir mon score' : 'Question suivante') + '</button></div>';
    }
    return h + '<p class="jeu-pied"><button type="button" class="lien" data-jeu-menu>Arrêter la partie</button></p>';
  }
  function fin(p) {
    var n = p.qs.length, s = p.score, h;
    h = '<p class="jeu-tete"><span>' + esc(JEUX[p.jeu].titre) + '</span></p><h2 class="jeu-score" id="jeu-q" tabindex="-1">' + s + ' sur ' + n + '</h2>' +
      '<p>' + (s === n ? 'Sans faute.' : s >= 8 ? 'Très bien.' : s >= 5 ? 'Pas mal : relis les réponses manquées.' : 'À retravailler : relis les réponses manquées.') + ' ' +
      (s > p.record ? 'Nouveau record.' : 'Ton record : ' + p.record + ' sur ' + n + '.') + '</p>';
    if (p.rates.length) h += '<h3 class="jeu-revoir">À revoir</h3><ul class="jeu-rates">' + p.rates.map(function (q) {
      return '<li><span>' + esc(q.q + (q.sujet ? ' ' + q.sujet : '')) + '</span><b>' + esc(q.opts[q.bon]) + '</b></li>';
    }).join('') + '</ul>';
    return h + '<div class="rangee espace"><button type="button" class="btn primaire" data-jeu="' + p.jeu + '">Rejouer</button><button type="button" class="btn" data-jeu-menu>Choisir un autre quiz</button></div>';
  }
  /** Le bloc de l'onglet Quiz de l'Atlas. e : { p }, la partie en cours ou null. */
  function bloc(e) {
    var p = e && e.p;
    return '<div class="bloc jeux-bloc" id="jeux">' + (!p ? accueil() : p.i >= p.qs.length ? fin(p) : question(p)) + '</div>';
  }

  var E = { p: null };
  function brancher() {
    var doc = racine.document;
    function redessiner(cible) {
      var b = doc.getElementById('jeux');
      if (!b) return;
      b.outerHTML = bloc(E);
      var f = doc.querySelector(cible || '#jeu-q');
      if (f) f.focus({ preventScroll: true });
      b = doc.getElementById('jeux');
      if (b && b.getBoundingClientRect().top < 0) b.scrollIntoView({ block: 'start' });
    }
    function choisir(i) { if (E.p && repondre(E.p, i)) redessiner('[data-jeu-suite]'); }
    doc.addEventListener('click', function (ev) {
      var t = ev.target && ev.target.closest ? ev.target.closest('#jeux [data-jeu], #jeux [data-jeu-rep], #jeux [data-jeu-suite], #jeux [data-jeu-menu]') : null;
      if (!t) return;
      if (t.hasAttribute('data-jeu')) { E.p = partie(t.getAttribute('data-jeu')); return redessiner(); }
      if (t.hasAttribute('data-jeu-rep')) return choisir(+t.getAttribute('data-jeu-rep'));
      if (t.hasAttribute('data-jeu-suite')) { if (E.p) suivante(E.p); return redessiner(); }
      E.p = null; redessiner('.jeu-choix');
    });
    doc.addEventListener('keydown', function (ev) {
      var t = ev.target, tag = t && t.tagName ? t.tagName : '', k = parseInt(ev.key, 10);
      if (!E.p || !doc.getElementById('jeux') || /^(INPUT|SELECT|TEXTAREA)$/.test(tag) || ev.metaKey || ev.ctrlKey || ev.altKey || E.p.i >= E.p.qs.length) return;
      if (E.p.rep === null && k >= 1 && k <= E.p.qs[E.p.i].opts.length) { ev.preventDefault(); choisir(k - 1); }
    });
    /* Un drapeau introuvable, hors connexion et jamais vu : une autre question à la place. */
    doc.addEventListener('error', function (ev) {
      var t = ev.target;
      if (t && t.tagName === 'IMG' && t.classList.contains('jeu-drapeau') && E.p && remplacer(E.p)) redessiner();
    }, true);
  }

  DATA.jeux = { JEUX: JEUX, N: N, CLE: CLE, CARTE: CARTE, ORGA: ORGA, etats: etats, partie: partie, remplacer: remplacer, repondre: repondre, suivante: suivante,
    records: records, bloc: function (e) { return bloc(e || E); }, etat: function () { return E; }, brancher: brancher };
})(typeof window !== 'undefined' ? window : globalThis);
