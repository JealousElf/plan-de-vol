# Journal des versions

## 1.35.1, 3 décembre 2026

Le guide d'utilisation refait pour cette version, et deux textes de l'application précisés.

- Guide d'utilisation (`docs/guide-utilisation.pdf`) : 20 pages avec les captures de cette version, sommaire et signets cliquables. Il couvre désormais les questions à écrire et à remettre dans l'ordre, les repères visuels, la révision libre, l'Atlas, ce qui compte ou non dans le suivi, et les données gardées par l'application. Il s'ouvre aussi depuis l'application : Réglages, À propos.
- Premier écran : « Dix minutes par jour » disparaît. Avec 10 nouveautés par jour, la première séance dure environ 11 minutes, mais les révisions s'ajoutent ensuite (vers 25 minutes à partir de la troisième semaine) ; l'accueil annonce toujours la durée de chaque séance.
- Test de positionnement : le réglage annonce le nombre exact de questions, deux par pack (36, ou 38 avec le pack Actualité), au lieu d'« une trentaine ».

## 1.35.0, 3 décembre 2026

L'accueil sans check-list, et du ménage dans le code.

- Accueil : la check-list de maîtrise disparaît. La maîtrise de chaque pack reste dans le carnet, sous « Maîtrise par thème », avec les fiches vues, acquises, en cours et à découvrir.
- Ménage : disparaissent la reprise des séances gardées avant la version 1.16.0 (ancienne place `pdv.seance.v1`), les styles de la check-list, treize exports que plus rien n'utilisait et le drapeau du Sahara occidental, que l'appli n'affiche jamais (`outils/carte.mjs` ne le copie plus).
- Captures du README refaites : l'accueil sans check-list, sans les titres d'actualité, qui vieillissent vite ; le grand oral n'est plus pris pendant son apparition en fondu.

## 1.34.0, 3 décembre 2026

Rangement du code, sans changement visible.

- Trois blocs sortent de `app.js` (1 559 lignes avant la mise à jour, 1 475 après) : l'affichage d'une fiche (`fiche.js` : contenu, repère visuel, liens), les règles du grand oral (`oral.js` : tirage des sujets, questions du jury, consignes du minuteur, corrigé type, note) et celles du blitz et de la frise (`entrainements.js` : points, choix des événements, correction).
- La liste des fichiers gardés hors connexion (`sw.js`) reprend désormais d'elle-même les modules chargés par `index.html` : un nouveau module ne peut plus être oublié.
- Tests sans navigateur pour ces trois modules : ordre des blocs d'une fiche, un seul type de repère visuel, liens Wikipédia et de signalement, tirage des sujets sans répétition et sur deux domaines, questions du jury à tour de rôle, barème du blitz, années toutes différentes dans une frise.

## 1.33.0, 3 décembre 2026

- 42 nouveaux schémas pour 113 fiches qui n'avaient aucun repère visuel : ONU et emploi de la force, deux cours de La Haye, institutions et outils de défense de l'Union, clauses de solidarité, flanc est de l'OTAN, résolutions sur Israël et la Palestine, pouvoirs palestiniens, pouvoir iranien, Chine, Russie, Afrique, renouvellement de la dissuasion, flottes et missions de l'armée de l'Air et de l'Espace, espace militaire, Rafale, Marine, armée de Terre, Europe spatiale, DGA et industrie, fonctions stratégiques, outre-mer, statut des militaires, cyberdéfense et forces spéciales, principes de la dissuasion, traités nucléaires, dissuasions britannique et de l'OTAN, penseurs, sécurité nationale, droit des conflits armés, stratégie, munitions, soutien interarmées, guerre dans l'espace, Galileo et Starlink, cyberattaques russes, IA militaire, Naval Group, MBDA et KNDS. Chaque schéma ne reprend que des faits de ses fiches. Restent sans repère visuel les citations, les portraits et les chiffres clés.
- La fiche sur l'économie de guerre russe passe aux chiffres 2025 du SIPRI (environ 190 milliards de dollars, 7,5 % du PIB).

## 1.32.0, 3 décembre 2026

