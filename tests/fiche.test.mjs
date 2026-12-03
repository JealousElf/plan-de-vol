// Une fiche telle qu'elle s'affiche (fiche.js) : contenu, repère visuel, liens. Sans navigateur.
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync, readdirSync } from 'node:fs';

const racine = new URL('../', import.meta.url);
const lire = (f) => readFileSync(new URL(f, racine), 'utf8');
const ctx = vm.createContext({});
ctx.window = ctx; ctx.globalThis = ctx;
for (const f of readdirSync(new URL('data/', racine)).filter((f) => f.endsWith('.js') && f !== 'sujets.js').sort()) vm.runInContext(lire('data/' + f), ctx);
for (const f of ['formats.js', 'questions.js', 'carte/monde.js', 'carte/pays.js', 'carte/situations.js', 'carte/bases.js', 'actualites.js', 'cartes.js', 'schemas.js', 'fiche.js']) vm.runInContext(lire(f), ctx);
const { fiche: F } = ctx.PDV;
const FICHES = {}, PACKS = {};
for (const p of ctx.PDV.packs) { PACKS[p.id] = p; for (const f of p.faits) FICHES[f.id] = { f, p }; }
const rendre = (id, o) => F.html(FICHES[id].f, FICHES[id].p, o);

test('fiche : titre, date, question, réponse, rappel, à placer à l\'oral et En savoir plus, dans cet ordre', () => {
  assert.ok(FICHES['og-pro'].f.q && FICHES['og-pro'].f.d && FICHES['og-pro'].f.o);
  const h = rendre('og-pro');
  const ordre = ['fait-t', 'fait-d', 'fait-q', 'fait-a', 'fait-r', 'frise-mini', 'oral-bloc', 'class="plus"'].map((c) => h.indexOf(c));
  assert.ok(ordre.every((i) => i >= 0), JSON.stringify(ordre));
  assert.deepEqual(ordre, [...ordre].sort((a, b) => a - b));
  assert.match(rendre('fr-1789'), /<p class="fait-d">14 juillet et 26 août 1789<\/p>/, 'majuscule à la date, pas de pastille pour un événement terminé');
  const sans = rendre('og-pro', { sansTitre: true, sansDate: true, sansQ: true, sansA: true });
  for (const c of ['fait-t', 'fait-d', 'fait-q', 'fait-a']) assert.ok(!sans.includes(c), c);
  assert.ok(sans.includes('fait-r'));
});

test('fiche : un seul type de repère visuel selon la fiche, carte, schéma ou mini-frise', () => {
  const vis = (id) => ['situation', 'class="schema"', 'frise-mini'].filter((c) => F.visuel(FICHES[id].f).includes(c));
  assert.deepEqual(vis('cf-ukraine'), ['situation']);
  assert.deepEqual(vis('og-cema'), ['class="schema"']);
  assert.deepEqual(vis('fr-1789'), ['frise-mini']);
  assert.deepEqual(vis('ci-hugo'), []);
  let n = 0;
  for (const { f } of Object.values(FICHES)) if (F.visuel(f)) n++;
  assert.ok(n >= 430, n + ' fiches avec un repère visuel');
});

test('fiche : pastille de statut, date de vérification de la situation, liens Wikipédia et de signalement', () => {
  assert.equal(F.pilule({ st: 'cours' }, {}), ' <span class="pill cours">En cours</span>');
  assert.equal(F.pilule({ st: 'fin' }, {}), '');
  assert.equal(F.pilule({ st: 'fin' }, { statuts: true }), ' <span class="pill fin">Terminé</span>');
  assert.equal(F.statut({ st: 'cours', sl: 'Mission en cours' }), 'Mission en cours');
  assert.match(rendre('cf-gaza'), new RegExp('Situation vérifiée le ' + F.dateFr(PACKS.cf.maj) + '\\.'));
  assert.ok(!rendre('fr-1789').includes('Situation vérifiée'));
  assert.equal(F.dateFr('2026-03-01'), '1er mars 2026');
  assert.equal(F.dateFr('2026-12-03'), '3 décembre 2026');
  assert.equal(F.dateFr(''), '');
  assert.equal(F.wikipedia({ w: 'https://fr.wikipedia.org/wiki/Traité_de_Lisbonne', t: 'x' }), 'https://fr.wikipedia.org/wiki/Traité_de_Lisbonne');
  assert.equal(F.wikipedia({ w: 'Traité de Lisbonne', t: 'x' }), 'https://fr.wikipedia.org/w/index.php?search=Trait%C3%A9%20de%20Lisbonne');
  assert.equal(F.wikipedia({ t: 'Valmy' }), 'https://fr.wikipedia.org/w/index.php?search=Valmy');
  const lien = F.signalement(FICHES['fr-1789'].f, PACKS.fr, 'JealousElf/plan-de-vol');
  assert.match(lien, /^https:\/\/github\.com\/JealousElf\/plan-de-vol\/issues\/new\?template=erreur-fiche\.yml&title=Erreur%20%3A%20/);
  assert.match(decodeURIComponent(lien), /fiche=fr-1789 : Prise de la Bastille.*\(Histoire de France\)$/);
  assert.match(F.plus({ t: 'x' }), /Lire l'article Wikipédia/);
});
