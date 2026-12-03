/* Plan de vol : les schémas des fiches, pour voir d'un coup d'œil une organisation que le texte décrit en plusieurs phrases.
   Chaque schéma reprend les faits de ses fiches, sans rien y ajouter d'autre que des repères stables. Testé sans navigateur. */
(function (racine) {
  'use strict';
  var DATA = racine.PDV || (racine.PDV = { packs: [], sujets: [] });

  /* Un schéma : titre ; tete, la case du haut [titre, précision] ; colonnes [{ titre, etapes: [[titre, précision], ...] }], lues de haut en bas ;
     pied, une remarque ; fiches, celles qui le montrent. */
  var SCHEMAS = {
    commandement: {
      titre: 'Qui décide, qui commande, qui prépare',
      tete: ['Conseil de défense et de sécurité nationale', 'présidé par le chef de l\'État : les grandes décisions de défense'],
      colonnes: [
        { titre: 'Employer les forces : la chaîne opérationnelle', etapes: [
          ['Président de la République', 'chef des armées (article 15)'],
          ['Chef d\'état-major des armées', 'commande les opérations, conseiller militaire du Gouvernement'],
          ['Centre de planification et de conduite des opérations', 'à Balard : planifie et conduit, jour et nuit'],
          ['Commandants sur le terrain', 'conduisent l\'action sur le théâtre']] },
        { titre: 'Préparer les forces : la chaîne organique', etapes: [
          ['Premier ministre', 'responsable de la défense nationale (article 21)'],
          ['Ministre des Armées', 'budget, équipements, personnel, infrastructures'],
          ['Chef d\'état-major des armées', 'organisation interarmées, avenir des forces'],
          ['Chefs d\'état-major d\'armée', 'Terre, Marine, Air et Espace : recruter, former, entraîner, équiper']] }
      ],
      pied: 'Le Gouvernement dispose de la force armée (article 20) ; le Parlement vote les moyens et contrôle les opérations extérieures (article 35).',
      fiches: ['og-art15', 'og-art20', 'og-cdsn', 'og-cema', 'og-ministre', 'og-chefs', 'og-cpco']
    },
    dissuasion: {
      titre: 'La dissuasion nucléaire française',
      tete: ['Président de la République', 'seul à pouvoir ordonner l\'engagement des forces nucléaires (décret du 14 janvier 1964)'],
      colonnes: [
        { titre: 'Composante océanique', etapes: [
          ['Quatre sous-marins lanceurs d\'engins', 'basés à l\'Île Longue, près de Brest'],
          ['Au moins un en patrouille', 'en permanence depuis 1972'],
          ['Missile M51', 'seize par sous-marin'],
          ['Invulnérable', 'garantit la riposte']] },
        { titre: 'Composante aéroportée', etapes: [
          ['Rafale des Forces aériennes stratégiques', 'armée de l\'Air et de l\'Espace'],
          ['Rafale de la force aéronavale nucléaire', 'Marine nationale'],
          ['Missile ASMPA', 'air-sol moyenne portée amélioré'],
          ['Visible', 'signifie la détermination']] }
      ],
      pied: 'La composante sol-sol a disparu : silos du plateau d\'Albion fermés en 1996, dernier Hadès démantelé en 1997.',
      fiches: ['og-composantes', 'og-nucl', 'nu-1996']
    },
    securite: {
      titre: 'Le Conseil de sécurité des Nations unies',
      tete: ['Quinze membres', 'responsabilité principale du maintien de la paix (Charte de 1945)'],
      colonnes: [
        { titre: 'Cinq membres permanents', etapes: [
          ['États-Unis, Russie, Chine, Royaume-Uni, France', 'vainqueurs de 1945'],
          ['Droit de veto', 'sur toute résolution de fond']] },
        { titre: 'Dix membres non permanents', etapes: [
          ['Élus pour deux ans', 'par l\'Assemblée générale'],
          ['Cinq renouvelés chaque année', 'selon une répartition régionale']] }
      ],
      pied: 'Une décision de fond exige neuf voix, sans veto d\'un membre permanent.',
      fiches: ['oi-conseil', 'oi-veto']
    },
    otan: {
      titre: 'L\'organisation de l\'OTAN',
      tete: ['Conseil de l\'Atlantique nord', 'les 32 Alliés, décisions par consensus ; présidé par le secrétaire général, Mark Rutte'],
      colonnes: [
        { titre: 'Commandement allié Opérations', etapes: [
          ['Commandant suprême en Europe (SACEUR)', 'toujours un général américain, depuis Eisenhower en 1951'],
          ['SHAPE, à Mons (Belgique)', 'planifie et conduit les opérations']] },
        { titre: 'Commandement allié Transformation', etapes: [
          ['Un officier général français', 'depuis le retour dans le commandement intégré, en 2009'],
          ['Norfolk (États-Unis)', 'prépare l\'Alliance aux guerres futures']] }
      ],
      fiches: ['oi-saceur', 'oi-rutte', 'og-otan']
    },
    aae: {
      titre: 'Les grands commandements de l\'armée de l\'Air et de l\'Espace',
      tete: ['Chef d\'état-major de l\'armée de l\'Air et de l\'Espace', 'les brigades aériennes sont rattachées à son état-major depuis 2023'],
      colonnes: [
        { titre: 'Opérer', etapes: [
          ['CDAOA, à Lyon-Mont Verdun', 'surveille le ciel, conduit les opérations aériennes'],
          ['CFAS, à Taverny', 'met en œuvre la dissuasion aéroportée'],
          ['CDE, à Toulouse', 'conduit les opérations spatiales militaires']] },
        { titre: 'Préparer et soutenir', etapes: [
          ['Brigades aériennes', 'chasse, assaut et projection, forces spéciales air'],
          ['CTAAE, à Bordeaux-Mérignac', 'protège, défend et soutient les bases aériennes']] }
      ],
      pied: 'Plan Altaïr, lancé en mars 2022 : le CTAAE remplace en septembre 2023 le commandement des forces aériennes.',
      fiches: ['ae-cdaoa', 'ae-cde', 'cm-ctaae', 'cm-brigades', 'cm-cfas']
    },
    exportations: {
      titre: 'Le contrôle des exportations d\'armement',
      tete: ['Principe : l\'interdiction', 'sauf autorisation de l\'État, opération par opération'],
      colonnes: [
        { titre: 'Instruire', etapes: [
          ['Demande de l\'industriel', 'une licence pour chaque exportation'],
          ['CIEEMG, présidée par le SGDSN', 'défense, affaires étrangères, économie : un avis motivé']] },
        { titre: 'Décider et rendre compte', etapes: [
          ['Premier ministre', 'signe la licence, ou le SGDSN par délégation'],
          ['Parlement', 'reçoit chaque année un rapport sur les exportations']] }
      ],
      pied: 'Cadres internationaux : position commune de l\'Union européenne de 2008 et traité sur le commerce des armes, en vigueur depuis le 24 décembre 2014.',
      fiches: ['ar-cieemg', 'pg-export']
    },
    budget: {
      titre: 'Le budget des armées : la mission Défense',
      tete: ['57,1 milliards d\'euros en 2026', 'hors pensions ; 63,4 milliards prévus en 2027'],
      colonnes: [
        { titre: 'Équiper et engager', etapes: [
          ['Programme 146 : équipement des forces', 'copiloté par le chef d\'état-major des armées et le délégué général pour l\'armement ; 22,9 milliards en 2026'],
          ['Programme 178 : préparation et emploi des forces', 'activité, entraînement, opérations']] },
        { titre: 'Soutenir et anticiper', etapes: [
          ['Programme 212 : soutien de la politique de la défense', 'personnel, infrastructure'],
          ['Programme 144 : environnement et prospective', 'recherche stratégique, renseignement']] }
      ],
      pied: 'Trajectoire hors pensions : 32,7 milliards en 2017, 50,5 en 2025, 57,1 en 2026, 63,4 prévus en 2027.',
      fiches: ['cm-budget26', 'cm-plf27', 'cm-programmes', 'pg-lpm', 'pg-lpm-actu']
    },
    niveaux: {
      titre: 'Les niveaux de la guerre',
      tete: ['Niveau politique', 'le président de la République et le Conseil de défense fixent les buts'],
      colonnes: [
        { titre: 'Concevoir', etapes: [
          ['Niveau stratégique', 'le chef d\'état-major des armées commande les opérations et répartit les moyens'],
          ['Niveau opératif', 'le commandant de la force conçoit et conduit la campagne sur le théâtre']] },
        { titre: 'Combattre', etapes: [
          ['Niveau tactique', 'les unités mènent les combats'],
          ['Commandement à la française', 'effet majeur, subsidiarité, initiative']] }
      ],
      pied: 'Principes enseignés depuis Foch : liberté d\'action, concentration des efforts, économie des moyens.',
      fiches: ['st-niveaux', 'st-foch', 'st-piliers']
    },
    ooda: {
      titre: 'La boucle OODA de John Boyd',
      tete: ['Le plus rapide impose son rythme', 'les résultats de l\'action relancent le cycle'],
      colonnes: [
        { titre: 'Comprendre', etapes: [
          ['Observer', 'recueillir les informations sur la situation'],
          ['S\'orienter', 'les interpréter selon son expérience et sa culture']] },
        { titre: 'Agir', etapes: [
          ['Décider', 'choisir une ligne d\'action'],
          ['Agir', 'l\'exécuter, puis observer à nouveau']] }
      ],
      pied: 'Née de l\'étude des combats aériens de la guerre de Corée, l\'idée vaut du pilote de chasse au commandant d\'une campagne.',
      fiches: ['st-boyd']
    },
    cercles: {
      titre: 'Les cinq cercles de John Warden',
      tete: ['Le commandement, au centre', 'cible prioritaire pour paralyser le système adverse'],
      colonnes: [
        { titre: 'Cercles intérieurs', etapes: [
          ['Fonctions vitales', 'électricité, pétrole, alimentation'],
          ['Infrastructures', 'routes, aérodromes, usines']] },
        { titre: 'Cercles extérieurs', etapes: [
          ['Population', 'quatrième cercle'],
          ['Forces armées déployées', 'elles protègent les cercles intérieurs']] }
      ],
      pied: 'Chaque cercle est un centre de gravité ; Warden vise d\'abord le centre, quand Douhet visait le moral des populations.',
      fiches: ['st-warden']
    },
    renseignement: {
      titre: 'Le premier cercle du renseignement',
      tete: ['Coordination nationale du renseignement et de la lutte contre le terrorisme', 'auprès du président de la République, depuis 2017'],
      colonnes: [
        { titre: 'Ministère des Armées', etapes: [
          ['DGSE', 'renseignement extérieur'],
          ['DRM', 'renseignement militaire'],
          ['DRSD', 'contre-ingérence de la défense']] },
        { titre: 'Intérieur, Économie et Finances', etapes: [
          ['DGSI', 'renseignement intérieur, ministère de l\'Intérieur'],
          ['DNRED', 'renseignement douanier'],
          ['Tracfin', 'renseignement financier']] }
      ],
      pied: 'Chaque technique de renseignement est autorisée par le Premier ministre après avis de la CNCTR, autorité administrative indépendante ; la délégation parlementaire au renseignement assure le contrôle du Parlement.',
      fiches: ['rl-cercle', 'rl-cnctr', 'rl-dgse', 'rl-dgsi', 'rl-drsd']
    },
    ia: {
      titre: 'Le règlement européen sur l\'IA : quatre niveaux de risque',
      tete: ['Règlement du 13 juin 2024', 'en vigueur depuis le 1er août 2024, appliqué par étapes'],
      colonnes: [
        { titre: 'Interdire ou encadrer', etapes: [
          ['Risque inacceptable', 'interdit depuis le 2 février 2025, comme la notation sociale'],
          ['Haut risque', 'recrutement, éducation, infrastructures critiques : qualité des données, transparence, contrôle humain']] },
        { titre: 'Informer ou laisser libre', etapes: [
          ['Risque limité', 'les agents conversationnels signalent qu\'ils sont des IA'],
          ['Risque minimal', 'pas d\'obligation particulière']] }
      ],
      pied: 'Hors champ : les systèmes utilisés exclusivement à des fins militaires, de défense ou de sécurité nationale, qui relèvent des États.',
      fiches: ['tc-aiact']
    }
  };
  var PAR_FICHE = {};
  Object.keys(SCHEMAS).forEach(function (k) { SCHEMAS[k].fiches.forEach(function (id) { PAR_FICHE[id] = k; }); });

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    }).replace(/ ([;:!?])/g, ' $1');
  }
  function cas(c) { return '<b>' + esc(c[0]) + '</b>' + (c[1] ? '<span>' + esc(c[1]) + '</span>' : ''); }
  /** Le schéma d'une fiche, en HTML ; '' si elle n'en a pas. */
  function html(id) {
    var s = SCHEMAS[PAR_FICHE[id]];
    if (!s) return '';
    var h = '<figure class="schema"><figcaption class="schema-titre">' + esc(s.titre) + '</figcaption>';
    if (s.tete) h += '<div class="schema-tete">' + cas(s.tete) + '</div>';
    h += '<div class="schema-colonnes">' + s.colonnes.map(function (c) {
      return '<div class="schema-col"><p class="schema-col-t">' + esc(c.titre) + '</p><ol>' + c.etapes.map(function (e) { return '<li>' + cas(e) + '</li>'; }).join('') + '</ol></div>';
    }).join('') + '</div>';
    if (s.pied) h += '<p class="schema-pied">' + esc(s.pied) + '</p>';
    return h + '</figure>';
  }

  /* La mini-frise d'une fiche datée qui n'a ni carte ni schéma : sa place parmi les événements datés de son pack,
     deux avant et deux après. Une citation se date aussi, mais sa place dans une chronologie n'apprend rien ;
     l'actualité de la semaine tient en quelques jours. */
  var SANS_FRISE = { cit: 1, actu: 1 };
  var CHRONO = null;
  function chronologies() {
    var packs = DATA.packs || [];
    if (CHRONO && CHRONO.de.length === packs.length && CHRONO.de.every(function (p, i) { return p === packs[i]; })) return CHRONO.par;
    var par = {};
    packs.forEach(function (p) {
      if (SANS_FRISE[p.id]) return;
      var l = (p.faits || []).map(function (f, i) { return { f: f, i: i }; }).filter(function (x) { return typeof x.f.y === 'number'; });
      if (l.length < 3) return;
      l.sort(function (a, b) { return a.f.y - b.f.y || (a.f.y2 || a.f.y) - (b.f.y2 || b.f.y) || a.i - b.i; });
      var liste = l.map(function (x) { return x.f; });
      liste.forEach(function (f, i) { par[f.id] = { p: p, l: liste, i: i }; });
    });
    CHRONO = { par: par, de: packs.slice() };
    return par;
  }
  function an(y) { var a = Math.floor(y); return a < 0 ? -a + ' av. J.-C.' : String(a); }
  /** L'année d'un événement, telle que la frise l'affiche : 1789, 1894-1906, depuis 2014, 52 av. J.-C. */
  function quand(f) {
    if (f.y2 === null) return 'depuis ' + an(f.y);
    if (typeof f.y2 === 'number' && Math.floor(f.y2) !== Math.floor(f.y)) return an(f.y) + '-' + an(f.y2);
    return an(f.y);
  }
  /** La mini-frise d'une fiche, en HTML ; '' si la fiche n'est pas datée ou si son pack ne s'y prête pas. */
  function frise(id) {
    var e = chronologies()[id];
    if (!e) return '';
    var n = e.l.length, debut = Math.max(0, Math.min(e.i - 2, n - 5)), fin = Math.min(n, debut + 5), lignes = '', court = true;
    for (var k = debut; k < fin; k++) {
      var a = quand(e.l[k]);
      if (a.length > 4) court = false;
      lignes += '<li' + (k === e.i ? ' class="ici" aria-current="true"' : '') + '><span class="fm-a">' + esc(a) + '</span><span class="fm-t">' + esc(e.l[k].t) + '</span></li>';
    }
    // des années seules tiennent dans une colonne étroite ; une période ou « av. J.-C. » demande la colonne large
    return '<figure class="frise-mini' + (court ? ' court' : '') + '"><figcaption>Chronologie du pack « ' + esc(e.p.titre) + ' »</figcaption><ol>' + lignes + '</ol></figure>';
  }

  DATA.schemas = { SCHEMAS: SCHEMAS, de: function (id) { return PAR_FICHE[id] || null; }, html: html, frise: frise, quand: quand };
})(typeof window !== 'undefined' ? window : globalThis);