- Mini-frise sur les fiches datées qui n'avaient ni carte ni schéma (113 fiches : histoire de France, ordre mondial, armée de l'Air et de l'Espace, opérations, programmes, organisation) : l'événement au milieu des deux qui le précèdent et des deux qui le suivent dans son pack. Pas de frise pour les citations ni pour l'actualité de la semaine.

## 1.31.1, 3 décembre 2026

- Vérification des fiches d'actualité rédigées avant décembre (conflits, opérations, programmes, organisation) : la coalition contre Daech a quitté l'Irak le 30 septembre 2026 (fiche Chammal), combats signalés en novembre entre l'Éthiopie et l'Érythrée, traité de paix entre l'Arménie et l'Azerbaïdjan toujours pas signé en octobre 2026, nombre de Rafale commandés daté de janvier 2024, intitulé complet du ministère des Armées et des Anciens combattants.
- Packs « Conflits », « Opérations », « Programmes » et « Organisation » : situation vérifiée le 3 décembre 2026.

## 1.31.0, 3 décembre 2026

- Sept nouvelles fiches sur les budgets militaires, dans le pack « Commandement et budgets » : le coût de la dissuasion, les priorités chiffrées de la loi de programmation militaire, l'entretien des matériels, la masse salariale, puis un nouveau groupe « Les budgets militaires dans le monde » (dépenses mondiales selon le SIPRI, budget chinois, réarmement européen).
- La fiche sur le budget militaire américain passe aux chiffres 2025 du SIPRI, publiés en avril 2026.

## 1.30.0, 3 décembre 2026

- La séance du jour suit exactement le réglage « Nouveautés par jour » : les révisions dues ne réduisent plus le nombre de nouvelles fiches (auparavant jusqu'à trois seulement). Le quiz réunit ces fiches et toutes les révisions du jour : plus aucune révision en attente pour le lendemain. L'accueil détaille le quiz, par exemple « 10 nouvelles, 23 révisions ».
- Nouveau réglage « Révision des fiches vues » : 5, 10, 15, 20 ou 30 questions (10 par défaut).

## 1.29.0, 3 décembre 2026

- Nouvel entraînement sur l'accueil : « Réviser les fiches vues », 10 questions tirées parmi les fiches déjà vues les plus fragiles (étape la plus basse, puis le moins de bonnes réponses), sans rien changer au planning de révision ni au carnet. Les erreurs se revoient librement aussi.
- Le quiz de la séance garde le nombre de questions annoncé : une erreur ne rajoute plus de question. La fiche ratée passe dans « À relire » et revient dès la prochaine séance, comme avant.
- Quiz de l'organigramme recentré sur le chemin du président de la République à l'armée de l'Air et de l'Espace : président, Premier ministre, ministre des Armées, CEMA, CEMAAE et les huit cases placées sous lui. Les mauvaises réponses des questions de rattachement ne sont plus jamais une autorité de la même chaîne.
- Libellé exact sous le CEMAAE : « Au sein de l'armée de l'Air et de l'Espace » (l'état-major, la DRH, le CEAM et l'École ne sont pas des grands commandements).
- Correction : toucher un onglet de l'Atlas n'ouvre plus une bulle « carte », « orga » ou « jeux » (la bulle des graphiques du carnet réagissait à ces boutons). Les trois onglets tiennent sur une ligne de téléphone.
- Correction du bandeau du bas qui pouvait remonter au milieu de l'écran sur iPhone en faisant défiler l'organigramme : plus de défilement animé, la case touchée reste sous le doigt, le bandeau a son propre calque et la page ne rebondit plus.

## 1.28.0, 2 décembre 2026

- Nouveau pack « Espace, cyber, IA et drones », 16 fiches vérifiées : Spoutnik, Astérix et la France troisième puissance spatiale, la guerre des étoiles et le Dôme d'or, les tirs antisatellites, Galileo, Starlink en Ukraine, les cyberattaques contre l'Estonie, Stuxnet, TV5 Monde et NotPetya, les SALA et SALIA, le règlement européen sur l'IA, le sommet de Paris sur l'IA, le Bayraktar TB2, le Shahed et l'opération Toile d'araignée.
- Un schéma des niveaux de risque du règlement européen sur l'IA et cinq cartes : Hammaguir et Kourou, l'Estonie, Natanz, le Haut-Karabakh, les bases russes frappées le 1er juin 2025. Les cases de l'organigramme (ministre, cyberdéfense, Commandement de l'espace) mènent aussi aux nouvelles fiches.

