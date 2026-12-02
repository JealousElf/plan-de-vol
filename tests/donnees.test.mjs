// Vérifie les fiches et les sujets sans navigateur : c'est le test à lancer après avoir modifié data/.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';

const dossier = new URL('../data/', import.meta.url);
const contexte = vm.createContext({ window: {} });
for (const f of readdirSync(dossier).filter((n) => n.endsWith('.js')).sort()) {
  vm.runInContext(readFileSync(new URL(f, dossier), 'utf8'), contexte, { filename: f });
}
const { packs, sujets } = contexte.window.PDV;
const faits = packs.flatMap((p) => p.faits.map((f) => ({ ...f, pack: p.id })));
const date = (f) => typeof f.y === 'number' && typeof f.d === 'string' && f.d !== '';
const question = (f) => typeof f.q === 'string' && typeof f.a === 'string' && Array.isArray(f.x);

function verifierFait(f) {
  for (const k of ['id', 't', 'r', 'g']) assert.ok(typeof f[k] === 'string' && f[k].trim(), `${f.id} : champ « ${k} » manquant`);
  assert.ok(date(f) || question(f), `${f.id} : il faut une date (y, d) ou une question (q, a, x)`);
  if (question(f)) {
    assert.ok(f.x.length >= 3, `${f.id} : il faut au moins trois mauvaises réponses`);
    assert.equal(new Set(f.x).size, f.x.length, `${f.id} : mauvaises réponses en double`);
    assert.ok(!f.x.includes(f.a), `${f.id} : la bonne réponse figure parmi les mauvaises`);
  }
  if (f.y2 !== undefined && f.y2 !== null) assert.ok(f.y2 >= Math.floor(f.y), `${f.id} : fin antérieure au début`);
  if (f.st !== undefined) assert.match(f.st, /^(cours|fragile|fin)$/, `${f.id} : statut inconnu`);
  for (const k of ['t', 'r', 'o', 'q', 'a', 'c', 'w']) if (typeof f[k] === 'string') assert.ok(!/\s{2,}|—/.test(f[k]), `${f.id} : espaces doubles ou tiret long dans « ${k} »`);
  if (f.c !== undefined) assert.ok(typeof f.c === 'string' && f.c.length >= 300 && f.c.length <= 1100, `${f.id} : le paragraphe « En savoir plus » doit faire un bon paragraphe (300 à 1 100 signes)`);
}

test('chaque pack a un identifiant, un titre, un thème et des fiches', () => {
  assert.ok(packs.length >= 7);
  for (const p of packs) {
    assert.ok(p.id && p.titre && p.theme && p.sous, `pack ${p.id} incomplet`);
    assert.ok(Array.isArray(p.faits) && p.faits.length > 0, `pack ${p.id} vide`);
  }
  assert.equal(new Set(packs.map((p) => p.id)).size, packs.length, 'identifiants de pack en double');
});

test('les identifiants de fiche sont uniques', () => {
  const vus = new Set();
  for (const f of faits) { assert.ok(!vus.has(f.id), `identifiant en double : ${f.id}`); vus.add(f.id); }
});

test('chaque fiche est complète', () => { faits.forEach(verifierFait); });

test('dans un pack, les fiches d\'un même groupe se suivent', () => {
  for (const p of packs) {
    const ordre = [];
    for (const f of p.faits) {
      if (ordre[ordre.length - 1] === f.g) continue;
      assert.ok(!ordre.includes(f.g), `${p.id} : le groupe « ${f.g} » est coupé en deux (fiche ${f.id})`);
      ordre.push(f.g);
    }
  }
});

test('chaque fiche datée sans question a assez de voisines pour un choix multiple', () => {
  for (const p of packs) {
    const datees = p.faits.filter(date);
    for (const f of datees.filter((x) => !question(x))) {
      const autres = datees.filter((x) => x.id !== f.id && (Math.floor(x.y) !== Math.floor(f.y) || x.d !== f.d));
      assert.ok(autres.length >= 3, `${f.id} : pas assez d'autres dates dans le pack ${p.id}`);
    }
  }
});

