/* Plan de vol : l'organigramme des armées en pyramide, de l'Élysée aux grands commandements, l'armée de l'Air et de l'Espace en détail.
   Toucher une case fait apparaître ses subordonnés sur la rangée du dessous et dit qui la dirige, où elle siège, ce qu'elle fait, avec les fiches liées. Les faits viennent des fiches de l'application
   et, pour l'organisation des armées, des pages officielles du ministère (vérifiées le 2 décembre 2026). Tout sauf brancher() se teste sans navigateur. */
(function (racine) {
  'use strict';
  var DATA = racine.PDV || (racine.PDV = { packs: [], sujets: [] });
  var MAJ = '2026-12-02';

  /* Une case : t, son nom complet ; c, son nom dans la pyramide ; s, son sigle ; g, le grade du titulaire ; n, son nom ; p, l'intitulé de son poste ;
     q, la ligne Qui du détail ; ou, où elle siège ; r, ce qu'elle fait (phrases) ; f, les fiches liées ; e, ses cases filles ; sous, le titre de la rangée de ses filles ;
     air, vrai pour la branche détaillée de l'armée de l'Air et de l'Espace ; hors, vrai si elle n'est pas au ministère des Armées. */
  var CASES = {
    pr: { t: 'Président de la République', c: 'Président de la République', n: 'Emmanuel Macron', p: 'président de la République',
      q: 'Emmanuel Macron, depuis le 14 mai 2017, réélu en 2022', ou: 'Palais de l\'Élysée, Paris',
      r: ['Chef des armées (article 15 de la Constitution) et garant de l\'indépendance nationale (article 5).', 'Seul à pouvoir ordonner l\'engagement des forces nucléaires (décret du 14 janvier 1964).'],
      f: ['og-art15', 'og-nucl', 'rl-cercle'], e: ['cdsn', 'pm'], sous: 'Avec le président de la République' },
    cdsn: { t: 'Conseil de défense et de sécurité nationale', c: 'Conseil de défense', n: 'Présidé par le chef de l\'État', ou: 'Palais de l\'Élysée',
      q: 'Présidé par Emmanuel Macron ; son secrétariat revient au secrétaire général de la défense et de la sécurité nationale, Nicolas Roche',
      r: ['Créé en 2009 et présidé par le chef de l\'État, il réunit le Premier ministre, les ministres concernés, les chefs militaires et du renseignement.', 'Il arrête les grandes décisions : programmation militaire, dissuasion, opérations, lutte contre le terrorisme. Son secrétariat revient au SGDSN, rattaché au Premier ministre.'],
      f: ['og-cdsn', 'cm-sgdsn'] },
    pm: { t: 'Premier ministre', c: 'Premier ministre', n: 'Sébastien Lecornu', p: 'Premier ministre', q: 'Sébastien Lecornu, nommé le 9 septembre 2025 et reconduit le 10 octobre 2025', ou: 'Hôtel de Matignon, Paris',
      r: ['Responsable de la défense nationale (article 21). Le Gouvernement dispose de la force armée (article 20).'],
      f: ['og-art20', 'cm-sgdsn', 'cm-zones', 'ar-cieemg', 'rl-cnctr', 'rl-viginum'], e: ['min', 'gend'], sous: 'Au sein du Gouvernement' },
    gend: { t: 'Gendarmerie nationale', c: 'Gendarmerie nationale', hors: true, g: 'Général d\'armée', n: 'Hubert Bonneau', p: 'directeur général de la gendarmerie nationale',
      q: 'Général d\'armée Hubert Bonneau, directeur général depuis le 4 novembre 2024', ou: 'Issy-les-Moulineaux',
      r: ['Force armée rattachée au ministère de l\'Intérieur depuis la loi du 3 août 2009 : les gendarmes restent des militaires.', 'Elle garde des missions militaires, comme la prévôté auprès des forces en opération et la protection des armes nucléaires.'],
      f: ['og-gendarmerie'] },
    min: { t: 'Ministre des Armées et des Anciens combattants', c: 'Ministre des Armées', n: 'Catherine Vautrin', p: 'ministre des Armées et des Anciens combattants',
      q: 'Catherine Vautrin, depuis octobre 2025 ; ministre déléguée : Alice Rufo', ou: 'Balard et hôtel de Brienne, Paris',
      r: ['Prépare et met en œuvre la politique de défense : budget, équipements, personnel, infrastructures, renseignement.', 'Ne commande pas les opérations, qui reviennent au chef d\'état-major des armées.'],
      f: ['og-ministre', 'cm-dgris', 'cm-budget26', 'cm-programmes', 'tc-sala'], e: ['cema', 'dga', 'sga', 'dgse', 'drsd'], sous: 'Sous l\'autorité de la ministre des Armées' },
    cema: { t: 'Chef d\'état-major des armées', c: 'Chef d\'état-major des armées', s: 'CEMA', g: 'Général d\'armée aérienne', n: 'Fabien Mandon', p: 'chef d\'état-major des armées',
      q: 'Général d\'armée aérienne Fabien Mandon, depuis le 1er septembre 2025', ou: 'Balard, Paris',
      r: ['Commande les opérations sous l\'autorité du président de la République et du Gouvernement, dont il est le conseiller militaire.', 'Responsable de l\'organisation interarmées ; les trois chefs d\'état-major d\'armée sont placés sous son autorité.'],
      f: ['og-cema'], e: ['cpco', 'cos', 'cyber', 'drm', 'soutien', 'terre', 'marine', 'aae'], sous: 'Sous l\'autorité du chef d\'état-major des armées' },
    cpco: { t: 'Centre de planification et de conduite des opérations', c: 'Planification et conduite des opérations', s: 'CPCO', g: 'Général de brigade aérienne', n: 'Patrice Hugret',
      p: 'chef du centre de planification et de conduite des opérations', ou: 'État-major des armées, Balard',
      q: 'Général de brigade aérienne Patrice Hugret, chef du centre ; à l\'état-major des armées, les opérations relèvent du sous-chef d\'état-major opérations, le général de corps d\'armée Jean-Michel Meunier',
      r: ['Veille jour et nuit sur les crises, prépare les options militaires présentées au président, planifie les interventions et suit leur conduite.'],
      f: ['og-cpco'] },
    cos: { t: 'Commandement des opérations spéciales', c: 'Opérations spéciales', s: 'COS', g: 'Vice-amiral', n: 'Samuel Majou', p: 'commandant des opérations spéciales',
      q: 'Vice-amiral Samuel Majou, commandant depuis l\'été 2026',
      r: ['Créé en 1992 après la guerre du Golfe, il réunit les forces spéciales des trois armées sous les ordres du chef d\'état-major des armées.'] },
    cyber: { t: 'Commandement de la cyberdéfense', c: 'Cyberdéfense', s: 'COMCYBER', g: 'Général de division aérienne', n: 'Emmanuel Naëgelen', p: 'commandant de la cyberdéfense',
      q: 'Général de division aérienne Emmanuel Naëgelen, commandant depuis le 1er août 2025',
      r: ['Créé en 2017, il conduit la lutte informatique des armées : défensive, offensive et d\'influence.'],
      f: ['og-comcyber', 'tc-stuxnet', 'tc-notpetya'] },
    drm: { t: 'Direction du renseignement militaire', c: 'Renseignement militaire', s: 'DRM', g: 'Général de corps d\'armée', n: 'Patrick Justel', p: 'directeur du renseignement militaire',
      q: 'Général de corps d\'armée Patrick Justel, directeur depuis le 26 juillet 2026',
      r: ['Créée en 1992, elle relève du chef d\'état-major des armées : renseignement d\'intérêt militaire, appui aux opérations, notamment par les satellites et les écoutes.'],
      f: ['og-drm'] },
    dga: { t: 'Direction générale de l\'armement', c: 'Armement', s: 'DGA', n: 'Patrick Pailloux', p: 'délégué général pour l\'armement',
      q: 'Patrick Pailloux, délégué général pour l\'armement depuis novembre 2025',
      r: ['Créée en 1961, elle conduit les programmes d\'armement, qualifie les équipements et soutient les exportations.', 'L\'état-major exprime le besoin, la DGA conduit le programme, l\'industriel réalise.'],
      f: ['pg-dga', 'ar-vmax', 'ar-hk416'] },
    sga: { t: 'Secrétariat général pour l\'administration', c: 'Administration', s: 'SGA', n: 'Christophe Mauriet', p: 'secrétaire général pour l\'administration',
      q: 'Christophe Mauriet, secrétaire général pour l\'administration',
      r: ['Administre le ministère : finances, ressources humaines, affaires juridiques, infrastructures et patrimoine.'] },
    dgse: { t: 'Direction générale de la sécurité extérieure', c: 'Sécurité extérieure', s: 'DGSE', n: 'Nicolas Lerner', p: 'directeur général de la sécurité extérieure',
      q: 'Nicolas Lerner, directeur général depuis le 9 janvier 2024', ou: 'Boulevard Mortier, Paris',
      r: ['Le renseignement extérieur, placé sous l\'autorité du ministre des Armées. La DGSI, renseignement intérieur, relève du ministre de l\'Intérieur.'],
      f: ['rl-dgse', 'rl-dgsi', 'rl-rainbow'] },
    drsd: { t: 'Direction du renseignement et de la sécurité de la défense', c: 'Renseignement et sécurité de la défense', s: 'DRSD', g: 'Général de corps d\'armée', n: 'Aymeric Bonnemaison',
      p: 'directeur du renseignement et de la sécurité de la défense', q: 'Général de corps d\'armée Aymeric Bonnemaison, directeur depuis le 1er août 2025',
      r: ['La contre-ingérence : elle protège les armées et l\'industrie de défense contre l\'espionnage, le sabotage et les ingérences.'],
      f: ['rl-drsd'] },
    soutien: { t: 'Services interarmées de soutien', c: 'Services de soutien',
      r: ['Santé, commissariat, énergie opérationnelle, munitions, systèmes d\'information : des services communs aux trois armées, placés sous l\'autorité du chef d\'état-major des armées, chacun dirigé par un directeur central.', 'Le service d\'infrastructure de la défense relève, lui, du secrétariat général pour l\'administration.'],
      f: ['rl-sca', 'rl-seo', 'rl-morphee'] },

    terre: { t: 'Armée de Terre', c: 'Armée de Terre', s: 'CEMAT', g: 'Général d\'armée', n: 'Jacques Langlade de Montgros', p: 'chef d\'état-major de l\'armée de Terre',
      q: 'Général d\'armée Jacques Langlade de Montgros, chef d\'état-major depuis le 26 juillet 2026', ou: 'État-major à Balard, Paris',
      r: ['Environ 110 000 militaires, la plus nombreuse des trois armées.', 'Son contrat : projeter une brigade en dix jours, puis, d\'ici 2027, une division d\'une vingtaine de milliers d\'hommes en trente jours.'],
      f: ['og-chefs', 'og-terre', 'ar-leclerc'], e: ['cfot', 'ccf', 'drhat', 'simmt'], sous: 'Grands commandements de l\'armée de Terre' },
    cfot: { t: 'Commandement de la force et des opérations terrestres', c: 'Force et opérations terrestres', s: 'CFOT', g: 'Général de corps d\'armée', n: 'Philippe de Montenon',
      p: 'commandant de la force et des opérations terrestres', q: 'Général de corps d\'armée Philippe de Montenon, commandant depuis le 1er août 2025', ou: 'Lille',
      r: ['Nom adopté le 1er janvier 2024 : il s\'appelait auparavant commandement des forces terrestres. Il a sous son autorité le corps de réaction rapide-France, les divisions et des commandements spécialisés, dits Alpha.', 'Son commandant dirige aussi le commandement Terre pour l\'Europe.'], f: ['cm-cfot'] },
    ccf: { t: 'Commandement du combat futur', c: 'Combat futur', s: 'CCF', g: 'Général de corps d\'armée', n: 'Bruno Baratz', p: 'commandant du combat futur',
      q: 'Général de corps d\'armée Bruno Baratz, commandant depuis le 1er août 2023', ou: 'Paris',
      r: ['Prépare l\'armée de Terre de demain.'] },
    drhat: { t: 'Direction des ressources humaines de l\'armée de Terre', c: 'Ressources humaines', s: 'DRHAT', g: 'Général de corps d\'armée', n: 'Étienne du Peyroux',
      p: 'directeur des ressources humaines de l\'armée de Terre', q: 'Général de corps d\'armée Étienne du Peyroux, nommé directeur en juillet 2026',
      r: ['Recrutement, formation et parcours des soldats.'] },
    simmt: { t: 'Structure intégrée du maintien en condition opérationnelle des matériels terrestres', c: 'Maintien des matériels terrestres', s: 'SIMMT', g: 'Général de corps d\'armée', n: 'Richard Ohnet',
      p: 'directeur central de la SIMMT', q: 'Général de corps d\'armée Richard Ohnet, directeur central depuis le 1er août 2024', ou: 'Versailles',
      r: ['Pilote le maintien en condition des véhicules et équipements terrestres.'] },

    marine: { t: 'Marine nationale', c: 'Marine nationale', s: 'CEMM', g: 'Amiral', n: 'Christophe Cluzel', p: 'chef d\'état-major de la Marine',
      q: 'Amiral Christophe Cluzel, chef d\'état-major depuis le 15 juillet 2026', ou: 'État-major à Balard, Paris',
      r: ['Environ 35 000 marins. Elle met en œuvre la composante océanique de la dissuasion et le porte-avions Charles de Gaulle.'],
      f: ['og-chefs', 'og-pa'], e: ['alfan', 'alfost', 'alavia', 'alfusco', 'zm'], sous: 'Grands commandements de la Marine' },
    alfan: { t: 'Force d\'action navale', c: 'Force d\'action navale', s: 'ALFAN', g: 'Vice-amiral d\'escadre', n: 'Stanislas de Chargères',
      p: 'amiral commandant la Force d\'action navale', q: 'Vice-amiral d\'escadre Stanislas de Chargères, depuis le 1er septembre 2026', ou: 'Toulon',
      r: ['Les bâtiments de surface : porte-avions, porte-hélicoptères amphibies, frégates, bâtiments de soutien.'], f: ['ar-fremm', 'ar-mistral'] },
    alfost: { t: 'Forces sous-marines et Force océanique stratégique', c: 'Forces sous-marines', s: 'ALFOST', g: 'Vice-amiral d\'escadre', n: 'Xavier Petit',
      p: 'amiral commandant les forces sous-marines et la Force océanique stratégique', q: 'Vice-amiral d\'escadre Xavier Petit', ou: 'Brest',
      r: ['Les sous-marins, dont les quatre sous-marins lanceurs d\'engins de la dissuasion, basés à l\'Île Longue ; au moins un est en patrouille en permanence depuis 1972.'],
      f: ['og-composantes', 'cm-alfost', 'ar-mdcn'] },
    alavia: { t: 'Force de l\'aéronautique navale', c: 'Aviation navale', s: 'ALAVIA', g: 'Vice-amiral', n: 'David Desfougères',
      p: 'amiral commandant la Force de l\'aéronautique navale', q: 'Vice-amiral David Desfougères', ou: 'Toulon',
      r: ['Les avions et hélicoptères de la Marine, dont les Rafale Marine embarqués sur le porte-avions.'] },
    alfusco: { t: 'Force maritime des fusiliers marins et commandos', c: 'Fusiliers marins et commandos', s: 'ALFUSCO', g: 'Contre-amiral', n: 'Alain Thomas',
      p: 'amiral commandant la Force maritime des fusiliers marins et commandos', q: 'Contre-amiral Alain Thomas, depuis l\'été 2026', ou: 'Lorient',
      r: ['La protection des sites sensibles de la Marine et les commandos marine.'] },
    zm: { t: 'Commandants de zone maritime', c: 'Zones maritimes', n: 'Trois préfets maritimes', ou: 'Cherbourg, Brest, Toulon',
      q: 'Depuis le 1er août 2026 : vice-amiral Emmanuel Slaars (Manche et mer du Nord), vice-amiral d\'escadre Marc-Antoine Lefèbvre de Saint-Germain (Atlantique), vice-amiral d\'escadre Laurent Hermann (Méditerranée)',
      r: ['Ces amiraux sont aussi préfets maritimes, chargés de l\'action de l\'État en mer.'], f: ['cm-premar'] },

    aae: { t: 'Armée de l\'Air et de l\'Espace', c: 'Armée de l\'Air et de l\'Espace', s: 'CEMAAE', air: true, g: 'Général d\'armée aérienne', n: 'Jérôme Bellanger',
      p: 'chef d\'état-major de l\'armée de l\'Air et de l\'Espace', q: 'Général d\'armée aérienne Jérôme Bellanger, chef d\'état-major depuis le 16 septembre 2024', ou: 'État-major à Balard, Paris',
      r: ['Un peu plus de 40 000 aviateurs et quelque 5 600 civils en 2025. Elle a pris son nom le 11 septembre 2020, l\'espace devenant un milieu d\'opérations.', 'Son chef prépare les forces ; il ne commande pas les opérations. Sa vision stratégique de 2025 : « Le ciel pour champ de bataille ».'],
      f: ['ae-cemaae', 'ae-effectifs', 'ae-2020', 'ar-meteor'], e: ['emaae', 'cdaoa', 'cfas', 'cde', 'ctaae', 'drhaae', 'ceam', 'eae'], sous: 'Au sein de l\'armée de l\'Air et de l\'Espace' },
    emaae: { t: 'État-major de l\'armée de l\'Air et de l\'Espace', c: 'État-major', s: 'EMAAE', air: true, g: 'Général de corps aérien', n: 'Dominique Tardif',
      p: 'major général de l\'armée de l\'Air et de l\'Espace', q: 'Général de corps aérien Dominique Tardif, nommé major général en mars 2025', ou: 'Balard, Paris',
      r: ['Dirigé par le major général, numéro deux de l\'armée de l\'Air et de l\'Espace.', 'Depuis la réforme de 2023, les brigades aériennes lui sont rattachées : aviation de chasse, assaut et projection, forces spéciales air.'], f: ['cm-brigades'] },
    cdaoa: { t: 'Commandement de la défense aérienne et des opérations aériennes', c: 'Défense aérienne et opérations aériennes', s: 'CDAOA', air: true, g: 'Général de corps aérien', n: 'Marc Le Bouil',
      p: 'commandant de la défense aérienne et des opérations aériennes', q: 'Général de corps aérien Marc Le Bouil, commandant depuis le 1er août 2025', ou: 'Lyon-Mont Verdun (base aérienne 942)',
      r: ['La tour de contrôle militaire du ciel français : posture permanente de sûreté aérienne, avec radars et chasseurs en alerte, et planification et conduite des opérations aériennes.', 'Depuis juillet 2026, il arme l\'état-major de la composante aérienne de la force de réaction de l\'OTAN.'],
      f: ['ae-cdaoa', 'ae-pps'] },
    cfas: { t: 'Commandement des forces aériennes stratégiques', c: 'Forces aériennes stratégiques', s: 'CFAS', air: true, g: 'Général de corps aérien', n: 'Stéphane Virem',
      p: 'commandant des forces aériennes stratégiques', q: 'Général de corps aérien Stéphane Virem', ou: 'Taverny (base aérienne 921), depuis septembre 2024',
      r: ['La composante aéroportée de la dissuasion : les Rafale de Saint-Dizier, armés du missile ASMPA rénové, et les ravitailleurs Phénix d\'Istres.', 'Les exercices Poker simulent une mission nucléaire.'],
      f: ['ae-cfas', 'ae-fas64', 'nu-poker', 'cm-cfas', 'ar-mirage2000'] },
    cde: { t: 'Commandement de l\'espace', c: 'Espace', s: 'CDE', air: true, g: 'Général de division aérienne', n: 'Vincent Chusseau',
      p: 'commandant de l\'espace', q: 'Général de division aérienne Vincent Chusseau, commandant depuis le 1er août 2025', ou: 'Toulouse (base aérienne 101)',
      r: ['Créé le 3 septembre 2019 : surveiller l\'espace, connaître la position des objets en orbite, protéger les satellites français, appuyer les opérations.', 'Le président de la République y a inauguré sa première capacité opérationnelle le 12 novembre 2025.'],
      f: ['ae-cde', 'ae-satellites', 'ae-asterx', 'tc-asterix', 'tc-asat'] },
    ctaae: { t: 'Commandement territorial de l\'armée de l\'Air et de l\'Espace', c: 'Commandement territorial', s: 'CTAAE', air: true, g: 'Général de corps aérien', n: 'Cyrille Duvivier',
      p: 'commandant territorial de l\'armée de l\'Air et de l\'Espace', q: 'Général de corps aérien Cyrille Duvivier, commandant depuis le 1er septembre 2026, également officier général de la zone de défense et de sécurité Sud-Ouest',
      ou: 'Bordeaux-Mérignac (base aérienne 106)',
      r: ['Créé en septembre 2023, il remplace le commandement des forces aériennes : protection et défense des bases, soutien et logistique, rayonnement dans les régions.', 'Environ 19 000 personnes à sa création.'], f: ['cm-ctaae'] },
    drhaae: { t: 'Direction des ressources humaines de l\'armée de l\'Air et de l\'Espace', c: 'Ressources humaines', s: 'DRHAAE', air: true, g: 'Général de corps aérien', n: 'Christophe Pagès',
      p: 'directeur des ressources humaines de l\'armée de l\'Air et de l\'Espace', q: 'Général de corps aérien Christophe Pagès, directeur depuis le 8 août 2026', ou: 'Tours (base aérienne 705)',
      r: ['Recrutement, formation et parcours des aviateurs.'] },
    ceam: { t: 'Centre d\'expertise aérienne militaire', c: 'Expertise aérienne militaire', s: 'CEAM', air: true, n: 'Titulaire à confirmer',
      q: 'Le général de brigade aérienne Arnaud Gary en a pris le commandement en 2023 ; aucune source publique récente ne confirme le titulaire actuel', ou: 'Mont-de-Marsan (base aérienne 118)',
      r: ['Expérimente les nouveaux matériels et les nouveaux standards, comme ceux du Rafale. Il relève du major général de l\'armée de l\'Air et de l\'Espace.'],
      f: ['ae-chasse'] },
    eae: { t: 'École de l\'air et de l\'espace', c: 'École de l\'air et de l\'espace', air: true, g: 'Général de brigade aérienne', n: 'Olivier Kaladjian',
      p: 'directeur général de l\'École de l\'air et de l\'espace', q: 'Général de brigade aérienne Olivier Kaladjian, commandant de la base aérienne 701 et directeur général de l\'École depuis 2025', ou: 'Salon-de-Provence (base aérienne 701)',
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
  /** Le chemin de la racine à une case. */
  function chemin(id) { var l = []; while (id && CASES[id]) { l.unshift(id); id = parent(id); } return l; }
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
  /** Une case de la pyramide : son nom court, son sigle, son titulaire. */
  function boite(id, sur, actif, ouvert) {
    var c = CASES[id], suite = c.e && c.e.length;
    return '<button type="button" class="org-n' + (c.air ? ' air' : '') + (c.hors ? ' hors' : '') + (sur ? ' sur' : '') + (actif ? ' actif' : '') + '" data-orga="' + id + '"' +
      ' aria-expanded="' + !!(actif && ouvert) + '"' + (sur ? ' aria-current="true"' : '') + '>' +
      (c.s ? '<span class="org-s">' + esc(c.s) + '</span>' : '') + '<span class="org-t">' + esc(c.c || c.t) + '</span>' +
      (c.g ? '<span class="org-g">' + esc(c.g) + '</span>' : '') + (c.n ? '<span class="org-q">' + esc(c.n) + '</span>' : '') +
      (suite ? '<span class="org-plus" aria-hidden="true">' + (sur ? '▾' : '▸') + '</span>' : '') + '</button>';
  }
  /** La pyramide : la racine, puis, rangée après rangée, les subordonnés de chaque case du chemin. o : { chemin, detail } */
  function pyramide(o) {
    o = o || {};
    var ch = o.chemin && o.chemin.length ? o.chemin : [RACINE], act = ch[ch.length - 1], h = '<div class="pyr" id="org-pyr">', rangs = [[RACINE]], i;
    for (i = 0; i < ch.length; i++) { if (CASES[ch[i]].e && CASES[ch[i]].e.length) rangs.push(CASES[ch[i]].e); else break; }
    rangs.forEach(function (ids, n) {
      if (n > 0) h += '<p class="pyr-sous">' + esc(CASES[ch[n - 1]].sous || 'Sous son autorité') + '</p>';
      h += '<div class="pyr-rang pyr-n' + Math.min(n, 5) + '">' + ids.map(function (id) { return boite(id, ch[n] === id, id === act, o.detail); }).join('') + '</div>';
      if (n === ch.length - 1 && o.detail) h += '<div class="org-detail" id="org-detail" aria-live="polite"><h3>' + esc(CASES[act].t) + '</h3>' + detail(act) + '</div>';
    });
    return h + '</div>';
  }
  var RACCOURCIS = [['aae', 'Air et Espace'], ['terre', 'Terre'], ['marine', 'Marine'], ['cema', 'Chef d\'état-major des armées'], ['pr', 'Tout replier']];
  /** Le bloc de la page Atlas. */
  function bloc(o) {
    return '<div class="bloc org-bloc" id="organigramme"><h2>Organigramme des armées</h2>' +
      '<p class="note">Touche une case : ses subordonnés apparaissent dessous, avec qui la dirige, où elle siège et les fiches qui en parlent.</p>' +
      '<div class="onglets org-raccourcis" role="group" aria-label="Aller directement à">' + RACCOURCIS.map(function (r) {
        return '<button type="button" data-orga-va="' + r[0] + '">' + esc(r[1]) + '</button>';
      }).join('') + '</div>' + pyramide(o) +
      '<p class="note espace">Titulaires vérifiés le 2 décembre 2026, d\'après les pages du ministère des Armées, le Journal officiel et les comptes rendus du Conseil des ministres. Les gendarmes, militaires, relèvent du ministère de l\'Intérieur.</p></div>';
  }

  var E = { chemin: [RACINE], detail: false };
  function aller(id, ouvrir) { E.chemin = chemin(id); E.detail = !!ouvrir; }
  function brancher() {
    var doc = racine.document;
    /* Sans défilement animé, qui fait dériver le bandeau du bas sur iPhone : la case touchée reste sous le doigt,
       une case atteinte par un raccourci vient à l'écran d'un coup. */
    function redessiner(id, touchee) {
      var p = doc.getElementById('org-pyr');
      if (!p) return;
      var avant = touchee && touchee.getBoundingClientRect ? touchee.getBoundingClientRect().top : null;
      p.outerHTML = pyramide(E);
      var b = id && doc.querySelector('#org-pyr [data-orga="' + id + '"]');
      if (!b) return;
      b.focus({ preventScroll: true });
      if (avant !== null) { var d = b.getBoundingClientRect().top - avant; if (Math.abs(d) > 1 && racine.scrollBy) racine.scrollBy(0, d); }
      else if (b.scrollIntoView) b.scrollIntoView({ block: 'nearest' });
    }
    doc.addEventListener('click', function (ev) {
      var t = ev.target && ev.target.closest ? ev.target : null, b = t && t.closest('[data-orga]'), v = t && t.closest('[data-orga-va]'), id;
      if (v) { id = v.getAttribute('data-orga-va'); aller(id, id !== RACINE); redessiner(id); return; }
      if (!b) return;
      id = b.getAttribute('data-orga');
      if (E.chemin[E.chemin.length - 1] === id) E.detail = !E.detail;
      else aller(id, true);
      redessiner(id, b);
    });
  }

  DATA.organigramme = { MAJ: MAJ, CASES: CASES, RACINE: RACINE, parent: parent, chemin: chemin, detail: detail, pyramide: pyramide,
    bloc: function () { return bloc(E); }, etat: function () { return E; }, aller: aller, brancher: brancher };
})(typeof window !== 'undefined' ? window : globalThis);