## 1.27.0, 2 décembre 2026

- Nouveau pack « Renseignement et logistique », 13 fiches vérifiées : le premier cercle du renseignement et sa coordination, la DGSE, la DGSI, la DRSD, la loi renseignement de 2015 et la CNCTR, VIGINUM et le réseau Portal Kombat, Enigma et le renseignement français, l'affaire du Rainbow Warrior, l'affaire Skripal, la Voie sacrée, le commissariat des armées, le Service de l'énergie opérationnelle, le service de santé et le module Morphée.
- Un schéma du premier cercle du renseignement (dans cinq fiches) et trois cartes : Auckland, Salisbury, la Voie sacrée. Les cases de l'organigramme (président, Premier ministre, DGSE, DRSD, services de soutien) mènent aussi aux nouvelles fiches.

## 1.26.0, 2 décembre 2026

- Nouveau pack « Armement français », 15 fiches vérifiées : l'Exocet et la guerre des Malouines, le SCALP (Storm Shadow), le missile de croisière naval, le Meteor, l'AASM Hammer livré à l'Ukraine, le planeur hypersonique VMaX, le Mirage 2000 et la dissuasion, le char Leclerc et sa rénovation, le HK416F, les frégates multimissions, les Mistral de la Russie vendus à l'Égypte, MBDA, KNDS, Naval Group et la rupture australienne, le contrôle des exportations d'armement.
- Un schéma du contrôle des exportations (dans deux fiches) et une carte des Malouines. Les cases de l'organigramme mènent aussi aux nouvelles fiches.

## 1.25.0, 2 décembre 2026

- Nouvel onglet « Quiz » dans l'Atlas, à part de la séance du jour : rien n'entre dans le suivi des révisions. Deux quiz de dix questions à quatre choix, tirées des données de l'application.
- Carte du monde : capitales, pays d'une capitale, drapeaux, pays à reconnaître sur la carte, dirigeants, membres des grandes organisations (OTAN, Union européenne, BRICS, OCS, G7, G20, Conseil de sécurité, puissances nucléaires déclarées…) et bases aériennes (numéro, unités, sièges des commandements).
- Organigramme : titulaires, postes, sigles, rattachements et sièges des grands commandements.
- Après chaque réponse, la bonne réponse et un détail à retenir ; à la fin, le score, les questions à revoir et le meilleur score, gardé sur l'appareil. Réponse au clavier avec les touches 1 à 4.

## 1.24.0, 2 décembre 2026

- Carte du monde : un clic sur la France cadre la métropole et montre les 31 implantations de l'armée de l'Air et de l'Espace, 24 en métropole, 4 outre-mer et 3 à l'étranger (Al Dhafra, Djibouti, la base aérienne projetée en Jordanie). Au survol, ou au toucher sur téléphone, chaque base dit son numéro, sa ville, ce qu'elle abrite, ses escadrons et leurs appareils, d'après la synthèse officielle de mai 2025. Nouveau bouton « Bases aériennes », nouvelle région « France », bases listées dans le panneau de la France et de chaque pays ou territoire qui en accueille, recherche par numéro ou par nom.
- Correction : l'état-major des forces aériennes stratégiques siège depuis septembre 2024 sur la base aérienne 921 de Taverny, et non plus à Villacoublay. La fiche, sa question, sa carte de situation, le schéma des grands commandements et l'organigramme sont corrigés.

## 1.23.0, 2 décembre 2026

