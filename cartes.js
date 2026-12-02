/* Plan de vol : la carte du monde de l'accueil. Le fond (carte/monde.js) et les pays (carte/pays.js) sont des données ;
   ce fichier dessine la carte, rapproche chaque pays des titres d'actualité et des fiches, et répond au survol, au toucher et à la recherche.
   Tout sauf brancher() se teste sans navigateur. */
(function (racine) {
  'use strict';
  var DATA = racine.PDV || (racine.PDV = { packs: [], sujets: [] });
  var LETTRE = '0-9A-Za-zÀ-ÖØ-öø-ÿŒœ';   // ce qui colle à un mot ; tout le reste le sépare
  /* b : la zone montrée (longitudes et latitudes extrêmes) ; m : la zone où un pays doit avoir son centre pour qu'on l'y montre, si elle diffère. */
  var REGIONS = [
    { id: 'monde', nom: 'Monde' },
    { id: 'europe', nom: 'Europe', b: [-25, 34, 45, 71], m: [-25, 35, 45, 72] },
    { id: 'orient', nom: 'Moyen-Orient', b: [24, 11, 64, 43], m: [34, 12, 63, 42] },
    { id: 'afrique', nom: 'Afrique', b: [-20, -36, 60, 38], m: [-26, -36, 60, 38] },
    { id: 'asie', nom: 'Asie', b: [45, -11, 150, 56] },
    { id: 'amnord', nom: 'Amérique du Nord', b: [-170, 5, -45, 75], m: [-170, 13, -10, 84] },
    { id: 'amsud', nom: 'Amérique du Sud', b: [-95, -56, -30, 15], m: [-95, -60, -25, 13] },
    { id: 'oceanie', nom: 'Océanie', b: [108, -48, 180, 8], m: [112, -48, 180, -5] }
  ];
  var CALQUES = [['', 'Aucune organisation'], ['otan', 'OTAN'], ['ue', 'Union européenne'], ['brics', 'BRICS'], ['ocs', 'OCS'], ['g20', 'G20'],
    ['nuc', 'Puissances nucléaires'], ['aes', 'Alliance des États du Sahel']];
  var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  var STATUTS = {   // les États dont le statut se discute
    TW: 'Statut disputé : la Chine la revendique ; la France, comme la plupart des États, ne la reconnaît pas comme État.',
    PS: 'État observateur à l\'ONU, reconnu par la France depuis le 22 septembre 2025.',
    XK: 'Indépendance reconnue par la France ; le Kosovo n\'est pas membre de l\'ONU.',
    VA: 'Le Saint-Siège est observateur permanent à l\'ONU.'
  };
  var ILE = 2.4, CIBLE = 7;   // rayons à l'écran, en pixels de la carte entière, d'une petite île et de sa zone sensible

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’'-]/g, ' ').replace(/\s+/g, ' ').trim(); }
  /** Le texte échappé, avec les espaces insécables de la typographie française devant ; : ! ? */
  function txt(s) { return esc(s).replace(/ ([;:!?])/g, '\u00a0$1'); }
  function dateFr(iso) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ''); return m ? (+m[3] === 1 ? '1er' : +m[3]) + ' ' + MOIS[+m[2] - 1] + ' ' + m[1] : ''; }

  /* ---------- données ---------- */
  function pays() { return DATA.pays || { org: {}, etats: {}, territoires: {}, sauf: {}, retenir: {} }; }
  /** Ce que la carte sait d'un code : { code, nom, etat, capitale, chefs, statut, parent, k }. null si inconnu. */
  function info(code) {
    var P = pays(), e = P.etats[code], t = P.territoires[code];
    if (e) return { code: code, nom: e[0], etat: true, capitale: e[1], chefs: e[2], k: e[3] };
    if (t) return { code: code, nom: t[0], etat: false, statut: t[1], parent: t[2], k: t[3] };
    return null;
  }
  /** Les dirigeants : [[titre, nom], ...]. */
  function chefs(code) {
    var e = info(code);
    return e && e.chefs ? e.chefs.split(';').map(function (s) { var i = s.indexOf('|'); return [s.slice(0, i), s.slice(i + 1)]; }) : [];
  }
  /** Les organisations dont le pays est membre : [[id, libellé], ...], dans l'ordre de carte/pays.js. */
  function organisations(code) {
    var O = pays().org, r = [], k;
    for (k in O) if (Object.prototype.hasOwnProperty.call(O, k) && (' ' + O[k][1] + ' ').indexOf(' ' + code + ' ') >= 0) r.push([k, O[k][0]]);
    return r;
  }
  function membres(org) { var o = pays().org[org]; return o ? o[1].split(' ') : []; }
  /** Tous les pays et territoires, triés par nom : [[code, nom], ...]. */
  function liste() {
    var P = pays(), r = [], k;
    for (k in P.etats) r.push([k, P.etats[k][0]]);
    for (k in P.territoires) r.push([k, P.territoires[k][0]]);
    return r.sort(function (a, b) { return a[1].localeCompare(b[1], 'fr'); });
  }
  /** Le code d'un nom tapé dans la recherche, sans tenir compte des accents ni des majuscules. */
  function chercher(texte) {
    var q = norm(texte), l = liste(), i;
    if (!q) return null;
    for (i = 0; i < l.length; i++) if (norm(l[i][1]) === q) return l[i][0];
    return null;
  }

  /* ---------- un pays cité dans un texte ---------- */
  var MOTIFS = {};
  function motif(code) {
    if (Object.prototype.hasOwnProperty.call(MOTIFS, code)) return MOTIFS[code];
    var e = info(code), x = pays().sauf[code];
    MOTIFS[code] = e && e.k ? { m: new RegExp('(?:^|[^' + LETTRE + '])(?:' + e.k + ')(?![' + LETTRE + '])'), x: x ? new RegExp(x, 'g') : null } : null;
    return MOTIFS[code];
  }
  /** Le texte parle-t-il de ce pays ? Les mots-clés de carte/pays.js, avec les exceptions (« fleuve Niger », « Soudan du Sud »…). */
  function cite(code, texte) {
    var r = motif(code), t = String(texte || '').replace(/[’‘]/g, '\'');
    if (!r) return false;
    if (r.x) t = t.replace(r.x, ' ');
    return r.m.test(t);
  }
  /** Les titres d'actualité qui parlent du pays, du plus récent au plus ancien, trois au plus. news : { articles, fil }. */
  function actusDe(code, news) {
    var vus = {}, r = [];
    if (!news) return r;
    (news.articles || []).concat(news.fil || []).forEach(function (a) {
      if (!a || !a.u || vus[a.u] || !cite(code, a.t)) return;
      vus[a.u] = 1; r.push(a);
    });
    r.sort(function (a, b) { return (Date.parse(b.d) || 0) - (Date.parse(a.d) || 0); });
    return r.slice(0, 3);
  }
  var FICHES = {};
  /** Les fiches qui parlent du pays : d'abord celles qui le nomment dans leur titre, six au plus. Rien pour la France, présente partout. */
  function fichesDe(code, packs) {
    if (code === 'FR') return [];
    if (!packs && FICHES[code]) return FICHES[code];
    var r = [], i = 0;
    (packs || DATA.packs || []).forEach(function (p) {
      (p.faits || []).forEach(function (f) {
        var titre = cite(code, f.t);
        if (titre || cite(code, [f.d, f.q, f.a, f.r, f.o].join(' '))) r.push({ f: f, p: p, s: titre ? 2 : 1, i: i++ });
      });
    });
    r.sort(function (a, b) { return b.s - a.s || a.i - b.i; });
    r = r.slice(0, 6).map(function (x) { return { id: x.f.id, t: x.f.t, pack: x.p.titre }; });
    if (!packs) FICHES[code] = r;
    return r;
  }

  /* ---------- géométrie ---------- */
  /** La projection Natural Earth de outils/carte.mjs, refaite ici : [x, y] dans le repère de la carte. */
  function projeter(lon, lat) {
    var M = DATA.monde, l = lon * Math.PI / 180, p = lat * Math.PI / 180, p2 = p * p, p4 = p2 * p2;
    return [M.tx + M.k * l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4))),
      M.ty - M.k * p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)))];
  }
  function region(id) { for (var i = 0; i < REGIONS.length; i++) if (REGIONS[i].id === id) return REGIONS[i]; return REGIONS[0]; }
  /** Le rectangle [x0, y0, x1, y1] qui contient une zone [lon0, lat0, lon1, lat1] une fois projetée. */
  function boite(b) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, i;
    function prendre(lon, lat) { var q = projeter(lon, lat); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
    for (i = 0; i <= 24; i++) {   // le bord de la zone, échantillonné : la projection courbe les méridiens
      var lon = b[0] + i * (b[2] - b[0]) / 24, lat = b[1] + i * (b[3] - b[1]) / 24;
      prendre(lon, b[1]); prendre(lon, b[3]); prendre(b[0], lat); prendre(b[2], lat);
    }
    return [x0, y0, x1, y1];
  }
  /** Le cadre [x, y, largeur, hauteur] d'une région, aux proportions de la carte entière et sans en sortir. */
  function cadre(id) {
    var M = DATA.monde, b = region(id).b;
    if (!b) return [0, 0, M.l, M.h];
    var q = boite(b), x0 = q[0], y0 = q[1], w = q[2] - q[0], h = q[3] - q[1], ratio = M.l / M.h;
    if (w / h > ratio) { y0 -= (w / ratio - h) / 2; h = w / ratio; } else { x0 -= (h * ratio - w) / 2; w = h * ratio; }
    if (w >= M.l || h >= M.h) return [0, 0, M.l, M.h];
    x0 = Math.max(0, Math.min(x0, M.l - w)); y0 = Math.max(0, Math.min(y0, M.h - h));
    return [x0, y0, w, h].map(function (v) { return Math.round(v * 10) / 10; });
  }
  /** La région où montrer un pays : la plus petite dont la zone contient son centre géographique, sinon le monde entier. */
  function regionDe(code) {
    var c = (DATA.monde.c || {})[code], r = 'monde', aire = Infinity, i, z, a;
    if (!c) return r;
    for (i = 1; i < REGIONS.length; i++) {
      z = REGIONS[i].m || REGIONS[i].b; a = (z[2] - z[0]) * (z[3] - z[1]);
      if (c[0] >= z[0] && c[0] <= z[2] && c[1] >= z[1] && c[1] <= z[3] && a < aire) { r = REGIONS[i].id; aire = a; }
    }
    return r;
  }
  var CONTOUR = '';
  function contour() {   // le bord du monde dans la projection : la mer
    if (CONTOUR) return CONTOUR;
    var p = [], lat;
    for (lat = 90; lat >= -90; lat -= 5) p.push(projeter(-180, lat));
    for (lat = -90; lat <= 90; lat += 5) p.push(projeter(180, lat));
    CONTOUR = 'M' + p.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join('L') + 'Z';
    return CONTOUR;
  }

  /* ---------- dessin ---------- */
  /** Les classes d'un pays selon l'état : membre de l'organisation coloriée, choisi. */
  function classes(code, e) {
    var c = 'pays';
    if (e.calque && membres(e.calque).indexOf(code) >= 0) c += ' membre';
    else if (e.calque === 'nuc' && code === 'IL') c += ' doute';
    if (code === e.choix) c += ' choisi';
    return c;
  }
  /** La carte en SVG. e : { region, calque, choix, vb }. */
  function svg(e) {
    var M = DATA.monde, vb = e.vb || cadre(e.region), s = vb[2] / M.l, h, k;
    h = '<svg class="carte-svg" viewBox="' + vb.join(' ') + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Carte du monde : survole ou touche un pays, ou cherche-le par son nom">' +
      '<defs><pattern id="carte-hachures" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="4" class="h-fond"/><rect width="2" height="4" class="h-trait"/></pattern></defs>' +
      '<path class="mer" d="' + contour() + '"/>';
    for (k in M.d) if (Object.prototype.hasOwnProperty.call(M.d, k)) h += '<path class="' + classes(k, e) + '" data-p="' + k + '" d="' + M.d[k] + '"/>';
    for (k in M.pts) if (Object.prototype.hasOwnProperty.call(M.pts, k)) {
      var p = M.pts[k];
      h += '<circle class="ile ' + classes(k, e) + '" data-p="' + k + '" cx="' + p[0] + '" cy="' + p[1] + '" r="' + (ILE * s).toFixed(2) + '"/>' +
        '<circle class="cible" data-p="' + k + '" cx="' + p[0] + '" cy="' + p[1] + '" r="' + (CIBLE * s).toFixed(2) + '"/>';
    }
    return h + '</svg>';
  }
  function legende(calque) {
    var n = membres(calque).length, nom = '';
    CALQUES.forEach(function (c) { if (c[0] === calque) nom = c[1]; });
    if (!calque) return 'Survole un pays, ou touche-le sur téléphone, pour voir son drapeau, ses dirigeants, l\'actualité et les fiches qui en parlent.';
    if (calque === 'nuc') return 'En couleur, les ' + n + ' puissances nucléaires déclarées ; Israël, qui n\'a jamais déclaré son arsenal, est hachuré.';
    if (calque === 'ue') return 'En couleur, les ' + n + ' États membres de l\'Union européenne.';
    if (calque === 'aes') return 'En couleur, les ' + n + ' États de l\'Alliance des États du Sahel.';
    return 'En couleur, les ' + n + ' membres ' + (calque === 'otan' || calque === 'ocs' ? 'de l\'' : 'du ') + nom + '.';
  }
  function depuis(iso) { return DATA.actualites && DATA.actualites.depuis ? DATA.actualites.depuis(iso) : ''; }
  /** Le panneau d'un pays. o : { news } ; sans code, le mode d'emploi. */
  function panneau(code, o) {
    o = o || {};
    var e = info(code), P = pays(), h, r, a, f;
    if (!e) return '<p class="carte-aide">' + txt(legende('')) + '</p><p class="note espace">Dirigeants vérifiés le ' + esc(dateFr(P.maj)) + '.</p>';
    h = '<div class="pays-tete">' + (code === 'EH' ? '<span class="drapeau vide" aria-hidden="true"></span>'
      : '<img class="drapeau" src="carte/drapeaux/' + code.toLowerCase() + '.svg" alt="" width="48" height="36" decoding="async">') +
      '<div><h3>' + esc(e.nom) + '</h3><p class="pays-sous">' + txt(e.etat ? 'Capitale : ' + e.capitale : e.statut) + '</p></div></div>';
    if (!e.etat && e.parent && info(e.parent)) h += '<p class="pays-ligne">Rattachement : <button class="lien" data-carte-pays="' + e.parent + '">' + esc(info(e.parent).nom) + '</button></p>';
    if (STATUTS[code]) h += '<p class="pays-ligne">' + txt(STATUTS[code]) + '</p>';
    r = chefs(code);
    if (r.length) h += '<dl class="pays-chefs">' + r.map(function (c) { return '<dt>' + txt(c[0]) + '</dt><dd>' + txt(c[1]) + '</dd>'; }).join('') + '</dl>';
    a = organisations(code);
    if (a.length) h += '<p class="pays-orgs">' + a.map(function (x) { return '<span>' + esc(x[1]) + '</span>'; }).join('') + '</p>';
    if (P.retenir[code]) h += '<h4>À retenir</h4><ul class="pays-retenir">' + P.retenir[code].map(function (t) { return '<li>' + txt(t) + '</li>'; }).join('') + '</ul>';
    a = actusDe(code, o.news);
    if (a.length) {
      h += '<h4>Dans l\'actualité</h4><ul class="pays-actu">' + a.map(function (x) {
        var q = depuis(x.d);
        return '<li><a href="' + esc(x.u) + '" target="_blank" rel="noopener">' + txt(x.t) + '</a><span>' + esc(x.s) + (q ? ', ' + esc(q) : '') + '</span></li>';
      }).join('') + '</ul>';
    }
    f = fichesDe(code);
    if (f.length) h += '<h4>Fiches liées</h4><ul class="pays-fiches">' + f.map(function (x) {
      return '<li><button class="lien" data-a="fiche-voir" data-id="' + esc(x.id) + '">' + txt(x.t) + '</button><span>' + esc(x.pack) + '</span></li>';
    }).join('') + '</ul>';
    return h;
  }
  /** Le bloc de l'accueil. e : { region, calque, choix, vb, news }. */
  function bloc(e) {
    var h = '<div class="bloc carte-bloc" id="carte"><div class="carte-tete"><h2>Carte du monde</h2><div class="onglets carte-regions" role="group" aria-label="Région affichée">';
    REGIONS.forEach(function (r) { h += '<button type="button" data-carte-region="' + r.id + '" aria-pressed="' + (r.id === e.region) + '">' + r.nom + '</button>'; });
    h += '</div></div><div class="carte-outils"><input class="champ" id="carte-q" type="search" list="carte-liste" placeholder="Chercher un pays" aria-label="Chercher un pays sur la carte" autocomplete="off" spellcheck="false">' +
      '<datalist id="carte-liste">' + liste().map(function (x) { return '<option value="' + esc(x[1]) + '"></option>'; }).join('') + '</datalist>' +
      '<select id="carte-calque" aria-label="Colorier les membres d\'une organisation">' + CALQUES.map(function (c) {
        return '<option value="' + c[0] + '"' + (c[0] === e.calque ? ' selected' : '') + '>' + c[1] + '</option>';
      }).join('') + '</select></div>';
    h += '<div class="carte-corps"><div class="carte-fond">' + svg(e) + '<span class="carte-bulle" hidden></span></div>' +
      '<div class="carte-pays" id="carte-pays" aria-live="polite">' + panneau(e.choix, e) + '</div></div>';
    h += '<p class="note espace carte-legende" id="carte-legende">' + esc(e.calque ? legende(e.calque) : 'Frontières selon les positions de la France et de l\'ONU. Fond Natural Earth, drapeaux flag-icons.') + '</p>';
    return h + '</div>';
  }

  /* ---------- page ---------- */
  var E = { region: 'monde', calque: '', choix: null, vb: null };   // l'état de la carte, gardé d'un affichage de l'accueil à l'autre
  function etat() { return { region: E.region, calque: E.calque, choix: E.choix, vb: E.vb, news: DATA.actualites && DATA.actualites.courantes }; }

  /** Branche la carte sur la page : survol à la souris, toucher, recherche, régions et calques. visible() dit si l'accueil est affiché. */
  function brancher(visible) {
    var doc = racine.document, survol = null, anim = 0;
    var calme = racine.matchMedia && racine.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function el(id) { return doc.getElementById(id); }
    function montrer(code) { var p = el('carte-pays'); if (p) p.innerHTML = panneau(code, etat()); }
    function marquer() {
      var l = doc.querySelectorAll('#carte [data-p]'), i, n;
      for (i = 0; i < l.length; i++) {
        n = l[i];
        if (n.classList.contains('cible')) continue;
        n.setAttribute('class', (n.tagName.toLowerCase() === 'circle' ? 'ile ' : '') + classes(n.getAttribute('data-p'), E));
      }
    }
    function rayons(vb) {
      var s = vb[2] / DATA.monde.l, l = doc.querySelectorAll('#carte circle'), i;
      for (i = 0; i < l.length; i++) l[i].setAttribute('r', ((l[i].classList.contains('cible') ? CIBLE : ILE) * s).toFixed(2));
    }
    function cadrer(id) {
      var s = doc.querySelector('#carte .carte-svg'), de = E.vb || cadre(E.region), vers = cadre(id), t0 = 0;
      E.region = id; E.vb = vers;
      var b = doc.querySelectorAll('#carte [data-carte-region]');
      for (var i = 0; i < b.length; i++) b[i].setAttribute('aria-pressed', String(b[i].getAttribute('data-carte-region') === id));
      if (!s) return;
      if (anim) racine.cancelAnimationFrame(anim);
      function poser(vb) { s.setAttribute('viewBox', vb.map(function (v) { return v.toFixed(1); }).join(' ')); rayons(vb); }
      if (calme || !racine.requestAnimationFrame) return poser(vers);
      function pas(t) {
        if (!t0) t0 = t;
        var x = Math.min(1, (t - t0) / 350), k = x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
        poser(de.map(function (v, j) { return v + (vers[j] - v) * k; }));
        anim = x < 1 ? racine.requestAnimationFrame(pas) : 0;
      }
      anim = racine.requestAnimationFrame(pas);
    }
    function choisir(code, zoomer) {
      E.choix = code;
      marquer(); montrer(code);
      if (zoomer && code) { var r = regionDe(code); if (r !== E.region) cadrer(r); }
    }
    function bulle(texte, ev) {
      var b = doc.querySelector('#carte .carte-bulle'), f = doc.querySelector('#carte .carte-fond');
      if (!b || !f) return;
      if (!texte) { b.hidden = true; return; }
      var r = f.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
      b.textContent = texte; b.hidden = false;
      b.style.left = Math.min(Math.max(x, 0), r.width) + 'px';
      b.style.top = Math.max(y - 12, 0) + 'px';
      b.classList.toggle('gauche', x > r.width - 140);
    }
    doc.addEventListener('pointerover', function (ev) {
      if (ev.pointerType === 'touch' || !visible()) return;
      var t = ev.target && ev.target.closest ? ev.target.closest('#carte [data-p]') : null;
      if (!t) return;
      var c = t.getAttribute('data-p');
      if (c !== survol) { survol = c; montrer(c); }
    });
    doc.addEventListener('pointermove', function (ev) {
      if (ev.pointerType === 'touch') return;
      var t = ev.target && ev.target.closest ? ev.target.closest('#carte [data-p]') : null, e = t && info(t.getAttribute('data-p'));
      if (t || (ev.target && ev.target.closest && ev.target.closest('#carte .carte-fond'))) bulle(e ? e.nom : '', ev);
    });
    doc.addEventListener('pointerout', function (ev) {
      var f = ev.target && ev.target.closest ? ev.target.closest('#carte .carte-fond') : null;
      if (!f || (ev.relatedTarget && f.contains(ev.relatedTarget))) return;
      bulle('', ev);
      if (survol !== null) { survol = null; montrer(E.choix); }
    });
    doc.addEventListener('click', function (ev) {
      var t = ev.target && ev.target.closest ? ev.target.closest('#carte [data-p], #carte [data-carte-region], #carte [data-carte-pays]') : null;
      if (!t) return;
      if (t.hasAttribute('data-carte-region')) return cadrer(t.getAttribute('data-carte-region'));
      if (t.hasAttribute('data-carte-pays')) return choisir(t.getAttribute('data-carte-pays'), true);
      survol = null;
      choisir(t.getAttribute('data-p'), false);
    });
    doc.addEventListener('input', function (ev) {
      if (!ev.target || ev.target.id !== 'carte-q') return;
      var c = chercher(ev.target.value);
      if (c) choisir(c, true);
    });
    doc.addEventListener('change', function (ev) {
      if (!ev.target || ev.target.id !== 'carte-calque') return;
      E.calque = ev.target.value;
      marquer();
      var l = el('carte-legende'); if (l) l.textContent = E.calque ? legende(E.calque) : 'Frontières selon les positions de la France et de l\'ONU. Fond Natural Earth, drapeaux flag-icons.';
    });
    /* Les titres d'actualité arrivent après l'affichage : le panneau ouvert les reprend. */
    doc.addEventListener('pdv-actualites', function () { if (visible() && el('carte-pays')) montrer(survol || E.choix); });
    /* Un drapeau introuvable (hors connexion, jamais vu) : un cadre vide à la place. */
    doc.addEventListener('error', function (ev) {
      var t = ev.target;
      if (t && t.tagName === 'IMG' && t.classList.contains('drapeau')) { var s = doc.createElement('span'); s.className = 'drapeau vide'; t.parentNode.replaceChild(s, t); }
    }, true);
  }

  DATA.cartes = { REGIONS: REGIONS, CALQUES: CALQUES, info: info, chefs: chefs, organisations: organisations, membres: membres, liste: liste, chercher: chercher,
    cite: cite, actusDe: actusDe, fichesDe: fichesDe, projeter: projeter, cadre: cadre, regionDe: regionDe, svg: svg, legende: legende,
    panneau: panneau, bloc: function (e) { return bloc(e || etat()); }, etat: function () { return E; }, brancher: brancher };
})(typeof window !== 'undefined' ? window : globalThis);