test('les sujets de grand oral suivent le format du cours : amorce, introduction, deux parties de deux sous-parties, conclusion', () => {
  assert.ok(sujets.length >= 30);
  assert.equal(new Set(sujets.map((s) => s.id)).size, sujets.length);
  const texte = (x, min, max) => typeof x === 'string' && x.length >= min && x.length <= max && !/\s{2,}|—/.test(x);
  for (const s of sujets) {
    assert.ok(s.id && s.dom && s.titre, `sujet ${s.id} incomplet`);
    assert.ok(texte(s.amorce, 60, 400), `${s.id} : amorce absente ou de longueur inattendue`);
    assert.ok(texte(s.intro, 150, 600), `${s.id} : introduction absente ou de longueur inattendue`);
    assert.ok(texte(s.pb, 60, 300), `${s.id} : problématique absente`);
    assert.ok(texte(s.conclusion, 150, 500) && /Ouverture/.test(s.conclusion), `${s.id} : conclusion sans réponse ou sans ouverture`);
    assert.equal(s.plan.length, 2, `${s.id} : le plan compte deux parties`);
    for (const p of s.plan) {
      assert.ok(texte(p.t, 10, 90), `${s.id} : titre de partie`);
      assert.equal(p.sp.length, 2, `${s.id} : chaque partie a deux sous-parties`);
      for (const x of p.sp) assert.ok(texte(x, 30, 260), `${s.id} : sous-partie « ${x} »`);
    }
    assert.ok(s.refs.length >= 4 && s.pieges.length >= 2 && s.relances.length >= 3, `${s.id} : références, pièges ou relances manquants`);
  }
});

test('l\'exposé du minuteur suit le cours et le jury compte un professeur et une autorité militaire', () => {
  const { expose, jury, methode } = contexte.window.PDV;
  assert.deepEqual(Array.from(expose, (e) => e.nom), ['Amorce', 'Introduction', 'Première partie', 'Seconde partie', 'Conclusion']);
  assert.equal(expose.reduce((t, e) => t + e.part, 0), 100);
  assert.deepEqual(Array.from(jury, (j) => j.role), ['Professeur', 'Autorité militaire']);
  assert.ok(methode.length >= 6 && jury.every((j) => j.q.length >= 5));
});

test('le pack d\'actualité a la forme attendue', () => {
  const actu = JSON.parse(readFileSync(new URL('actu.json', dossier), 'utf8'));
  assert.equal(actu.id, 'actu');
  assert.ok(typeof actu.titre === 'string' && Array.isArray(actu.faits));
  assert.ok(actu.faits.length <= 40);
  const vus = new Set(faits.map((f) => f.id));
  for (const f of actu.faits) { verifierFait(f); assert.ok(!vus.has(f.id), `identifiant en double : ${f.id}`); vus.add(f.id); }
});