- Organigramme en pyramide : le président en haut ; toucher une case fait apparaître ses subordonnés sur la rangée du dessous, avec son détail (qui, où, quoi, fiches liées). Des raccourcis mènent directement à l'armée de l'Air et de l'Espace, à l'armée de Terre, à la Marine et au chef d'état-major des armées.
- Chaque case donne le grade et le nom de son titulaire, vérifiés le 2 décembre 2026 : président, Premier ministre, ministre, CEMA, DGA, SGA, DGSE, DRSD, CPCO, COS, COMCYBER, DRM, CEMAT, CEMM, CEMAAE, les grands commandements des trois armées et les trois préfets maritimes. Seul le titulaire actuel du CEAM n'est confirmé par aucune source publique récente : la case le dit.
- Le commandement des opérations spéciales et celui de la cyberdéfense ont chacun leur case, comme la DGSE et la DRSD.
- Corrections : la gendarmerie relève du Gouvernement, par le ministre de l'Intérieur, et non directement du président ; les services interarmées de soutien relèvent du chef d'état-major des armées, le service d'infrastructure de la défense du secrétariat général pour l'administration.

## 1.22.0, 2 décembre 2026

- Nouveau pack « Officier, stratégie et tactique », 14 fiches vérifiées : les niveaux de la guerre, les principes enseignés depuis Foch, le commandement à la française, les principes du droit des conflits armés, le centre de gravité de Clausewitz, l'approche indirecte de Liddell Hart, la définition de la stratégie de Beaufre, Galula et la contre-insurrection, Billy Mitchell, les cinq cercles de Warden, la boucle OODA de Boyd, le rôle social de l'officier selon Lyautey, Vers l'armée de métier de De Gaulle, Ardant du Picq.
- Trois nouveaux schémas : les niveaux de la guerre, la boucle OODA, les cinq cercles de Warden.

## 1.21.0, 2 décembre 2026

- Nouveau pack « Commandement et budgets », 12 fiches vérifiées : le commandement territorial de l'armée de l'Air et de l'Espace, les brigades aériennes, le commandement des forces aériennes stratégiques, le commandement de la force et des opérations terrestres, les forces sous-marines, les préfets maritimes, le SGDSN, la DGRIS, les zones de défense et de sécurité, le budget des armées en 2026, le projet de budget pour 2027 et les quatre programmes de la mission Défense.
- Deux nouveaux schémas : les grands commandements de l'armée de l'Air et de l'Espace (dans cinq fiches) et le budget des armées (dans cinq fiches, dont les deux sur la loi de programmation militaire). Trois cartes de France situent les bases des forces aériennes stratégiques, les sièges des commandements terrestres et les trois préfectures maritimes.
- Organigramme : les cases mènent aussi aux nouvelles fiches, et celle du commandement de la force et des opérations terrestres est corrigée (le Corps européen et le décompte des commandements, non vérifiés, sont retirés ; le lien avec le commandement Terre pour l'Europe est ajouté).

## 1.20.0, 2 décembre 2026

- Nouvel onglet « Atlas », entre Fiches et Grand oral, qui réunit la carte du monde (retirée de l'accueil, qui retrouve sa disposition d'avant) et un organigramme des armées.
- Organigramme interactif, de l'Élysée aux grands commandements : président, Conseil de défense, Premier ministre, ministre, chef d'état-major des armées, centre des opérations, opérations spéciales et cyberdéfense, renseignement, DGA, SGA, armée de Terre, Marine nationale, et l'armée de l'Air et de l'Espace en détail (état-major et brigades, CDAOA, CFAS, Commandement de l'espace, commandement territorial, ressources humaines, CEAM, École de l'air et de l'espace). Chaque case s'ouvre pour dire qui la dirige, où elle siège, ce qu'elle fait, et mène aux fiches.
- Carte du monde : une rubrique « Avec la France » dans le panneau de chaque pays concerné (traités de défense, alliance dans l'OTAN ou l'Union européenne, accords de défense, forces françaises présentes, clients du Rafale, faits marquants tirés des fiches), et deux calques : forces françaises présentes, clients du Rafale.
- Correction : le commandement des forces aériennes a été remplacé en septembre 2023 par le commandement territorial de l'armée de l'Air et de l'Espace ; la fiche « Les grands commandements » est mise à jour.
- Correction : dans les 107 fiches ajoutées depuis la 1.11.0, « Pour aller plus loin : Wikipédia » ouvrait une page de recherche ; le lien mène désormais directement à l'article vérifié.

