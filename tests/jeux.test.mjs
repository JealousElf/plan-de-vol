// Les quiz de l'Atlas : des parties de dix questions justes, tirées des données de l'application (sans navigateur).
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync, readdirSync, existsSync } from 'node:fs';

const racine = new URL('../', import.meta.url);
const lire = (f) => readFileSync(new URL(f, racine), 'utf8');
const ctx = vm.createContext({});
ctx.window = ctx; ctx.globalThis = ctx;
for (const f of readdirSync(new URL('data/', racine)).filter((f) => f.endsWith('.js') && f !== 'sujets.js').sort()) vm.runInContext(lire('data/' + f), ctx);
for (const f of ['carte/monde.js', 'carte/pays.js', 'carte/situations.js', 'carte/bases.js', 'actualites.js', 'cartes.js', 'organigramme.js', 'jeux.js']) vm.runInContext(lire(f), ctx);
const { jeux: J, pays: P, cartes: C, organigramme: O, monde: M } = ctx.PDV;
const K = O.CASES;
const graine = (n) => { let s = n; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };
const maj1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const code = (nom) => Object.keys(P.etats).find((c) => P.etats[c][0] === nom);
const parties = (jeu, n) => Array.from({ length: n }, (_, i) => J.partie(jeu, graine(i + 1)));

test('quiz : dix questions selon la recette, quatre choix distincts, aucun sujet répété', () => {
  for (const jeu of ['carte', 'orga']) {
    const attendu = {};
    J.JEUX[jeu].recette.forEach((t) => { attendu[t] = (attendu[t] || 0) + 1; });
    for (const p of parties(jeu, 150)) {
      assert.equal(p.qs.length, 10);
      assert.equal(new Set(p.qs.map((q) => q.ref)).size, 10);
      const types = {};
      p.qs.forEach((q) => { types[q.type] = (types[q.type] || 0) + 1; });
      assert.deepEqual(types, attendu);
      for (const q of p.qs) {
        assert.equal(q.opts.length, 4);
        assert.equal(new Set(q.opts.map((o) => o.toLowerCase())).size, 4, q.q + ' : ' + q.opts.join(' / '));
        assert.ok(q.bon >= 0 && q.bon < 4);
        for (const t of [q.q, ...q.opts].concat(q.sujet ? [q.sujet] : [], q.expl ? [q.expl] : [])) assert.doesNotMatch(t, /\s{2}|^\s|\s$|undefined|null|NaN/, q.q + ' : ' + t);
      }
    }
  }
});

test('quiz carte du monde : chaque bonne réponse est celle des données, et elle seule', () => {
  const pool = J.etats();
  assert.ok(pool.length >= 90, 'des États importants et les membres des grandes organisations : ' + pool.length);
  for (const c of pool) assert.ok(existsSync(new URL('carte/drapeaux/' + c.toLowerCase() + '.svg', racine)), 'drapeau ' + c);
  for (const p of parties('carte', 150)) for (const q of p.qs) {
    const bon = q.opts[q.bon], x = q.ref.split(':')[1];
    if (q.type === 'capitale') { assert.equal(q.sujet, P.etats[x][0]); assert.equal(bon, P.etats[x][1]); }
    if (q.type === 'pays') { assert.equal(q.sujet, P.etats[x][1]); assert.equal(bon, P.etats[x][0]); }
    if (q.type === 'drapeau') { assert.equal(bon, P.etats[x][0]); assert.match(q.fig, new RegExp('src="carte/drapeaux/' + x.toLowerCase() + '\\.svg"')); }
    if (q.type === 'forme') {
      assert.equal(bon, P.etats[x][0]);
      assert.ok(q.fig.includes('<path class="pays acteur" d="' + M.d[x] + '"'), x);
      assert.match(q.fig, /aria-label="Carte : le pays à reconnaître est en couleur"/);
    }
    if (q.type === 'dirigeant') {
      const chefs = C.chefs(x).map(([t, n]) => t + ', ' + P.etats[x][0] + '|' + n);
      assert.ok(chefs.includes(q.sujet + '|' + bon), q.sujet + ' : ' + bon);
      for (const o of q.opts) if (o !== bon) assert.ok(!C.chefs(x).some(([, n]) => n === o), 'un intrus dirige aussi ' + x);
    }
    if (q.type === 'organisation') {
      const m = C.membres(x);
      q.opts.forEach((o, i) => assert.equal(m.includes(code(o)), i === q.bon, q.q + ' : ' + o));
      if (x === 'nuc') assert.ok(!q.opts.includes('Israël'), 'Israël n\'a jamais déclaré son arsenal');
    }
    if (q.type === 'base') {
      const b = C.base(x), nom = b.d + ' ' + b.nom;
      if (q.sujet.startsWith('Base aérienne ')) { assert.equal(q.sujet, 'Base aérienne ' + b.d.slice(3)); assert.equal(bon, b.nom); }
      else if (q.sujet) { assert.ok(b.u.includes(q.sujet)); assert.equal(bon, nom); }
      else { assert.match(b.r, new RegExp('^Siège ' + q.q.replace(/^Quelle base aérienne est le siège | \?$/g, '').replace(/[()]/g, '\\$&'))); assert.equal(bon, nom); }
    }
  }
});