test('la version est la même partout, et config.js désigne un service bien formé', () => {
  const lire = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  const version = JSON.parse(lire('package.json')).version;
  assert.match(version, /^\d+\.\d+\.\d+$/);
  assert.equal(lire('app.js').match(/var VERSION_APP = '([^']+)'/)[1], version, 'app.js');
  assert.equal(lire('CHANGELOG.md').match(/^## (\d+\.\d+\.\d+)/m)[1], version, 'CHANGELOG.md');
  const carnets = lire('config.js').match(/DATA\.carnets = '([^']*)';/)[1];
  assert.match(carnets, /^$|^https:\/\/[a-z0-9-]+(\.[a-z0-9-]+)*\.(firebasedatabase\.app|firebaseio\.com)$/, 'adresse du service : vide, ou une base Firebase sans barre finale');
});


test('chaque fiche des packs a son paragraphe « En savoir plus », rangé dans la fiche', () => {
  for (const p of packs) for (const f of p.faits) assert.ok(typeof f.c === 'string', `${f.id} : il manque le paragraphe « En savoir plus » (champ c)`);
});

test('le nombre annoncé sous le titre d\'un pack est son vrai nombre de fiches', () => {
  for (const p of packs) {
    const m = String(p.sous || '').match(/^(\d+) /);
    if (m) assert.equal(+m[1], p.faits.length, `pack ${p.id} : « ${p.sous.slice(0, 30)}… » pour ${p.faits.length} fiches`);
  }
});

test('le pack de citations : un auteur à trouver, un paragraphe, et jamais dans la frise', () => {
  const cit = packs.find((p) => p.id === 'cit');
  assert.ok(cit, 'pack cit absent');
  assert.equal(cit.theme, 'Culture générale');
  assert.match(cit.sous, new RegExp('^' + cit.faits.length + ' citations'));
  for (const f of cit.faits) {
    assert.ok(question({ ...f }), `${f.id} : il faut une question (q, a, x)`);
    assert.ok(typeof f.c === 'string' && typeof f.w === 'string' && f.w, `${f.id} : paragraphe ou article Wikipédia manquant`);
    assert.equal(f.y, undefined, `${f.id} : une citation n'a pas d'année, pour ne pas entrer dans la frise`);
  }
  const groupes = [...new Set(cit.faits.map((f) => f.g))];
  assert.deepEqual(groupes, ['Chefs militaires français', 'Aviateurs et pionniers', 'Grandes figures françaises', 'Stratèges étrangers']);
});

test('citations à trous : chaque champ « trou » se lit, et le mot caché vient bien de la citation', () => {
  vm.runInContext(readFileSync(new URL('../formats.js', import.meta.url), 'utf8'), contexte, { filename: 'formats.js' });
  const F = contexte.window.PDV.formats;
  const cit = packs.find((p) => p.id === 'cit');
  assert.ok(cit.faits.filter((f) => f.trou).length >= 50, 'presque toutes les citations ont leur trou');
  for (const f of faits.filter((x) => x.trou !== undefined)) {
    const t = F.lireTrou(f.trou);
    assert.ok(t, `${f.id} : il faut un seul mot entre crochets dans « trou »`);
    assert.ok(!/\s{2,}|—/.test(f.trou), `${f.id} : espaces doubles ou tiret long dans « trou »`);
    const entier = t.avant + t.mot + t.apres, cite = entier.match(/«\s*([^»]+?)\s*»/);
    assert.ok(F.plat(f.t + ' ' + f.q).includes(F.plat(cite ? cite[1] : entier)), `${f.id} : le texte du trou ne reprend pas la citation`);
  }
  for (const f of faits.filter((x) => x.v !== undefined)) {
    assert.ok(Array.isArray(f.v) && f.v.length && f.v.every((s) => typeof s === 'string' && s.trim()), `${f.id} : « v » liste d'autres réponses acceptées`);
  }
});

test('le fichier des actualités a la forme attendue', () => {
  const news = JSON.parse(readFileSync(new URL('news.json', dossier), 'utf8'));
  assert.ok(news.maj === null || !isNaN(Date.parse(news.maj)), 'maj : null ou une date');
  assert.ok(Array.isArray(news.articles) && news.articles.length <= 5, 'cinq actualités au plus');
  for (const a of news.articles) {
    assert.ok(typeof a.t === 'string' && a.t && typeof a.s === 'string' && a.s, 'titre et source');
    assert.match(a.u, /^https:\/\//);
    assert.match(a.th, /^(def|int|aero|pol)$/);
    assert.ok(!isNaN(Date.parse(a.d)), 'date de l\'article');
    if (a.i !== undefined) assert.match(a.i, /^https:\/\/[^\s"'<>]+$/, 'image en https');
    if (a.n !== undefined) assert.ok(Number.isInteger(a.n) && a.n >= 1, 'nombre de médias');
  }
});