## 1.19.0, 2 décembre 2026

- Schémas dans quinze fiches : la chaîne de commandement, avec la chaîne opérationnelle (employer les forces) et la chaîne organique (les préparer), dans les sept fiches sur le président, le Gouvernement, le Conseil de défense, le ministre, le chef d'état-major des armées, les chefs d'état-major d'armée et le centre des opérations ; les deux composantes de la dissuasion ; la composition du Conseil de sécurité ; l'organisation de l'OTAN. Chaque schéma reprend les faits de ses fiches.

## 1.18.0, 2 décembre 2026

- Cartes de situation dans 159 fiches, là où la géographie aide à retenir : les 63 conflits depuis 1976, 29 opérations, 27 dates clés de l'ordre mondial, 12 repères d'histoire de France, et des fiches d'Afrique, du Proche-Orient, des grandes puissances, de la dissuasion et de l'armée de l'Air et de l'Espace. Les pays au cœur de la fiche sont en orange, les autres acteurs en bleu, et seuls sont nommés les lieux que la fiche cite ou les capitales des pays montrés. Les fiches sans intérêt géographique n'en ont pas.
- La carte apparaît pendant la lecture des nouvelles fiches, dans la correction et dans la liste des fiches, où elle ne se dessine qu'à l'ouverture.

## 1.17.0, 2 décembre 2026

- Nouvelle carte du monde sur l'accueil. Au survol de la souris (au toucher sur téléphone), chaque pays montre son drapeau, sa capitale, ses dirigeants vérifiés le 2 décembre 2026, ses organisations, deux repères à retenir pour une soixantaine de pays clés, les titres d'actualité qui le citent et les fiches qui en parlent, qu'un geste ouvre. Les 197 États et 44 territoires sont couverts.
- Zoom sur l'Europe, le Moyen-Orient, l'Afrique, l'Asie, les deux Amériques ou l'Océanie, recherche d'un pays par son nom, et calques qui colorient les membres de l'OTAN, de l'Union européenne, des BRICS, de l'OCS, du G20, de l'Alliance des États du Sahel ou les puissances nucléaires.
- Les frontières suivent les positions de la France et de l'ONU : la Crimée est ukrainienne, le Sahara occidental est tracé à part, Chypre et la Somalie sont entières ; la Guyane, la Martinique, la Guadeloupe, La Réunion et Mayotte sont nommées.
- Le robot des actualités publie aussi le fil des autres titres des trois derniers jours, où la carte cherche ceux qui citent chaque pays.
- Les drapeaux se gardent une fois vus, pour rester visibles hors connexion sans alourdir les mises à jour.

## 1.16.0, 2 décembre 2026

- Carnet : « Maîtrise par thème » affiche la même maîtrise que la check-list de l'accueil, le nombre de fiches vues et, sous chaque barre, les fiches acquises, en cours, à découvrir et le taux de bonnes réponses. Une note rappelle qu'une fiche est acquise après quatre bonnes réponses espacées.
- Une séance commencée sur un appareil se reprend sur un autre relié par le même code : la séance en cours voyage avec la progression synchronisée, et un abandon part sans attendre.
- Correction : le pack « ONU, Union européenne et OTAN » compte 25 fiches, et non 26 ; un test vérifie désormais le nombre annoncé sous chaque pack.

## 1.15.0, 2 décembre 2026

- Nouveau pack « Dissuasion nucléaire » dans le thème Armées françaises : 18 fiches sur Lucien Poirier et la dissuasion du faible au fort, Charles Ailleret et la défense tous azimuts, la capacité de seconde frappe, le non-emploi en premier, les grands discours présidentiels de 2006 à 2026, Canopus, Le Redoutable, l'abandon de la composante terrestre en 1996, la Direction des applications militaires du CEA, l'exercice Poker, les arsenaux mondiaux selon le SIPRI 2026, Israël, la dissuasion britannique, le partage nucléaire de l'OTAN, l'Orechnik et la doctrine russe, les traités TICE et TIAN, et l'AIEA.

## 1.14.0, 2 décembre 2026

