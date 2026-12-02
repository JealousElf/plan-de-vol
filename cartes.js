/* Plan de vol : la carte du monde de l'Atlas. Le fond (carte/monde.js), les pays (carte/pays.js) et les bases aériennes (carte/bases.js) sont des données ;
   ce fichier dessine la carte, rapproche chaque pays des titres d'actualité et des fiches, place les bases et répond au survol, au toucher et à la recherche.
   Tout sauf brancher() se teste sans navigateur. */
(function (racine) {
  'use strict';
  var DATA = racine.PDV || (racine.PDV = { packs: [], sujets: [] });
  var LETTRE = '0-9A-Za-zÀ-ÖØ-öø-ÿŒœ';   // ce qui colle à un mot ; tout le reste le sépare
  /* b : la zone montrée (longitudes et latitudes extrêmes) ; m : la zone où un pays doit avoir son centre pour qu'on l'y montre, si elle diffère ;
     seul : une région qu'on ne choisit jamais pour montrer un pays (la France, cadrée pour ses bases aériennes). */
  var REGIONS = [
    { id: 'monde', nom: 'Monde' },
    { id: 'france', nom: 'France', b: [-5.8, 40.9, 10.2, 51.8], seul: true },
    { id: 'europe', nom: 'Europe', b: [-25, 34, 45, 71], m: [-25, 35, 45, 72] },
    { id: 'orient', nom: 'Moyen-Orient', b: [24, 11, 64, 43], m: [34, 12, 63, 42] },
    { id: 'afrique', nom: 'Afrique', b: [-20, -36, 60, 38], m: [-26, -36, 60, 38] },
    { id: 'asie', nom: 'Asie', b: [45, -11, 150, 56] },
    { id: 'amnord', nom: 'Amérique du Nord', b: [-170, 5, -45, 75], m: [-170, 13, -10, 84] },
    { id: 'amsud', nom: 'Amérique du Sud', b: [-95, -56, -30, 15], m: [-95, -60, -25, 13] },
    { id: 'oceanie', nom: 'Océanie', b: [108, -48, 180, 8], m: [112, -48, 180, -5] }
  ];
  var CALQUES = [['', 'Aucun calque'], ['presence', 'Forces françaises présentes'], ['rafale', 'Clients du Rafale'], ['otan', 'OTAN'], ['ue', 'Union européenne'],
    ['brics', 'BRICS'], ['ocs', 'OCS'], ['g20', 'G20'], ['nuc', 'Puissances nucléaires'], ['aes', 'Alliance des États du Sahel']];
  var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  var STATUTS = {   // les États dont le statut se discute
    TW: 'Statut disputé : la Chine la revendique ; la France, comme la plupart des États, ne la reconnaît pas comme État.',
    PS: 'État observateur à l\'ONU, reconnu par la France depuis le 22 septembre 2025.',
    XK: 'Indépendance reconnue par la France ; le Kosovo n\'est pas membre de l\'ONU.',
    VA: 'Le Saint-Siège est observateur permanent à l\'ONU.'
  };
  var ILE = 2.4, CIBLE = 7;   // rayons à l'écran, en pixels de la carte entière, d'une petite île et de sa zone sensible
  var BASE = 6, BASE_CIBLE = 11;   // de même pour une base aérienne
  var FOND = 'Frontières selon les positions de la France et de l\'ONU. Fond Natural Earth, drapeaux flag-icons.';
  var LEGENDE_BASES = 'Les points cerclés de blanc sont les bases de l\'armée de l\'Air et de l\'Espace : survole-les ou touche-les.';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’'-]/g, ' ').replace(/\s+/g, ' ').trim(); }
  /** Le texte échappé, avec les espaces insécables de la typographie française devant ; : ! ? */
  function txt(s) { return esc(s).replace(/ ([;:!?])/g, '\u00a0$1').replace(/(\d) (?=\d{3}\b)/g, '$1\u00a0'); }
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
  function membres(org) {
    var P = pays(), F = P.france || {}, o = P.org[org];
    if (org === 'presence') return Object.keys(F.presence || {}).concat((F.souverainete || '').split(' ').filter(Boolean));
    if (org === 'rafale') return Object.keys(F.rafale || {});
    return o ? o[1].split(' ') : [];
  }
  /** Avec la France : les lignes du panneau, des alliances aux faits marquants. [] pour la France elle-même. */
  function avecLaFrance(code) {
    var F = pays().france || {}, r = [], e = info(code), otan, ue;
    if (!e || code === 'FR') return r;
    if (F.traites && F.traites[code]) r.push(F.traites[code]);
    otan = membres('otan').indexOf(code) >= 0; ue = membres('ue').indexOf(code) >= 0;
    if (otan || ue) r.push('Alliée de la France au sein ' + (otan && ue ? 'de l\'OTAN et de l\'Union européenne.' : otan ? 'de l\'OTAN.' : 'de l\'Union européenne.'));
    if ((' ' + (F.accords || '') + ' ').indexOf(' ' + code + ' ') >= 0) r.push('Liée à la France par un accord de défense.');
    if (F.presence && F.presence[code]) r.push(F.presence[code]);
    if (!e.etat && e.parent === 'FR' && (' ' + (F.souverainete || '') + ' ').indexOf(' ' + code + ' ') >= 0) r.push('Des forces de souveraineté françaises y sont stationnées.');
    if (F.rafale && Object.prototype.hasOwnProperty.call(F.rafale, code)) r.push('Client du Rafale' + (F.rafale[code] ? ' : ' + F.rafale[code].charAt(0).toLowerCase() + F.rafale[code].slice(1) : '.'));
    return r.concat((F.faits && F.faits[code]) || []);
  }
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
      if (REGIONS[i].seul) continue;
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
    return h + (e.bases ? calqueBases(vb, e.base) : '') + '</svg>';
  }
  /* ---------- bases aériennes (carte/bases.js) ---------- */
  function bases() { return (DATA.bases && DATA.bases.l) || []; }
  function base(id) { var l = bases(), i; for (i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }
  /** Les appareils d'une base, tirés des parenthèses de ses escadrons, sans doublon. */
  function appareils(b) {
    var r = [];
    (b && b.u || []).forEach(function (u) {
      var m = /\(([^)]*)\)$/.exec(u);
      if (m) m[1].split(', ').forEach(function (a) { if (r.indexOf(a) < 0) r.push(a); });
    });
    return r;
  }
  /** Ce que dit la bulle au survol : la base et ses appareils. */
  function etiquette(b) { var a = appareils(b); return b.d + ' ' + b.nom + (a.length ? ' : ' + a.slice(0, 3).join(', ') + (a.length > 3 ? ', etc.' : '') : ''); }
  function nature(b) { return b.d === 'BAP' ? 'Base aérienne projetée' : b.d.indexOf('DA') === 0 ? 'Détachement air' : 'Base aérienne'; }
  /** Les bases sur la carte : un point par base, puis, au-dessus, les zones sensibles. */
  function calqueBases(vb, choisie) {
    var s = vb[2] / DATA.monde.l, l = bases(), h = '<g class="bases">', c = '';
    l.forEach(function (b) {
      var q = projeter(b.x[0], b.x[1]), xy = '" cx="' + q[0].toFixed(2) + '" cy="' + q[1].toFixed(2) + '" r="';
      h += '<circle class="base ' + b.z + (b.id === choisie ? ' choisie' : '') + '" data-base="' + b.id + xy + ((b.id === choisie ? BASE * 1.5 : BASE) * s).toFixed(2) + '"/>';
      c += '<circle class="cible-base" data-base="' + b.id + xy + (BASE_CIBLE * s).toFixed(2) + '"/>';
    });
    return h + c + '</g>';
  }
  var ZONES = [['metro', 'En métropole'], ['om', 'Outre-mer'], ['etr', 'À l\'étranger']];
  /** Les boutons des bases ; groupes : rangées par métropole, outre-mer, étranger. */
  function puces(l, groupes) {
    function bouton(b) { return '<button type="button" class="base-puce" data-carte-base="' + b.id + '">' + esc(b.d + ' ' + b.nom) + '</button>'; }
    if (!groupes) return '<p class="bases-puces">' + l.map(bouton).join('') + '</p>';
    return ZONES.map(function (z) {
      var m = l.filter(function (b) { return b.z === z[0]; });
      return m.length ? '<p class="bases-zone">' + z[1] + '</p><p class="bases-puces">' + m.map(bouton).join('') + '</p>' : '';
    }).join('');
  }
  /** La fiche d'une base : où, ce qu'elle abrite, ses escadrons et leurs appareils. */
  function carteBase(id) {
    var b = base(id), h, t;
    if (!b) return '';
    h = '<div class="pays-tete"><span class="base-insigne" aria-hidden="true">' + esc(b.d === 'BAP' ? 'BAP' : b.d.slice(3)) + '</span><div><h3>' +
      esc(b.d === 'BAP' ? 'Base aérienne projetée' : b.d + ' ' + b.nom) + '</h3><p class="pays-sous">' + esc(b.d === 'BAP' ? b.o : nature(b) + ', ' + b.o) + '</p></div></div>';
    t = info(b.p);
    if (b.p !== 'FR' && t) h += '<p class="pays-ligne">' + (b.z === 'om' ? 'Outre-mer' : 'À l\'étranger') + ' : <button class="lien" data-carte-pays="' + b.p + '">' + esc(t.nom) + '</button></p>';
    if (b.r) h += '<p class="base-role">' + txt(b.r) + '</p>';
    if (b.u.length) h += '<h4>Escadrons et appareils</h4><ul class="pays-retenir">' + b.u.map(function (u) { return '<li>' + txt(u) + '</li>'; }).join('') + '</ul>';
    return h + '<p class="note espace">Escadrons et appareils selon la synthèse officielle de l\'armée de l\'Air et de l\'Espace (mai 2025) ; emplacement approché.</p>' +
      '<p class="pays-ligne"><button class="lien" data-carte-pays="FR">Toutes les bases aériennes</button></p>';
  }
  /** L'identifiant d'une base tapée dans la recherche : « BA 113 Saint-Dizier-Robinson », « BA 113 » ou « Saint-Dizier-Robinson ». */
  function chercherBase(texte) {
    var q = norm(texte), l = bases(), i;
    if (!q) return null;
    for (i = 0; i < l.length; i++) if (norm(l[i].d + ' ' + l[i].nom) === q || (l[i].d !== 'BAP' && norm(l[i].d) === q) || norm(l[i].nom) === q) return l[i].id;
    return null;
  }
  function legendeComplete(e) { return (e.calque ? legende(e.calque) : FOND) + (e.bases ? ' ' + LEGENDE_BASES : ''); }
  function legende(calque) {
    var n = membres(calque).length, nom = '';
    CALQUES.forEach(function (c) { if (c[0] === calque) nom = c[1]; });
    if (!calque) return 'Survole un pays, ou touche-le sur téléphone, pour voir son drapeau, ses dirigeants, sa relation avec la France, l\'actualité et les fiches qui en parlent.';
    if (calque === 'nuc') return 'En couleur, les ' + n + ' puissances nucléaires déclarées ; Israël, qui n\'a jamais déclaré son arsenal, est hachuré.';
    if (calque === 'ue') return 'En couleur, les ' + n + ' États membres de l\'Union européenne.';
    if (calque === 'aes') return 'En couleur, les ' + n + ' États de l\'Alliance des États du Sahel.';
    if (calque === 'presence') return 'En couleur, les pays où servent les forces françaises citées dans les fiches (bases de Djibouti et d\'Abou Dhabi, missions de l\'OTAN en Estonie et en Roumanie, FINUL au Liban, Chammal en Irak) et l\'outre-mer, où stationnent les forces de souveraineté.';
    if (calque === 'rafale') return 'En couleur, les ' + n + ' clients étrangers du Rafale.';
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
    a = avecLaFrance(code);
    if (a.length) h += '<h4>Avec la France</h4><ul class="pays-retenir pays-france">' + a.map(function (t) { return '<li>' + txt(t) + '</li>'; }).join('') + '</ul>';
    a = bases().filter(function (b) { return code === 'FR' || b.p === code; });
    if (a.length) h += '<h4>' + (code === 'FR' ? 'Bases aériennes' : a.length > 1 ? 'Bases aériennes françaises' : 'Base aérienne française') + '</h4>' + puces(a, code === 'FR');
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
      '<datalist id="carte-liste">' + liste().map(function (x) { return '<option value="' + esc(x[1]) + '"></option>'; }).join('') +
      bases().map(function (b) { return '<option value="' + esc(b.d + ' ' + b.nom) + '"></option>'; }).join('') + '</datalist>' +
      '<select id="carte-calque" aria-label="Calque : colorier des pays">' + CALQUES.map(function (c) {
        return '<option value="' + c[0] + '"' + (c[0] === e.calque ? ' selected' : '') + '>' + c[1] + '</option>';
      }).join('') + '</select>' + (bases().length ? '<button type="button" class="carte-bases-btn" data-carte-bases aria-pressed="' + !!e.bases + '">Bases aériennes</button>' : '') + '</div>';
    h += '<div class="carte-corps"><div class="carte-fond">' + svg(e) + '<span class="carte-bulle" hidden></span></div>' +
      '<div class="carte-pays" id="carte-pays" aria-live="polite">' + (e.base && base(e.base) ? carteBase(e.base) : panneau(e.choix, e)) + '</div></div>';
    h += '<p class="note espace carte-legende" id="carte-legende">' + esc(legendeComplete(e)) + '</p>';
    return h + '</div>';
  }

  /* ---------- cartes de situation des fiches (carte/situations.js) ---------- */
  var BOITES = {};
  /** Les anneaux d'un tracé : [{ x0, y0, x1, y1, a }], a étant l'aire. */
  function anneaux(code) {
    if (BOITES[code]) return BOITES[code];
    var d = DATA.monde.d[code], r = [], p = DATA.monde.pts[code];
    if (d) d.split(/(?=M)/).forEach(function (a) {
      var q = a.replace(/[MZ]/g, '').split('L').map(function (c) { var v = c.split(','); return [+v[0], +v[1]]; }), b = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity, a: 0 }, i, j;
      for (i = 0, j = q.length - 1; i < q.length; j = i++) {
        b.a += (q[j][0] + q[i][0]) * (q[j][1] - q[i][1]) / 2;
        b.x0 = Math.min(b.x0, q[i][0]); b.x1 = Math.max(b.x1, q[i][0]); b.y0 = Math.min(b.y0, q[i][1]); b.y1 = Math.max(b.y1, q[i][1]);
      }
      b.a = Math.abs(b.a); r.push(b);
    });
    if (p) r.push({ x0: p[0], y0: p[1], x1: p[0], y1: p[1], a: 0 });
    BOITES[code] = r;
    return r;
  }
  /** Le rectangle d'un pays : tous ses anneaux (tout), ou seulement les principaux, sans les îles lointaines (corps). */
  function rectangle(code, tout) {
    var l = anneaux(code), max = 0, r = [Infinity, Infinity, -Infinity, -Infinity];
    l.forEach(function (b) { if (b.a > max) max = b.a; });
    l.forEach(function (b) {
      if (!tout && max && b.a < 0.05 * max) return;
      r = [Math.min(r[0], b.x0), Math.min(r[1], b.y0), Math.max(r[2], b.x1), Math.max(r[3], b.y1)];
    });
    return r;
  }
  function codes(t) { return String(t || '').split(' ').filter(function (c) { return c && info(c); }); }
  /** Le cadre [x, y, largeur, hauteur] d'une carte de situation : ses pays principaux et ses lieux, ou la zone z, avec une marge. */
  function cadreSituation(e) {
    var M = DATA.monde, r = [Infinity, Infinity, -Infinity, -Infinity], RATIO = 1.6;
    function ajouter(q) { r = [Math.min(r[0], q[0]), Math.min(r[1], q[1]), Math.max(r[2], q[2]), Math.max(r[3], q[3])]; }
    if (e.z) ajouter(boite(e.z));
    else {
      codes(e.p).forEach(function (c) { ajouter(rectangle(c)); });
      (e.l || []).forEach(function (x) { var q = projeter(x[0], x[1]); ajouter([q[0], q[1], q[0], q[1]]); });
      if (r[0] === Infinity) codes(e.s).forEach(function (c) { ajouter(rectangle(c)); });
      var mx = Math.max(3, (r[2] - r[0]) * 0.15), my = Math.max(3, (r[3] - r[1]) * 0.15);
      r = [r[0] - mx, r[1] - my, r[2] + mx, r[3] + my];
    }
    var w = Math.max(r[2] - r[0], 30), h = Math.max(r[3] - r[1], 18), cx = (r[0] + r[2]) / 2, cy = (r[1] + r[3]) / 2;
    if (w / h > RATIO) h = w / RATIO; else w = h * RATIO;
    if (w > M.l) { w = M.l; h = w / RATIO; }
    if (h > M.h) { h = M.h; w = h * RATIO; }
    var x = Math.max(0, Math.min(cx - w / 2, M.l - w)), y = Math.max(0, Math.min(cy - h / 2, M.h - h));
    return [x, y, w, h].map(function (v) { return Math.round(v * 10) / 10; });
  }
  /** La carte de situation d'une fiche, en SVG avec sa légende ; '' si la fiche n'en a pas. */
  function situation(id, spec) {   // spec : une carte faite sur mesure, { p, s, l, z, muet } ; muet : sans nommer les pays (les quiz)
    var S = DATA.situations || {}, e = spec || S[id], M = DATA.monde;
    if (!e || !M) return '';
    var vb = cadreSituation(e), u = vb[2] / 340, p = codes(e.p), s = codes(e.s), h = '', k, noms = [];
    function voit(q) { return q[2] >= vb[0] && q[0] <= vb[0] + vb[2] && q[3] >= vb[1] && q[1] <= vb[1] + vb[3]; }
    function classe(c) { return 'pays' + (p.indexOf(c) >= 0 ? ' acteur' : s.indexOf(c) >= 0 ? ' voisin' : ''); }
    for (k in M.d) if (Object.prototype.hasOwnProperty.call(M.d, k) && voit(rectangle(k, true))) h += '<path class="' + classe(k) + '" d="' + M.d[k] + '"/>';
    for (k in M.pts) if (Object.prototype.hasOwnProperty.call(M.pts, k) && voit([M.pts[k][0], M.pts[k][1], M.pts[k][0], M.pts[k][1]])) {
      h += '<circle class="ile ' + classe(k) + '" cx="' + M.pts[k][0] + '" cy="' + M.pts[k][1] + '" r="' + (2.2 * u).toFixed(2) + '"/>';
    }
    /* Les lieux : un point et son nom, placé à droite, à gauche, au-dessus ou au-dessous, là où il ne chevauche ni un autre nom ni un point. */
    var pris = [], places = (e.l || []).map(function (x) { return projeter(x[0], x[1]); }), fs = 11.5 * u;
    places.forEach(function (q) { pris.push([q[0] - 3.2 * u, q[1] - 3.2 * u, q[0] + 3.2 * u, q[1] + 3.2 * u]); });
    (e.l || []).forEach(function (x, n) {
      var q = places[n], lw = 0.62 * fs * x[2].length, choix = null, j;
      var essais = [[q[0] + 6 * u, q[1] + 4 * u, 'start'], [q[0] - 6 * u, q[1] + 4 * u, 'end'], [q[0], q[1] - 7 * u, 'middle'], [q[0], q[1] + 14 * u, 'middle']];
      function rect(t) { var x0 = t[2] === 'start' ? t[0] : t[2] === 'end' ? t[0] - lw : t[0] - lw / 2; return [x0, t[1] - fs * 0.8, x0 + lw, t[1] + fs * 0.2]; }
      function libre(r) {
        if (r[0] < vb[0] || r[2] > vb[0] + vb[2] || r[1] < vb[1] || r[3] > vb[1] + vb[3]) return false;
        for (var m = 0; m < pris.length; m++) if (m !== n && r[0] < pris[m][2] && r[2] > pris[m][0] && r[1] < pris[m][3] && r[3] > pris[m][1]) return false;
        return true;
      }
      for (j = 0; j < essais.length && !choix; j++) if (libre(rect(essais[j]))) choix = essais[j];
      if (!choix) choix = q[0] > vb[0] + vb[2] * 0.68 ? essais[1] : essais[0];
      pris.push(rect(choix));
      h += '<circle class="lieu" cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="' + (3.2 * u).toFixed(2) + '" stroke-width="' + (1.2 * u).toFixed(2) + '"/>' +
        '<text x="' + choix[0].toFixed(1) + '" y="' + choix[1].toFixed(1) + '" font-size="' + fs.toFixed(2) + '" stroke-width="' + (3 * u).toFixed(2) + '"' +
        (choix[2] !== 'start' ? ' text-anchor="' + choix[2] + '"' : '') + '>' + esc(x[2]) + '</text>';
    });
    p.concat(s).forEach(function (c) { noms.push(info(c).nom); });
    (e.l || []).forEach(function (x) { noms.push(x[2]); });
    return '<svg class="situation-svg" viewBox="' + vb.join(' ') + '" role="img" aria-label="' + esc(e.muet ? 'Carte : le pays à reconnaître est en couleur' : 'Carte de situation : ' + noms.join(', ')) + '">' +
      '<rect class="mer" x="' + vb[0] + '" y="' + vb[1] + '" width="' + vb[2] + '" height="' + vb[3] + '"/>' + h + '</svg>' +
      (e.t ? '<figcaption>' + txt(e.t) + '</figcaption>' : '');
  }
  /** Remplit les cartes de situation visibles d'un élément : celles des fiches repliées attendent qu'on les ouvre. */
  function remplir(el) {
    if (!el || !el.querySelectorAll) return;
    var l = el.querySelectorAll('.situation[data-situation]'), i, f, d;
    for (i = 0; i < l.length; i++) {
      f = l[i]; d = f.closest('details');
      if (f.firstChild || (d && !d.open)) continue;
      f.innerHTML = situation(f.getAttribute('data-situation'));
    }
  }

  /* ---------- page ---------- */
  var E = { region: 'monde', calque: '', choix: null, vb: null, bases: false, base: null };   // l'état de la carte, gardé d'un affichage de l'Atlas à l'autre
  function etat() { return { region: E.region, calque: E.calque, choix: E.choix, vb: E.vb, bases: E.bases, base: E.base, news: DATA.actualites && DATA.actualites.courantes }; }

  /** Branche la carte sur la page : survol à la souris, toucher, recherche, régions et calques. visible() dit si l'accueil est affiché. */
  function brancher(visible) {
    var doc = racine.document, survol = null, survolBase = null, anim = 0;
    var calme = racine.matchMedia && racine.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function el(id) { return doc.getElementById(id); }
    function montrer(code) { var p = el('carte-pays'); if (p) p.innerHTML = panneau(code, etat()); }
    function montrerBase(id) { var p = el('carte-pays'); if (p) p.innerHTML = carteBase(id); }
    function afficher() { if (E.base) montrerBase(E.base); else montrer(E.choix); }
    function legendeMaj() { var l = el('carte-legende'); if (l) l.textContent = legendeComplete(E); }
    function marquerBases() {
      var l = doc.querySelectorAll('#carte circle.base'), i;
      for (i = 0; i < l.length; i++) l[i].classList.toggle('choisie', l[i].getAttribute('data-base') === E.base);
      rayons(E.vb || cadre(E.region));
    }
    function montrerBases(oui) {
      var s = doc.querySelector('#carte .carte-svg'), g = s && s.querySelector('.bases'), t = doc.querySelector('#carte [data-carte-bases]');
      E.bases = !!oui;
      if (!E.bases && E.base) { E.base = null; afficher(); }
      if (g) g.parentNode.removeChild(g);
      if (s && E.bases) s.insertAdjacentHTML('beforeend', calqueBases(E.vb || cadre(E.region), E.base));
      if (t) t.setAttribute('aria-pressed', String(E.bases));
      legendeMaj();
    }
    function choisirBase(id, zoomer) {
      var b = base(id);
      if (!b) return;
      E.base = id;
      if (E.bases) marquerBases(); else montrerBases(true);
      montrerBase(id);
      if (zoomer) { var r = b.p === 'FR' ? 'france' : regionDe(b.p); if (r !== E.region) cadrer(r); }
    }
    function marquer() {
      var l = doc.querySelectorAll('#carte [data-p]'), i, n;
      for (i = 0; i < l.length; i++) {
        n = l[i];
        if (n.classList.contains('cible')) continue;
        n.setAttribute('class', (n.tagName.toLowerCase() === 'circle' ? 'ile ' : '') + classes(n.getAttribute('data-p'), E));
      }
    }
    function rayons(vb) {
      var s = vb[2] / DATA.monde.l, l = doc.querySelectorAll('#carte circle'), i, c;
      for (i = 0; i < l.length; i++) {
        c = l[i].classList;
        l[i].setAttribute('r', ((c.contains('cible') ? CIBLE : c.contains('cible-base') ? BASE_CIBLE : c.contains('base') ? (c.contains('choisie') ? BASE * 1.5 : BASE) : ILE) * s).toFixed(2));
      }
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
      E.choix = code; E.base = null;
      marquer(); marquerBases(); montrer(code);
      if (code === 'FR' && bases().length) {   // la France : ses bases aériennes, et la carte cadrée sur la métropole
        if (!E.bases) montrerBases(true);
        if (E.region !== 'france') cadrer('france');
      } else if (zoomer && code) { var r = regionDe(code); if (r !== E.region) cadrer(r); }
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
      b.classList.toggle('droite', x < 140 && x <= r.width - 140);
    }
    doc.addEventListener('pointerover', function (ev) {
      if (ev.pointerType === 'touch' || !visible()) return;
      var t = ev.target && ev.target.closest ? ev.target.closest('#carte [data-p], #carte [data-base]') : null;
      if (!t) return;
      var c = t.getAttribute('data-p'), b = t.getAttribute('data-base');
      if (b) { if (b !== survolBase) { survolBase = b; survol = null; montrerBase(b); } return; }
      if (c !== survol || survolBase) { survol = c; survolBase = null; montrer(c); }
    });
    doc.addEventListener('pointermove', function (ev) {
      if (ev.pointerType === 'touch') return;
      var t = ev.target && ev.target.closest ? ev.target.closest('#carte [data-p], #carte [data-base]') : null, b = t && base(t.getAttribute('data-base')), e = t && info(t.getAttribute('data-p'));
      if (t || (ev.target && ev.target.closest && ev.target.closest('#carte .carte-fond'))) bulle(b ? etiquette(b) : e ? e.nom : '', ev);
    });
    doc.addEventListener('pointerout', function (ev) {
      var f = ev.target && ev.target.closest ? ev.target.closest('#carte .carte-fond') : null;
      if (!f || (ev.relatedTarget && f.contains(ev.relatedTarget))) return;
      bulle('', ev);
      if (survol !== null || survolBase !== null) { survol = null; survolBase = null; afficher(); }
    });
    doc.addEventListener('click', function (ev) {
      var t = ev.target && ev.target.closest ? ev.target.closest('#carte [data-p], #carte [data-base], #carte [data-carte-region], #carte [data-carte-pays], #carte [data-carte-base], #carte [data-carte-bases]') : null, r;
      if (!t) return;
      if (t.hasAttribute('data-carte-region')) { r = t.getAttribute('data-carte-region'); cadrer(r); if (r === 'france' && !E.bases) montrerBases(true); return; }
      if (t.hasAttribute('data-carte-pays')) return choisir(t.getAttribute('data-carte-pays'), true);
      if (t.hasAttribute('data-carte-bases')) return montrerBases(!E.bases);
      if (t.hasAttribute('data-carte-base')) return choisirBase(t.getAttribute('data-carte-base'), true);
      survol = null; survolBase = null;
      if (t.hasAttribute('data-base')) return choisirBase(t.getAttribute('data-base'), false);
      choisir(t.getAttribute('data-p'), false);
    });
    doc.addEventListener('input', function (ev) {
      if (!ev.target || ev.target.id !== 'carte-q') return;
      var c = chercher(ev.target.value), b = c ? null : chercherBase(ev.target.value);
      if (c) choisir(c, true); else if (b) choisirBase(b, true);
    });
    doc.addEventListener('change', function (ev) {
      if (!ev.target || ev.target.id !== 'carte-calque') return;
      E.calque = ev.target.value;
      marquer();
      legendeMaj();
    });
    /* Une fiche qu'on déplie montre sa carte de situation. */
    doc.addEventListener('toggle', function (ev) { if (ev.target && ev.target.tagName === 'DETAILS' && ev.target.open) remplir(ev.target); }, true);
    /* Les titres d'actualité arrivent après l'affichage : le panneau ouvert les reprend. */
    doc.addEventListener('pdv-actualites', function () { if (visible() && el('carte-pays') && !survolBase && !E.base) montrer(survol || E.choix); });
    /* Un drapeau introuvable (hors connexion, jamais vu) : un cadre vide à la place. */
    doc.addEventListener('error', function (ev) {
      var t = ev.target;
      if (t && t.tagName === 'IMG' && t.classList.contains('drapeau')) { var s = doc.createElement('span'); s.className = 'drapeau vide'; t.parentNode.replaceChild(s, t); }
    }, true);
  }

  DATA.cartes = { REGIONS: REGIONS, CALQUES: CALQUES, info: info, chefs: chefs, organisations: organisations, membres: membres, liste: liste, chercher: chercher,
    cite: cite, actusDe: actusDe, fichesDe: fichesDe, avecLaFrance: avecLaFrance, projeter: projeter, cadre: cadre, regionDe: regionDe, svg: svg, legende: legende,
    panneau: panneau, bloc: function (e) { return bloc(e || etat()); }, etat: function () { return E; }, brancher: brancher,
    situation: situation, cadreSituation: cadreSituation, remplir: remplir, a: function (id) { return !!(DATA.situations && DATA.situations[id] && DATA.monde); },
    bases: bases, base: base, appareils: appareils, etiquette: etiquette, calqueBases: calqueBases, carteBase: carteBase, chercherBase: chercherBase, LEGENDE_BASES: LEGENDE_BASES };
})(typeof window !== 'undefined' ? window : globalThis);
