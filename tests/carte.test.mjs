// La carte du monde de l'accueil : fond, données des pays, rapprochements avec l'actualité et les fiches (sans navigateur).
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync, readdirSync } from 'node:fs';

const racine = new URL('../', import.meta.url);
const lire = (f) => readFileSync(new URL(f, racine), 'utf8');
const ctx = vm.createContext({});
ctx.window = ctx; ctx.globalThis = ctx;
for (const f of readdirSync(new URL('data/', racine)).filter((f) => f.endsWith('.js') && f !== 'sujets.js').sort()) vm.runInContext(lire('data/' + f), ctx);
for (const f of ['carte/monde.js', 'carte/pays.js', 'carte/situations.js', 'carte/bases.js', 'actualites.js', 'cartes.js', 'schemas.js', 'organigramme.js']) vm.runInContext(lire(f), ctx);
const { monde: M, pays: P, cartes: C, situations: S } = ctx.PDV;
const nu = (x) => JSON.parse(JSON.stringify(x));   // les tableaux nés dans le contexte vm n'ont pas le même prototype
const codesCarte = [...new Set([...Object.keys(M.d), ...Object.keys(M.pts)])];
const etats = Object.keys(P.etats), territoires = Object.keys(P.territoires);

test('chaque forme de la carte a sa fiche pays, et chaque fiche pays sa forme', () => {
  assert.deepEqual(codesCarte.filter((c) => !P.etats[c] && !P.territoires[c]), []);
  assert.deepEqual([...etats, ...territoires].filter((c) => !codesCarte.includes(c)), []);
  assert.deepEqual(etats.filter((c) => P.territoires[c]), []);
  // les 193 membres de l'ONU, la Palestine et le Vatican (observateurs), le Kosovo et Taïwan
  assert.equal(etats.length, 197);
  for (const c of ['PS', 'VA', 'XK', 'TW', 'SS', 'TV', 'NR']) assert.ok(P.etats[c], c);
  assert.ok(codesCarte.every((c) => M.c[c] && M.c[c].length === 2), 'un centre géographique pour chaque code');
});

test('frontières : la Crimée est ukrainienne, le Sahara occidental tracé à part, l\'outre-mer français nommé', () => {
  const dedans = (d, [x, y]) => {   // point dans un tracé « M…L…Z », règle pair-impair
    let c = false;
    for (const anneau of d.split(/(?=M)/)) {
      const p = anneau.replace(/Z$/, '').slice(1).split('L').map((s) => s.split(',').map(Number));
      for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c;
    }
    return c;
  };
  const ou = (lon, lat) => Object.keys(M.d).filter((k) => dedans(M.d[k], C.projeter(lon, lat)));
  assert.deepEqual(ou(34.1, 44.95), ['UA'], 'Simferopol');
  assert.deepEqual(ou(-13.2, 27.15), ['EH'], 'Laâyoune');
  assert.deepEqual(ou(-6.84, 34.02), ['MA'], 'Rabat');
  assert.deepEqual(ou(-53, 4), ['GF'], 'Guyane');
  assert.deepEqual(ou(2.35, 48.86), ['FR'], 'Paris');
  assert.ok(M.pts.YT && M.pts.RE && M.pts.GP && M.pts.MQ, 'les petits départements d\'outre-mer ont un point');
});

test('la projection refaite dans cartes.js retrouve les points de contrôle du générateur', () => {
  for (const [lon, lat, x, y] of M.essais) {
    const [a, b] = C.projeter(lon, lat);
    assert.ok(Math.abs(a - x) < 0.1 && Math.abs(b - y) < 0.1, `${lon}, ${lat}`);
  }
});

test('organisations : le bon nombre de membres, des États connus', () => {
  const n = { p5: 5, nuc: 8, ue: 27, otan: 32, g7: 7, g20: 19, brics: 10, ocs: 10, asean: 11, ccg: 6, aes: 3 };
  assert.deepEqual(Object.keys(P.org).sort(), Object.keys(n).sort());
  for (const [k, v] of Object.entries(n)) {
    const m = C.membres(k);
    assert.equal(m.length, v, k);
    assert.equal(new Set(m).size, v, k + ' sans doublon');
    assert.ok(m.every((c) => P.etats[c]), k);
  }
  assert.ok(C.membres('p5').every((c) => C.membres('nuc').includes(c)));
  assert.ok(C.membres('g7').every((c) => C.membres('g20').includes(c)));
  assert.ok(!C.membres('nuc').includes('IL'), 'Israël n\'a jamais déclaré son arsenal');
  assert.deepEqual(nu(C.organisations('FR').map((o) => o[0])), ['p5', 'nuc', 'ue', 'otan', 'g7', 'g20']);
});