- Nouveau pack « Afrique : acteurs et enjeux » dans le thème Géopolitique : 19 fiches sur la démographie, l'intangibilité des frontières, l'Union africaine, l'Alliance des États du Sahel, le JNIM et l'offensive d'avril 2026 au Mali, les dirigeants du Mali, du Burkina Faso et du Niger, le passage de Wagner à l'Africa Corps, les soutiens étrangers dans la guerre du Soudan, les minerais de la RDC, Khalifa Haftar et la Libye, le barrage de la Renaissance, le discours de Ouagadougou, le franc CFA, le sommet Africa Forward de Nairobi, Djibouti, la Chine et la Russie en Afrique.

## 1.13.0, 2 décembre 2026

- Nouveau pack « Grandes puissances et forums » dans le thème Géopolitique : 23 fiches sur les États-Unis (élections de mi-mandat de 2026, budget militaire, Dôme d'or, département de la Guerre, doctrine Monroe), la Chine (Xi Jinping, Taïwan, marine, arsenal nucléaire, mer de Chine), la Russie (ministre de la Défense, soldats nord-coréens, économie de guerre), l'Inde, le Quad, le Japon, la Turquie, le Brésil, le Royaume-Uni, l'Allemagne, le G7 et l'Organisation de coopération de Shanghai.

## 1.12.0, 2 décembre 2026

- Nouveau pack « ONU, Union européenne et OTAN » dans le thème Géopolitique : 25 fiches sur le Conseil de sécurité et le veto, le secrétaire général et sa succession, le chapitre VII, la responsabilité de protéger, les cours de La Haye, les dirigeants de l'Union, la Boussole stratégique, les instruments de financement de la défense, l'élargissement, le traité de Lisbonne, l'OTAN (secrétaire général, commandements, Concept stratégique, article 4, flanc est, sommet d'Ankara).

## 1.11.0, 2 décembre 2026

Premier lot de fiches sur les nouveaux thèmes de l'oral.

- Nouveau thème « Géopolitique » et pack « Proche et Moyen-Orient : acteurs et enjeux » : 22 fiches sur Israël et la Palestine (résolutions 181, 242 et 2803, Hamas, Autorité palestinienne, colonies, Jérusalem, législatives de 2026), le Liban, la Syrie et le Golan, l'Iran (nouveau guide suprême, Gardiens de la révolution, retour des sanctions de l'ONU), le Golfe et la mer Rouge.
- Chaque fiche a sa question, ses réponses et son paragraphe « En savoir plus », vérifiés sur des sources récentes.

## 1.10.0, 2 décembre 2026

Le grand oral suit la méthode du cours.

- Exposé en cinq temps : le minuteur guide l'amorce, l'introduction (définitions, problématique, annonce du plan), les deux parties du développement et la conclusion.
- Les 20 corrigés sont refaits au même format : amorce, introduction, deux parties de deux sous-parties, conclusion avec ouverture. Dix nouveaux sujets : Proche-Orient, chaîne de commandement, argent et puissance militaire, renseignement, drones, cyberespace, rôle de l'officier, rivalité sino-américaine, Russie, autonomie de l'armement.
- Le jury compte un professeur et une autorité militaire ; la méthode et la grille d'évaluation reprennent les attentes du cours.
- `docs/synchronisation.md` explique comment compter les codes de synchronisation dans la console Firebase.

## 1.9.1, 20 novembre 2026

Suite du rangement, sans changement visible.

- La fabrication des questions sort de `app.js` : `questions.js` dit quelles formes de question une fiche permet, choisit celle qu'on pose et prépare les propositions. Elle est désormais testée sans navigateur (années proposées, mauvaises réponses du même pack, conflit en cours, formats à écrire, correction).
- `app.js` perd une fonction devenue inutile, et le point d'accès réservé aux tests ne garde que ce que les tests utilisent.
- Un test du chiffrement échouait par hasard environ une fois sur deux cents (le texte chiffré contenait parfois « 1789 ») : il vérifie maintenant des caractères qui ne peuvent pas apparaître dans un texte chiffré.

## 1.9.0, 20 novembre 2026

Rangement du code, sans changement visible dans les séances.

