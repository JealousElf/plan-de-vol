/* Plan de vol : les bases de l'armée de l'Air et de l'Espace, sur la carte de l'Atlas.
   Escadrons et appareils selon la synthèse officielle de l'armée de l'Air et de l'Espace (mai 2025), sans l'escadron 4/31 Sologne,
   mis en sommeil le 30 juin 2025 avec le retrait des derniers KC-135. Bases aériennes 101 de Toulouse et 921 de Taverny : décision du chef d'état-major du 12 juin 2025.
   d, la désignation ; z, metro, om (outre-mer) ou etr (à l'étranger) ; p, le pays ou territoire de la carte ; o, le département, le territoire ou le pays ;
   x, longitude et latitude, approchées ; r, ce que la base abrite ; u, ses escadrons et leurs appareils. Vérifié le 2 décembre 2026. */
window.PDV = window.PDV || { packs: [], sujets: [] };
window.PDV.bases = {
  maj: "2026-12-02",
  l: [
    /* ---------- en métropole ---------- */
    { id: "ba101", d: "BA 101", nom: "Toulouse", z: "metro", p: "FR", o: "Haute-Garonne", x: [1.44, 43.6], r: "Siège du Commandement de l'espace ; devenue base aérienne en 2025, elle porte le nom du général Robert Aubinière.", u: [] },
    { id: "ba105", d: "BA 105", nom: "Évreux-Fauville", z: "metro", p: "FR", o: "Eure", x: [1.22, 49.03], u: ["ET 1/62 « Vercors » (CN-235)", "ET 3/62 « Ventoux » (CN-235)", "Escadron binational franco-allemand « Rhin-Rhein » (C-130J)", "EEA 1/54 « Dunkerque »"] },
    { id: "ba106", d: "BA 106", nom: "Bordeaux-Mérignac", z: "metro", p: "FR", o: "Gironde", x: [-0.72, 44.83], r: "Siège du commandement territorial de l'armée de l'Air et de l'Espace.", u: ["ET 43 « Médoc » (TBM 700)"] },
    { id: "ba107", d: "BA 107", nom: "Vélizy-Villacoublay", z: "metro", p: "FR", o: "Yvelines", x: [2.19, 48.77], u: ["ET 60 (A330, Falcon 7X, Falcon 2000, Falcon 900, Super Puma)", "ET 41 « Verdun » (TBM 700)", "EH 3/67 « Parisis » (Fennec)"] },
    { id: "ba113", d: "BA 113", nom: "Saint-Dizier-Robinson", z: "metro", p: "FR", o: "Haute-Marne", x: [4.9, 48.64], r: "La base des Rafale des forces aériennes stratégiques.", u: ["EC 1/4 « Gascogne » (Rafale)", "EC 2/4 « La Fayette » (Rafale)", "ETR 3/4 « Aquitaine » (Rafale)"] },
    { id: "ba115", d: "BA 115", nom: "Orange-Caritat", z: "metro", p: "FR", o: "Vaucluse", x: [4.87, 44.14], u: ["EC 1/5 « Vendée » (Rafale)", "EH 1/65 « Alpilles » (Fennec)", "CIEH 341 « Colonel Alexis Santini », l'école des équipages d'hélicoptères"] },
    { id: "ba116", d: "BA 116", nom: "Luxeuil-Saint-Sauveur", z: "metro", p: "FR", o: "Haute-Saône", x: [6.36, 47.78], u: ["GC 1/2 « Cigognes » (Mirage 2000-5F)"] },
    { id: "ba118", d: "BA 118", nom: "Mont-de-Marsan", z: "metro", p: "FR", o: "Landes", x: [-0.51, 43.91], r: "Siège du centre d'expertise aérienne militaire ; elle abrite aussi un centre de détection et de contrôle.", u: ["ECE 1/30 « Côte d'Argent » (Rafale, Mirage 2000D, Alphajet, TBM 700)", "RC 2/30 « Normandie-Niémen » (Rafale)", "EC 3/30 « Lorraine » (Rafale)"] },
    { id: "ba120", d: "BA 120", nom: "Cazaux", z: "metro", p: "FR", o: "Gironde", x: [-1.13, 44.53], u: ["EC 3/8 « Côte-d'Or » (Alphajet)", "EH 1/67 « Pyrénées » (Caracal)"] },
    { id: "ba123", d: "BA 123", nom: "Orléans-Bricy", z: "metro", p: "FR", o: "Loiret", x: [1.76, 47.99], u: ["ET 1/61 « Touraine » (A400M)", "ET 4/61 « Béarn » (A400M)", "ET 3/61 « Poitou » (A400M, C-130H, Twin Otter)", "CPA 10 et CPA 30, commandos parachutistes de l'air"] },
    { id: "ba125", d: "BA 125", nom: "Istres-Le Tubé", z: "metro", p: "FR", o: "Bouches-du-Rhône", x: [4.92, 43.52], r: "Les ravitailleurs Phénix des forces aériennes stratégiques y sont basés ; les derniers KC-135 ont été retirés du service le 30 juin 2025.", u: ["ERVTS 1/31 « Bretagne » (A330 Phénix)", "ERVTS 2/31 « Esterel » (A330)"] },
    { id: "ba126", d: "BA 126", nom: "Ventiseri-Solenzara", z: "metro", p: "FR", o: "Haute-Corse", x: [9.41, 41.92], u: ["EH 1/44 « Solenzara » (Puma)"] },
    { id: "ba133", d: "BA 133", nom: "Nancy-Ochey", z: "metro", p: "FR", o: "Meurthe-et-Moselle", x: [5.95, 48.58], u: ["EC 1/3 « Navarre » (Mirage 2000D)", "EC 2/3 « Champagne » (Mirage 2000D, Mirage 2000B)", "EC 3/3 « Ardennes » (Mirage 2000D)"] },
    { id: "ba204", d: "BA 204", nom: "Mérignac-Beauséjour", z: "metro", p: "FR", o: "Gironde", x: [-0.66, 44.85], r: "Spécialisée dans la fabrication, l'entretien et la réparation de pièces mécaniques ; elle porte le nom du commandant Caroline Aigle depuis 2024.", u: [] },
    { id: "ba273", d: "BA 273", nom: "Romorantin", z: "metro", p: "FR", o: "Loir-et-Cher", x: [1.69, 47.32], u: ["EIVV « Chambord » (planeurs)"] },
    { id: "ba278", d: "BA 278", nom: "Ambérieu-en-Bugey", z: "metro", p: "FR", o: "Ain", x: [5.33, 45.99], r: "Elle abrite un atelier industriel de l'aéronautique.", u: [] },
    { id: "ba701", d: "BA 701", nom: "Salon-de-Provence", z: "metro", p: "FR", o: "Bouches-du-Rhône", x: [5.11, 43.61], r: "Siège de l'École de l'air et de l'espace.", u: ["Patrouille de France (Alphajet)", "Équipe de voltige (Extra 330)", "CFAMI 5/312 « Capitaine Élisabeth Boselli » (Cirrus SR20 et SR22, Jodel D140)", "EIVV « Sainte-Victoire » (planeurs)"] },
    { id: "ba702", d: "BA 702", nom: "Avord", z: "metro", p: "FR", o: "Cher", x: [2.63, 47.05], u: ["EDCA 36 « Berry » (E-3F)", "EAT 319 « Capitaine Jean Dartigues » (Xingu)"] },
    { id: "ba705", d: "BA 705", nom: "Tours", z: "metro", p: "FR", o: "Indre-et-Loire", x: [0.73, 47.43], r: "Siège de la direction des ressources humaines de l'armée de l'Air et de l'Espace.", u: [] },
    { id: "ba709", d: "BA 709", nom: "Cognac-Châteaubernard", z: "metro", p: "FR", o: "Charente", x: [-0.32, 45.66], u: ["EAC 315 « Christian Martell », l'école de l'aviation de chasse (PC-21, Grob)", "33e escadre : ED 1/33 « Belfort », ED 2/33 « Savoie », ED 3/33 « Moselle » (drones Reaper)"] },
    { id: "ba721", d: "BA 721", nom: "Rochefort", z: "metro", p: "FR", o: "Charente-Maritime", x: [-0.98, 45.89], r: "Siège de l'école de formation des sous-officiers de l'armée de l'Air et de l'Espace.", u: [] },
    { id: "ba722", d: "BA 722", nom: "Saintes", z: "metro", p: "FR", o: "Charente-Maritime", x: [-0.69, 45.7], r: "Siège de l'école d'enseignement technique de l'armée de l'Air et de l'Espace.", u: ["EIVV « Cordouan » (Jodel D140, Super Dimona, planeurs)"] },
    { id: "ba921", d: "BA 921", nom: "Taverny", z: "metro", p: "FR", o: "Val-d'Oise", x: [2.21, 49.03], r: "Siège de l'état-major des forces aériennes stratégiques depuis septembre 2024, quand elle a retrouvé son statut de base aérienne ; leur centre d'opérations y est installé sous terre.", u: [] },
    { id: "ba942", d: "BA 942", nom: "Lyon-Mont Verdun", z: "metro", p: "FR", o: "Rhône", x: [4.79, 45.86], r: "Siège du commandement de la défense aérienne et des opérations aériennes ; elle abrite aussi un centre de détection et de contrôle.", u: [] },
    /* ---------- outre-mer ---------- */
    { id: "ba181", d: "BA 181", nom: "Saint-Denis", z: "om", p: "RE", o: "La Réunion", x: [55.51, -20.89], u: ["ET 50 « Réunion » (CN-235)"] },
    { id: "ba186", d: "BA 186", nom: "Nouméa-La Tontouta", z: "om", p: "NC", o: "Nouvelle-Calédonie", x: [166.21, -22.02], u: ["ET 52 « Tontouta » (Puma, CN-235)"] },
    { id: "ba367", d: "BA 367", nom: "Cayenne-Rochambeau", z: "om", p: "GF", o: "Guyane", x: [-52.36, 4.82], u: ["ET 68 « Antilles-Guyane » (Puma, Fennec, CN-235)"] },
    { id: "da190", d: "DA 190", nom: "Tahiti", z: "om", p: "PF", o: "Polynésie française", x: [-149.61, -17.55], u: ["ET 82 « Maine » (CN-235)"] },
    /* ---------- à l'étranger ---------- */
    { id: "ba104", d: "BA 104", nom: "Al Dhafra", z: "etr", p: "AE", o: "Émirats arabes unis", x: [54.55, 24.25], u: ["EC 1/7 « Provence » (Rafale)"] },
    { id: "ba188", d: "BA 188", nom: "Djibouti", z: "etr", p: "DJ", o: "Djibouti", x: [43.16, 11.55], u: ["EC 3/11 « Corse » (Mirage 2000-5)", "ETOM 88 « Larzac » (Puma, CN-235)"] },
    { id: "bap", d: "BAP", nom: "Jordanie", z: "etr", p: "JO", o: "Jordanie", x: [37.15, 32.16], r: "La seule base aérienne projetée de l'armée de l'Air et de l'Espace en 2025.", u: [] }
  ]
};