test('quiz organigramme : seulement le chemin du président aux cases placées sous le CEMAAE, sans mauvaise réponse ambiguë', () => {
  const chemin = JSON.parse(JSON.stringify(O.chemin('aae').concat(K.aae.e)));   // tableau du contexte vm : comparé après copie
  assert.deepEqual(chemin, ['pr', 'pm', 'min', 'cema', 'aae', 'emaae', 'cdaoa', 'cfas', 'cde', 'ctaae', 'drhaae', 'ceam', 'eae']);
  const avecPoste = chemin.filter((k) => K[k].p);
  const noms = new Set(avecPoste.map((k) => K[k].n)), postes = new Set(avecPoste.map((k) => maj1(K[k].p)));
  const surs = new Set([K.terre.c, K.marine.c, K.aae.c, K.dga.t, K.sga.t]);   // jamais le CEMA, le ministre ou le président comme mauvaise réponse
  const vus = new Set();
  for (const p of parties('orga', 300)) for (const q of p.qs) {
    const k = q.ref.split(':')[1];
    assert.ok(chemin.includes(k), q.q);
    vus.add(k);
    if (q.type === 'titulaire') for (const o of q.opts) assert.ok(noms.has(o), q.q + ' : ' + o);
    if (q.type === 'poste') for (const o of q.opts) assert.ok(postes.has(o), q.q + ' : ' + o);
    if (q.type === 'rattachement') q.opts.forEach((o, i) => { if (i !== q.bon) assert.ok(surs.has(o), q.q + ' : ' + o); });
  }
  assert.equal(vus.size, chemin.length, 'chaque case du chemin finit par être demandée');
  assert.equal(K.aae.sous, 'Au sein de l\'armée de l\'Air et de l\'Espace');
});

test('quiz organigramme : titulaires, postes, sigles, rattachements et sièges conformes à l\'organigramme', () => {
  for (const p of parties('orga', 150)) for (const q of p.qs) {
    const bon = q.opts[q.bon], k = q.ref.split(':')[1], c = K[k];
    if (q.type === 'titulaire') { assert.equal(q.q, 'Qui est ' + c.p + ' ?'); assert.equal(bon, c.n); }
    if (q.type === 'poste') { assert.ok(q.q.endsWith(c.n + ' ?')); assert.equal(bon, maj1(c.p)); }
    if (q.type === 'sigle') { assert.equal(q.q, 'Que désigne le sigle ' + c.s + ' ?'); assert.equal(bon, /^(CEM|AL)/.test(c.s) ? maj1(c.p) : c.t); }
    if (q.type === 'rattachement') { assert.equal(bon, K[O.parent(k)].c); assert.notEqual(k, 'cema'); assert.ok(!q.opts.includes(c.c), 'la case elle-même n\'est pas proposée'); }
    if (q.type === 'siege') { assert.ok(c.ou.startsWith(bon)); assert.doesNotMatch(c.ou, /Paris|Balard|Élysée/); }
  }
  assert.equal(J.partie('orga', graine(3)).qs.filter((q) => q.type === 'poste').every((q) => /^Quel poste occupe (le |l'|[A-ZÉ])/.test(q.q)), true);
});

test('quiz : réponses, score, record, affichage, et une autre question quand un drapeau manque', () => {
  const p = J.partie('carte', graine(42));
  assert.match(J.bloc({ p }), /data-jeu-rep="3"/);
  assert.doesNotMatch(J.bloc({ p }), /data-jeu-suite/);
  const i = p.qs.findIndex((q) => q.type === 'drapeau');
  p.i = i;
  assert.equal(J.remplacer(p, graine(5)), true);
  assert.notEqual(p.qs[i].type, 'drapeau');
  p.i = 0;
  p.qs.forEach((q, n) => { assert.equal(J.repondre(p, n === 2 ? (q.bon + 1) % 4 : q.bon), true); assert.equal(J.repondre(p, 0), false, 'une seule réponse'); if (n === 0) assert.match(J.bloc({ p }), /Bonne réponse\..*data-jeu-suite/); J.suivante(p); });
  assert.equal(p.score, 9);
  assert.equal(p.rates.length, 1);
  assert.equal(p.record, 0, 'sans stockage, pas de record');
  const fin = J.bloc({ p });
  assert.match(fin, /<h2 class="jeu-score"[^>]*>9 sur 10<\/h2>/);
  assert.match(fin, /Très bien\. Nouveau record\./);
  assert.match(fin, /À revoir/);
  assert.deepEqual(JSON.parse(JSON.stringify(J.records())), {});
  assert.match(J.bloc({ p: null }), /data-jeu="carte".*Pas encore joué.*data-jeu="orga"/);
});