- Chaque fiche porte désormais son paragraphe « En savoir plus » : le fichier à part `data/contexte.js` disparaît, la page a un fichier de moins à charger.
- La synchronisation par jeton GitHub est supprimée : le code de synchronisation reste la seule méthode, et l'écran Réglages s'en trouve simplifié. Sur un appareil encore réglé avec un jeton, celui-ci est effacé et la progression reste sur l'appareil ; un code la relie de nouveau. Le fichier privé créé sur GitHub par l'ancienne méthode peut être supprimé.
- Trois blocs sortent de `app.js` : le calcul des séances (`seance.js`, désormais testé sans navigateur), la synchronisation (`synchronisation.js`) et les actualités de l'accueil (`actualites.js`).
- Tests : calcul des séances et étapes de la répétition espacée, cartes d'actualités, reprise de la synchronisation après une coupure de réseau.

## 1.8.0, 18 novembre 2026

- Flèche retour dans les séances. Pendant la lecture, elle ramène à la fiche précédente, à côté de « Suivant », et aussi depuis l'écran « Place au quiz ». Pendant le quiz, elle réaffiche les questions déjà corrigées avec leur fiche, sans pouvoir changer la réponse ; « Retour à la question » reprend là où tu en étais.
- Les questions ne sont plus seulement à choix multiple. Une fois sur deux en moyenne, quand la fiche s'y prête, l'appli propose une citation à trous (retrouver le mot manquant), un nom à écrire (l'auteur d'une citation, un aviateur, un chef, un lieu, un programme), une année à écrire ou quatre événements à remettre dans l'ordre.
- Les réponses écrites sont corrigées avec indulgence : accents, majuscules, grade et petites fautes de frappe ne comptent pas, le nom de famille suffit, et une année à un an près vaut « Presque ». Si la correction se trompe, « J'avais bon » rétablit la note.
- Le blitz chronométré et le diagnostic restent en choix multiple.
- Tests : les parcours ne dépendent plus du pack d'actualité de la semaine.

## 1.7.0, 14 novembre 2026

- La séance du jour se fait en deux temps. D'abord la lecture : les nouvelles fiches défilent une par écran, sans question. Ensuite le quiz, proposé tout de suite ou plus tard dans la journée : il mélange les questions sur les fiches lues et les révisions.
- Le quiz du jour compte 20 questions au plus, les révisions les plus urgentes d'abord. Quand elles s'accumulent, l'appli donne moins de nouvelles fiches, sans descendre sous le rythme nécessaire pour avoir tout vu trois semaines avant l'oral. Après le quiz, « Réviser encore » propose les révisions restantes.
- Une erreur n'est plus reposée qu'une fois dans la même séance.

## 1.6.0, 14 novembre 2026

- « En savoir plus » : les 33 dernières fiches de l'ordre mondial ont leur paragraphe. Les 376 fiches des 8 packs ont désormais toutes un paragraphe de contexte.

## 1.5.3, 14 novembre 2026

- « En savoir plus » : 46 paragraphes de plus. Tous les packs ont désormais un paragraphe pour chaque fiche, sauf les dates clés de l'ordre mondial (36 sur 69) ; 343 fiches sur 376 sont couvertes.

## 1.5.2, 14 novembre 2026

- « En savoir plus » : 72 paragraphes de plus (fiches 25 à 36 de chaque pack). Les packs Armée de l'Air et de l'Espace, Opérations et Programmes sont entièrement couverts ; 297 fiches sur 376 ont leur paragraphe.
- Actualités : les sujets utiles pour l'oral (géopolitique, défense, institutions) passent devant les faits divers.

## 1.5.1, 14 novembre 2026

- « En savoir plus » : 84 paragraphes de plus, pour les fiches 13 à 24 de chaque pack (225 fiches en ont un désormais).
- Actualités : une histoire n'est plus confondue avec une autre qui partage seulement un ou deux mots du titre.

## 1.5.0, 14 novembre 2026

- Actualités : au lieu de 48 titres, les cinq histoires les plus importantes des trois derniers jours, chacune avec une petite image du média. Le robot retient celles que plusieurs médias racontent ou que Le Monde et franceinfo mettent à la une, deux au plus par thème, dont au moins une de défense ; la carte indique combien de médias en parlent.

