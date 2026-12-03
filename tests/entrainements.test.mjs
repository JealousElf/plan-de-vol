// Règles du grand oral (oral.js) et des entraînements de l'accueil, blitz et frise (entrainements.js). Sans navigateur.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const lire = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const ctx = vm.createContext({});
ctx.window = ctx; ctx.globalThis = ctx;
for (const f of ['data/sujets.js', 'oral.js', 'entrainements.js']) vm.runInContext(lire(f), ctx);
const { oral: O, entrainements: E } = ctx.PDV;
const nu = (x) => JSON.parse(JSON.stringify(x));   // les objets nés dans le contexte vm n'ont pas le même prototype
const fixe = () => 0;                               // un hasard prévisible : le mélange garde un ordre connu

test('grand oral : le tirage écarte les sujets déjà tirés ou traités et préfère deux domaines différents', () => {
  const sujets = [{ id: 'a', dom: 'Défense' }, { id: 'b', dom: 'Défense' }, { id: 'c', dom: 'Europe' }, { id: 'd', dom: 'Monde' }];
  const ids = (l) => nu(l.map((s) => s.id));
  const t = O.tirer(sujets, [], [], fixe);
  assert.equal(t.length, 2);
  assert.notEqual(t[0].dom, t[1].dom, 'deux domaines différents');
  const apres = O.tirer(sujets, [], t, fixe);
  assert.deepEqual(ids(apres).filter((id) => ids(t).includes(id)), [], 'le tirage suivant propose d\'autres sujets');
  const traites = O.tirer(sujets, [{ s: 'a' }, { s: 'b' }, { s: 'c' }], [], fixe);
  assert.equal(traites[0].id, 'd', 'un sujet jamais traité passe d\'abord');
  assert.deepEqual(nu(O.tirer([], [], [], fixe)), []);
  assert.deepEqual(ids(O.tirer([sujets[0]], [], [], fixe)), ['a']);
  assert.ok(ctx.PDV.sujets.length >= 10 && O.tirer(ctx.PDV.sujets, [], []).length === 2, 'avec les vrais sujets');
});

test('grand oral : les relances du sujet d\'abord, puis douze questions au plus, prises tour à tour au jury', () => {
  const jury = [{ role: 'Professeur', q: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7'] }, { role: 'Officier', q: ['o1', 'o2', 'o3'] }];
  const l = nu(O.questionsJury(jury, { relances: ['r1', 'r2'] }, fixe));
  assert.deepEqual(l.slice(0, 2), [{ role: 'Professeur', q: 'r1' }, { role: 'Officier', q: 'r2' }]);
  const suite = l.slice(2);
  assert.equal(suite.length, 9, 'six questions du professeur sur six tours, trois de l\'officier');
  assert.deepEqual(suite.slice(0, 4).map((q) => q.role), ['Professeur', 'Officier', 'Professeur', 'Officier']);
  assert.equal(new Set(suite.map((q) => q.q)).size, suite.length, 'jamais deux fois la même question');
  assert.deepEqual(nu(O.questionsJury([], { relances: ['r'] })), [{ role: 'Jury', q: 'r' }]);
  assert.equal(O.QUESTIONS, 12);
});

test('grand oral : le temps de l\'exposé, la consigne du minuteur, le corrigé type et la note', () => {
  const ex = [{ part: 10, nom: 'Amorce', aide: 'a' }, { part: 20, nom: 'Introduction', aide: 'i' }, { part: 60, nom: 'Développement', aide: 'd' }, { part: 10, nom: 'Conclusion', aide: 'c' }];
  assert.equal(O.tempsExpose(ex, 0).nom, 'Amorce');
  assert.equal(O.tempsExpose(ex, 0.1).nom, 'Introduction');
  assert.equal(O.tempsExpose(ex, 0.95).nom, 'Conclusion');
  assert.equal(O.tempsExpose(ex, 1.2).nom, 'Conclusion');
  assert.equal(O.consigne('expo', -1, false, 1.1, ex), 'Temps dépassé');
  assert.equal(O.consigne('expo', 5000, true, 0.5, ex), 'En pause');
  assert.equal(O.consigne('prep', 299999, false, 0.9, ex), 'Dernières minutes : rédige ton amorce et ta conclusion');
  assert.equal(O.consigne('prep', 300000, false, 0.5, ex), '');
  assert.equal(O.consigne('expo', 60000, false, 0.5, ex), 'd');
  assert.equal(O.consigne('quest', 60000, false, 0.5, ex), 'Réponds en une minute, puis passe à la suivante');
  const s = { amorce: 'A <b>', intro: 'I', pb: 'P', plan: [{ t: 'Un', sp: ['x', 'y'] }, { t: 'Deux', sp: ['z'] }], conclusion: 'C' };
  const h = O.corrige(s);
  assert.match(h, /^<h3>Amorce<\/h3><p class="lecture">A &lt;b&gt;<\/p>/);
  assert.match(h, /<b>Annonce du plan\.<\/b> I\. Un ; II\. Deux\.<\/p>/);
  assert.match(h, /<li><b>II\. Deux<\/b><ul><li>A\. z<\/li><\/ul><\/li>/);
  assert.deepEqual(nu(O.note([5, 4, 3, 2])), { total: 14, complet: true });
  assert.deepEqual(nu(O.note([5, -1, 3, 2])), { total: 10, complet: false });
  assert.deepEqual(nu(O.ETAPES), ['prep', 'expo', 'quest']);
  for (const sj of ctx.PDV.sujets) assert.match(O.corrige(sj), /<h3>Conclusion<\/h3>/, sj.id);
});

test('blitz : 100 points, jusqu\'à 50 pour la vitesse et 50 de série ; une erreur en coûte 30, sans descendre sous zéro', () => {
  assert.equal(E.pointsBlitz(1, 1), 150);
  assert.equal(E.pointsBlitz(0, 1), 100);
  assert.equal(E.pointsBlitz(0.5, 3), 145);
  assert.equal(E.pointsBlitz(0, 20), 150, 'bonus de série plafonné à 50');
  assert.equal(E.apresErreur(100), 70);
  assert.equal(E.apresErreur(10), 0);
  assert.equal(E.BLITZ.questions, 20);
});

test('frise : cinq événements d\'années différentes, ordre exact et score', () => {
  const f = (id, y) => ({ id, y });
  const l = [f('a', 1944.5), f('b', 1944.9), f('c', 1789), f('d', 1958), f('e', 1962), f('g', 2001), f('h', 1515)];
  const sel = E.choisirFrise(l);
  assert.deepEqual(nu(sel.map((x) => x.id)), ['a', 'c', 'd', 'e', 'g'], 'b écarté : même année que a');
  assert.deepEqual(nu(E.ordreExact(sel).map((x) => x.id)), ['c', 'a', 'd', 'e', 'g']);
  assert.equal(E.scoreFrise(sel, ['c', 'a', 'd', 'e', 'g']), 5);
  assert.equal(E.scoreFrise(sel, ['a', 'c', 'd', 'e', 'g']), 3);
  assert.deepEqual(nu(E.choisirFrise([f('x', 1900), f('y', 1900.2)]).map((x) => x.id)), ['x']);
  assert.deepEqual(nu(E.FRISE), { manches: 3, evenements: 5 });
});
