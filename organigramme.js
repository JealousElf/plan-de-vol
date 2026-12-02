/* Plan de vol : l'organigramme des armées, de l'Élysée aux grands commandements, l'armée de l'Air et de l'Espace en détail.
   Chaque case s'ouvre au toucher pour dire qui, où, quoi, et mener aux fiches. Les faits viennent des fiches de l'application
   et, pour l'organisation des armées, des pages officielles du ministère (vérifiées le 2 décembre 2026). Tout sauf brancher() se teste sans navigateur. */
(function (racine) {
  'use strict';
  var DATA = racine.PDV || (racine.PDV = { packs: [], sujets: [] });
  var MAJ = '2026-12-02';

  /* Une case : t, son nom ; s, son sigle ; q, qui la dirige ; ou, où elle siège ; r, ce qu'elle fait (phrases) ; f, les fiches liées ;
     e, ses cases filles ; air, vrai pour la branche détaillée de l'armée de l'Air et de l'Espace ; hors, vrai si elle n'est pas au ministère des Armées. */
  var CASES = {
    pr: { t: 'Président de la République', q: 'Emmanuel Macron', ou: 'Palais de l\'Élysée, Paris',
      r: ['Chef des armées (article 15 de la Constitution) et garant de l\'indépendance nationale (article 5).', 'Seul à pouvoir ordonner l\'engagement des forces nucléaires (décret du 14 janvier 1964).'],
      f: ['og-art15', 'og-nucl'], e: ['cdsn', 'pm', 'gend'] },
    cdsn: { t: 'Conseil de défense et de sécurité nationale', ou: 'Palais de l\'Élysée',
      r: ['Créé en 2009 et présidé par le chef de l\'État, il réunit le Premier ministre, les ministres concernés, les chefs militaires et du renseignement.', 'Il arrête les grandes décisions : programmation militaire, dissuasion, opérations, lutte contre le terrorisme. Son secrétariat revient au SGDSN, rattaché au Premier ministre.'],
      f: ['og-cdsn'] },
    pm: { t: 'Premier ministre', q: 'Sébastien Lecornu', ou: 'Hôtel de Matignon, Paris',
      r: ['Responsable de la défense nationale (article 21). Le Gouvernement dispose de la force armée (article 20).'],
      f: ['og-art20', 'cm-sgdsn', 'cm-zones'], e: ['min'] },
    gend: { t: 'Gendarmerie nationale', hors: true,
      r: ['Force armée rattachée au ministère de l\'Intérieur depuis la loi du 3 août 2009 : les gendarmes restent des militaires.', 'Elle garde des missions militaires, comme la prévôté auprès des forces en opération et la protection des armes nucléaires.'],
      f: ['og-gendarmerie'] },
    min: { t: 'Ministre des Armées et des Anciens combattants', q: 'Catherine Vautrin, depuis octobre 2025 ; ministre déléguée : Alice Rufo', ou: 'Balard et hôtel de Brienne, Paris',
      r: ['Prépare et met en œuvre la politique de défense : budget, équipements, personnel, infrastructures, renseignement.', 'Ne commande pas les opérations, qui reviennent au chef d\'état-major des armées.'],
      f: ['og-ministre', 'cm-dgris', 'cm-budget26', 'cm-programmes'], e: ['cema', 'dga', 'sga', 'rens', 'soutien'] },
    cema: { t: 'Chef d\'état-major des armées', s: 'CEMA', q: 'Général d\'armée aérienne Fabien Mandon, depuis le 1er septembre 2025', ou: 'Balard, Paris',
      r: ['Commande les opérations sous l\'autorité du président de la République et du Gouvernement, dont il est le conseiller militaire.', 'Responsable de l\'organisation interarmées ; les trois chefs d\'état-major d\'armée sont placés sous son autorité.'],
      f: ['og-cema'], e: ['cpco', 'cos', 'drm', 'terre', 'marine', 'aae'] },
    cpco: { t: 'Centre de planification et de conduite des opérations', s: 'CPCO', ou: 'État-major des armées, Balard',
      r: ['Veille jour et nuit sur les crises, prépare les options militaires présentées au président, planifie les interventions et suit leur conduite.'],
      f: ['og-cpco'] },
    cos: { t: 'Opérations spéciales et cyberdéfense', s: 'COS et COMCYBER',
      r: ['Le Commandement des opérations spéciales, créé en 1992 après la guerre du Golfe, réunit les forces spéciales des trois armées sous les ordres du chef d\'état-major des armées.', 'Le Commandement de la cyberdéfense, créé en 2017, conduit la lutte informatique des armées : défensive, offensive et d\'influence.'],
      f: ['og-comcyber'] },
    drm: { t: 'Direction du renseignement militaire', s: 'DRM',
      r: ['Créée en 1992, elle relève du chef d\'état-major des armées : renseignement d\'intérêt militaire, appui aux opérations, notamment par les satellites et les écoutes.'],
      f: ['og-drm'] },
    dga: { t: 'Direction générale de l\'armement', s: 'DGA',
      r: ['Créée en 1961, elle conduit les programmes d\'armement, qualifie les équipements et soutient les exportations.', 'L\'état-major exprime le besoin, la DGA conduit le programme, l\'industriel réalise.'],
      f: ['pg-dga'] },
    sga: { t: 'Secrétariat général pour l\'administration', s: 'SGA',
      r: ['Administre le ministère : finances, ressources humaines, affaires juridiques, infrastructures et patrimoine.'] },
    rens: { t: 'Renseignement et contre-ingérence', s: 'DGSE et DRSD',
      r: ['La DGSE, renseignement extérieur, et la DRSD, chargée de protéger les armées contre l\'espionnage et les ingérences, relèvent du ministre. La DGSI relève du ministre de l\'Intérieur.'],
      f: ['og-drm'] },
    soutien: { t: 'Services de soutien des armées',
      r: ['Santé, commissariat, énergie, infrastructures, numérique : des services communs aux trois armées.'],
      f: ['og-gendarmerie'] },

    terre: { t: 'Armée de Terre', q: 'Général Jacques Langlade de Montgros, chef d\'état-major depuis juillet 2026', ou: 'État-major à Balard, Paris',
      r: ['Environ 110 000 militaires, la plus nombreuse des trois armées.', 'Son contrat : projeter une brigade en dix jours, puis, d\'ici 2027, une division d\'une vingtaine de milliers d\'hommes en trente jours.'],
      f: ['og-chefs', 'og-terre'], e: ['cfot', 'ccf', 'drhat', 'simmt'] },
    cfot: { t: 'Commandement de la force et des opérations terrestres', s: 'CFOT', ou: 'Lille',
      r: ['Nom adopté le 1er janvier 2024 : il s\'appelait auparavant commandement des forces terrestres. Il a sous son autorité le corps de réaction rapide-France, les divisions et des commandements spécialisés, dits Alpha.', 'Son commandant dirige aussi le commandement Terre pour l\'Europe.'], f: ['cm-cfot'] },
    ccf: { t: 'Commandement du combat futur', s: 'CCF', ou: 'Paris',
      r: ['Prépare l\'armée de Terre de demain.'] },
    drhat: { t: 'Direction des ressources humaines de l\'armée de Terre', s: 'DRHAT',
      r: ['Recrutement, formation et parcours des soldats.'] },
    simmt: { t: 'Maintien en condition des matériels terrestres', s: 'SIMMT', ou: 'Versailles',
      r: ['La structure intégrée du maintien en condition opérationnelle des matériels terrestres entretient les véhicules et équipements.'] },

    marine: { t: 'Marine nationale', q: 'Amiral Christophe Cluzel, chef d\'état-major depuis juillet 2026', ou: 'État-major à Balard, Paris',
      r: ['Environ 35 000 marins. Elle met en œuvre la composante océanique de la dissuasion et le porte-avions Charles de Gaulle.'],
      f: ['og-chefs', 'og-pa'], e: ['alfan', 'alfost', 'alavia', 'alfusco', 'zm'] },
    alfan: { t: 'Force d\'action navale', s: 'ALFAN', ou: 'Toulon',
      r: ['Les bâtiments de surface : porte-avions, porte-hélicoptères amphibies, frégates, bâtiments de soutien.'] },
    alfost: { t: 'Forces sous-marines et Force océanique stratégique', s: 'ALFOST', ou: 'Brest',
      r: ['Les sous-marins, dont les quatre sous-marins lanceurs d\'engins de la dissuasion, basés à l\'Île Longue ; au moins un est en patrouille en permanence depuis 1972.'],
      f: ['og-composantes', 'cm-alfost'] },
    alavia: { t: 'Aviation navale', s: 'ALAVIA', ou: 'Toulon',
      r: ['Les avions et hélicoptères de la Marine, dont les Rafale Marine embarqués sur le porte-avions.'] },
    alfusco: { t: 'Fusiliers marins et commandos', s: 'ALFUSCO', ou: 'Lorient',
      r: ['La protection des sites sensibles de la Marine et les commandos marine.'] },
    zm: { t: 'Commandants de zone maritime', ou: 'Brest, Toulon, Cherbourg',
      r: ['Atlantique, Méditerranée, Manche et mer du Nord : ces amiraux sont aussi préfets maritimes, chargés de l\'action de l\'État en mer.'], f: ['cm-premar'] },

    aae: { t: 'Armée de l\'Air et de l\'Espace', air: true, q: 'Général d\'armée aérienne Jérôme Bellanger, chef d\'état-major depuis 2024', ou: 'État-major à Balard, Paris',
      r: ['Un peu plus de 40 000 aviateurs et quelque 5 600 civils en 2025. Elle a pris son nom le 11 septembre 2020, l\'espace devenant un milieu d\'opérations.', 'Son chef prépare les forces ; il ne commande pas les opérations. Sa vision stratégique de 2025 : « Le ciel pour champ de bataille ».'],
      f: ['ae-cemaae', 'ae-effectifs', 'ae-2020'], e: ['emaae', 'cdaoa', 'cfas', 'cde', 'ctaae', 'drhaae', 'ceam', 'eae'] },
    emaae: { t: 'État-major de l\'armée de l\'Air et de l\'Espace', s: 'EMAAE', air: true, ou: 'Balard, Paris',
      r: ['Dirigé par le major général de l\'armée de l\'Air et de l\'Espace.', 'Depuis la réforme de 2023, les brigades aériennes lui sont rattachées : aviation de chasse, assaut et projection, forces spéciales air.'], f: ['cm-brigades'] },
    cdaoa: { t: 'Commandement de la défense aérienne et des opérations aériennes', s: 'CDAOA', air: true, ou: 'Lyon-Mont Verdun (base aérienne 942)',
      r: ['La tour de contrôle militaire du ciel français : posture permanente de sûreté aérienne, avec radars et chasseurs en alerte, et planification et conduite des opérations aériennes.', 'Depuis juillet 2026, il arme l\'état-major de la composante aérienne de la force de réaction de l\'OTAN.'],
      f: ['ae-cdaoa', 'ae-pps'] },
    cfas: { t: 'Commandement des forces aériennes stratégiques', s: 'CFAS', air: true, ou: 'Villacoublay (base aérienne 107)',
      r: ['La composante aéroportée de la dissuasion : les Rafale de Saint-Dizier, armés du missile ASMPA rénové, et les ravitailleurs Phénix d\'Istres.', 'Les exercices Poker simulent une mission nucléaire.'],
      f: ['ae-cfas', 'ae-fas64', 'nu-poker', 'cm-cfas'] },
    cde: { t: 'Commandement de l\'espace', s: 'CDE', air: true, ou: 'Toulouse (base aérienne 101)',
      r: ['Créé le 3 septembre 2019 : surveiller l\'espace, connaître la position des objets en orbite, protéger les satellites français, appuyer les opérations.', 'Le président de la République y a inauguré sa première capacité opérationnelle le 12 novembre 2025.'],
      f: ['ae-cde', 'ae-satellites', 'ae-asterx'] },
    ctaae: { t: 'Commandement territorial de l\'armée de l\'Air et de l\'Espace', s: 'CTAAE', air: true, ou: 'Bordeaux-Mérignac (base aérienne 106)',
      r: ['Créé en septembre 2023, il remplace le commandement des forces aériennes : protection et défense des bases, soutien et logistique, rayonnement dans les régions.', 'Environ 19 000 personnes à sa création.'], f: ['cm-ctaae'] },
    drhaae: { t: 'Direction des ressources humaines de l\'armée de l\'Air et de l\'Espace', s: 'DRHAAE', air: true,
      r: ['Recrutement, formation et parcours des aviateurs.'] },
    ceam: { t: 'Centre d\'expertise aérienne militaire', s: 'CEAM', air: true, ou: 'Mont-de-Marsan (base aérienne 118)',
      r: ['Expérimente les nouveaux matériels et les nouveaux standards, comme ceux du Rafale.'],
      f: ['ae-chasse'] },
    eae: { t: 'École de l\'air et de l\'espace', air: true, ou: 'Salon-de-Provence (base aérienne 701)',
      r: ['Forme les officiers de l\'armée de l\'Air et de l\'Espace.'],
      f: ['ae-salon'] }
  };
  var RACINE = 'pr';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    }).replace(/ ([;:!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (?=\d{3}\b)/g, '$1\u00a0');
  }
  function parent(id) { for (var k in CASES) if ((CASES[k].e || []).indexOf(id) >= 0) return k; return null; }
  function titreFiche(id) { var l = DATA.packs || [], i, j; for (i = 0; i < l.length; i++) for (j = 0; j < l[i].faits.length; j++) if (l[i].faits[j].id === id) return l[i].faits[j].t; return null; }
  /** Le détail d'une case : qui, où, ce qu'elle fait, les fiches liées. */
  function detail(id) {
    var c = CASES[id], h = '';
    if (!c) return '';
    if (c.q) h += '<p class="org-ligne"><b>Qui</b>' + esc(c.q) + '</p>';
    if (c.ou) h += '<p class="org-ligne"><b>Où</b>' + esc(c.ou) + '</p>';
    h += c.r.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('');
    var f = (c.f || []).filter(function (x) { return titreFiche(x); });
    if (f.length) h += '<p class="org-fiches">' + f.map(function (x) { return '<button class="lien" data-a="fiche-voir" data-id="' + esc(x) + '">' + esc(titreFiche(x)) + '</button>'; }).join('') + '</p>';
    return h;
  }
  /** L'arbre, case ouverte comprise. o : { ouvert } */
  function arbre(o) {
    o = o || {};
    function cas(id, n) {
      var c = CASES[id], ouvert = o.ouvert === id;
      var h = '<li class="org-l' + n + (c.air ? ' air' : '') + (c.hors ? ' hors' : '') + '"><button type="button" class="org-n" data-orga="' + id + '" aria-expanded="' + ouvert + '">' +
        '<span class="org-t">' + esc(c.t) + '</span>' + (c.s ? '<span class="org-s">' + esc(c.s) + '</span>' : '') + (c.q ? '<span class="org-q">' + esc(c.q.split(',')[0]) + '</span>' : '') + '</button>';
      h += '<div class="org-detail" id="org-' + id + '"' + (ouvert ? '' : ' hidden') + '>' + (ouvert ? detail(id) : '') + '</div>';
      if (c.e && c.e.length) h += '<ul>' + c.e.map(function (k) { return cas(k, n + 1); }).join('') + '</ul>';
      return h + '</li>';
    }
    return '<ul class="org-arbre">' + cas(RACINE, 0) + '</ul>';
  }
  /** Le bloc de la page Atlas. */
  function bloc(o) {
    return '<div class="bloc org-bloc" id="organigramme"><h2>Organigramme des armées</h2>' +
      '<p class="note">De l\'Élysée aux grands commandements, l\'armée de l\'Air et de l\'Espace en détail. Touche une case pour savoir qui la dirige, où elle siège, ce qu\'elle fait et quelles fiches en parlent.</p>' +
      arbre(o) + '<p class="note espace">Situation vérifiée le 2 décembre 2026, d\'après les pages du ministère des Armées. Les gendarmes, militaires, relèvent du ministère de l\'Intérieur.</p></div>';
  }

  var E = { ouvert: null };
  function brancher() {
    var doc = racine.document;
    doc.addEventListener('click', function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest('[data-orga]') : null;
      if (!b) return;
      var id = b.getAttribute('data-orga'), avant = E.ouvert;
      E.ouvert = avant === id ? null : id;
      [avant, E.ouvert].forEach(function (k) {
        if (!k) return;
        var d = doc.getElementById('org-' + k), n = doc.querySelector('[data-orga="' + k + '"]'), ouvert = E.ouvert === k;
        if (d) { d.hidden = !ouvert; d.innerHTML = ouvert ? detail(k) : ''; }
        if (n) n.setAttribute('aria-expanded', String(ouvert));
      });
    });
  }

  DATA.organigramme = { MAJ: MAJ, CASES: CASES, RACINE: RACINE, parent: parent, detail: detail, arbre: arbre,
    bloc: function () { return bloc(E); }, etat: function () { return E; }, brancher: brancher };
})(typeof window !== 'undefined' ? window : globalThis);