## 1.4.0, 14 novembre 2026

- Après une bonne réponse, l'application attend désormais que tu touches « Continuer ». L'enchaînement automatique reste possible dans Réglages, après 3, 5 ou 8 secondes, et ouvrir une fiche le suspend.
- La séance du jour est gardée jusqu'au soir : si tu la quittes, l'accueil propose de la reprendre à la question où tu t'étais arrêté, même après avoir fermé l'application.
- Nouveau bloc « Actualités » sur l'accueil : les gros titres défense, international, aéronautique et spatial, politique française, à faire défiler et à filtrer par thème. Chaque titre ouvre l'article sur le site du média. Les titres sont mis à jour plusieurs fois par jour par un robot du dépôt (`outils/actualites.mjs`).
- Bouton « En savoir plus » sur les fiches : un paragraphe de contexte pour mieux comprendre le sujet, et un lien vers Wikipédia. Les douze premières fiches de chaque pack ont leur paragraphe ; les autres suivront dans l'ordre où l'application les présente.
- Nouveau pack « Citations célèbres » (thème Culture générale) : 57 citations, en priorité de chefs militaires français, mais aussi d'aviateurs, de grandes figures françaises et de stratèges étrangers. Pour chacune : l'auteur à retrouver, le contexte et l'usage à l'oral.

## 1.3.0, 13 novembre 2026

- La synchronisation par code est en service sur le site : Réglages, « Créer un code de synchronisation ».
- Bouton « Réglages » explicite dans l'en-tête ; l'état de synchronisation reste affiché sous le nom de l'application.
- Réglages affiche la version installée et propose « Rechercher une mise à jour » ; après une mise à jour, l'accueil annonce la nouvelle version.
- Si la synchronisation par code s'interrompt, Réglages en donne la raison en clair.

## 1.2.0, 13 novembre 2026

- Synchronisation par code : un code de seize caractères, créé sur un appareil et tapé une fois sur l'autre, remplace le jeton GitHub. Ni compte ni mot de passe.
- La progression est chiffrée sur l'appareil (AES-GCM, clé dérivée du code) avant d'être envoyée : le service en ligne ne garde qu'un texte illisible.
- Le jeton GitHub reste disponible comme autre méthode.
- Les réponses partent en ligne dès la fin d'une séance et quand l'application passe à l'arrière-plan, sans attendre.
- Guide de mise en place du service de synchronisation : `docs/synchronisation.md`.

## 1.1.0, 13 novembre 2026

- Carnet de vol refait : prévision jusqu'au jour de l'oral (courbe des repères vus, réelle puis prolongée), rythme conseillé en un geste en cas de retard, calendrier de régularité sur quinze semaines, révisions à venir, maîtrise par thème, repères qui résistent avec séance de rattrapage, notes et critères des oraux blancs.
- Chaque graphique se lit au survol, au toucher et au clavier, et ses chiffres sont aussi donnés en tableau.
- Première ouverture guidée : date de l'oral et rythme se règlent depuis l'accueil.
- Écran large : accueil et carnet sur deux colonnes, onglets dans l'en-tête.
- Apparence claire, sombre ou automatique, au choix sur chaque appareil.
- Temps de travail compté par jour ; l'historique des journées est gardé plus d'un an.
- Calculs du carnet et graphiques rangés dans deux modules (`suivi.js`, `graph.js`), avec leurs tests.

## 1.0.0, 13 novembre 2026

Première version publique.

- 319 fiches en 7 packs, 20 sujets de grand oral avec corrigé, pack d'actualité hebdomadaire.
- Séances par répétition espacée, blitz, frise chronologique, grand oral blanc à deux sujets au choix.
- Séances repensées pour le téléphone : réponses en bas de l'écran, fiche en feuille basse, enchaînement automatique après une bonne réponse (réglable).
- Application installable, utilisable hors connexion, synchronisation facultative par un gist privé.
- Signalement d'une erreur en un geste, vers les issues du dépôt.
- Tests des fiches et des parcours, outils de développement, documentation.
