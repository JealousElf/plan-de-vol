window.PDV = window.PDV || { packs: [], sujets: [] };
/* La méthode du cours : une amorce, une introduction, un développement (deux parties de deux sous-parties conseillées), une conclusion. */
window.PDV.methode = [
  "Lis le sujet mot à mot : définis chaque terme, repère ce qu'il oppose ou présuppose.",
  "Borne-le : quelle période, quel espace, quels acteurs ?",
  "Pose la problématique : la tension que ton exposé va trancher.",
  "Construis le développement : deux parties de deux sous-parties, le plan conseillé ; un autre plan est permis s'il reste cohérent.",
  "Place un exemple daté par sous-partie, dont au moins un récent.",
  "Rédige l'amorce et la conclusion (réponse à la problématique, puis ouverture) ; le reste se parle.",
  "À l'oral : amorce, introduction (définitions, problématique, annonce du plan), développement, conclusion."
];
/* Les temps de l'exposé et leur part de la durée (en %), pour le minuteur. */
window.PDV.expose = [
  { part: 5, nom: "Amorce", aide: "Amorce : un fait, une date ou une citation qui fait entrer dans le sujet" },
  { part: 10, nom: "Introduction", aide: "Introduction : définitions, cadre, problématique, annonce du plan" },
  { part: 35, nom: "Première partie", aide: "Développement : première partie et ses deux sous-parties" },
  { part: 35, nom: "Seconde partie", aide: "Développement : seconde partie et ses deux sous-parties" },
  { part: 15, nom: "Conclusion", aide: "Conclusion : réponse à la problématique, puis ouverture" }
];
window.PDV.criteres = [
  "Fond et exactitude",
  "Structure : amorce, introduction, plan, conclusion",
  "Exemples et actualité",
  "Aisance et tenue du temps"
];
/* Le jury : un professeur et une autorité militaire. */
window.PDV.jury = [
  { role: "Professeur", q: [
    "Définissez précisément le terme central de votre sujet.",
    "Quelle objection sérieuse peut-on opposer à votre thèse ?",
    "Citez un auteur ou un texte qui éclaire le sujet.",
    "Votre plan aurait-il pu être différent ? Lequel ?",
    "Donnez un exemple antérieur au XXe siècle.",
    "Ce que vous dites vaut-il hors d'Europe ?",
    "Quel chiffre ou quelle date faut-il absolument retenir ?",
    "Quel lien faites-vous avec l'actualité des dernières semaines ?",
    "Pourquoi avoir choisi cette amorce ?"
  ] },
  { role: "Autorité militaire", q: [
    "En quoi ce sujet concerne-t-il un officier de l'armée de l'Air et de l'Espace ?",
    "Qu'auriez-vous décidé à la place du responsable politique ou militaire ?",
    "Quelles conséquences pour nos armées dans les dix ans ?",
    "Ce sujet pose-t-il un dilemme éthique à celui qui commande ?",
    "Comment l'expliqueriez-vous à vos subordonnés en deux minutes ?",
    "Qui, dans la chaîne de commandement, prendrait la décision dont vous parlez ?"
  ] }
];
window.PDV.sujets = [
  {
    id: "s-dissuasion", dom: "Défense", titre: "La dissuasion nucléaire française est-elle encore adaptée ?",
    amorce: "Le 2 mars 2026, à l'île Longue, base des sous-marins nucléaires lanceurs d'engins, Emmanuel Macron annonce une « dissuasion avancée » proposée aux partenaires européens et une hausse du nombre de têtes nucléaires.",
    intro: "La dissuasion vise à empêcher une agression en menaçant l'agresseur de dommages inacceptables. Celle de la France, née avec l'essai Gerboise bleue du 13 février 1960, protège ses intérêts vitaux, que seul le président de la République définit et défend. « Adaptée » : capable de répondre aux menaces d'aujourd'hui, et pas seulement à celles de la guerre froide.",
    pb: "Conçue pour sanctuariser le territoire face à une menace massive, la dissuasion reste-t-elle crédible dans un monde de conflits sous le seuil et de doute sur la garantie américaine ?",
    plan: [
      { t: "Un socle toujours solide", sp: [
        "Une crédibilité technique : permanence à la mer des sous-marins lanceurs d'engins, composante aéroportée, missiles et sous-marins renouvelés.",
        "Une crédibilité politique : la décision d'un seul, la stricte suffisance, une arme de non-emploi destinée à empêcher la guerre."
      ] },
      { t: "Des angles morts qui imposent l'adaptation", sp: [
        "Ce que la dissuasion ne couvre pas : agressions sous le seuil, cyberattaques, terrorisme, défenses antimissiles, fin des traités de maîtrise des armements.",
        "Une adaptation engagée : dimension européenne des intérêts vitaux, dissuasion avancée, épaulement par des forces conventionnelles crédibles."
      ] }
    ],
    conclusion: "La dissuasion reste l'assurance-vie de la nation : elle empêche la guerre majeure, pas toutes les guerres. Son adaptation passe par les forces conventionnelles qui l'épaulent et par l'Europe, sans jamais partager la décision. Ouverture : une dissuasion européenne est-elle concevable sans union politique ?",
    refs: [
      "13 février 1960 : Gerboise bleue ; 1964 : prise d'alerte des Forces aériennes stratégiques",
      "Deux composantes : océanique (sous-marins lanceurs d'engins) et aéroportée (Rafale et missile ASMPA)",
      "2 mars 2026, île Longue : dissuasion avancée et hausse annoncée du nombre de têtes",
      "5 février 2026 : expiration de New START",
      "Mémorandum de Budapest, 1994 : le précédent de l'Ukraine dénucléarisée"
    ],
    pieges: [
      "Confondre dissuasion avancée et partage : la décision reste strictement nationale.",
      "Présenter l'arme comme un moyen de bataille : c'est une arme politique de non-emploi."
    ],
    relances: [
      "Qui décide de l'emploi, et sur quel fondement ?",
      "Qu'est-ce que l'avertissement nucléaire ?",
      "La dissuasion protège-t-elle d'une cyberattaque ou du terrorisme ?"
    ]
  },
  {
    id: "s-europe", dom: "Géopolitique", titre: "L'Europe peut-elle se défendre sans les États-Unis ?",
    amorce: "En juin 2025, au sommet de La Haye, les alliés européens s'engagent à consacrer 5 % de leur PIB à la défense et à la sécurité d'ici 2035 ; dix ans plus tôt, la plupart d'entre eux n'atteignaient pas 2 %.",
    intro: "Se défendre, c'est dissuader une agression et, si elle survient, la repousser. « L'Europe » : l'Union européenne, mais aussi le Royaume-Uni ou la Norvège, alliés hors de l'Union. Depuis 1949, cette défense repose sur l'OTAN et la garantie américaine ; la guerre en Ukraine et les doutes sur l'engagement de Washington posent la question de son autonomie.",
    pb: "Entre dépendance capacitaire et réarmement, l'autonomie stratégique européenne est-elle un horizon crédible ou un slogan ?",
    plan: [
      { t: "Une dépendance encore massive", sp: [
        "Des capacités qui manquent : renseignement, transport stratégique, ravitaillement en vol, défense antimissile, parapluie nucléaire.",
        "Une industrie fragmentée, des achats américains sur étagère et des menaces perçues différemment à l'Est et au Sud."
      ] },
      { t: "Un sursaut réel mais inachevé", sp: [
        "Depuis 2022 : budgets en hausse, objectif de La Haye, financements européens, soutien à l'Ukraine.",
        "Des conditions politiques à réunir : commandement, nucléaire, volonté commune ; un pilier européen de l'OTAN plutôt qu'une armée européenne."
      ] }
    ],
    conclusion: "L'Europe ne peut pas encore se défendre seule, mais elle peut réduire sa dépendance en une décennie si l'effort dure et devient industriel. L'enjeu est moins de rompre avec Washington que de devenir un allié capable. Ouverture : quelle place pour la dissuasion française dans cette défense européenne ?",
    refs: [
      "1954 : échec de la Communauté européenne de défense",
      "1998 : Saint-Malo ; 2022 : Boussole stratégique",
      "Article 5 du traité de l'Atlantique nord et article 42-7 du traité sur l'Union européenne",
      "Juin 2025 : sommet de La Haye, 5 % du PIB d'ici 2035",
      "2 mars 2026 : dissuasion avancée proposée aux partenaires européens"
    ],
    pieges: [
      "Opposer OTAN et défense européenne : la plupart des Européens les veulent complémentaires.",
      "Oublier le Royaume-Uni, hors de l'Union mais puissance militaire et nucléaire européenne."
    ],
    relances: [
      "Qu'apporte l'article 42-7 par rapport à l'article 5 ?",
      "Citez un programme d'armement en coopération et ses difficultés.",
      "Une armée européenne est-elle souhaitable ?"
    ]
  },
  {
    id: "s-ukraine", dom: "Défense", titre: "La guerre en Ukraine annonce-t-elle les guerres de demain ?",
    amorce: "Le 1er juin 2025, avec l'opération « Toile d'araignée », l'Ukraine frappe des bombardiers stratégiques russes jusqu'en Sibérie avec des drones lancés depuis des camions : une armée sans aviation de bombardement atteint une composante nucléaire adverse.",
    intro: "La guerre en Ukraine, ouverte par l'invasion russe du 24 février 2022 après l'annexion de la Crimée en 2014, oppose deux armées de masse depuis près de cinq ans. « Annoncer les guerres de demain » : en montrer les formes, les outils et les règles. Le risque est double : tout généraliser, ou n'y voir qu'une exception.",
    pb: "Laboratoire ou exception : que peut-on généraliser d'une guerre d'usure entre deux armées de masse ?",
    plan: [
      { t: "Un laboratoire des guerres futures", sp: [
        "Le retour de la masse et de la durée : artillerie, munitions, mobilisation industrielle, pertes très lourdes.",
        "Des ruptures tactiques : champ de bataille transparent, drones à tous les échelons, guerre électronique, frappes dans la profondeur."
      ] },
      { t: "Une guerre singulière, aux leçons à manier avec prudence", sp: [
        "Des conditions propres : aucun camp n'a la supériorité aérienne, géographie de plaines, soutien extérieur massif.",
        "Ce qui ne change pas : les forces morales, le politique qui fixe les buts, le nucléaire qui borne l'escalade."
      ] }
    ],
    conclusion: "L'Ukraine n'annonce pas toutes les guerres de demain, mais elle rappelle ce que les armées occidentales avaient oublié : la masse, les stocks, la durée. Ses innovations, drones et guerre électronique, se diffusent déjà au Moyen-Orient. Ouverture : une armée « échantillonnaire » peut-elle tenir une guerre longue ?",
    refs: [
      "24 février 2022 : invasion et échec russe devant Kiev",
      "Défenses sol-air denses : le ciel est interdit aux deux aviations",
      "Drones produits par millions chaque année, de la reconnaissance à l'attaque",
      "2026 : frappes ukrainiennes répétées sur les raffineries russes",
      "Points de comparaison : Haut-Karabakh en 2020, guerre du Golfe en 1991"
    ],
    pieges: [
      "Conclure que le char ou l'avion sont morts : ils sont contestés, pas remplacés.",
      "Oublier les forces morales : la volonté de se battre."
    ],
    relances: [
      "Pourquoi aucune armée de l'air ne domine-t-elle le ciel ukrainien ?",
      "Qu'est-ce que l'économie de guerre ?",
      "Quelles leçons pour l'armée de l'Air et de l'Espace ?"
    ]
  },
  {
    id: "s-onu", dom: "Relations internationales", titre: "L'ONU sert-elle encore à quelque chose ?",
    amorce: "Le 26 juin 1945, à San Francisco, cinquante pays signent la Charte des Nations unies pour « préserver les générations futures du fléau de la guerre ». Quatre-vingts ans plus tard, le Conseil de sécurité n'a pu arrêter ni la guerre en Ukraine, ni celle de Gaza, ni celle du Soudan.",
    intro: "L'Organisation des Nations unies compte 193 États membres. Elle repose sur l'interdiction du recours à la force (article 2, paragraphe 4), sauf légitime défense (article 51) ou autorisation du Conseil de sécurité (chapitre VII), où cinq membres permanents disposent du veto. « Servir » : maintenir la paix, mais aussi protéger, soigner, nourrir et dire le droit.",
    pb: "Paralysée au Conseil de sécurité, l'ONU est-elle condamnée, ou reste-t-elle irremplaçable par ce qu'elle fait en dehors de lui ?",
    plan: [
      { t: "Une impuissance politique au cœur du système", sp: [
        "Le veto paralyse le Conseil dès qu'un membre permanent ou son protégé est en cause : Syrie, Ukraine, Gaza.",
        "Les puissances contournent l'organisation : coalitions, guerres sans mandat, médiations conduites ailleurs."
      ] },
      { t: "Une organisation pourtant irremplaçable", sp: [
        "Une utilité quotidienne : agences humanitaires, opérations de paix, production de droit et de légitimité.",
        "Une réforme introuvable mais nécessaire : élargissement du Conseil, encadrement du veto en cas d'atrocités de masse proposé par la France."
      ] }
    ],
    conclusion: "L'ONU n'empêche plus les guerres des grands, mais elle reste le seul lieu où tous les États se parlent et la seule source universelle de légitimité : sa faiblesse est celle de ses membres. Ouverture : un monde multipolaire peut-il encore se donner des règles communes ?",
    refs: [
      "26 juin 1945 : Charte de San Francisco ; article 2, paragraphe 4, article 51 et chapitre VII",
      "Corée en 1950, Golfe en 1991 : deux emplois de la sécurité collective",
      "Rwanda en 1994, Srebrenica en 1995 : deux échecs",
      "Irak en 2003 sans mandat ; Libye en 2011 avec la résolution 1973",
      "Cinq membres permanents, 193 États membres"
    ],
    pieges: [
      "Réduire l'ONU au Conseil de sécurité.",
      "Dire que le veto n'a aucun fondement : il est le prix de la présence des grandes puissances."
    ],
    relances: [
      "La France doit-elle partager son siège permanent ?",
      "Qu'est-ce que la responsabilité de protéger ?",
      "Quelle différence entre des Casques bleus et une coalition ?"
    ]
  },
  {
    id: "s-puissance", dom: "Histoire et géopolitique", titre: "La France est-elle encore une grande puissance ?",
    amorce: "Selon le SIPRI, la France est devenue sur la période 2020-2024 le deuxième exportateur d'armes au monde, derrière les États-Unis et devant la Russie ; en 2025, sa dette publique dépasse pourtant 3 300 milliards d'euros.",
    intro: "Une grande puissance a les moyens d'agir sur les affaires du monde : imposer sa volonté ou empêcher qu'on lui impose celle des autres, par des moyens militaires, économiques, diplomatiques et culturels. Depuis 1945, la France tient son rang par des attributs politiques plus que par sa taille. « Encore » invite à mesurer ce qui reste.",
    pb: "Puissance moyenne à vocation mondiale : la France a-t-elle encore les moyens de son rang ?",
    plan: [
      { t: "Les attributs d'une puissance mondiale", sp: [
        "Des leviers rares : siège permanent, dissuasion, armée d'emploi, deuxième domaine maritime mondial grâce aux outre-mer.",
        "Une influence : langue, réseau diplomatique, industrie de défense exportatrice, capacité d'initiative."
      ] },
      { t: "Une puissance moyenne qui doit choisir ses leviers", sp: [
        "Un décrochage relatif : poids économique, dette, recul en Afrique, dépendances technologiques.",
        "Une puissance par l'Europe et les coalitions, qui démultiplient des moyens limités."
      ] }
    ],
    conclusion: "La France n'est plus une grande puissance au sens des États-Unis ou de la Chine, mais elle reste une puissance mondiale par ses attributs, une « puissance d'équilibre ». Son rang dépend désormais de sa capacité à entraîner l'Europe. Ouverture : peut-on rester une puissance nucléaire et maritime avec une économie qui décroche ?",
    refs: [
      "1940 puis 1944-1945 : de l'effondrement au rang de vainqueur",
      "1956 : Suez ; 1960 : la bombe ; 1966 : sortie du commandement intégré",
      "2003 : refus de la guerre en Irak",
      "2022-2025 : départ du Mali, du Burkina Faso, du Niger, du Tchad et du Sénégal",
      "Outre-mer et Indo-Pacifique"
    ],
    pieges: [
      "Le déclinisme comme la cocarde : le jury attend de la mesure.",
      "Confondre puissance et influence."
    ],
    relances: [
      "Qu'est-ce qu'une puissance d'équilibre ?",
      "Le siège permanent de la France est-il légitime ?",
      "Quel rôle jouent les outre-mer ?"
    ]
  },
  {
    id: "s-histoire", dom: "Culture générale", titre: "À quoi sert l'histoire pour un officier ?",
    amorce: "Dans L'Étrange Défaite, écrit en 1940, l'historien Marc Bloch, lui-même officier, attribue la débâcle moins au courage des soldats qu'à l'incapacité de leurs chefs à penser une guerre nouvelle.",
    intro: "L'histoire est la connaissance raisonnée du passé, à distinguer de la mémoire, qui le commémore. L'officier, chef et expert de la guerre, décide dans l'incertitude et répond de ses hommes. La question est celle de l'utilité : l'histoire donne-t-elle des recettes, une méthode de jugement ou une identité ?",
    pb: "Entre recettes illusoires et culture du jugement : que peut-on vraiment apprendre du passé pour décider dans l'incertitude ?",
    plan: [
      { t: "L'histoire ne donne pas de recettes", sp: [
        "Chaque situation est singulière : les leçons mal tirées mènent à l'erreur, comme la guerre préparée avec une guerre de retard.",
        "Le piège de l'analogie et du roman national : l'histoire instrumentalisée égare le jugement."
      ] },
      { t: "Elle forme pourtant le jugement et l'identité du chef", sp: [
        "Comprendre l'adversaire, la friction, le rapport du politique et du militaire : Clausewitz, de Gaulle.",
        "Fonder les traditions, l'exemplarité et la mémoire des fautes : l'affaire Dreyfus, le putsch d'avril 1961."
      ] }
    ],
    conclusion: "L'histoire ne dit pas quoi faire : elle apprend à poser la bonne question, le « De quoi s'agit-il ? » de Foch. Pour l'officier, elle est une école du jugement plus qu'un répertoire d'exemples. Ouverture : faut-il enseigner aussi les défaites et les fautes de l'armée ?",
    refs: [
      "Marc Bloch, L'Étrange Défaite, écrit en 1940",
      "Clausewitz : la guerre, continuation de la politique ; brouillard et friction",
      "De Gaulle, Vers l'armée de métier, 1934 : la culture générale, véritable école du commandement",
      "Avril 1961 : le putsch d'Alger et la question de l'obéissance",
      "Affaire Dreyfus : général de brigade à titre posthume par la loi du 17 novembre 2025"
    ],
    pieges: [
      "Réciter des dates sans montrer ce qu'elles éclairent.",
      "Faire de l'histoire un roman national sans zones d'ombre."
    ],
    relances: [
      "Citez une erreur née d'une mauvaise analogie historique.",
      "Faut-il commémorer les défaites ?",
      "Quel chef militaire vous inspire, et pourquoi ?"
    ]
  },
  {
    id: "s-espace", dom: "Air et espace", titre: "L'espace est-il devenu un champ de bataille ?",
    amorce: "Le 15 novembre 2021, la Russie détruit l'un de ses propres satellites avec un missile tiré depuis le sol : le nuage de débris oblige l'équipage de la Station spatiale internationale à se mettre à l'abri.",
    intro: "Un champ de bataille est un lieu où des adversaires s'affrontent par la force. L'espace extra-atmosphérique, que le traité de 1967 déclare libre d'accès et exclu de toute appropriation, est militarisé depuis Spoutnik : satellites d'observation, de communication, d'alerte. La question est celle de son arsenalisation : des armes dans l'espace ou dirigées contre lui.",
    pb: "Milieu indispensable aux armées et à l'économie, l'espace peut-il rester un bien commun, ou devient-il un théâtre d'affrontement comme les autres ?",
    plan: [
      { t: "Un milieu indispensable, donc disputé", sp: [
        "Une dépendance totale : navigation, communications, renseignement, alerte ; les constellations privées changent l'échelle, comme en Ukraine.",
        "Une arsenalisation en cours : tirs antisatellites, brouillage, satellites qui en espionnent d'autres, débris."
      ] },
      { t: "Un champ de bataille encore limité, qu'il faut encadrer", sp: [
        "Des affrontements surtout sous le seuil : gêner, aveugler plutôt que détruire, car les débris menacent tout le monde.",
        "La réponse française et européenne : Commandement de l'espace en 2019, défense active, constellation IRIS², accès autonome avec Ariane 6."
      ] }
    ],
    conclusion: "L'espace n'est pas encore un champ de bataille ouvert, mais il est déjà un lieu de confrontation permanente, où se joue une part de la victoire au sol. L'enjeu est de pouvoir s'y défendre sans le rendre inutilisable pour tous. Ouverture : faut-il un traité interdisant les tirs antisatellites destructeurs ?",
    refs: [
      "4 octobre 1957 : Spoutnik ; 1969 : Apollo 11",
      "1967 : traité de l'espace, pas d'armes de destruction massive en orbite",
      "15 novembre 2021 : tir antisatellite russe",
      "2019 : stratégie spatiale de défense et Commandement de l'espace ; 2020 : armée de l'Air et de l'Espace",
      "Constellations privées dans la guerre en Ukraine"
    ],
    pieges: [
      "Confondre militarisation, ancienne, et arsenalisation : des armes dans ou vers l'espace.",
      "Oublier les débris : la menace pèse sur tous."
    ],
    relances: [
      "Que fait le Commandement de l'espace ?",
      "Un satellite peut-il être une cible légitime ?",
      "L'Europe est-elle autonome pour accéder à l'espace ?"
    ]
  },
  {
    id: "s-ia", dom: "Technologie", titre: "L'intelligence artificielle va-t-elle changer la guerre ?",
    amorce: "En 2024, la France crée l'Agence ministérielle pour l'intelligence artificielle de défense ; la même année, en Ukraine, des drones dotés d'un guidage autonome en phase finale atteignent leur cible même quand le brouillage coupe la liaison avec leur pilote.",
    intro: "L'intelligence artificielle désigne des systèmes capables d'apprendre à partir de données pour reconnaître, prévoir ou recommander. « Changer la guerre » peut s'entendre de deux façons : changer la manière de la faire, ou changer sa nature, qui est selon Clausewitz un affrontement de volontés humaines.",
    pb: "Accélérateur de décision ou rupture de nature : jusqu'où peut-on confier la guerre à la machine ?",
    plan: [
      { t: "Une révolution dans la manière de faire la guerre", sp: [
        "Ce qui change déjà : traitement du renseignement, ciblage, maintenance, cyber, essaims de drones.",
        "La vitesse comme avantage : raccourcir le cycle observer, décider, agir, au risque de l'escalade."
      ] },
      { t: "Une nature de la guerre inchangée, une responsabilité à garder", sp: [
        "La guerre reste un affrontement de volontés, avec sa friction, ses ruses et ses données trompeuses.",
        "La question de la responsabilité : l'homme dans la boucle, le droit des conflits armés, la place du chef."
      ] }
    ],
    conclusion: "L'IA change la conduite de la guerre plus que sa nature : elle accélère, trie et frappe plus juste, mais elle ne décide pas pourquoi l'on se bat. L'enjeu est de garder des chefs qui comprennent et répondent de leurs décisions. Ouverture : les armées qui refusent l'autonomie létale prendront-elles du retard ?",
    refs: [
      "Ukraine : drones autonomes en phase terminale pour échapper au brouillage",
      "Gaza : débat sur le ciblage assisté par algorithme",
      "France : agence ministérielle pour l'IA de défense, créée en 2024",
      "Droit international humanitaire : distinction, proportionnalité, précaution",
      "Clausewitz : le brouillard de la guerre"
    ],
    pieges: [
      "Le fantasme du robot tueur généralisé.",
      "Oublier que l'adversaire dispose des mêmes outils."
    ],
    relances: [
      "Qu'est-ce qu'un système d'armes létal autonome ?",
      "Un chef peut-il répondre d'une décision qu'il ne comprend pas ?",
      "L'IA favorise-t-elle l'attaque ou la défense ?"
    ]
  },
  {
    id: "s-courage", dom: "Culture générale", titre: "Le courage",
    amorce: "Le 23 mars 2018, à Trèbes, le lieutenant-colonel de gendarmerie Arnaud Beltrame prend la place d'une otage retenue par un terroriste ; mortellement blessé, il est élevé au grade de colonel à titre posthume.",
    intro: "Le courage est la force d'âme qui fait agir malgré la peur. Aristote le place au juste milieu entre la lâcheté et la témérité. Vertu du combattant par excellence, il ne se réduit pas au champ de bataille : il existe un courage physique et un courage moral.",
    pb: "Vertu du combattant par excellence, le courage se réduit-il à braver le danger physique ?",
    plan: [
      { t: "Le courage physique : maîtriser la peur pour agir", sp: [
        "Affronter la peur sans l'ignorer : la témérité n'est pas le courage.",
        "Un courage qui s'entraîne et se nourrit du groupe : instruction, rusticité, cohésion."
      ] },
      { t: "Le courage moral : la vertu du chef", sp: [
        "Dire non, rendre compte d'un échec, assumer une décision impopulaire, comme Picquart dans l'affaire Dreyfus.",
        "Décider dans l'incertitude et répondre de ses ordres : le courage de la responsabilité."
      ] }
    ],
    conclusion: "Le courage n'est pas l'absence de peur mais sa maîtrise, au service d'une fin juste. Pour l'officier, le courage moral est le plus exigeant parce qu'il est souvent solitaire. Ouverture : le courage peut-il exister sans l'exemple des autres ?",
    refs: [
      "Aristote : le courage, juste milieu entre lâcheté et témérité",
      "Jean Moulin, Pierre Brossolette et les Compagnons de la Libération",
      "Colonel Arnaud Beltrame, Trèbes, 23 mars 2018",
      "Dreyfus, Picquart et Zola : trois formes de courage dans une même affaire",
      "18 juin 1940 : désobéir pour continuer le combat"
    ],
    pieges: [
      "Une définition plate, sans tension : opposer courage et témérité, courage et obéissance.",
      "Ne prendre que des exemples militaires."
    ],
    relances: [
      "Le courage s'apprend-il ?",
      "Avez-vous déjà manqué de courage ?",
      "Un lanceur d'alerte est-il courageux ?"
    ]
  },
  {
    id: "s-frontieres", dom: "Géopolitique", titre: "Les frontières ont-elles encore un sens ?",
    amorce: "Le 24 février 2022, l'armée russe franchit la frontière d'un pays dont Moscou avait garanti l'intégrité territoriale par le mémorandum de Budapest en 1994 : la frontière, que l'on disait effacée par la mondialisation, redevient l'enjeu d'une guerre en Europe.",
    intro: "Une frontière est une limite qui sépare deux souverainetés, que l'on peut franchir, garder ou contester. Après 1989, la mondialisation, l'Union européenne et le numérique semblaient la rendre secondaire. « Avoir un sens » : une signification, mais aussi une utilité.",
    pb: "À l'heure des flux mondialisés, la frontière est-elle un vestige, ou redevient-elle l'enjeu central des relations internationales ?",
    plan: [
      { t: "Une frontière qu'on a crue effacée", sp: [
        "Mondialisation, espace Schengen, numérique : les flux semblent ignorer les limites.",
        "Des menaces sans territoire : terrorisme, cyberattaques, pandémies."
      ] },
      { t: "Le grand retour des frontières", sp: [
        "Murs, annexions et guerres de frontière : Crimée, Ukraine, contrôle des migrations.",
        "De nouvelles frontières à défendre : zones économiques maritimes, espace, cyberespace, fonds marins."
      ] }
    ],
    conclusion: "Les frontières n'ont pas perdu leur sens : elles ont changé de forme, de la ligne de partage au filtre des flux. Leur respect reste le fondement de l'ordre né en 1945 et confirmé à Helsinki en 1975. Ouverture : une frontière fixée par la force peut-elle devenir légitime ?",
    refs: [
      "1648 : Westphalie ; 1885 : conférence de Berlin",
      "1975 : Helsinki, inviolabilité des frontières en Europe",
      "1989 : chute du Mur ; 1995 : entrée en vigueur de Schengen",
      "2014 : Crimée ; 2022 : Ukraine",
      "1982 : convention de Montego Bay et zones économiques exclusives"
    ],
    pieges: [
      "Confondre frontière, limite et front.",
      "Ne parler que de l'Europe."
    ],
    relances: [
      "Une frontière peut-elle être juste ?",
      "Pourquoi l'Afrique a-t-elle choisi de garder les frontières coloniales ?",
      "Le cyberespace a-t-il des frontières ?"
    ]
  },
  {
    id: "s-climat", dom: "Environnement", titre: "Le climat est-il un enjeu de défense ?",
    amorce: "Le 14 décembre 2024, le cyclone Chido dévaste Mayotte : les armées acheminent secours, vivres et matériel à 8 000 kilomètres de Paris, dans le département le plus pauvre de France.",
    intro: "Le dérèglement climatique désigne le réchauffement accéléré par les activités humaines et ses effets : sécheresses, montée des eaux, événements extrêmes. Un enjeu de défense touche à la protection du territoire, de la population et des intérêts du pays. La question : le climat menace-t-il la sécurité directement, ou seulement en aggravant d'autres crises ?",
    pb: "Simple multiplicateur de crises ou facteur stratégique à part entière : que change le dérèglement climatique pour les armées ?",
    plan: [
      { t: "Un multiplicateur de menaces", sp: [
        "Eau, sécheresses, migrations, tensions sur les ressources : le Sahel, le Nil.",
        "De nouveaux théâtres : un Arctique qui s'ouvre, des littoraux et des outre-mer exposés."
      ] },
      { t: "Des armées concernées deux fois", sp: [
        "Des missions de secours en hausse sur le territoire et outre-mer, comme à Mayotte.",
        "Des armées à adapter : dépendance énergétique, matériels, infrastructures exposées."
      ] }
    ],
    conclusion: "Le climat cause rarement seul les guerres, mais il aggrave les crises et multiplie les missions des armées : c'est un enjeu de défense à part entière, à intégrer dans l'anticipation stratégique. Ouverture : l'Arctique deviendra-t-il un théâtre d'affrontement entre grandes puissances ?",
    refs: [
      "12 décembre 2015 : accord de Paris",
      "Arctique : nouvelles routes maritimes et rivalités",
      "Nil : barrage de la Renaissance, tensions entre l'Éthiopie, le Soudan et l'Égypte",
      "Sahel : pression sur les terres et les points d'eau",
      "Outre-mer : cyclones et intervention des armées"
    ],
    pieges: [
      "Le déterminisme : le climat aggrave les conflits, il les cause rarement seul.",
      "Un exposé militant, sans lien avec la défense."
    ],
    relances: [
      "Citez un conflit où l'eau joue un rôle.",
      "Les armées doivent-elles réduire leurs émissions ?",
      "L'Arctique sera-t-il un théâtre d'affrontement ?"
    ]
  },
  {
    id: "s-obeir", dom: "Éthique", titre: "Obéir, est-ce renoncer à sa liberté ?",
    amorce: "« La discipline faisant la force principale des armées » : la formule a longtemps ouvert les règlements militaires français. Le 18 juin 1940, pourtant, c'est en désobéissant au gouvernement que le général de Gaulle appelle à continuer le combat.",
    intro: "Obéir, c'est exécuter l'ordre d'une autorité légitime. La liberté est la capacité de se déterminer soi-même. Le militaire, qui accepte de risquer sa vie sur ordre, vit cette tension plus que tout autre : son statut lui impose la discipline, mais la loi lui interdit d'accomplir un acte contraire au droit.",
    pb: "La discipline, force principale des armées, est-elle compatible avec la conscience de celui qui obéit ?",
    plan: [
      { t: "L'obéissance, condition de l'action collective et de la démocratie", sp: [
        "Sans discipline, pas d'action coordonnée ni de confiance au combat.",
        "La subordination au pouvoir politique : l'armée obéit à la nation, ce qui protège la liberté de tous."
      ] },
      { t: "Une obéissance libre parce que bornée et consentie", sp: [
        "Bornée par le droit : un ordre manifestement illégal ne doit pas être exécuté (Nuremberg, code de la défense).",
        "Consentie : comprendre l'intention du chef, dire son désaccord avant la décision, rendre compte."
      ] }
    ],
    conclusion: "Obéir n'est pas renoncer à sa liberté quand l'obéissance est éclairée, consentie et bornée par le droit : c'est un usage de sa liberté au service d'une fin commune, dont le soldat reste responsable. Ouverture : à partir de quand désobéir devient-il un devoir ?",
    refs: [
      "Statut général des militaires : discipline, loyalisme, neutralité",
      "Procès de Nuremberg : l'ordre reçu n'exonère pas",
      "Avril 1961 : putsch d'Alger",
      "18 juin 1940 : la désobéissance fondatrice",
      "Kant : l'autonomie, obéir à la loi qu'on se donne"
    ],
    pieges: [
      "Faire l'éloge de la désobéissance sans en fixer les limites.",
      "Ignorer le cadre juridique."
    ],
    relances: [
      "Que faites-vous d'un ordre que vous jugez absurde mais légal ?",
      "Un militaire peut-il critiquer publiquement une décision politique ?",
      "Qu'est-ce que le devoir de réserve ?"
    ]
  },
  {
    id: "s-sport", dom: "Société", titre: "Le sport est-il la continuation de la politique ?",
    amorce: "En 1971, une équipe américaine de tennis de table est invitée en Chine : cette « diplomatie du ping-pong » prépare la visite de Richard Nixon à Pékin en février 1972.",
    intro: "Le sujet détourne la formule de Clausewitz, pour qui la guerre est la continuation de la politique par d'autres moyens. Le sport, pratique physique codifiée et compétitive, revendique la neutralité et l'universalité. La question : est-il un instrument du politique, ou un espace qui lui échappe ?",
    pb: "Fête universelle ou instrument de puissance : le sport échappe-t-il à la politique ?",
    plan: [
      { t: "Un instrument politique", sp: [
        "Prestige et cohésion : Jeux olympiques, équipes nationales, récit collectif, de Berlin en 1936 à Paris en 2024.",
        "Un terrain d'affrontement symbolique : boycotts de Moscou en 1980 et de Los Angeles en 1984, exclusions, propagande."
      ] },
      { t: "Une diplomatie qui garde sa part d'autonomie", sp: [
        "Un outil de rapprochement et d'influence : diplomatie du ping-pong, organisation de grands événements.",
        "Des valeurs propres, utiles au soldat : dépassement, cohésion, rusticité ; l'armée de champions."
      ] }
    ],
    conclusion: "Le sport n'est pas la politique, mais il la prolonge sans cesse parce qu'il met en scène la nation ; sa force tient justement à l'apparence de neutralité qu'il conserve. Ouverture : faut-il exclure des compétitions les États qui agressent leurs voisins ?",
    refs: [
      "1936 : Jeux de Berlin",
      "1980 et 1984 : boycotts croisés de Moscou et de Los Angeles",
      "1971 : diplomatie du ping-pong entre Pékin et Washington",
      "2024 : Jeux de Paris",
      "Sport militaire : du bataillon de Joinville à l'armée de champions"
    ],
    pieges: [
      "Rester anecdotique : il faut une thèse.",
      "Oublier ce que le sport apporte au militaire : rusticité, cohésion, dépassement."
    ],
    relances: [
      "Faut-il boycotter une compétition organisée par un régime autoritaire ?",
      "Que représente le sport dans votre formation ?",
      "Le sport de haut niveau est-il moral ?"
    ]
  },
  {
    id: "s-airpower", dom: "Air et espace", titre: "La puissance aérienne peut-elle gagner seule une guerre ?",
    amorce: "En 1999, après 78 jours de frappes de l'OTAN, la Serbie de Slobodan Milošević retire ses forces du Kosovo : pour certains, la première guerre gagnée par la seule puissance aérienne.",
    intro: "La puissance aérienne est la capacité d'agir depuis la troisième dimension : observer, transporter, frapper. Ses théoriciens, de Douhet à Warden, ont promis qu'elle pourrait décider seule de l'issue d'un conflit. « Gagner une guerre » : atteindre le but politique fixé, pas seulement détruire.",
    pb: "Rapide, précise et peu coûteuse en vies amies, l'arme aérienne tente le décideur politique. Peut-elle pour autant obtenir seule un résultat durable au sol ?",
    plan: [
      { t: "Une promesse ancienne et des succès réels", sp: [
        "Frapper le centre de gravité adverse sans s'exposer : Douhet, Warden, la guerre du Golfe en 1991.",
        "Des victoires obtenues depuis le ciel : le Kosovo en 1999, la Libye en 2011."
      ] },
      { t: "Une puissance décisive quand elle est combinée", sp: [
        "Des limites constantes : l'avion ne tient pas le terrain, dépend du renseignement, bute sur la volonté adverse, comme en Iran en 2026, et sur les défenses sol-air, comme en Ukraine.",
        "La supériorité aérienne comme condition des succès au sol, avec l'espace et le cyber."
      ] }
    ],
    conclusion: "La puissance aérienne gagne rarement seule une guerre, mais on ne gagne plus de guerre sans elle : sa force est de créer les conditions de la victoire dans une manœuvre interarmées. Ouverture : les drones et les missiles bon marché remettent-ils en cause la supériorité aérienne ?",
    refs: [
      "Giulio Douhet, La Maîtrise de l'air (1921) ; John Warden et les cinq cercles",
      "1999 : 78 jours de frappes de l'OTAN font céder la Serbie au Kosovo",
      "2011 : Harmattan en Libye, victoire aérienne et chaos durable",
      "Depuis 2022 : en Ukraine, aucun camp n'obtient la supériorité aérienne, les drones saturent le ciel",
      "2026 : interceptions françaises au-dessus des Émirats et question des stocks de missiles"
    ],
    pieges: [
      "Plaider pour sa propre armée sans reconnaître ses limites : le cadre militaire attend de la lucidité.",
      "Oublier la défense sol-air et les drones, qui contestent aujourd'hui la liberté d'action dans le ciel."
    ],
    relances: [
      "Pourquoi personne n'a-t-il la supériorité aérienne en Ukraine ?",
      "Un drone à quelques milliers d'euros remet-il en cause un avion à cent millions ?",
      "Que signifie « entrer en premier » ?"
    ]
  },
  {
    id: "s-service", dom: "Société", titre: "Faut-il rétablir un service militaire ?",
    amorce: "Le 27 novembre 2025, Emmanuel Macron annonce la création d'un service national volontaire de dix mois, militaire et sélectif : la première réponse française au retour de la guerre en Europe sur la question de la conscription.",
    intro: "Le service militaire est l'obligation, pour une classe d'âge, de servir sous les armes ; en France, la conscription est suspendue depuis la loi du 28 octobre 1997, non abolie. « Rétablir » suppose de revenir à une obligation. La question : de quoi la défense et la nation ont-elles besoin aujourd'hui ?",
    pb: "Entre besoin de masse face au retour de la guerre en Europe et quête de cohésion nationale, un service répond-il d'abord à un besoin militaire ou à une attente de société ?",
    plan: [
      { t: "Un débat relancé par le retour de la guerre", sp: [
        "Une armée de métier pour se projeter après la guerre froide et la guerre du Golfe : la conscription suspendue.",
        "Le retour de la haute intensité : besoin de masse, de réserves et de résilience ; les exemples nordiques et baltes."
      ] },
      { t: "Un service volontaire plutôt qu'obligatoire", sp: [
        "Le choix de 2025 : un service volontaire, militaire et sélectif, qui monte en puissance progressivement.",
        "Les limites d'un service obligatoire : coût, cadres, casernes, égalité, et des buts plus sociaux que militaires."
      ] }
    ],
    conclusion: "Rétablir un service obligatoire répondrait plus à une attente de cohésion qu'à un besoin militaire immédiat, car former des combattants exige des cadres et du temps. Le service volontaire et la réserve dessinent une voie intermédiaire. Ouverture : la résilience de la nation peut-elle reposer sur les seuls militaires ?",
    refs: [
      "1798 : loi Jourdan-Delbrel, naissance de la conscription ; 1905 : service personnel et obligatoire pour tous",
      "1996-1997 : professionnalisation annoncée par Jacques Chirac, service suspendu",
      "Retours de la conscription : Lituanie (2015), Suède (2017), Lettonie (2023)",
      "27 novembre 2025 : annonce du service national volontaire de dix mois, premières incorporations en 2026",
      "Réserve opérationnelle : objectif de 80 000 réservistes en 2030"
    ],
    pieges: [
      "Confondre les finalités : former des combattants, brasser une classe d'âge et alimenter la réserve ne demandent pas le même outil.",
      "Ignorer les contraintes concrètes : casernes, cadres, coût, alors que les armées peinent déjà à fidéliser."
    ],
    relances: [
      "Un service de dix mois forme-t-il un combattant utile ?",
      "Pourquoi le service national universel n'a-t-il pas convaincu ?",
      "Seriez-vous favorable à un service obligatoire, y compris pour les femmes ?"
    ]
  },
  {
    id: "s-armement", dom: "Europe", titre: "Peut-on encore construire des armes à plusieurs en Europe ?",
    amorce: "Le 8 juin 2026, l'avion de combat habité commun du SCAF est abandonné : le programme, lancé en 2017 par la France et l'Allemagne puis rejoint par l'Espagne, devait remplacer le Rafale et l'Eurofighter vers 2040.",
    intro: "Construire des armes à plusieurs, c'est conduire un programme d'armement en coopération : partager les coûts, les technologies et le travail entre États et industriels. « Encore » renvoie aux échecs récents comme à l'urgence du réarmement.",
    pb: "L'arrêt de l'avion commun du SCAF en 2026 condamne-t-il la coopération d'armement européenne, ou seulement une certaine manière de la conduire ?",
    plan: [
      { t: "Une coopération nécessaire mais difficile", sp: [
        "Une nécessité : des coûts hors de portée d'un seul État, des séries courtes, une industrie fragmentée face aux géants américains et chinois.",
        "Des échecs répétés : besoins opérationnels divergents, partage selon le « juste retour », rivalités entre champions nationaux."
      ] },
      { t: "Des coopérations qui réussissent à certaines conditions", sp: [
        "Des succès : MBDA et le missile Meteor, les frégates FREMM franco-italiennes, l'A400M malgré ses retards.",
        "Les conditions : un maître d'œuvre clair, des briques communes plutôt qu'un système unique, la préférence européenne et des financements communs."
      ] }
    ],
    conclusion: "On peut encore construire des armes à plusieurs, mais pas n'importe comment : la coopération réussit quand un chef de file décide et que les besoins convergent. L'échec de l'avion commun du SCAF condamne une méthode plus que l'idée. Ouverture : la préférence européenne survivra-t-elle à l'urgence du réarmement ?",
    refs: [
      "Succès : MBDA et le missile Meteor, les frégates FREMM franco-italiennes, l'A400M malgré ses retards",
      "1985 : la France quitte le projet d'avion de combat européen et lance seule le Rafale",
      "8 juin 2026 : abandon de l'avion habité commun du SCAF",
      "GCAP (Royaume-Uni, Italie, Japon) et char MGCS franco-allemand",
      "Fonds européen de défense (2021), instrument SAFE de 150 milliards d'euros (2025)"
    ],
    pieges: [
      "Accuser un partenaire : mieux vaut analyser les intérêts de chacun.",
      "Conclure au repli national sans dire ce que coûte de faire seul."
    ],
    relances: [
      "La France peut-elle financer seule le successeur du Rafale ?",
      "Faut-il acheter américain quand c'est moins cher et disponible tout de suite ?",
      "Qu'est-ce que la préférence européenne ?"
    ]
  },
  {
    id: "s-afrique", dom: "Géopolitique", titre: "La France a-t-elle encore un rôle militaire à jouer en Afrique ?",
    amorce: "Le 17 juillet 2025, la France remet au Sénégal ses dernières emprises militaires de Dakar : après le Mali, le Burkina Faso, le Niger, le Tchad et la Côte d'Ivoire, une page de soixante ans de présence se tourne.",
    intro: "Depuis les indépendances de 1960, la France a gardé en Afrique des accords de défense, des bases et une capacité d'intervention. « Un rôle militaire » : intervenir, former, conseiller ou simplement être présent. La question se pose après les départs forcés du Sahel et la fermeture de presque toutes ses bases.",
    pb: "Écartée du Sahel et priée de fermer ses bases, la France doit-elle tourner la page ou réinventer une présence qui serve des intérêts partagés ?",
    plan: [
      { t: "Une présence historique aujourd'hui rejetée", sp: [
        "Soixante ans d'interventions et de bases, de Kolwezi à Barkhane, avec de réels succès tactiques.",
        "Un rejet politique : coups d'État sahéliens, ressentiment des opinions, concurrence russe, turque et chinoise."
      ] },
      { t: "Une présence à réinventer", sp: [
        "Des partenariats à la demande : formation, renseignement, équipement, sécurité maritime dans le golfe de Guinée.",
        "Des points d'appui choisis : Djibouti sur la route de la mer Rouge, la coopération européenne."
      ] }
    ],
    conclusion: "La France a encore un rôle militaire en Afrique, mais plus celui de gendarme : celui d'un partenaire discret, à la demande, au service d'intérêts partagés. Sa crédibilité dépendra de sa capacité à écouter. Ouverture : l'Europe peut-elle se désintéresser de la sécurité du Sahel ?",
    refs: [
      "19 mai 1978 : Kolwezi ; 1986-2014 : Épervier au Tchad",
      "2013 : Serval arrête les djihadistes au Mali ; 2014-2022 : Barkhane",
      "2020-2023 : coups d'État au Mali, au Burkina Faso, au Niger ; Alliance des États du Sahel",
      "2025 : restitution des bases de N'Djamena, Port-Bouët et Dakar",
      "Djibouti : environ 1 500 militaires, sur la route de la mer Rouge"
    ],
    pieges: [
      "Verser dans la nostalgie ou dans l'autoflagellation : le jury attend une analyse d'intérêts.",
      "Traiter l'Afrique comme un bloc : le golfe de Guinée, la Corne et le Sahel n'ont pas les mêmes enjeux."
    ],
    relances: [
      "Barkhane est-elle un échec ?",
      "Que cherche la Russie en Afrique ?",
      "Pourquoi garder Djibouti ?"
    ]
  },
  {
    id: "s-porte-avions", dom: "Défense", titre: "Le porte-avions est-il encore l'outil de la puissance ?",
    amorce: "Le 18 mars 2026, le futur porte-avions français reçoit son nom, France Libre : 80 000 tonnes, propulsion nucléaire, une entrée en service prévue vers 2038 pour succéder au Charles de Gaulle.",
    intro: "Un porte-avions est une base aérienne mobile qui projette avions et hélicoptères loin du territoire. Symbole de puissance depuis la Seconde Guerre mondiale, il est coûteux et, en France, unique. « L'outil de la puissance » : ce qui permet d'agir, de peser et de dissuader.",
    pb: "Symbole de puissance depuis 1945, le porte-avions reste-t-il pertinent à l'heure des missiles hypersoniques, des drones et des budgets contraints ?",
    plan: [
      { t: "Un outil sans équivalent", sp: [
        "Une base souveraine qui agit sans autorisation de survol ni d'escale, de l'Afghanistan à la lutte contre Daech.",
        "Un outil politique : présence, entraînement des coalitions, part de la dissuasion avec la force aéronavale nucléaire."
      ] },
      { t: "Un outil contesté qui doit évoluer", sp: [
        "Vulnérable aux missiles antinavires et aux drones, coûteux, et sans permanence quand il est seul.",
        "Évoluer : drones embarqués, catapultes électromagnétiques, groupe aéronaval intégré à des coalitions."
      ] }
    ],
    conclusion: "Le porte-avions reste un outil de puissance parce qu'il offre au politique une liberté d'action unique, mais il n'est plus invulnérable : son avenir dépend de sa protection et de ce qu'il emporte. Ouverture : faut-il un second porte-avions pour assurer la permanence ?",
    refs: [
      "1942 : à Midway, le porte-avions supplante le cuirassé",
      "Charles de Gaulle : en service depuis 2001, engagé en Afghanistan, en Libye, contre Daech",
      "Mars 2026 : envoi du groupe aéronaval en Méditerranée orientale pendant la guerre d'Iran",
      "18 mars 2026 : le futur porte-avions est baptisé France Libre, 80 000 tonnes, pour 2038",
      "Chine : trois porte-avions, dont le Fujian à catapultes électromagnétiques"
    ],
    pieges: [
      "Réciter des caractéristiques techniques au lieu de discuter l'utilité politique.",
      "Oublier le coût d'opportunité : dix milliards d'euros, ce sont aussi des frégates, des munitions, des drones."
    ],
    relances: [
      "Faut-il un second porte-avions ?",
      "Un porte-avions peut-il survivre face à la Chine ?",
      "Qu'apporte le porte-avions à l'armée de l'Air et de l'Espace, et réciproquement ?"
    ]
  },
  {
    id: "s-chef", dom: "Culture générale", titre: "Qu'est-ce qu'un chef ?",
    amorce: "Le 27 mai 1995, à Sarajevo, le lieutenant Bruno Heluin conduit sa section de marsouins à l'assaut pour reprendre le pont de Vrbanja aux forces serbes : deux soldats français y sont tués.",
    intro: "Un chef est celui qui commande : il décide, donne des ordres et en répond. Son autorité peut venir de son grade, mais aussi de sa compétence et de son exemple. La question oppose une autorité reçue de l'institution à une autorité gagnée auprès des hommes.",
    pb: "Le chef se définit-il par l'autorité que lui donne son grade ou par la confiance qu'il obtient de ceux qu'il commande ?",
    plan: [
      { t: "Celui qui décide et répond", sp: [
        "Décider seul dans l'incertitude : le caractère selon de Gaulle dans Le Fil de l'épée.",
        "Répondre de ses ordres devant ses chefs, ses hommes et le droit."
      ] },
      { t: "Celui qui entraîne et qui sert", sp: [
        "Une autorité consentie : exemplarité, compétence, souci des subordonnés, comme le voulait Lyautey.",
        "Un chef qui obéit lui-même au politique et au droit, et prépare ceux qui lui succéderont."
      ] }
    ],
    conclusion: "Le chef n'est ni un simple titulaire de grade ni un meneur charismatique : son autorité, reçue de l'institution, est confirmée chaque jour par la confiance de ceux qu'il commande. Ouverture : peut-on apprendre à devenir chef ?",
    refs: [
      "Lyautey, Le Rôle social de l'officier (1891)",
      "De Gaulle, Le Fil de l'épée (1932) : le caractère, le prestige",
      "Foch : la question « De quoi s'agit-il ? »",
      "Hélie de Saint Marc, avril 1961 : le chef face à un choix de conscience",
      "Pont de Vrbanja, 27 mai 1995 : un lieutenant en tête de sa section"
    ],
    pieges: [
      "Aligner des qualités sans les illustrer : un exemple vécu vaut mieux qu'une liste.",
      "Confondre chef et gestionnaire, ou autorité et autoritarisme."
    ],
    relances: [
      "Citez un chef que vous admirez, et dites pourquoi.",
      "Un chef peut-il reconnaître une erreur devant ses subordonnés ?",
      "Quel chef voulez-vous être à la sortie de l'École ?"
    ]
  },
  {
    id: "s-budget", dom: "Économie", titre: "Peut-on réarmer sans renoncer à l'État social ?",
    amorce: "Entre 2017 et 2027, le budget des armées françaises double presque, de 32,7 milliards d'euros à plus de 63 milliards prévus en 2027, au moment où la dette publique atteint des records.",
    intro: "Réarmer, c'est reconstituer des capacités militaires : équipements, munitions, effectifs, entraînement. L'État social désigne la protection sociale et les services publics, qui représentent la majeure partie de la dépense publique. La question : la France peut-elle financer les deux avec une dette élevée ?",
    pb: "Avec une dette élevée et des besoins sociaux croissants, l'effort de défense qu'appelle la situation stratégique est-il soutenable, et à quelles conditions ?",
    plan: [
      { t: "Un effort de défense nécessaire et coûteux", sp: [
        "La fin des « dividendes de la paix » : budget doublé entre 2017 et 2027, loi de programmation actualisée en 2026, cible de l'OTAN portée à 5 % du PIB en 2035.",
        "Une contrainte forte : dette, déficit, concurrence des dépenses sociales, acceptabilité par l'opinion."
      ] },
      { t: "Des conditions pour concilier les deux", sp: [
        "Des choix assumés et des financements nouveaux : priorités budgétaires, emprunt européen, épargne.",
        "La défense comme investissement : emplois industriels, innovation, souveraineté ; la sécurité comme condition de la prospérité."
      ] }
    ],
    conclusion: "On peut réarmer sans renoncer à l'État social, mais pas sans choisir : l'effort suppose des priorités, de la croissance et une part de financement européen. La sécurité est la condition de la solidarité, non son adversaire. Ouverture : l'opinion acceptera-t-elle cet effort dans la durée, sans menace visible ?",
    refs: [
      "Les « dividendes de la paix » : un effort de défense divisé par deux en part de richesse nationale entre les années 1980 et 2010",
      "Loi de programmation militaire 2024-2030 : 413 milliards d'euros, actualisée de 36 milliards en 2026",
      "Sommet de La Haye, juin 2025 : 5 % du PIB en 2035",
      "Plan ReArm Europe et instrument SAFE (2025)",
      "Le dilemme classique : le beurre ou les canons"
    ],
    pieges: [
      "Opposer caricaturalement défense et social : la sécurité est la condition du reste.",
      "Aligner des chiffres sans dire ce qu'ils achètent."
    ],
    relances: [
      "5 % du PIB, est-ce réaliste pour la France ?",
      "Qui doit payer : l'impôt, la dette, l'Europe ?",
      "La défense est-elle une dépense ou un investissement ?"
    ]
  },
  {
    id: "s-proche-orient", dom: "Géopolitique", titre: "Une paix durable est-elle possible au Proche-Orient ?",
    amorce: "Le 28 février 2026, Israël et les États-Unis lancent une offensive contre l'Iran ; le guide suprême Ali Khamenei est tué dès le premier jour. Depuis le 10 octobre 2025, un cessez-le-feu fragile suspendait la guerre de Gaza, ouverte par l'attaque du Hamas du 7 octobre 2023.",
    intro: "Le Proche-Orient désigne les pays riverains de la Méditerranée orientale : Israël et les territoires palestiniens, le Liban, la Syrie, la Jordanie ; ses conflits sont liés à ceux du Moyen-Orient, de l'Irak à l'Iran et au Golfe. Une paix durable ne se limite pas à un cessez-le-feu : elle suppose des règlements acceptés par les parties et garantis dans le temps.",
    pb: "Après deux ans de guerre à Gaza et deux guerres contre l'Iran, les rapports de force nouveaux ouvrent-ils la voie à une paix, ou seulement à une trêve armée ?",
    plan: [
      { t: "Des obstacles profonds", sp: [
        "Une question palestinienne sans solution politique : occupation, colonisation, division entre le Hamas et l'Autorité palestinienne, Gaza en ruines.",
        "Des rivalités régionales : l'Iran et son « axe de la résistance » face à Israël et aux monarchies du Golfe ; un Liban et une Syrie fragilisés."
      ] },
      { t: "Des fenêtres d'opportunité réelles mais fragiles", sp: [
        "Des rapports de force bouleversés : Hezbollah et Hamas affaiblis, chute de Bachar al-Assad en décembre 2024, Iran frappé en 2025 et en 2026.",
        "Des cadres diplomatiques : accords d'Abraham, plan américain pour Gaza, reconnaissance de l'État de Palestine par la France en septembre 2025."
      ] }
    ],
    conclusion: "Une paix durable n'est pas impossible, mais elle suppose un règlement politique de la question palestinienne et un équilibre régional qui inclue l'Iran : sans cela, les cessez-le-feu restent des trêves. La France y garde une voix par sa diplomatie et ses forces présentes au Liban et aux Émirats. Ouverture : une normalisation entre Israël et l'Arabie saoudite est-elle possible sans État palestinien ?",
    refs: [
      "13 septembre 1993 : accords d'Oslo ; 15 septembre 2020 : accords d'Abraham",
      "7 octobre 2023 : attaque du Hamas, environ 1 200 morts en Israël ; cessez-le-feu à Gaza le 10 octobre 2025",
      "8 décembre 2024 : chute de Bachar al-Assad",
      "Juin 2025 : guerre de douze jours entre Israël et l'Iran ; 28 février 2026 : offensive israélo-américaine, Mojtaba Khamenei succède à son père",
      "22 septembre 2025 : la France reconnaît l'État de Palestine à l'ONU",
      "27 octobre 2026 : législatives israéliennes, aucun bloc n'obtient la majorité"
    ],
    pieges: [
      "Réduire le Proche-Orient au seul conflit israélo-palestinien, ou au contraire l'oublier.",
      "Prendre parti : le jury attend une analyse des intérêts et du droit, pas un plaidoyer."
    ],
    relances: [
      "Que prévoit la solution à deux États ?",
      "Pourquoi l'Iran soutient-il le Hezbollah et le Hamas ?",
      "Que font les militaires français au Liban ?"
    ]
  },
  {
    id: "s-commandement", dom: "Défense", titre: "Qui commande les armées françaises ?",
    amorce: "Le 19 novembre 2025, devant le congrès des maires de France, le chef d'état-major des armées, le général Fabien Mandon, juge le pays « en risque » s'il n'est pas prêt à « accepter de perdre ses enfants ». Face à la polémique, la ministre des Armées rappelle que le chef des armées est le président de la République.",
    intro: "Commander, c'est décider de l'emploi des forces et en répondre. La Constitution de 1958 fait du président de la République le chef des armées (article 15) ; le gouvernement dispose de la force armée (article 20) et le Premier ministre est responsable de la défense nationale (article 21). Sous leur autorité, le chef d'état-major des armées commande les opérations.",
    pb: "La chaîne de commandement française, courte et centrée sur le président parce qu'elle a été pensée pour la dissuasion, est-elle adaptée aux crises d'aujourd'hui ?",
    plan: [
      { t: "Une chaîne courte et claire, pensée pour la dissuasion", sp: [
        "Au sommet, le président : chef des armées, il décide de l'engagement des forces en conseil de défense et seul de l'emploi de l'arme nucléaire.",
        "Sous lui, le chef d'état-major des armées commande les opérations par le centre de planification et de conduite des opérations ; le ministre prépare les forces ; le Parlement autorise toute intervention qui dépasse quatre mois."
      ] },
      { t: "Une chaîne mise à l'épreuve par les crises d'aujourd'hui", sp: [
        "Des crises hybrides et longues qui débordent le militaire : cyber, influence, résilience de la nation, économie de guerre.",
        "Une dyarchie qui peut se tendre en cohabitation ou sans majorité, et des chefs militaires qui doivent s'exprimer sans sortir de leur rôle."
      ] }
    ],
    conclusion: "La chaîne de commandement française est très réactive parce qu'elle concentre la décision ; c'est aussi son risque, celui d'un pouvoir solitaire face à des crises qui engagent toute la nation. Elle tient par la confiance entre le président, le gouvernement et les chefs militaires. Ouverture : la défense peut-elle rester l'affaire du seul exécutif quand la guerre devient l'affaire de toute la société ?",
    refs: [
      "Constitution de 1958 : articles 5, 15, 20, 21 et 35",
      "Décret du 14 janvier 1964 : le président de la République ordonne l'engagement des forces nucléaires",
      "Conseil de défense et de sécurité nationale, présidé par le chef de l'État",
      "Général d'armée aérienne Fabien Mandon, chef d'état-major des armées depuis le 1er septembre 2025",
      "Révision constitutionnelle de 2008 : le Parlement informé sous trois jours, son autorisation requise au-delà de quatre mois"
    ],
    pieges: [
      "Confondre la chaîne opérationnelle, qui emploie les forces, et la chaîne organique, qui les prépare, les équipe et les forme.",
      "Oublier le Premier ministre et le Parlement : le président n'est pas seul dans la Constitution."
    ],
    relances: [
      "Qui peut ordonner un tir nucléaire ?",
      "Qu'est-ce que le centre de planification et de conduite des opérations ?",
      "Que change une cohabitation pour la défense ?"
    ]
  },
  {
    id: "s-argent", dom: "Défense", titre: "L'argent fait-il la puissance militaire ?",
    amorce: "En 2024, les dépenses militaires mondiales atteignent le record de 2 718 milliards de dollars selon le SIPRI ; la Russie y consacre plus de 7 % de son PIB, mais les budgets cumulés des Européens restent bien supérieurs au sien.",
    intro: "La puissance militaire est la capacité d'imposer sa volonté par la force, ou d'en dissuader l'adversaire. L'argent la finance : équipements, effectifs, entraînement, industrie. La question est de savoir si elle s'achète, ou si d'autres facteurs comptent davantage.",
    pb: "À l'heure du réarmement, suffit-il de dépenser plus pour être plus fort, ou la puissance militaire tient-elle d'abord à ce que l'argent ne peut pas acheter ?",
    plan: [
      { t: "Sans argent, pas de puissance", sp: [
        "Le nerf de la guerre : équipements, munitions, entraînement ; le prix des « dividendes de la paix » se paie aujourd'hui.",
        "Le réarmement en chiffres : budget français presque doublé entre 2017 et 2027, loi de programmation actualisée en 2026, cible de l'OTAN de 3,5 % du PIB pour la défense en 2035."
      ] },
      { t: "L'argent ne suffit pas", sp: [
        "Dépenser mieux : une industrie capable de produire, des choix cohérents, une coopération qui évite les doublons européens.",
        "Ce qui ne s'achète pas : forces morales, doctrine, commandement, volonté politique, comme l'Ukraine l'a montré en 2022."
      ] }
    ],
    conclusion: "L'argent est une condition nécessaire de la puissance militaire, pas une condition suffisante : il faut le transformer en capacités, puis en volonté de s'en servir. Ouverture : l'Europe saura-t-elle convertir ses budgets en défense crédible ?",
    refs: [
      "SIPRI : 2 718 milliards de dollars de dépenses militaires mondiales en 2024",
      "Budget des armées : 32,7 milliards d'euros en 2017, environ 57 milliards en 2026, 63,4 milliards prévus en 2027",
      "Loi de programmation militaire 2024-2030 : 413 milliards d'euros, actualisée par la loi du 16 août 2026",
      "Sommet de l'OTAN à La Haye, juin 2025 : 3,5 % du PIB pour la défense et 1,5 % pour la sécurité d'ici 2035",
      "Clausewitz : le rôle des forces morales"
    ],
    pieges: [
      "Aligner des chiffres sans dire ce qu'ils achètent.",
      "Confondre budget et capacité : un euro voté n'est pas une capacité livrée."
    ],
    relances: [
      "Qu'est-ce qu'une loi de programmation militaire ?",
      "Pourquoi les Européens dépensent-ils beaucoup pour une efficacité limitée ?",
      "Où mettriez-vous un milliard d'euros de plus ?"
    ]
  },
  {
    id: "s-renseignement", dom: "Défense", titre: "Le renseignement peut-il éviter la surprise stratégique ?",
    amorce: "Le 7 octobre 2023, le Hamas franchit la barrière de Gaza, l'une des frontières les plus surveillées du monde, et tue environ 1 200 personnes en Israël : les services israéliens disposaient de signaux d'alerte, ils n'y ont pas cru.",
    intro: "Le renseignement est la connaissance de l'adversaire et de son environnement, recherchée souvent en secret puis analysée au profit du décideur. La surprise stratégique est un événement majeur qui prend un État au dépourvu : Pearl Harbor en 1941, le 11 septembre 2001, le 7 octobre 2023.",
    pb: "Les échecs les plus célèbres viennent rarement d'un manque d'informations : la surprise est-elle une faillite du renseignement, ou une limite de ceux qui le reçoivent ?",
    plan: [
      { t: "Un renseignement plus puissant que jamais", sp: [
        "Des capteurs démultipliés : satellites, interceptions, sources humaines, renseignement d'origine sources ouvertes.",
        "Des succès : l'invasion de l'Ukraine annoncée par Washington et Londres dès l'automne 2021."
      ] },
      { t: "Une surprise qui reste possible", sp: [
        "Trop d'informations, des biais d'analyse et l'aveuglement des décideurs : le 7 octobre 2023 ; en France, la direction du renseignement militaire qui n'anticipe pas l'invasion de 2022.",
        "Réduire la surprise plutôt que l'éliminer : anticipation, hypothèses multiples, culture du renseignement chez les décideurs, résilience."
      ] }
    ],
    conclusion: "Le renseignement ne peut pas éviter toute surprise stratégique ; il peut la rendre moins probable et moins coûteuse, à condition que les décideurs acceptent d'entendre ce qui dérange. La connaissance et l'anticipation restent une fonction stratégique à part entière. Ouverture : l'intelligence artificielle aidera-t-elle à mieux prévoir, ou à mieux tromper ?",
    refs: [
      "7 décembre 1941 : Pearl Harbor ; 11 septembre 2001",
      "Premier cercle du renseignement français : DGSE, DGSI, DRM, DRSD, DNRED et Tracfin, coordonnés par le CNRLT",
      "Livre blanc de 2008 : la connaissance et l'anticipation, nouvelle fonction stratégique",
      "Loi du 24 juillet 2015 relative au renseignement",
      "Printemps 2022 : le directeur du renseignement militaire est remplacé après l'invasion de l'Ukraine"
    ],
    pieges: [
      "Confondre renseignement et information, ou renseignement et espionnage.",
      "Rejeter toute la faute sur les services : la décision appartient au politique."
    ],
    relances: [
      "Quelle différence entre la DGSE et la DGSI ?",
      "Qu'est-ce que le renseignement d'origine sources ouvertes ?",
      "Qui contrôle les services de renseignement ?"
    ]
  },
  {
    id: "s-drones", dom: "Défense", titre: "Les drones ont-ils révolutionné la guerre ?",
    amorce: "En 2024, l'Ukraine produit plus de deux millions de drones ; sur le front, ils sont devenus selon plusieurs études la première cause de pertes, devant l'artillerie.",
    intro: "Un drone est un aéronef, un navire ou un véhicule sans équipage, piloté à distance ou programmé. Utilisés depuis longtemps pour observer, les drones frappent depuis le début des années 2000 et se multiplient aujourd'hui à bas coût. Une révolution change les règles de la guerre, et pas seulement ses outils.",
    pb: "Des drones à quelques centaines d'euros contestent avions, chars et navires : assiste-t-on à une révolution militaire, ou à une innovation que la guerre finira par absorber ?",
    plan: [
      { t: "Une révolution tactique visible", sp: [
        "Un champ de bataille transparent : observer et frapper partout, en permanence et à bas coût.",
        "La masse retrouvée : drones FPV, drones navals contre la flotte russe de la mer Noire, frappes dans la profondeur comme l'opération « Toile d'araignée »."
      ] },
      { t: "Une innovation que la guerre absorbe", sp: [
        "La parade suit l'épée : guerre électronique, brouillage, drones intercepteurs, lutte anti-drones.",
        "Ce qui ne change pas : tenir le terrain, combiner les armes, le facteur humain ; les drones complètent plus qu'ils ne remplacent."
      ] }
    ],
    conclusion: "Les drones ont révolutionné la tactique et l'économie de la guerre plus que sa nature : ils rendent le champ de bataille transparent et l'attrition massive, mais la décision se joue toujours au sol. Pour les armées françaises, l'enjeu est d'en produire en masse. Ouverture : l'autonomie donnée aux drones par l'intelligence artificielle sera-t-elle la vraie rupture ?",
    refs: [
      "Années 1990 : premiers vols opérationnels du Predator américain ; 2001 : premières frappes de drones armés en Afghanistan",
      "2020 : guerre du Haut-Karabakh, les drones turcs Bayraktar TB2 de l'Azerbaïdjan",
      "Drones iraniens Shahed, produits en Russie sous le nom de Geran",
      "1er juin 2025 : opération ukrainienne « Toile d'araignée » contre l'aviation stratégique russe",
      "10 septembre 2025 : drones russes abattus au-dessus de la Pologne, qui invoque l'article 4 de l'OTAN"
    ],
    pieges: [
      "Le fantasme de l'arme absolue : chaque drone appelle sa parade.",
      "Oublier la production de masse et la logistique, qui font la différence dans la durée."
    ],
    relances: [
      "Qu'est-ce qu'un drone FPV ?",
      "Comment se protéger d'un essaim de drones ?",
      "L'armée de l'Air et de l'Espace doit-elle remplacer des avions par des drones ?"
    ]
  },
  {
    id: "s-cyber", dom: "Technologie", titre: "Le cyberespace est-il un champ de bataille comme les autres ?",
    amorce: "Le 27 juin 2017, le logiciel destructeur NotPetya, attribué au renseignement militaire russe, paralyse des entreprises ukrainiennes puis du monde entier, de Maersk à Saint-Gobain : les dégâts dépassent 10 milliards de dollars.",
    intro: "Le cyberespace est l'espace de communication formé par l'interconnexion mondiale des ordinateurs et des réseaux. Il est devenu un lieu d'affrontement : espionnage, sabotage, influence. « Comme les autres » : comme la terre, la mer, l'air et l'espace, où s'appliquent la force, le droit des conflits armés et la dissuasion.",
    pb: "Sans morts directes, sans frontières et sans signature claire, l'affrontement dans le cyberespace obéit-il aux règles de la guerre, ou invente-t-il une conflictualité permanente sous le seuil ?",
    plan: [
      { t: "Un champ de bataille à part entière", sp: [
        "Un milieu reconnu : l'OTAN en fait un domaine d'opérations en 2016, la France crée le commandement de la cyberdéfense en 2017.",
        "Des armes réelles : sabotage de Stuxnet contre l'Iran, destructions de NotPetya, attaque du réseau satellitaire KA-SAT le jour de l'invasion de l'Ukraine."
      ] },
      { t: "Un champ de bataille pas comme les autres", sp: [
        "Une conflictualité permanente sous le seuil : espionnage, rançongiciels, influence ; une attribution difficile et une escalade incertaine.",
        "Une défense de toute la nation : ANSSI, entreprises, hôpitaux, collectivités ; doctrine française de lutte informatique défensive, offensive et d'influence."
      ] }
    ],
    conclusion: "Le cyberespace est un champ de bataille, mais pas comme les autres : l'affrontement y est permanent, souvent invisible, et la défense y concerne toute la société. Il ne remplace pas les autres milieux, il les traverse tous. Ouverture : une cyberattaque peut-elle justifier une riposte armée ?",
    refs: [
      "2007 : cyberattaques massives contre l'Estonie",
      "2010 : découverte du virus Stuxnet, qui a saboté les centrifugeuses iraniennes",
      "2009 : création de l'ANSSI ; 2017 : création du COMCYBER",
      "24 février 2022 : attaque contre le réseau satellitaire KA-SAT",
      "2019 : doctrine française de lutte informatique offensive ; 2021 : lutte informatique d'influence"
    ],
    pieges: [
      "Le « cyber Pearl Harbor » fantasmé : les effets sont surtout cumulatifs.",
      "Oublier l'humain : la plupart des attaques passent par une erreur ou une négligence."
    ],
    relances: [
      "Qu'est-ce qu'un rançongiciel ?",
      "Quel est le rôle de l'ANSSI ?",
      "Un pirate informatique peut-il être un combattant au sens du droit ?"
    ]
  },
  {
    id: "s-officier", dom: "Culture générale", titre: "L'officier doit-il être d'abord un chef ou un expert ?",
    amorce: "En 1891, le capitaine Hubert Lyautey publie sans le signer « Du rôle social de l'officier » dans la Revue des Deux Mondes : l'officier n'y est pas seulement un technicien de la guerre, mais un éducateur de ses hommes et de la nation.",
    intro: "L'officier commande des militaires et les conduit, s'il le faut, jusqu'au combat. Le chef décide, entraîne et répond de ses hommes ; l'expert maîtrise un savoir technique ou tactique. Avec des systèmes d'armes de plus en plus complexes, la question oppose deux figures de l'officier.",
    pb: "À l'heure des systèmes d'armes complexes, du cyber et de l'intelligence artificielle, l'autorité de l'officier vient-elle d'abord de sa compétence technique, ou de sa capacité à commander des hommes ?",
    plan: [
      { t: "L'officier est d'abord un chef", sp: [
        "Commander des hommes qui risquent leur vie : décider, entraîner, répondre, avec le caractère que décrit de Gaulle dans Le Fil de l'épée.",
        "Un rôle moral et social : exemplarité, éducation, souci des subordonnés, comme le voulait Lyautey."
      ] },
      { t: "Un chef qui doit être expert", sp: [
        "La compétence fonde l'autorité : maîtrise tactique et technique, surtout dans une armée de haute technologie comme l'armée de l'Air et de l'Espace.",
        "L'expertise au service du commandement : s'entourer de spécialistes, comprendre pour décider, garder le jugement."
      ] }
    ],
    conclusion: "L'opposition est fausse : l'officier est un chef dont l'autorité repose aussi sur sa compétence. L'expertise sans commandement fait un spécialiste ; le commandement sans expertise fait un chef dangereux. Ouverture : comment former des officiers capables de commander des hommes et des machines ?",
    refs: [
      "Lyautey, Du rôle social de l'officier (1891)",
      "De Gaulle, Le Fil de l'épée (1932) : le caractère, le prestige",
      "Code de la défense : l'état militaire exige esprit de sacrifice, discipline, disponibilité, loyalisme et neutralité",
      "École spéciale militaire de Saint-Cyr, fondée en 1802 ; École de l'air, créée en 1935",
      "Foch : « De quoi s'agit-il ? »"
    ],
    pieges: [
      "Opposer de façon caricaturale le meneur d'hommes et l'ingénieur.",
      "Oublier l'éthique : l'officier répond de l'usage de la force."
    ],
    relances: [
      "Qu'attendez-vous de votre premier chef ?",
      "Un officier doit-il savoir faire ce qu'il demande à ses hommes ?",
      "Qu'est-ce que l'esprit de sacrifice ?"
    ]
  },
  {
    id: "s-chine-usa", dom: "Géopolitique", titre: "La rivalité entre les États-Unis et la Chine organise-t-elle le monde ?",
    amorce: "Le 3 septembre 2025, à Pékin, Xi Jinping préside un défilé militaire pour les 80 ans de la victoire sur le Japon, aux côtés de Vladimir Poutine et de Kim Jong-un : l'image d'un front qui conteste l'ordre dominé par les États-Unis.",
    intro: "Les États-Unis, première puissance mondiale depuis 1945, et la Chine, deuxième économie du monde, s'opposent sur le commerce, la technologie, Taïwan et les règles de l'ordre international. « Organiser le monde » : imposer aux autres un cadre, des alignements et des priorités, comme la guerre froide l'avait fait.",
    pb: "Le monde se range-t-il derrière deux pôles, comme pendant la guerre froide, ou devient-il multipolaire, avec des puissances qui refusent de choisir ?",
    plan: [
      { t: "Une rivalité structurante", sp: [
        "Une compétition globale : droits de douane, semi-conducteurs, intelligence artificielle, espace, influence dans le Sud.",
        "Une rivalité militaire centrée sur l'Indo-Pacifique : Taïwan, mer de Chine méridionale, alliances autour des États-Unis comme AUKUS."
      ] },
      { t: "Un monde qui ne se range pas en deux blocs", sp: [
        "Des puissances qui refusent de choisir : Inde, Turquie, Brésil, monarchies du Golfe ; des BRICS élargis.",
        "Des crises qui échappent aux deux grands : Ukraine, Proche-Orient, Afrique ; une Europe qui cherche son autonomie."
      ] }
    ],
    conclusion: "La rivalité sino-américaine est la ligne de force principale du monde, mais elle ne l'organise pas entièrement : elle coexiste avec un monde multipolaire et fragmenté. Pour la France, l'enjeu est de ne pas subir ce duel. Ouverture : une guerre pour Taïwan est-elle évitable ?",
    refs: [
      "Février 1972 : Nixon à Pékin ; 2001 : la Chine entre à l'OMC",
      "2013 : lancement des nouvelles routes de la soie",
      "2018 : guerre commerciale lancée par Washington ; avril 2025 : nouvelle escalade des droits de douane",
      "Septembre 2021 : alliance AUKUS entre l'Australie, le Royaume-Uni et les États-Unis",
      "3 septembre 2025 : défilé de Pékin en présence de Vladimir Poutine et de Kim Jong-un"
    ],
    pieges: [
      "Parler de nouvelle guerre froide sans dire en quoi elle diffère : l'interdépendance économique.",
      "Oublier l'Europe et la France, puissance de l'Indo-Pacifique par ses outre-mer."
    ],
    relances: [
      "Pourquoi Taïwan est-elle si importante ?",
      "L'Inde est-elle un allié de l'Occident ?",
      "Que sont les BRICS ?"
    ]
  },
  {
    id: "s-russie", dom: "Géopolitique", titre: "La Russie est-elle une menace durable pour l'Europe ?",
    amorce: "Le 11 juillet 2025, le chef d'état-major des armées, le général Thierry Burkhard, déclare que la Russie a désigné la France comme son « premier adversaire ».",
    intro: "Une menace associe la capacité et l'intention de nuire. La Russie de Vladimir Poutine, au pouvoir depuis 2000, a fait la guerre à la Géorgie en 2008, annexé la Crimée en 2014 et envahi l'Ukraine en 2022. « Durable » : au-delà de la guerre actuelle et de son dirigeant.",
    pb: "Affaiblie par une guerre d'usure mais réorganisée pour la durer, la Russie restera-t-elle une menace pour l'Europe après l'Ukraine, et sous quelle forme ?",
    plan: [
      { t: "Une menace réelle et multiforme", sp: [
        "Une puissance militaire et nucléaire passée à l'économie de guerre, qui reconstitue ses forces malgré ses pertes.",
        "Une guerre hybride déjà menée contre l'Europe : sabotages, cyberattaques, désinformation, intrusions de drones, menaces sur les câbles sous-marins."
      ] },
      { t: "Une menace durable mais contenable", sp: [
        "Des faiblesses : démographie, dépendance à la Chine, économie de rente, pertes humaines considérables.",
        "Une Europe qui s'arme et une OTAN élargie à la Finlande et à la Suède : la menace se contient si l'effort dure."
      ] }
    ],
    conclusion: "La Russie restera une menace pour l'Europe tant que son régime fera de la confrontation avec l'Occident un principe : la menace est durable, mais pas invincible, et elle impose un effort de défense de long terme. Ouverture : une paix en Ukraine réduirait-elle la menace, ou la déplacerait-elle ?",
    refs: [
      "2008 : guerre de Géorgie ; 2014 : annexion de la Crimée ; 24 février 2022 : invasion de l'Ukraine",
      "4 avril 2023 : la Finlande rejoint l'OTAN ; 7 mars 2024 : la Suède",
      "10 septembre 2025 : drones russes abattus au-dessus de la Pologne",
      "11 juillet 2025 : la Russie a désigné la France comme « premier adversaire », selon le général Burkhard",
      "Novembre 2026 : pourparlers entre Russes et Ukrainiens à Abou Dhabi, sous médiation américaine"
    ],
    pieges: [
      "Confondre la Russie et son régime, ou sous-estimer le soutien d'une partie de l'opinion russe.",
      "L'alarmisme comme le déni : mesurer capacités et intentions."
    ],
    relances: [
      "La Russie pourrait-elle attaquer un pays de l'OTAN ?",
      "Qu'est-ce que la guerre hybride ?",
      "Que font les armées françaises sur le flanc est de l'OTAN ?"
    ]
  },
  {
    id: "s-autonomie-armement", dom: "Défense", titre: "La France peut-elle encore produire seule les armes de sa défense ?",
    amorce: "Le 13 juin 2022, au salon Eurosatory, Emmanuel Macron déclare la France entrée dans une « économie de guerre » ; deux ans plus tard, la production du canon CAESAR est passée de deux à six exemplaires par mois.",
    intro: "Produire seul, c'est concevoir et fabriquer sans dépendre d'un autre État : c'est la souveraineté de l'armement. La France est l'un des rares pays à disposer d'une base industrielle et technologique de défense presque complète, du sous-marin nucléaire à l'avion de combat. « Encore » : face au coût, aux délais et à la guerre longue.",
    pb: "Face à la guerre de haute intensité et à l'explosion des coûts, l'autonomie industrielle française est-elle encore tenable, ou doit-elle devenir européenne ?",
    plan: [
      { t: "Une autonomie rare et précieuse", sp: [
        "Une industrie complète : Dassault Aviation, Thales, Naval Group, KNDS France, MBDA, Safran ; une dissuasion entièrement nationale.",
        "Une liberté d'action et une puissance exportatrice : deuxième exportateur mondial d'armes sur la période 2020-2024 selon le SIPRI."
      ] },
      { t: "Une autonomie sous tension", sp: [
        "Des limites : petites séries, stocks faibles, dépendances pour les composants, les matières premières et les munitions, coûts croissants.",
        "Une autonomie qui passe par l'Europe : coopérations choisies, préférence européenne, montée en cadence de l'économie de guerre."
      ] }
    ],
    conclusion: "La France peut encore produire presque toutes ses armes, mais pas en quantité suffisante pour une guerre longue, ni seule pour tous les programmes de demain : son autonomie sera de plus en plus européenne. Ouverture : faut-il réserver la souveraineté nationale à la dissuasion et à quelques capacités clés ?",
    refs: [
      "13 juin 2022 : discours d'Emmanuel Macron sur l'« économie de guerre » à Eurosatory",
      "SIPRI, mars 2025 : la France, deuxième exportateur mondial d'armes sur 2020-2024",
      "Base industrielle et technologique de défense : neuf grands groupes et environ 4 000 PME",
      "8 juin 2026 : Paris et Berlin renoncent à l'avion de combat commun du SCAF ; le char du futur reste commun",
      "Instrument européen SAFE : 150 milliards d'euros de prêts pour l'armement (2025)"
    ],
    pieges: [
      "Confondre autonomie et autarcie : même la dissuasion dépend de chaînes d'approvisionnement.",
      "Oublier les munitions et les stocks, qui décident d'une guerre longue."
    ],
    relances: [
      "Qu'est-ce que l'économie de guerre ?",
      "Faut-il exporter des armes ?",
      "Qu'est-ce que la base industrielle et technologique de défense ?"
    ]
  }
];