test('textes : dirigeants bien formés, typographie de l\'application, « à retenir » courts et datés de fiches', () => {
  const tous = [];
  for (const c of etats) {
    const [nom, capitale, chefs, k] = P.etats[c];
    assert.ok(nom && capitale && chefs && k, c);
    for (const [titre, qui] of C.chefs(c)) { assert.ok(titre && qui && !/\|/.test(qui), c + ' : ' + titre); tous.push(titre, qui); }
    tous.push(nom, capitale);
  }
  for (const c of territoires) { const [nom, statut, parent] = P.territoires[c]; assert.ok(nom && statut, c); assert.ok(parent === '' || P.etats[parent], c); tous.push(nom, statut); }
  for (const [c, l] of Object.entries(P.retenir)) {
    assert.ok(P.etats[c] || P.territoires[c], c);
    assert.ok(l.length >= 1 && l.length <= 2, c);
    for (const t of l) { assert.ok(t.length <= 200 && /\.$/.test(t), c + ' : ' + t); tous.push(t); }
  }
  for (const t of tous) {
    assert.doesNotMatch(t, /—|\s{2}|^\s|\s$/, t);
    assert.doesNotMatch(t, /[’"]/, t);
  }
  assert.equal(P.maj, '2026-12-02');
  assert.deepEqual(nu(C.chefs('FR')), [['Président de la République', 'Emmanuel Macron'], ['Premier ministre', 'Sébastien Lecornu']]);
});

test('mots-clés : chaque pays reconnaît son nom, sans prendre celui d\'un autre', () => {
  const ambigus = ['CG', 'DM', 'GD', 'JE', 'MC', 'MU'];   // Congo, Dominique, Grenade, Jersey, Monaco, Maurice : un nom seul ne suffit pas
  const noms = C.liste();
  for (const [c, nom] of noms) if (!ambigus.includes(c)) assert.ok(C.cite(c, nom), c + ' : ' + nom);
  for (const [a] of noms) {
    for (const [b, nom] of noms) {
      if (a === b || !C.cite(a, nom)) continue;
      const t = P.territoires[b];
      assert.ok(t && t[2] === a, `${a} reconnaît à tort « ${nom} »`);
    }
  }
});

test('mots-clés : les pièges des noms de pays', () => {
  const cas = [
    ['NE', 'Au Niger, la junte', true], ['NE', 'Le Nigeria vote', false], ['NE', 'Crue du fleuve Niger', false],
    ['GN', 'La Guinée vote', true], ['GN', 'Guinée-Bissau : coup', false], ['GN', 'Piraterie dans le golfe de Guinée', false], ['GN', 'Papouasie-Nouvelle-Guinée', false],
    ['SD', 'Au Soudan, El-Fasher', true], ['SD', 'Soudan du Sud : combats', false],
    ['IR', 'L’Iran menace', true], ['IR', 'Irak : élections', false],
    ['IN', 'Le gouvernement indien', true], ['IN', 'Une indemnité', false], ['IN', 'L\'océan Indien', false],
    ['US', 'Le président américain', true], ['US', 'Le continent latino-américain', false], ['US', 'Les États-Unis d\'Europe de Victor Hugo', false],
    ['ML', 'Bamako sous blocus', true], ['ML', 'La Somalie', false], ['OM', 'Un roman', false], ['CN', 'L\'Indochine française', false],
    ['WS', 'Les Samoa votent', true], ['WS', 'Les Samoa américaines', false], ['GE', 'La Géorgie du Sud', false],
    ['FR', 'Macron à Berlin', true], ['FR', 'Selon France Télévisions', false], ['LU', 'Au palais du Luxembourg', false],
    ['RU', 'Le Kremlin dément', true], ['RU', 'L\'opposition biélorusse', false], ['UA', 'Frappes sur Kiev', true],
  ];
  for (const [c, t, v] of cas) assert.equal(C.cite(c, t), v, `${c} : « ${t} »`);
});

test('régions : cadres aux proportions de la carte, et chaque pays montré dans la sienne', () => {
  for (const r of C.REGIONS) {
    const [x, y, w, h] = C.cadre(r.id);
    assert.ok(x >= 0 && y >= 0 && x + w <= M.l + 0.1 && y + h <= M.h + 0.1, r.id);
    assert.ok(Math.abs(w / h - M.l / M.h) < 0.01, r.id + ' : proportions');
  }
  const attendu = { FR: 'europe', UA: 'europe', TN: 'afrique', ML: 'afrique', EG: 'afrique', RE: 'afrique', IR: 'orient', IL: 'orient', JP: 'asie',
    IN: 'asie', ID: 'asie', US: 'amnord', GL: 'amnord', MX: 'amnord', BR: 'amsud', VE: 'amsud', AU: 'oceanie', NC: 'oceanie', RU: 'monde' };
  for (const [c, r] of Object.entries(attendu)) assert.equal(C.regionDe(c), r, c);
});

test('bases aériennes : 31 implantations complètes, sur la carte, dans les panneaux et la recherche', () => {
  const B = ctx.PDV.bases, l = B.l;
  assert.equal(B.maj, '2026-12-02');
  assert.equal(new Set(l.map((b) => b.id)).size, 31);
  assert.deepEqual(['metro', 'om', 'etr'].map((z) => l.filter((b) => b.z === z).length), [24, 4, 3]);
  for (const b of l) {
    assert.match(b.d, /^(BA|DA) \d{3}$|^BAP$/, b.id);
    assert.ok(C.info(b.p) && b.o, b.id);
    assert.equal(b.z === 'metro', b.p === 'FR', b.id);
    if (b.z === 'metro') assert.ok(b.x[0] > -5 && b.x[0] < 9.6 && b.x[1] > 41.3 && b.x[1] < 51.1, b.id + ' : en métropole');
    assert.ok(b.r || b.u.length, b.id + ' : la fiche dit quelque chose');
    for (const t of [b.nom, b.o, b.r, ...b.u].filter(Boolean)) assert.doesNotMatch(t, /—|\s{2}|^\s|\s$|[’"]/, b.id + ' : ' + t);
  }
  assert.ok(!l.some((b) => b.u.some((u) => /Sologne|C-135/.test(u))), 'les KC-135 et l\'escadron Sologne ont quitté le service le 30 juin 2025');
  assert.ok(!l.some((b) => /168|928/.test(b.d)), 'ni Abidjan, rendue à la Côte d\'Ivoire, ni Brest-Loperhet');
  assert.match(C.base('ba921').r, /état-major des forces aériennes stratégiques depuis septembre 2024/);
  assert.deepEqual(nu(C.appareils(C.base('ba701'))), ['Alphajet', 'Extra 330', 'Cirrus SR20 et SR22', 'Jodel D140', 'planeurs']);
  assert.equal(C.etiquette(C.base('ba113')), 'BA 113 Saint-Dizier-Robinson : Rafale');
  assert.equal(C.etiquette(C.base('ba701')), 'BA 701 Salon-de-Provence : Alphajet, Extra 330, Cirrus SR20 et SR22, etc.');
  const vb = C.cadre('france'), g = C.calqueBases(vb, 'ba113');
  assert.equal((g.match(/class="base /g) || []).length, 31);
  assert.equal((g.match(/class="cible-base"/g) || []).length, 31);
  assert.match(g, /class="base metro choisie" data-base="ba113"/);
  assert.equal(C.regionDe('FR'), 'europe', 'la région France ne sert qu\'aux bases');
  assert.doesNotMatch(C.svg({ region: 'monde', calque: '' }), /data-base/);
  assert.match(C.svg({ region: 'france', calque: '', bases: true }), /data-base="ba188"/);
  const fr = C.panneau('FR');
  assert.equal((fr.match(/data-carte-base="/g) || []).length, 31);
  assert.ok(fr.indexOf('En métropole') < fr.indexOf('Outre-mer') && fr.indexOf('Outre-mer') < fr.indexOf('À l\'étranger'));
  assert.match(C.panneau('DJ'), /<h4>Base aérienne française<\/h4>.*data-carte-base="ba188"/);
  assert.doesNotMatch(C.panneau('DE'), /data-carte-base/);
  const c = C.carteBase('ba188');
  assert.match(c, /<h3>BA 188 Djibouti<\/h3>/);
  assert.match(c, /data-carte-pays="DJ"/);
  assert.match(c, /EC 3\/11 « Corse » \(Mirage 2000-5\)/);
  assert.match(C.carteBase('bap'), /<h3>Base aérienne projetée<\/h3>/);
  assert.equal(C.chercherBase('BA 113 Saint-Dizier-Robinson'), 'ba113');
  assert.equal(C.chercherBase('ba 701'), 'ba701');
  assert.equal(C.chercherBase('avord'), 'ba702');
  assert.equal(C.chercherBase('BAP'), null, 'BAP seul est ambigu : on tape Jordanie, qui mène au pays');
});

test('dessin : toutes les formes, les membres de l\'organisation choisie, le pays choisi', () => {
  const s = C.svg({ region: 'monde', calque: 'otan', choix: 'ML' });
  const codes = new Set([...s.matchAll(/data-p="([A-Z]{2})"/g)].map((m) => m[1]));
  assert.equal(codes.size, codesCarte.length);
  const membres = new Set([...s.matchAll(/class="(?:ile )?pays membre[^"]*" data-p="([A-Z]{2})"/g)].map((m) => m[1]));
  assert.deepEqual([...membres].sort(), nu(C.membres('otan')).sort());
  assert.match(s, /class="pays choisi" data-p="ML"/);
  assert.match(C.svg({ region: 'monde', calque: 'nuc', choix: null }), /class="pays doute" data-p="IL"/);
  assert.match(C.svg({ region: 'europe', calque: '', choix: null }), new RegExp('viewBox="' + C.cadre('europe').join(' ') + '"'));
  assert.match(C.legende('otan'), /les 32 membres de l'OTAN/);
  assert.match(C.legende('nuc'), /8 puissances nucléaires déclarées ; Israël/);
});

test('panneau : drapeau, capitale, dirigeants, organisations, à retenir, actualité et fiches liées', () => {
  const news = { articles: [{ t: 'Mali : la junte prolonge la transition', u: 'https://a.fr/1', s: 'Média A', d: '2026-12-01T08:00:00Z' }],
    fil: [{ t: 'Au Mali, le blocus de Bamako se resserre', u: 'https://b.fr/2', s: 'Média B', d: '2026-12-02T08:00:00Z' }, { t: 'Le Nigeria vote', u: 'https://c.fr/3', s: 'Média C', d: '2026-12-02T09:00:00Z' }] };
  assert.deepEqual(nu(C.actusDe('ML', news).map((a) => a.u)), ['https://b.fr/2', 'https://a.fr/1'], 'les plus récentes d\'abord, sans le Nigeria');
  const h = C.panneau('ML', { news });
  assert.match(h, /<img class="drapeau" src="carte\/drapeaux\/ml\.svg"/);
  assert.match(h, /Capitale : Bamako/);
  assert.match(h, /Assimi Goïta/);
  assert.match(h, /Alliance des États du Sahel/);
  assert.match(h, /À retenir/);
  assert.match(h, /href="https:\/\/b\.fr\/2"/);
  assert.match(h, /data-a="fiche-voir" data-id="af-goita"/);
  const f = C.fichesDe('ML');
  assert.ok(f.length <= 6 && f.every((x) => x.id && x.t && x.pack));
  assert.deepEqual(nu(C.fichesDe('FR')), [], 'la France est partout : pas de fiches liées');
  assert.doesNotMatch(C.panneau('EH'), /<img/, 'pas de drapeau pour le Sahara occidental');
  assert.match(C.panneau('GF'), /data-carte-pays="FR"/);
  assert.match(C.panneau('TW'), /Statut disputé/);
  assert.match(C.panneau(null), /Dirigeants vérifiés le 2 décembre 2026/);
  assert.equal(C.chercher('cote d ivoire'), 'CI');
  assert.equal(C.chercher('ÉTATS-UNIS'), 'US');
  assert.equal(C.chercher('Atlantide'), null);
});

test('drapeaux : un par forme de la carte, en SVG, sauf le Sahara occidental, que la France ne rattache à aucun État', () => {
  const dossier = new URL('carte/drapeaux/', racine);
  const fichiers = new Set(readdirSync(dossier));
  assert.ok(fichiers.has('LICENCE'));
  for (const c of codesCarte.filter((c) => c !== 'EH')) assert.ok(fichiers.has(c.toLowerCase() + '.svg'), c);
  assert.ok(!fichiers.has('eh.svg'), 'aucun fichier inutile');
  assert.equal(fichiers.size, codesCarte.length, 'un fichier par forme (sans EH) plus la licence');
});

/* ---------- cartes de situation des fiches ---------- */
const FICHES = {};
for (const p of ctx.PDV.packs) for (const f of p.faits) FICHES[f.id] = f;
const sansAccent = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, '\'');

test('cartes de situation : des fiches existantes, des pays connus, des lieux cités par la fiche ou capitales', () => {
  assert.ok(Object.keys(S).length >= 150);
  for (const [id, e] of Object.entries(S)) {
    const f = FICHES[id];
    assert.ok(f, id);
    assert.deepEqual(Object.keys(e).filter((k) => !['p', 's', 'l', 'z', 't'].includes(k)), [], id);
    const p = (e.p || '').split(' ').filter(Boolean), s = (e.s || '').split(' ').filter(Boolean);
    assert.ok(p.length || s.length || (e.l || []).length, id + ' : rien à montrer');
    for (const c of [...p, ...s]) assert.ok(codesCarte.includes(c), id + ' : ' + c);
    assert.equal(new Set([...p, ...s]).size, p.length + s.length, id + ' : un pays en double');
    const texte = sansAccent([f.t, f.d, f.q, f.a, f.r, f.o, f.c, f.g].join(' '));
    const capitales = [...p, ...s].filter((c) => P.etats[c]).map((c) => P.etats[c][1].split(/ \(|,/)[0]);
    for (const [lon, lat, nom] of e.l || []) {
      assert.ok(lon >= -180 && lon <= 180 && lat >= -60 && lat <= 85, id + ' : ' + nom);
      assert.ok(texte.includes(sansAccent(nom)) || capitales.includes(nom), id + ' : « ' + nom + ' » n\'est ni cité par la fiche ni une capitale montrée');
    }
    if (e.z) assert.ok(e.z[0] < e.z[2] && e.z[1] < e.z[3], id + ' : cadrage');
    if (e.t) assert.doesNotMatch(e.t, /—|\s{2}|[’"]/, id);
  }
});

test('cartes de situation : cadre aux proportions fixes, lieux dans le cadre, pays mis en avant dessinés', () => {
  for (const [id, e] of Object.entries(S)) {
    const [x, y, w, h] = C.cadreSituation(e);
    assert.ok(x >= 0 && y >= 0 && x + w <= M.l + 0.1 && y + h <= M.h + 0.1, id);
    assert.ok(Math.abs(w / h - 1.6) < 0.01, id + ' : proportions');
    for (const [lon, lat, nom] of e.l || []) {
      const [a, b] = C.projeter(lon, lat);
      assert.ok(a >= x && a <= x + w && b >= y && b <= y + h, id + ' : ' + nom + ' hors du cadre');
    }
    const svg = C.situation(id);
    assert.equal((svg.match(/<text /g) || []).length, (e.l || []).length, id);
    for (const c of (e.p || '').split(' ').filter(Boolean)) assert.ok(svg.includes(' acteur'), id + ' : ' + c);
    assert.equal(svg.includes('<figcaption>'), !!e.t, id);
  }
  assert.equal(C.situation('pas-une-fiche'), '');
  assert.ok(C.a('cf-ukraine') && !C.a('ci-hugo'));
});

test('schémas : chaque schéma va à des fiches existantes, une seule fois chacune, dans la typographie de l\'application', () => {
  const sch = ctx.PDV.schemas, vues = new Set();
  assert.ok(Object.keys(sch.SCHEMAS).length >= 50, 'une cinquantaine de schémas');
  for (const [k, sc] of Object.entries(sch.SCHEMAS)) {
    assert.ok(sc.titre && sc.colonnes.length >= 2 && sc.fiches.length, k);
    for (const id of sc.fiches) { assert.ok(FICHES[id], k + ' : ' + id); assert.ok(!vues.has(id), id + ' a deux schémas'); vues.add(id); assert.equal(sch.de(id), k); }
    const textes = [sc.titre, sc.pied || '', ...(sc.tete || []), ...sc.colonnes.flatMap((c) => [c.titre, ...c.etapes.flat()])];
    for (const t of textes) assert.doesNotMatch(t, /—|\s{2}|^\s|\s$|[’"]/, k + ' : ' + t);
    const h = sch.html(sc.fiches[0]);
    assert.equal((h.match(/<li>/g) || []).length, sc.colonnes.reduce((n, c) => n + c.etapes.length, 0));
    assert.match(h, /^<figure class="schema">/);
  }
  assert.equal(sch.html('ci-hugo'), '');
  assert.match(sch.html('og-cema'), /Chef d&#39;état-major des armées<\/b><span>commande les opérations/);
});

test('mini-frise : chaque fiche datée de son pack, centrée sur elle, deux voisines de chaque côté, jamais pour une citation', () => {
  const sch = ctx.PDV.schemas;
  const items = (h) => [...h.matchAll(/<li( class="ici" aria-current="true")?><span class="fm-a">([^<]*)<\/span><span class="fm-t">([^<]*)<\/span><\/li>/g)].map((m) => ({ ici: !!m[1], a: m[2], t: m[3] }));
  const l = items(sch.frise('fr-1789'));
  assert.deepEqual(l.map((x) => x.a), ['1685', '1763', '1789', '1792', '1799']);
  assert.deepEqual(l.map((x) => x.ici), [false, false, true, false, false]);
  assert.match(l[2].t, /^Prise de la Bastille/);
  assert.match(sch.frise('fr-1789'), /^<figure class="frise-mini court"><figcaption>Chronologie du pack « Histoire de France »<\/figcaption>/);
  const a = items(sch.frise('fr-alesia'));
  assert.equal(a.length, 5); assert.ok(a[0].ici); assert.equal(a[0].a, '52 av. J.-C.');
  assert.match(sch.frise('fr-alesia'), /^<figure class="frise-mini">/, 'colonne large pour « av. J.-C. »');
  assert.equal(sch.quand({ y: 2014.7, y2: null }), 'depuis 2014');
  assert.equal(sch.quand({ y: 1894, y2: 1906 }), '1894-1906');
  assert.equal(sch.quand({ y: 1944.4, y2: 1944.7 }), '1944');
  for (const id of ['ci-danton', 'ci-hugo', 'og-cema', 'pas-une-fiche']) assert.equal(sch.frise(id), '', id);
  let n = 0;
  for (const p of ctx.PDV.packs) {
    const dates = p.faits.filter((f) => typeof f.y === 'number');
    for (const f of dates) {
      const h = sch.frise(f.id);
      if (p.id === 'cit' || dates.length < 3) { assert.equal(h, '', f.id); continue; }
      const li = items(h);
      assert.equal(li.length, Math.min(5, dates.length), f.id);
      assert.equal(li.filter((x) => x.ici).length, 1, f.id);
      if (!C.a(f.id) && !sch.de(f.id)) n++;
    }
  }
  assert.ok(n >= 100, n + ' fiches datées sans carte ni schéma');
});

test('avec la France : alliances, accords, forces présentes, Rafale et faits, sans doublon avec « à retenir »', () => {
  const F = P.france;
  assert.deepEqual(nu(C.avecLaFrance('FR')), []);
  assert.deepEqual(nu(C.avecLaFrance('GR')), ['Alliée de la France au sein de l\'OTAN et de l\'Union européenne.', 'Client du Rafale.']);
  assert.deepEqual(nu(C.avecLaFrance('AE')), ['Liée à la France par un accord de défense.', F.presence.AE, 'Client du Rafale : 80 appareils, le plus gros contrat.']);
  assert.equal(C.avecLaFrance('DE')[0], F.traites.DE);
  assert.deepEqual(nu(C.avecLaFrance('GF')), ['Des forces de souveraineté françaises y sont stationnées.']);
  assert.deepEqual(nu(C.membres('rafale')).sort(), ['AE', 'EG', 'GR', 'HR', 'ID', 'IN', 'QA', 'RS']);
  assert.deepEqual(nu(C.membres('presence')).sort(), ['AE', 'DJ', 'EE', 'GF', 'GP', 'IQ', 'LB', 'MQ', 'NC', 'PF', 'RE', 'RO', 'YT']);
  const textes = [...Object.values(F.traites), ...Object.values(F.presence), ...Object.values(F.rafale).filter(Boolean), ...Object.values(F.faits).flat()];
  for (const t of textes) { assert.doesNotMatch(t, /—|\s{2}|^\s|\s$|[’"]/, t); assert.match(t, /\.$/, t); }
  for (const c of [...Object.keys(F.traites), ...Object.keys(F.presence), ...Object.keys(F.rafale), ...Object.keys(F.faits), ...F.accords.split(' ')]) assert.ok(P.etats[c], c);
  for (const [c, l] of Object.entries(P.retenir)) for (const t of l) assert.ok(!C.avecLaFrance(c).includes(t), c + ' : en double');
  assert.match(C.panneau('DJ'), /<h4>Avec la France<\/h4>/);
});

test('organigramme : une pyramide sans orpheline, chaque titulaire nommé, l\'armée de l\'Air et de l\'Espace en détail', () => {
  const O = ctx.PDV.organigramme, K = Object.keys(O.CASES), vues = [];
  (function parcourir(id) { vues.push(id); (O.CASES[id].e || []).forEach(parcourir); })(O.RACINE);
  assert.deepEqual([...vues].sort(), [...K].sort(), 'chaque case est atteinte une fois depuis la racine');
  assert.equal(new Set(vues).size, vues.length);
  for (const k of K) {
    const c = O.CASES[k];
    assert.ok(c.t && c.c && c.r.length, k);
    for (const id of c.f || []) assert.ok(FICHES[id], k + ' : ' + id);
    for (const t of [c.t, c.c, c.s, c.g, c.n, c.p, c.q, c.ou, c.sous, ...c.r].filter(Boolean)) assert.doesNotMatch(t, /—|\s{2}|^\s|\s$|[’"]/, k + ' : ' + t);
    if (k !== O.RACINE) assert.ok(O.parent(k), k);
    if (c.e) assert.ok(c.sous, k + ' : la rangée de ses subordonnés a un titre');
    if (c.p) assert.ok(c.n && c.q && c.q.includes(c.n), k + ' : le titulaire figure dans le détail');
    if (c.g) assert.ok(c.q.startsWith(c.g + ' ' + c.n), k + ' : le détail commence par le grade et le nom');
  }
  assert.equal(K.filter((k) => O.CASES[k].p).length, 31, 'un titulaire nommé dans 31 cases sur 35');
  assert.deepEqual([O.CASES.cema.g, O.CASES.cema.n], ['Général d\'armée aérienne', 'Fabien Mandon']);
  assert.deepEqual([O.CASES.aae.s, O.CASES.aae.g, O.CASES.aae.n], ['CEMAAE', 'Général d\'armée aérienne', 'Jérôme Bellanger']);
  assert.deepEqual(nu(O.CASES.aae.e), ['emaae', 'cdaoa', 'cfas', 'cde', 'ctaae', 'drhaae', 'ceam', 'eae']);
  assert.ok(O.CASES.aae.e.every((k) => O.CASES[k].air), 'la branche Air est mise en avant');
  assert.ok(!K.some((k) => O.CASES[k].s === 'CFA'), 'le commandement des forces aériennes a disparu en 2023');
  assert.deepEqual(nu(O.chemin('ctaae')), ['pr', 'pm', 'min', 'cema', 'aae', 'ctaae']);
  assert.equal(O.parent('gend'), 'pm', 'la gendarmerie relève du Gouvernement, par le ministre de l\'Intérieur');
  assert.equal(O.parent('soutien'), 'cema', 'les services interarmées relèvent du chef d\'état-major des armées');
  assert.match(O.detail('ctaae'), /septembre 2023/);
  assert.match(O.detail('cema'), /<b>Qui<\/b>Général d&#39;armée aérienne Fabien Mandon/);
  assert.match(O.detail('cde'), /data-a="fiche-voir" data-id="ae-cde"/);
  assert.match(O.detail('ceam'), /aucune source publique récente/);
  assert.equal(O.MAJ, '2026-12-02');
  const compte = (h) => (h.match(/data-orga="/g) || []).length;
  assert.equal(compte(O.pyramide({ chemin: ['pr'] })), 3, 'au départ : le président et sa rangée');
  assert.equal(compte(O.pyramide({ chemin: O.chemin('aae') })), 26);
  const h = O.pyramide({ chemin: O.chemin('cdaoa'), detail: true });
  assert.match(h, /data-orga="cdaoa" aria-expanded="true" aria-current="true"/);
  assert.ok(h.indexOf('id="org-detail"') > h.indexOf('data-orga="cdaoa"') && /Marc Le Bouil/.test(h.slice(h.indexOf('id="org-detail"'))), 'le détail suit la rangée de la case touchée');
  assert.doesNotMatch(O.pyramide({ chemin: O.chemin('cdaoa') }), /org-detail/);
});
