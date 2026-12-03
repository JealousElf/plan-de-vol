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
      fiches: ['rl-cercle', 'rl-cnctr', 'rl-dgse', 'rl-dgsi', 'rl-drsd', 'og-drm']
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
    },

    /* ---------- des fiches sans repère visuel : un schéma pour les relier ---------- */
    onuForce: {
      titre: 'Quand l\'ONU peut-elle employer la force ?',
      tete: ['Article 2, paragraphe 4 de la Charte', 'le recours à la force entre États est interdit'],
      colonnes: [
        { titre: 'Les exceptions du chapitre VII', etapes: [
          ['Constat d\'une menace contre la paix', 'par le Conseil de sécurité (article 39)'],
          ['Sanctions sans emploi de la force', 'comme un embargo (article 41)'],
          ['Action militaire autorisée', 'confiée aux États ou à des coalitions (article 42)'],
          ['Légitime défense', 'individuelle ou collective, jusqu\'à ce que le Conseil agisse (article 51)']] },
        { titre: 'Protéger les populations', etapes: [
          ['Responsabilité de protéger', 'adoptée au sommet mondial de 2005, après le Rwanda et Srebrenica'],
          ['Chaque État protège sa population', 'du génocide, des crimes de guerre, du nettoyage ethnique et des crimes contre l\'humanité'],
          ['À défaut, une action collective', 'par le Conseil de sécurité : la Libye en 2011 (résolution 1973)'],
          ['Encadrer le veto', 'proposition française de 2013 : y renoncer en cas d\'atrocités de masse']] }
      ],
      pied: 'Les résolutions du chapitre VII sont obligatoires pour tous les États membres.',
      fiches: ['oi-chap7', 'oi-r2p', 'oi-encadrer']
    },
    laHaye: {
      titre: 'Deux cours à La Haye',
      tete: ['La Haye', 'deux juridictions internationales à ne pas confondre'],
      colonnes: [
        { titre: 'Cour internationale de justice', etapes: [
          ['Créée par la Charte de 1945', 'organe judiciaire principal de l\'ONU'],
          ['Juge les États', 'tranche leurs différends et rend des avis consultatifs'],
          ['Quinze juges', 'au palais de la Paix'],
          ['Exemple', 'plainte de l\'Afrique du Sud contre Israël pour génocide, décembre 2023']] },
        { titre: 'Cour pénale internationale', etapes: [
          ['Statut de Rome de 1998', 'installée en 2002'],
          ['Juge des personnes', 'génocide, crimes contre l\'humanité, crimes de guerre, agression'],
          ['Mandats d\'arrêt', 'Vladimir Poutine en 2023, Benyamin Netanyahou en novembre 2024'],
          ['Non membres', 'États-Unis, Russie, Chine']] }
      ],
      pied: 'Avis consultatif de la Cour internationale de justice en juillet 2024 sur l\'occupation des territoires palestiniens.',
      fiches: ['oi-cij']
    },
    ueInstitutions: {
      titre: 'Qui fait quoi dans l\'Union européenne',
      tete: ['Traité de Lisbonne', 'signé en 2007, en vigueur depuis le 1er décembre 2009'],
      colonnes: [
        { titre: 'Les institutions', etapes: [
          ['Conseil européen', 'chefs d\'État ou de gouvernement : les grandes orientations, par consensus ; présidé par António Costa'],
          ['Commission européenne', 'propose les lois, exécute le budget ; présidée par Ursula von der Leyen'],
          ['Conseil de l\'Union européenne', 'réunit les ministres'],
          ['Parlement européen', 'présidé par Roberta Metsola']] },
        { titre: 'Défense et affaires étrangères', etapes: [
          ['Haute représentante, Kaja Kallas', 'vice-présidente de la Commission, à la tête du Service européen pour l\'action extérieure'],
          ['Commissaire à la défense et à l\'espace', 'Andrius Kubilius, depuis décembre 2024 : une première'],
          ['Unanimité des États', 'pour la politique étrangère et de sécurité'],
          ['Clause d\'assistance mutuelle', 'article 42, paragraphe 7']] }
      ],
      pied: 'La défense reste une compétence des États : l\'Union n\'a pas d\'armée, mais la Commission finance et coordonne l\'industrie.',
      fiches: ['oi-vdl', 'oi-kallas', 'oi-costa', 'oi-kubilius', 'oi-lisbonne']
    },
    ueOutils: {
      titre: 'Les outils européens de défense',
      tete: ['Boussole stratégique', 'adoptée en mars 2022 : une capacité de déploiement rapide jusqu\'à 5 000 militaires'],
      colonnes: [
        { titre: 'Armer des partenaires', etapes: [
          ['Facilité européenne pour la paix', 'créée en 2021, alimentée par les États, hors budget de l\'Union'],
          ['Armes létales pour l\'Ukraine', 'une première, le 28 février 2022'],
          ['Unanimité', 'la Hongrie bloque plusieurs tranches à partir de 2023']] },
        { titre: 'Soutenir l\'industrie', etapes: [
          ['Fonds européen de la défense', 'près de 8 milliards d\'euros pour 2021-2027 : recherche et développement'],
          ['Projets en coopération', 'entreprises d\'au moins trois pays'],
          ['ReArm Europe', 'mars 2025 : jusqu\'à 800 milliards d\'euros mobilisés'],
          ['SAFE', '150 milliards d\'euros de prêts pour des achats communs']] }
      ],
      pied: 'La Boussole rappelle que l\'OTAN reste le fondement de la défense collective de ses membres.',
      fiches: ['oi-boussole', 'oi-fep', 'oi-fed', 'oi-rearm']
    },
    solidarite: {
      titre: 'Les clauses de solidarité entre alliés',
      tete: ['Une menace, une agression', 'trois clauses, trois degrés d\'engagement'],
      colonnes: [
        { titre: 'OTAN : traité de Washington (1949)', etapes: [
          ['Article 4', 'consultations quand un allié se sent menacé, sans obligation d\'assistance'],
          ['Article 5', 'une attaque contre un allié est une attaque contre tous'],
          ['Rien d\'automatique', 'chacun apporte l\'aide qu\'il juge nécessaire'],
          ['Une seule invocation', 'après le 11 septembre 2001']] },
        { titre: 'Union européenne : traité de Lisbonne', etapes: [
          ['Article 42, paragraphe 7', 'aide et assistance par tous les moyens en leur pouvoir'],
          ['Plus contraignant sur le papier', 'que l\'article 5 de l\'OTAN'],
          ['Neutralité respectée', 'renvoi à l\'OTAN pour ses membres'],
          ['Une seule invocation', 'par la France après les attentats du 13 novembre 2015']] }
      ],
      pied: 'Article 4 invoqué en septembre 2025 par la Pologne puis par l\'Estonie, après des intrusions russes.',
      fiches: ['oi-art4', 'og-art5', 'og-427']
    },
    flancEst: {
      titre: 'L\'OTAN sur son flanc est',
      tete: ['Crimée (2014), Ukraine (2022)', 'l\'OTAN renforce sa frontière orientale'],
      colonnes: [
        { titre: 'Au sol : la présence avancée renforcée', etapes: [
          ['Sommet de Varsovie, 2016', 'quatre groupements dès 2017 : Estonie, Lettonie, Lituanie, Pologne'],
          ['2022 : quatre de plus', 'Slovaquie, Hongrie, Roumanie, Bulgarie'],
          ['La France', 'commande le groupement de Roumanie, à Cincu, et participe à celui d\'Estonie'],
          ['Rôle dissuasif', 'une agression toucherait d\'emblée plusieurs Alliés']] },
        { titre: 'Dans les airs : Eastern Sentry', etapes: [
          ['9 et 10 septembre 2025', 'une vingtaine de drones russes en Pologne'],
          ['Article 4', 'invoqué par la Pologne'],
          ['12 septembre 2025', 'lancement d\'Eastern Sentry : défense aérienne renforcée'],
          ['Rafale français', 'engagés dans l\'opération']] }
      ],
      pied: 'Baltic Sentry, en janvier 2025, protège les câbles sous-marins de la Baltique.',
      fiches: ['oi-efp', 'oi-sentry']
    },
    onuPalestine: {
      titre: 'Israël et la Palestine dans les résolutions de l\'ONU',
      tete: ['Nations unies', 'des résolutions qui servent encore de référence'],
      colonnes: [
        { titre: 'Partager (1947)', etapes: [
          ['Résolution 181, 29 novembre 1947', 'Assemblée générale : un État juif, un État arabe, Jérusalem sous régime international'],
          ['Acceptée et rejetée', 'par les dirigeants sionistes, par les États arabes'],
          ['14 mai 1948', 'Israël proclame son indépendance ; première guerre israélo-arabe'],
          ['Lignes d\'armistice de 1949', 'la « ligne verte », référence des frontières']] },
        { titre: 'Rendre des territoires (depuis 1967)', etapes: [
          ['Guerre des Six Jours, juin 1967', 'Cisjordanie, Jérusalem-Est, Gaza, Sinaï, Golan occupés'],
          ['Résolution 242, 22 novembre 1967', 'Conseil de sécurité : retrait contre reconnaissance et frontières sûres'],
          ['Paix avec l\'Égypte', 'Israël rend le Sinaï en 1982'],
          ['Résolution 2334, 2016', 'les colonies sont sans validité juridique']] }
      ],
      pied: 'Le texte anglais de la résolution 242 ne dit pas « les » territoires : l\'ampleur du retrait reste débattue.',
      fiches: ['pm-res181', 'pm-res242', 'pm-colonies']
    },
    palestiniens: {
      titre: 'Deux pouvoirs palestiniens, un plan pour Gaza',
      tete: ['Territoires palestiniens', 'coupés en deux pouvoirs rivaux depuis juin 2007'],
      colonnes: [
        { titre: 'Cisjordanie : l\'Autorité palestinienne', etapes: [
          ['Née des accords d\'Oslo', 'en 1994'],
          ['Mahmoud Abbas', 'président élu en janvier 2005, jamais réélu'],
          ['Fatah', 'parti cofondé par Mahmoud Abbas'],
          ['Élections repoussées', 'législatives reportées au 11 septembre 2027']] },
        { titre: 'Gaza : le Hamas', etapes: [
          ['Né en décembre 1987', 'issu des Frères musulmans, au début de la première intifada'],
          ['Législatives de janvier 2006', 'victoire, puis prise de Gaza en juin 2007'],
          ['7 octobre 2023', 'attaque contre Israël'],
          ['Plan américain', 'cessez-le-feu du 10 octobre 2025, résolution 2803 du 17 novembre 2025']] }
      ],
      pied: 'La deuxième phase du plan bute sur le désarmement du Hamas et sur le retrait israélien.',
      fiches: ['pm-abbas', 'pm-hamas', 'pm-res2803']
    },
    iranPouvoir: {
      titre: 'Le pouvoir iranien et le dossier nucléaire',
      tete: ['Guide suprême', 'élu à vie par l\'Assemblée des experts, commande les forces armées : Mojtaba Khamenei depuis 2026'],
      colonnes: [
        { titre: 'Les pouvoirs', etapes: [
          ['Président', 'dirige le gouvernement : Massoud Pezeshkian, élu en juillet 2024'],
          ['Gardiens de la révolution', 'créés en 1979 : missiles, drones, une large part de l\'économie'],
          ['Force Al-Qods', 'arme les alliés : Hezbollah, milices irakiennes, Houthis, Hamas'],
          ['Bassidjis', 'milice des Gardiens de la révolution']] },
        { titre: 'Le dossier nucléaire', etapes: [
          ['Accord de Vienne, 14 juillet 2015', 'limites au programme contre levée des sanctions'],
          ['Retrait américain, 8 mai 2018', 'l\'Iran enrichit jusqu\'à 60 %'],
          ['Frappes de juin 2025', 'Natanz, Fordo, Ispahan'],
          ['Retour des sanctions de l\'ONU', 'déclenché par la France, l\'Allemagne et le Royaume-Uni, effectif le 28 septembre 2025']] }
      ],
      pied: 'Le 28 février 2026, Ali Khamenei, guide depuis 1989, est tué au premier jour de l\'offensive israélo-américaine.',
      fiches: ['pm-mojtaba', 'pm-pasdarans', 'pm-snapback']
    },
    chine: {
      titre: 'La montée en puissance militaire chinoise',
      tete: ['Xi Jinping', 'secrétaire général du Parti et président de la Commission militaire centrale depuis 2012, président de la République depuis 2013'],
      colonnes: [
        { titre: 'Sur mer', etapes: [
          ['Plus de 370 navires et sous-marins', 'selon le Pentagone, contre moins de 300 pour l\'US Navy'],
          ['Trois porte-avions', 'Liaoning, Shandong et Fujian, mis en service en novembre 2025'],
          ['Plus de la moitié', 'de la construction navale mondiale'],
          ['Au service de ses revendications', 'en mer de Chine et face à Taïwan']] },
        { titre: 'Nucléaire', etapes: [
          ['Premier essai', 'en 1964'],
          ['Environ 600 têtes', 'en 2025 selon le SIPRI, une centaine de plus par an'],
          ['Une triade', 'silos de missiles intercontinentaux, sous-marins, bombardiers'],
          ['Pas de négociation', 'tant que son arsenal reste inférieur à ceux des États-Unis et de la Russie']] }
      ],
      pied: 'L\'US Navy garde l\'avantage du tonnage, de l\'expérience et de ses onze porte-avions à propulsion nucléaire.',
      fiches: ['gp-xi', 'gp-marine-chine', 'gp-arsenal-chine']
    },
    russie: {
      titre: 'La Russie en guerre longue',
      tete: ['Vladimir Poutine', 'cinquième mandat depuis mai 2024'],
      colonnes: [
        { titre: 'Qui dirige la guerre', etapes: [
          ['Andreï Belooussov', 'ministre de la Défense depuis mai 2024, économiste sans passé militaire'],
          ['Valeri Guerassimov', 'chef d\'état-major général depuis 2012, conduit les opérations'],
          ['Sergueï Choïgou', 'ministre de 2012 à 2024, devenu secrétaire du Conseil de sécurité'],
          ['Sergueï Lavrov', 'à la tête de la diplomatie depuis 2004']] },
        { titre: 'Une économie de guerre', etapes: [
          ['Environ 190 milliards de dollars', 'dépenses militaires en 2025 selon le SIPRI, 7,5 % du PIB'],
          ['Usines en continu', 'obus, missiles, drones, chars remis en état'],
          ['Sanctions contournées', 'par la Chine, l\'Inde et d\'autres acheteurs de pétrole'],
          ['Le prix', 'inflation, taux d\'intérêt très élevés, pénurie de travailleurs']] }
      ],
      fiches: ['gp-belooussov', 'gp-russie-pib']
    },
    afriqueRegles: {
      titre: 'Les règles du jeu africain',
      tete: ['Organisation de l\'unité africaine', 'fondée à Addis-Abeba en 1963'],
      colonnes: [
        { titre: 'Des frontières héritées', etapes: [
          ['Conférence de Berlin, 1884-1885', 'règles du partage de l\'Afrique entre Européens'],
          ['Le Caire, juillet 1964', 'respect des frontières existant à l\'indépendance'],
          ['Uti possidetis juris', 'principe venu des indépendances d\'Amérique latine'],
          ['Sécessions rares', 'Érythrée en 1993, Soudan du Sud en 2011']] },
        { titre: 'L\'Union africaine', etapes: [
          ['Créée en 2002', 'remplace l\'Organisation de l\'unité africaine'],
          ['55 États membres', 'siège à Addis-Abeba'],
          ['Suspend les putschistes', 'Mali, Burkina Faso, Niger, Soudan'],
          ['G20', 'membre permanent depuis 2023']] }
      ],
      pied: 'Elle peut intervenir dans un État membre en cas de crimes de guerre, de génocide ou de crimes contre l\'humanité.',
      fiches: ['af-ua', 'af-frontieres']
    },
    sahel: {
      titre: 'Les juntes du Sahel et la Russie',
      tete: ['Coups d\'État au Sahel', 'des militaires au pouvoir, les forces françaises poussées au départ'],
      colonnes: [
        { titre: 'Mali et Burkina Faso', etapes: [
          ['Mali, août 2020', 'Assimi Goïta renverse Ibrahim Boubacar Keïta, puis écarte la transition en mai 2021'],
          ['Barkhane quitte le Mali', 'en août 2022'],
          ['Burkina Faso, 2022', 'deux coups d\'État ; Ibrahim Traoré prend le pouvoir le 30 septembre'],
          ['Forces spéciales françaises', 'parties du Burkina Faso en février 2023']] },
        { titre: 'De Wagner à l\'Africa Corps', etapes: [
          ['Wagner au Mali', 'fin 2021'],
          ['Mort de Prigojine', 'en août 2023, après sa mutinerie de juin'],
          ['Africa Corps', 'rattaché au ministère russe de la Défense'],
          ['Juin 2025', 'Wagner annonce son départ du Mali, l\'Africa Corps lui succède']] }
      ],
      pied: 'Au Mali, les partis sont dissous en mai 2025 et Goïta reçoit un mandat de cinq ans renouvelable sans élection.',
      fiches: ['af-goita', 'af-traore', 'af-africa-corps']
    },
    afriquePuissances: {
      titre: 'La Chine et la Russie en Afrique',
      tete: ['Afrique', 'des partenaires venus d\'Asie et de Russie'],
      colonnes: [
        { titre: 'La Chine', etapes: [
          ['Forum sur la coopération sino-africaine', 'lancé à Pékin en octobre 2000, réuni tous les trois ans'],
          ['Premier partenaire commercial', 'du continent depuis 2009'],
          ['Infrastructures', 'routes, ports, chemins de fer : nouvelles routes de la soie (2013)'],
          ['Le revers', 'l\'endettement : la Zambie en défaut de paiement en 2020']] },
        { titre: 'La Russie', etapes: [
          ['Sommet de Sotchi', 'octobre 2019, 43 chefs d\'État'],
          ['Saint-Pétersbourg', 'juillet 2023, beaucoup moins de participants'],
          ['Armes, céréales, sécurité', 'protection assurée par Wagner puis par l\'Africa Corps'],
          ['En retour', 'concessions minières, soutiens à l\'ONU, points d\'appui militaires']] }
      ],
      pied: 'Les campagnes d\'influence russes en ligne attisent le sentiment antifrançais.',
      fiches: ['af-focac', 'af-russie']
    },
    renouvellement: {
      titre: 'Le renouvellement des deux composantes',
      tete: ['Dissuasion nucléaire', 'deux composantes modernisées en parallèle'],
      colonnes: [
        { titre: 'Océanique', etapes: [
          ['Quatre SNLE de la classe Le Triomphant', 'mis en service entre 1997 et 2010'],
          ['Missile M51', 'en service depuis 2010, version M51.3 en 2025'],
          ['Quatre SNLE de troisième génération', 'à partir de 2036, construits à Cherbourg ; le premier : L\'Invincible'],
          ['Missile M51.4', 'pour les nouveaux sous-marins']] },
        { titre: 'Aéroportée', etapes: [
          ['Rafale de Saint-Dizier', 'escadrons 1/4 Gascogne et 2/4 La Fayette'],
          ['Missile ASMPA rénové', 'en service aujourd\'hui'],
          ['Rafale F5 et missile ASN4G', 'hypersonique, développé par MBDA, vers 2035'],
          ['Luxeuil', 'deuxième base nucléaire, vers 2035']] }
      ],
      pied: 'Les ravitailleurs Phénix d\'Istres permettent aux Rafale de frapper à très longue distance.',
      fiches: ['pg-snle3g', 'pg-m51', 'pg-asn4g', 'ae-cfas']
    },
    aaeMoyens: {
      titre: 'Les grandes flottes de l\'armée de l\'Air et de l\'Espace',
      tete: ['Armée de l\'Air et de l\'Espace', 'des moyens complémentaires'],
      colonnes: [
        { titre: 'Combattre et projeter', etapes: [
          ['Rafale', 'omnirôle : défense aérienne, frappe, reconnaissance, dissuasion'],
          ['A330 MRTT Phénix', 'à Istres : ravitaillement, transport, évacuation sanitaire'],
          ['A400M Atlas', 'à Orléans : transport'],
          ['Le trio de la projection', 'mis en scène lors des missions Pégase']] },
        { titre: 'Surveiller et protéger', etapes: [
          ['E-3F', 'à Avord : détection et commandement aéroportés ; GlobalEye engagé en 2025'],
          ['MQ-9 Reaper', 'drone de moyenne altitude et longue endurance, à Cognac, armé depuis fin 2019'],
          ['SAMP/T Mamba', 'système sol-air franco-italien, missile Aster 30'],
          ['Eurodrone', 'européen, attendu dans les années 2030']] }
      ],
      pied: 'Le Rafale porte l\'arme nucléaire depuis 2010.',
      fiches: ['ae-rafale', 'ae-mrtt', 'ae-awacs', 'ae-reaper', 'ae-mamba']
    },
    aaeMissions: {
      titre: 'Les missions de l\'armée de l\'Air et de l\'Espace',
      tete: ['Deux missions permanentes', 'jour et nuit, en paix comme en crise'],
      colonnes: [
        { titre: 'En permanence', etapes: [
          ['Dissuasion nucléaire', 'Rafale et ravitailleurs des Forces aériennes stratégiques'],
          ['Posture permanente de sûreté aérienne', 'plus de 10 000 survols surveillés chaque jour'],
          ['Alerte', 'chasseurs prêts à décoller en 7 minutes, hélicoptères Fennec contre les aéronefs lents'],
          ['Décision de tir', 'Premier ministre, responsable de la défense aérienne']] },
        { titre: 'Selon les besoins', etapes: [
          ['Intervenir loin et vite', 'frapper, projeter des forces et du matériel'],
          ['Appuyer', 'les troupes au sol'],
          ['Anticiper', 'par le renseignement, y compris spatial'],
          ['L\'espace', 'surveillance et protection des satellites depuis 2019']] }
      ],
      pied: 'La posture permanente de sûreté aérienne est commandée depuis Lyon-Mont Verdun.',
      fiches: ['ae-missions', 'ae-pps']
    },
    espaceMilitaire: {
      titre: 'L\'espace militaire français',
      tete: ['Commandement de l\'espace', 'surveiller les orbites, protéger les satellites'],
      colonnes: [
        { titre: 'Voir, écouter, communiquer', etapes: [
          ['CSO', 'images de très haute résolution : 2018, 2020, mars 2025'],
          ['CERES', 'écoute électromagnétique : trois satellites en 2021'],
          ['Syracuse IV', 'communications sécurisées : 2021 et 2023'],
          ['Navigation', 'GPS américain et Galileo européen']] },
        { titre: 'Se défendre', etapes: [
          ['AsterX', 'exercice annuel depuis 2021, à Toulouse'],
          ['Menaces simulées', 'satellite espion, brouillage, débris, attaque au sol'],
          ['YODA', 'démonstrateur de satellites patrouilleurs en orbite géostationnaire'],
          ['Astérix', 'premier satellite français, lancé en 1965']] }
      ],
      fiches: ['ae-satellites', 'ae-asterx']
    },
    rafale: {
      titre: 'Le Rafale et l\'aviation de combat de demain',
      tete: ['Rafale', 'conçu par Dassault Aviation après le retrait français, en 1985, du programme européen qui a donné l\'Eurofighter'],
      colonnes: [
        { titre: 'Les standards du Rafale', etapes: [
          ['F3-R, 2018', 'missile Meteor et nacelle Talios'],
          ['F4, livré depuis 2023', 'connectivité et combat collaboratif'],
          ['F5, début des années 2030', 'missile nucléaire ASN4G'],
          ['Drone de combat furtif', 'annoncé en octobre 2024 pour 2033, en équipe avec le Rafale']] },
        { titre: 'Les autres programmes', etapes: [
          ['GCAP', 'Royaume-Uni, Italie et Japon depuis décembre 2022, pour 2035'],
          ['Ses industriels', 'BAE Systems, Leonardo, Mitsubishi Heavy Industries'],
          ['F-47', 'confié à Boeing en mars 2025 par les États-Unis'],
          ['nEUROn', 'démonstrateur furtif conduit par Dassault, premier vol en décembre 2012']] }
      ],
      pied: 'Le combat collaboratif, tandem entre avion habité et drones, est au cœur de tous les programmes d\'aviation de combat.',
      fiches: ['pg-rafale-std', 'pg-ucav', 'pg-gcap']
    },
    marine: {
      titre: 'Le renouvellement de la Marine',
      tete: ['Naval Group', 'construit les sous-marins à Cherbourg et les frégates à Lorient'],
      colonnes: [
        { titre: 'Sous-marins nucléaires d\'attaque', etapes: [
          ['Programme Barracuda', 'six sous-marins de la classe Suffren, livrés entre 2020 et 2030'],
          ['Ils remplacent les Rubis', 'plus grands, plus discrets, plus endurants'],
          ['Missions', 'protéger les SNLE et le porte-avions, traquer, renseigner'],
          ['Armes', 'missile de croisière naval, nageurs de combat']] },
        { titre: 'Frégates de premier rang', etapes: [
          ['FDI', 'environ 4 500 tonnes : lutte anti-sous-marine, défense aérienne'],
          ['Amiral Ronarc\'h', 'la première, livrée en 2025'],
          ['Cinq pour la France', 'la Grèce en a aussi commandé'],
          ['Objectif', 'quinze frégates de premier rang']] }
      ],
      pied: 'À ne pas confondre : les sous-marins nucléaires lanceurs d\'engins portent la dissuasion.',
      fiches: ['pg-barracuda', 'pg-fdi']
    },
    terre: {
      titre: 'Les équipements de l\'armée de Terre',
      tete: ['Armée de Terre', 'le combat collaboratif aujourd\'hui, le char du futur demain'],
      colonnes: [
        { titre: 'Aujourd\'hui', etapes: [
          ['Scorpion', 'blindés médians reliés par un système d\'information commun'],
          ['Griffon, Serval, Jaguar', 'transport de l\'infanterie, appui et reconnaissance, combat'],
          ['Leclerc rénové', 'le char de l\'armée de Terre'],
          ['Caesar', 'canon de 155 mm sur camion, une quarantaine de kilomètres de portée']] },
        { titre: 'Demain', etapes: [
          ['MGCS', 'lancé en 2017 avec le SCAF, piloté par l\'Allemagne'],
          ['Un système de combat', 'véhicules habités, robots et drones en réseau'],
          ['Vers 2040-2045', 'doit remplacer le Leclerc et le Leopard 2'],
          ['Leçon ukrainienne', 'vulnérabilité des chars face aux drones et aux mines']] }
      ],
      pied: 'La cadence de production du Caesar, symbole de l\'économie de guerre, a été multipliée depuis 2022.',
      fiches: ['pg-scorpion', 'pg-caesar', 'pg-mgcs']
    },
    espaceEurope: {
      titre: 'L\'Europe spatiale : accès et services',
      tete: ['Souveraineté européenne', 'accéder seule à l\'espace, ne pas dépendre d\'un acteur étranger'],
      colonnes: [
        { titre: 'Accéder à l\'espace', etapes: [
          ['Ariane 5', 'dernier vol en juillet 2023'],
          ['Près d\'un an sans lanceur', 'retard d\'Ariane 6, Vega-C immobilisé, Soyouz arrêtés'],
          ['Ariane 6', 'premier vol le 9 juillet 2024 depuis Kourou'],
          ['CSO-3', 'satellite militaire placé en orbite en mars 2025']] },
        { titre: 'Les services spatiaux', etapes: [
          ['Galileo', 'navigation'],
          ['Copernicus', 'observation de la Terre'],
          ['IRIS²', 'environ 290 satellites de communications sécurisées vers 2030'],
          ['OneWeb', 'réseau d\'Eutelsat, solution d\'appoint']] }
      ],
      pied: 'Face à Starlink, réseau de la société américaine SpaceX, l\'Union décide de créer IRIS² en 2023.',
      fiches: ['pg-ariane6', 'pg-iris2']
    },
    armement: {
      titre: 'Qui conçoit et produit les armements',
      tete: ['Un programme d\'armement', 'l\'état-major exprime le besoin, la DGA conduit le programme, l\'industriel réalise'],
      colonnes: [
        { titre: 'La DGA, créée en 1961', etapes: [
          ['Spécifier', 'traduire le besoin de l\'état-major'],
          ['Commander', 'choisir les industriels, passer les commandes'],
          ['Qualifier', 'tester dans ses centres d\'essais'],
          ['Préparer l\'avenir', 'recherche et soutien aux exportations']] },
        { titre: 'La base industrielle', etapes: [
          ['Une dizaine de grands maîtres d\'œuvre', 'Dassault, Airbus, Thales, Safran, MBDA, Naval Group, KNDS, ArianeGroup'],
          ['Environ 4 000 PME', 'quelque 200 000 emplois'],
          ['Autonomie stratégique', 'presque tous les équipements produits en France'],
          ['Enjeu depuis l\'Ukraine', 'augmenter les cadences, sécuriser les approvisionnements']] }
      ],
      fiches: ['pg-dga', 'pg-bitd']
    },
    fonctions: {
      titre: 'Les fonctions stratégiques face aux menaces',
      tete: ['Six fonctions stratégiques', 'ce que l\'État et ses armées doivent savoir faire'],
      colonnes: [
        { titre: 'Les fonctions', etapes: [
          ['Connaissance, compréhension et anticipation', 'justifie l\'effort sur le renseignement et l\'espace'],
          ['Dissuasion'],
          ['Protection et résilience', 'défense sol-air, résilience'],
          ['Prévention'],
          ['Intervention'],
          ['Influence', 'ajoutée en 2022 contre les guerres de l\'information']] },
        { titre: 'Les menaces', etapes: [
          ['Stratégies hybrides', 'sous le seuil du conflit ouvert : désinformation, cyberattaques, sabotages'],
          ['Parade', 'attribution, résilience, coopération entre alliés, influence'],
          ['Haute intensité', 'affrontement entre armées de puissances comparables'],
          ['S\'y préparer', 'retrouver de la masse, des stocks, une capacité à durer']] }
      ],
      pied: 'Le Livre blanc de 2008 comptait cinq fonctions ; la Revue nationale stratégique de 2022 ajoute l\'influence.',
      fiches: ['og-fonctions', 'og-hybride', 'og-haute']
    },
    outreMer: {
      titre: 'La France au-delà de la métropole',
      tete: ['Deuxième zone économique exclusive du monde', 'près de 11 millions de km², grâce aux outre-mer'],
      colonnes: [
        { titre: 'Forces de souveraineté', etapes: [
          ['Dans les outre-mer', 'Antilles, Guyane, La Réunion et Mayotte, Nouvelle-Calédonie, Polynésie'],
          ['Protéger le territoire et la ZEE', 'notamment contre la pêche illégale'],
          ['Secourir', 'lors des catastrophes naturelles']] },
        { titre: 'Forces de présence', etapes: [
          ['Dans des pays liés par des accords', 'deux grandes bases permanentes'],
          ['Djibouti', 'environ 1 500 militaires'],
          ['Émirats arabes unis', 'plusieurs centaines de militaires'],
          ['Agir vite', 'coopérer, protéger les ressortissants']] }
      ],
      pied: 'La ZEE s\'étend jusqu\'à 200 milles marins, environ 370 km, selon la convention de Montego Bay de 1982.',
      fiches: ['og-zee', 'og-prepos']
    },
    militaire: {
      titre: 'Le militaire, un citoyen à part',
      tete: ['Statut général des militaires', 'adopté en 1972, refondu en 2005, intégré au code de la défense'],
      colonnes: [
        { titre: 'Des sujétions', etapes: [
          ['Esprit de sacrifice', 'jusqu\'au sacrifice suprême'],
          ['Discipline et disponibilité', 'en tout temps et en tout lieu'],
          ['Ni grève ni syndicat', 'mais des associations professionnelles depuis la loi du 28 juillet 2015'],
          ['Réserve et neutralité', 'pas d\'adhésion à un parti en activité']] },
        { titre: 'Des contreparties et des limites', etapes: [
          ['Considération et protection', 'dues par la nation'],
          ['Dispositifs propres', 'rémunération, logement, reconversion'],
          ['Dialogue', 'Conseil supérieur de la fonction militaire'],
          ['Ordre manifestement illégal', 'ne pas l\'exécuter : la responsabilité pénale reste engagée']] }
      ],
      pied: 'La Grande Muette : les militaires n\'ont pas eu le droit de vote de 1872 à 1945.',
      fiches: ['og-statut', 'og-ordre', 'og-apnm', 'og-muette']
    },
    cyberCos: {
      titre: 'Deux commandements interarmées spécialisés',
      tete: ['Chef d\'état-major des armées', 'sous son autorité, la cyberdéfense et les forces spéciales'],
      colonnes: [
        { titre: 'Commandement de la cyberdéfense', etapes: [
          ['COMCYBER', 'créé en 2017'],
          ['Défensif', 'protéger les réseaux militaires'],
          ['Offensif', 'agir contre les systèmes adverses en opération'],
          ['Influence', 'contrer les manipulations de l\'information']] },
        { titre: 'Commandement des opérations spéciales', etapes: [
          ['COS', 'créé en 1992, après la guerre du Golfe'],
          ['Forces spéciales', 'des trois armées'],
          ['Sous les ordres', 'du chef d\'état-major des armées']] }
      ],
      pied: 'L\'ANSSI, agence civile rattachée au SGDSN, protège les administrations et les opérateurs d\'importance vitale.',
      fiches: ['og-comcyber']
    },
    principes: {
      titre: 'Les principes de la dissuasion française',
      tete: ['Président de la République', 'seul à décider de l\'emploi'],
      colonnes: [
        { titre: 'Ce que la France protège, et comment', etapes: [
          ['Intérêts vitaux', 'contour volontairement imprécis, avec une dimension européenne'],
          ['Stricte suffisance', 'le minimum pour infliger des dommages inacceptables : la dissuasion du faible au fort'],
          ['Seconde frappe', 'au moins un sous-marin en patrouille permanente depuis 1972'],
          ['Ultime avertissement', 'frappe unique et non renouvelable pour rétablir la dissuasion']] },
        { titre: 'Comparaisons', etapes: [
          ['Arsenaux américain et russe', 'des milliers de têtes'],
          ['Arsenal français', 'moins de 300 têtes après la guerre froide ; hausse annoncée en mars 2026'],
          ['Non-emploi en premier', 'proclamé par la Chine en 1964, repris par l\'Inde'],
          ['Engagement refusé', 'par la France, les États-Unis et le Royaume-Uni']] }
      ],
      fiches: ['og-vitaux', 'og-suffisance', 'nu-seconde-frappe', 'nu-premier-emploi']
    },
    traites: {
      titre: 'Encadrer l\'arme nucléaire',
      tete: ['Traité de non-prolifération', 'les États non dotés acceptent les garanties de l\'AIEA'],
      colonnes: [
        { titre: 'Vérifier et interdire les essais', etapes: [
          ['AIEA, Vienne, 1957', 'inspections, scellés, caméras ; dirigée par Rafael Grossi depuis 2019'],
          ['Protocole additionnel de 1997', 'droits d\'accès renforcés'],
          ['Traité d\'interdiction complète des essais', 'ouvert à la signature en 1996, toujours pas en vigueur'],
          ['La France', 'dernier essai en janvier 1996, ratification en 1998']] },
        { titre: 'Interdire l\'arme elle-même', etapes: [
          ['Traité sur l\'interdiction des armes nucléaires', 'adopté le 7 juillet 2017 par 122 États'],
          ['En vigueur', 'depuis le 22 janvier 2021, plus de 70 États parties'],
          ['Rejeté', 'par les neuf puissances nucléaires et leurs alliés'],
          ['La France', 'prône un désarmement progressif, étape par étape']] }
      ],
      pied: 'La campagne ICAN, qui a porté le traité d\'interdiction, reçoit le prix Nobel de la paix 2017 ; l\'AIEA l\'avait reçu en 2005.',
      fiches: ['nu-aiea', 'nu-tice', 'nu-tian']
    },
    dissuasionsEurope: {
      titre: 'Les autres dissuasions qui protègent l\'Europe',
      tete: ['OTAN', 'reconnaît la contribution des forces nucléaires françaises et britanniques à la sécurité des alliés'],
      colonnes: [
        { titre: 'Le Royaume-Uni', etapes: [
          ['Puissance nucléaire depuis 1952', 'dissuasion uniquement sous-marine depuis 1998'],
          ['Quatre sous-marins Vanguard', 'à Faslane, missiles Trident II D5'],
          ['Missiles américains', 'stock commun avec l\'US Navy'],
          ['Juin 2025', 'achat de douze F-35A pour la mission nucléaire de l\'OTAN']] },
        { titre: 'Le partage nucléaire de l\'OTAN', etapes: [
          ['Bombes américaines B61', 'en Belgique, Allemagne, Italie, Pays-Bas et Turquie, selon des sources ouvertes'],
          ['Double clé', 'avions des pays hôtes, autorisation du président américain'],
          ['Groupe des plans nucléaires', 'créé en décembre 1966 ; la France n\'y siège pas'],
          ['Steadfast Noon', 'exercice chaque automne']] }
      ],
      pied: 'Juillet 2025 : la déclaration de Northwood engage la coordination des dissuasions britannique et française.',
      fiches: ['nu-royaume-uni', 'nu-partage']
    },
    penseursNucleaires: {
      titre: 'Deux penseurs français de la dissuasion',
      tete: ['Années 1960', 'des militaires conçoivent la doctrine française'],
      colonnes: [
        { titre: 'Lucien Poirier', etapes: [
          ['Contribue à la doctrine', 'dans les années 1960'],
          ['Dissuasion du faible au fort', 'infliger des dommages supérieurs à l\'enjeu'],
          ['Stricte suffisance', 'principe qui en découle'],
          ['Des stratégies nucléaires', 'publié en 1977']] },
        { titre: 'Charles Ailleret', etapes: [
          ['Armes spéciales, 1958', 'commandement interarmées chargé des essais'],
          ['Gerboise bleue', 'premier essai, à Reggane, en 1960'],
          ['Chef d\'état-major des armées, 1962-1968', 'met en œuvre la sortie du commandement intégré de l\'OTAN'],
          ['Défense tous azimuts', 'décembre 1967 : ne viser aucun adversaire désigné']] }
      ],
      pied: 'Avec les généraux Gallois et Beaufre, ils comptent parmi les « quatre généraux de l\'apocalypse ».',
      fiches: ['nu-poirier', 'nu-ailleret']
    },
    securiteNationale: {
      titre: 'Préparer et coordonner la sécurité nationale',
      tete: ['Premier ministre', 'responsable de la défense nationale (article 21)'],
      colonnes: [
        { titre: 'Coordonner', etapes: [
          ['SGDSN, créé en 2009', 'service du Premier ministre'],
          ['Conseil de défense et de sécurité nationale', 'le SGDSN en assure le secrétariat'],
          ['Planification face aux crises', 'comme le plan Vigipirate'],
          ['ANSSI', 'cybersécurité, rattachée au SGDSN']] },
        { titre: 'Sur le territoire et à l\'international', etapes: [
          ['Zones de défense et de sécurité', 'sept en métropole, cinq outre-mer'],
          ['Préfet de zone', 'coordonne les moyens de l\'État en cas de crise'],
          ['Officier général de zone', 'coordonne les moyens militaires en appui des autorités civiles'],
          ['DGRIS, créée en 2015', 'action internationale et stratégie du ministère des Armées']] }
      ],
      pied: 'Depuis le Livre blanc de 2008, la sécurité nationale englobe la défense, la sécurité intérieure, la diplomatie et l\'économie.',
      fiches: ['cm-sgdsn', 'cm-zones', 'cm-dgris']
    },
    droitConflits: {
      titre: 'Le droit des conflits armés',
      tete: ['Droit international humanitaire', 'un équilibre entre nécessité militaire et exigences d\'humanité'],
      colonnes: [
        { titre: 'Trois principes', etapes: [
          ['Distinction', 'ne viser que des objectifs militaires, épargner ceux qui ne participent pas aux hostilités'],
          ['Proportionnalité', 'pas de pertes civiles excessives par rapport à l\'avantage militaire attendu'],
          ['Précaution', 'toutes les mesures possibles pour épargner les civils']] },
        { titre: 'Les textes', etapes: [
          ['Conventions de Genève', '1949'],
          ['Premier protocole additionnel', '1977'],
          ['Manuel de droit des opérations militaires', 'publié par le ministère des Armées en 2022']] }
      ],
      fiches: ['st-dih']
    },
    strategie: {
      titre: 'Penser la stratégie',
      tete: ['La stratégie', 'l\'art de la dialectique des volontés employant la force pour résoudre leur conflit (Beaufre, 1963)'],
      colonnes: [
        { titre: 'Frapper le centre', etapes: [
          ['Clausewitz', 'De la guerre, publié en 1832'],
          ['La guerre', 'continuation de la politique par d\'autres moyens'],
          ['Friction et brouillard', 'la guerre réelle face à la guerre sur le papier'],
          ['Centre de gravité', 'frapper ce dont tout dépend : armée, capitale, alliance ou chef']] },
        { titre: 'Contourner', etapes: [
          ['Liddell Hart', 'Strategy, 1954'],
          ['Approche indirecte', 'déséquilibrer l\'adversaire avant de combattre'],
          ['Surprise et mouvement', 'frapper là où il ne s\'y attend pas'],
          ['Beaufre', 'distingue stratégie directe et stratégie indirecte']] }
      ],
      pied: 'L\'analyse des centres de gravité reste une étape clé de la planification de l\'OTAN et des armées françaises.',
      fiches: ['st-gravite', 'st-liddell', 'st-beaufre']
    },
    munitions: {
      titre: 'Les munitions guidées des armées françaises',
      tete: ['MBDA et Safran', 'les fabricants des armes de précision'],
      colonnes: [
        { titre: 'Frapper au sol', etapes: [
          ['SCALP', 'missile de croisière franco-britannique tiré d\'avion, plus de 250 km'],
          ['Missile de croisière naval', 'dérivé du SCALP : frégates multimissions et sous-marins Suffren'],
          ['AASM Hammer', 'kit de Safran qui guide et propulse une bombe'],
          ['VMaX', 'démonstrateur de planeur hypersonique, premier essai le 26 juin 2023']] },
        { titre: 'Combattre en l\'air', etapes: [
          ['Meteor', 'très longue portée grâce à un statoréacteur, développé pour six pays européens'],
          ['MICA', 'distances plus courtes, combat et autodéfense'],
          ['Standard F3-R', 'intègre le Meteor au Rafale, qualifié le 31 octobre 2018'],
          ['Premiers tirs', 'février 2019, Rafale de l\'Air et de la Marine']] }
      ],
      pied: 'Livrés à l\'Ukraine : le SCALP, annoncé en juillet 2023, et 50 AASM par mois, annoncés en janvier 2024.',
      fiches: ['ar-scalp', 'ar-mdcn', 'ar-hammer', 'ar-vmax', 'ar-meteor']
    },
    soutien: {
      titre: 'Les services de soutien interarmées',
      tete: ['Soutenir les forces', 'nourrir, équiper, ravitailler, soigner'],
      colonnes: [
        { titre: 'L\'homme et la machine', etapes: [
          ['Commissariat des armées', 'créé en 2010 : alimentation, habillement, équipement du combattant'],
          ['CESCOF', 'rations, campement, hygiène'],
          ['Énergie opérationnelle', 'ancien Service des essences des armées, renommé en 2020'],
          ['Consommer moins, mieux, sûr', 'kérosène, gazole, carburants des navires']] },
        { titre: 'La santé', etapes: [
          ['Service de santé des armées', 'cinq composantes, de la médecine des forces à la recherche'],
          ['Chaîne d\'évacuation', 'des premiers soins au combat aux hôpitaux militaires'],
          ['Morphée', 'module de réanimation embarqué, sur C-135 puis sur A330 Phénix'],
          ['Covid-19, 2020', 'six missions, 36 patients transférés du Grand Est']] }
      ],
      pied: 'Mérope, module comparable pour l\'A400M, est créé en 2020.',
      fiches: ['rl-sca', 'rl-seo', 'rl-morphee']
    },
    espaceGuerre: {
      titre: 'L\'espace, champ de bataille',
      tete: ['Satellites', 'indispensables pour observer, communiquer et se positionner'],
      colonnes: [
        { titre: 'Les boucliers antimissiles américains', etapes: [
          ['Initiative de défense stratégique', 'annoncée par Ronald Reagan le 23 mars 1983'],
          ['La guerre des étoiles', 'intercepteurs et lasers en partie dans l\'espace'],
          ['Reykjavik, octobre 1986', 'le sommet échoue sur ce projet'],
          ['Dôme d\'or', 'présenté le 20 mai 2025, estimé à 175 milliards de dollars']] },
        { titre: 'Les tirs antisatellites', etapes: [
          ['Chine, 11 janvier 2007', 'plus de 3 000 débris suivis'],
          ['États-Unis, février 2008', 'satellite USA-193'],
          ['Inde, 27 mars 2019', 'mission Shakti'],
          ['Russie, 15 novembre 2021', 'Cosmos 1408 : l\'équipage de la Station spatiale à l\'abri']] }
      ],
      pied: 'Le 29 novembre 2022, la France s\'engage à ne jamais conduire d\'essai destructif de missile antisatellite à ascension directe.',
      fiches: ['tc-ids', 'gp-golden-dome', 'tc-asat']
    },
    dependances: {
      titre: 'Se positionner, communiquer : la question de la dépendance',
      tete: ['Autonomie stratégique européenne', 'Galileo, Copernicus et IRIS²'],
      colonnes: [
        { titre: 'Se positionner : Galileo', etapes: [
          ['GPS américain', 'système militaire, opérationnel depuis 1995, que les États-Unis peuvent restreindre'],
          ['GLONASS et Beidou', 'les systèmes russe et chinois'],
          ['Galileo', 'premiers services le 15 décembre 2016, sous contrôle civil'],
          ['Service public réglementé', 'chiffré, résistant au brouillage, pour les armées et la police']] },
        { titre: 'Communiquer : Starlink', etapes: [
          ['Constellation de SpaceX', 'internet presque partout sur Terre'],
          ['26 février 2022', 'activé en Ukraine à la demande de Mykhaïlo Fedorov'],
          ['Vital au front', 'commandement, drones, mais aussi hôpitaux et énergie'],
          ['Le risque', 'dépendre d\'une entreprise étrangère et de son dirigeant']] }
      ],
      fiches: ['tc-galileo', 'tc-starlink']
    },
    cyberattaques: {
      titre: 'Deux cyberattaques russes',
      tete: ['Renseignement militaire russe', 'des attaques maquillées pour brouiller l\'attribution'],
      colonnes: [
        { titre: 'TV5 Monde, 8 avril 2015', etapes: [
          ['Écran noir', 'messages signés « CyberCaliphate »'],
          ['Dix-huit heures', 'avant la reprise normale de la diffusion'],
          ['APT28', 'groupe lié au renseignement militaire russe : un faux drapeau'],
          ['Coût', '4,6 millions d\'euros pour 2015']] },
        { titre: 'NotPetya, 27 juin 2017', etapes: [
          ['Mise à jour piégée', 'du logiciel ukrainien M.E.Doc'],
          ['Faux rançongiciel', 'il détruit les données'],
          ['Victimes dans le monde', 'Maersk, Merck, Saint-Gobain, Mondelez, TNT'],
          ['Attribution', 'à l\'armée russe le 15 février 2018 : le groupe Sandworm']] }
      ],
      pied: 'La chaîne reconstruit son système d\'information sous le contrôle de l\'ANSSI.',
      fiches: ['tc-tv5', 'tc-notpetya']
    },
    iaMilitaire: {
      titre: 'L\'intelligence artificielle et les armes',
      tete: ['Systèmes d\'armes autonomes', 'débattus à Genève, dans le cadre de la convention sur certaines armes classiques'],
      colonnes: [
        { titre: 'La position française', etapes: [
          ['5 avril 2019', 'stratégie IA du ministère : « Terminator ne défilera pas au 14-Juillet »'],
          ['Comité d\'éthique de la défense', 'installé le 10 janvier 2020'],
          ['SALA refusés', 'choisir et engager une cible sans intervention humaine'],
          ['SALIA admis', 'avis du 29 avril 2021 : autonomie sous la responsabilité du commandement']] },
        { titre: 'Le sommet de Paris sur l\'IA', etapes: [
          ['10 et 11 février 2025', 'au Grand Palais, coprésidé par l\'Inde'],
          ['Déclaration finale', 'une IA ouverte, inclusive, éthique et durable'],
          ['Non signée', 'par les États-Unis et le Royaume-Uni'],
          ['Contrôle humain', 'déclaration sur les systèmes d\'armes intégrant l\'IA']] }
      ],
      pied: 'Emmanuel Macron annonce 109 milliards d\'euros d\'investissements privés dans l\'IA en France.',
      fiches: ['tc-sala', 'tc-sommetia']
    },
    navalGroup: {
      titre: 'Naval Group et la rupture australienne',
      tete: ['Naval Group', 'nom adopté en 2017 par l\'ancienne DCNS, détenue à 62,25 % par l\'État et à 35 % par Thales'],
      colonnes: [
        { titre: 'Le constructeur', etapes: [
          ['Près de quatre siècles', 'héritier des arsenaux de la Marine'],
          ['Pour la Marine nationale', 'sous-marins nucléaires et frégates'],
          ['À l\'exportation', 'sous-marins Scorpène, notamment pour l\'Inde et le Brésil']] },
        { titre: 'Le contrat australien', etapes: [
          ['2016', 'douze sous-marins à propulsion classique : le contrat du siècle'],
          ['15 septembre 2021', 'AUKUS : Canberra choisit la propulsion nucléaire et rompt le contrat'],
          ['Crise diplomatique', 'Paris rappelle ses ambassadeurs, un coup dans le dos'],
          ['Juin 2022', '555 millions d\'euros de compensation']] }
      ],
      fiches: ['ar-naval']
    },
    industriels: {
      titre: 'Deux industriels européens de défense',
      tete: ['Industrie européenne de défense', 'des groupes nés de fusions et d\'alliances'],
      colonnes: [
        { titre: 'MBDA, les missiles', etapes: [
          ['Décembre 2001', 'fusion d\'activités françaises, britanniques et italiennes'],
          ['Actionnaires', 'Airbus et BAE Systems 37,5 % chacun, Leonardo 25 %'],
          ['Siège', 'au Plessis-Robinson'],
          ['Produits', 'SCALP, Exocet, Aster, MICA, Meteor']] },
        { titre: 'KNDS, les blindés', etapes: [
          ['2015', 'alliance de Nexter et de Krauss-Maffei Wegmann'],
          ['Siège', 'à Amsterdam, environ 9 000 salariés'],
          ['8 avril 2024', 'KNDS France et KNDS Deutschland'],
          ['Produits', 'Caesar, Leclerc rénové, munitions d\'artillerie']] }
      ],
      pied: 'Avec la guerre en Ukraine, MBDA accélère ses cadences, notamment pour l\'Aster, et les commandes de KNDS repartent.',
      fiches: ['ar-mbda', 'ar-knds']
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
