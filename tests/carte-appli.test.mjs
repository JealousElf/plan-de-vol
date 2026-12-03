// La carte du monde de l'accueil, dans un navigateur réel : survol, toucher, régions, organisations, recherche, actualité et fiches.
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { demarrer, ouvrir, texte } from './aide.mjs';

let env;
before(async () => { env = await demarrer(); });
after(async () => { await env.arreter(); });

const ORDI = { viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 };
const panneau = (page, motif) => page.waitForFunction((m) => new RegExp(m).test(document.getElementById('carte-pays').textContent), motif.source);
const drapeauCharge = (page) => page.waitForFunction(() => { const i = document.querySelector('#carte-pays img.drapeau'); return i && i.complete && i.naturalWidth > 0; });

const versAtlas = async (page) => { await page.click('#nav a[href="#atlas"]'); await page.waitForSelector('#carte .carte-svg'); };

test('carte de l\'Atlas : le survol montre le pays, le clic le garde, les régions et les calques se choisissent', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url, ORDI);
  assert.equal(await page.locator('#carte').count(), 0, 'la carte n\'est plus sur l\'accueil');
  await versAtlas(page);
  assert.match(await texte(page, '#carte-pays'), /^Survole un pays/);

  await page.locator('#carte path[data-p="FR"]').hover();
  await panneau(page, /Président de la RépubliqueEmmanuel MacronPremier ministreSébastien Lecornu/);
  assert.equal(await texte(page, '#carte .carte-bulle'), 'France');
  await drapeauCharge(page);
  await page.mouse.move(2, 2);   // la souris quitte la carte : le panneau revient au mode d'emploi
  await panneau(page, /^Survole un pays/);
  assert.equal(await page.locator('#carte .carte-bulle').isHidden(), true);

  await page.locator('#carte path[data-p="ML"]').click();
  await panneau(page, /Assimi Goïta/);
  assert.equal(await page.locator('#carte path[data-p="ML"]').getAttribute('class'), 'pays choisi');
  await page.locator('#carte path[data-p="DE"]').hover();
  await panneau(page, /Friedrich Merz/);
  await page.mouse.move(2, 2);
  await panneau(page, /Assimi Goïta/);   // le pays choisi revient

  await page.selectOption('#carte-calque', 'otan');
  const membres = await page.evaluate(() => [...new Set([...document.querySelectorAll('#carte .membre')].map((e) => e.getAttribute('data-p')))].sort());
  assert.deepEqual(membres, await page.evaluate(() => window.PDV.cartes.membres('otan').slice().sort()));
  assert.equal(await texte(page, '#carte-legende'), 'En couleur, les 32 membres de l\'OTAN.');

  await page.click('#carte [data-carte-region="europe"]');
  const europe = await page.evaluate(() => window.PDV.cartes.cadre('europe').map((v) => v.toFixed(1)).join(' '));
  await page.waitForFunction((vb) => document.querySelector('#carte .carte-svg').getAttribute('viewBox') === vb, europe);
  assert.equal(await page.locator('#carte [data-carte-region="europe"]').getAttribute('aria-pressed'), 'true');

  await page.fill('#carte-q', 'japon');
  await panneau(page, /Sanae Takaichi/);
  assert.equal(await page.locator('#carte [data-carte-region="asie"]').getAttribute('aria-pressed'), 'true', 'la carte se recadre sur le pays cherché');
  assert.match(await page.locator('#carte path[data-p="JP"]').getAttribute('class'), /choisi/);

  // l'état de la carte survit à un changement d'onglet
  await page.click('#nav a[href="#fiches"]');
  await versAtlas(page);
  assert.equal(await page.locator('#carte-calque').inputValue(), 'otan');
  assert.match(await texte(page, '#carte-pays'), /Sanae Takaichi/);
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('carte de l\'Atlas : les titres d\'actualité qui citent le pays, et ses fiches, qui s\'ouvrent', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url, ORDI);
  const il = (h) => new Date(Date.now() - h * 3600000).toISOString();
  const a = (t, u, h) => ({ t, u, s: 'Média', th: 'int', d: il(h) });
  await contexte.route('**/data/news.json', (route) => route.fulfill({ contentType: 'application/json', body: JSON.stringify({
    maj: il(1), articles: [a('Sommet à Tokyo sur la sécurité en Asie', 'https://exemple.fr/1', 5)],
    fil: [a('Le Japon commande de nouveaux missiles', 'https://exemple.fr/2', 2), a('La Corée du Sud renforce sa défense', 'https://exemple.fr/3', 1)],
  }) }));
  await page.reload();
  await page.waitForSelector('.news-carte');
  await versAtlas(page);
  await page.fill('#carte-q', 'Japon');
  await panneau(page, /Dans l'actualité/);
  assert.deepEqual(await page.locator('#carte-pays .pays-actu a').evaluateAll((l) => l.map((x) => x.getAttribute('href'))), ['https://exemple.fr/2', 'https://exemple.fr/1']);
  const fiche = page.locator('#carte-pays [data-a="fiche-voir"]').first();
  const titre = await fiche.textContent();
  await fiche.click();
  await page.waitForSelector('#liste details[open]');
  assert.equal(await page.evaluate(() => window.location.hash), '#fiches');
  assert.equal((await page.locator('#liste details[open] .t').first().textContent()).trim(), titre.trim());
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('carte de l\'Atlas sur téléphone : un pays se touche, la bulle reste cachée', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url, { hasTouch: true });
  await versAtlas(page);
  await page.locator('#carte path[data-p="UA"]').tap();
  await panneau(page, /Volodymyr Zelensky/);
  assert.equal(await page.locator('#carte .carte-bulle').isHidden(), true);
  await drapeauCharge(page);
  const largeur = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  assert.ok(largeur, 'rien ne déborde sur le côté');
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('fiches : la carte de situation se dessine quand on déplie la fiche, et pendant la lecture d\'une séance', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url, ORDI);
  await page.evaluate(() => { window.location.hash = '#fiches'; });
  await page.click('.onglets.themes button:has-text("Histoire")');
  await page.click('[data-a="fpack"][data-p="cf"]');
  const fiche = page.locator('#liste details.fiche', { hasText: 'Guerre russo-ukrainienne' });
  assert.equal(await fiche.locator('.situation svg').count(), 0, 'rien n\'est dessiné tant que la fiche est repliée');
  await fiche.locator(':scope > summary').click();
  await fiche.locator('.situation svg').waitFor();
  assert.match(await fiche.locator('.situation svg').getAttribute('aria-label'), /^Carte de situation : Ukraine, Russie, Biélorussie, Kiev/);
  assert.equal(await fiche.locator('.situation svg text').count(), 3);

  await page.evaluate(() => { window.location.hash = '#accueil'; });
  await page.waitForSelector('h1.page-t');
  await page.evaluate(() => window.PDV.test.lancer('avance', [{ id: 'af-djibouti', fmt: 'decouverte' }, { id: 'ci-hugo', fmt: 'decouverte' }]));
  await page.waitForSelector('.situation svg');
  assert.match(await page.locator('.situation svg').getAttribute('aria-label'), /Djibouti/);
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('fiches : le schéma de la chaîne de commandement accompagne la fiche du chef d\'état-major des armées', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  await page.evaluate(() => { window.location.hash = '#fiches'; });
  await page.click('.onglets.themes button:has-text("Armées françaises")');
  await page.click('[data-a="fpack"][data-p="org"]');
  const fiche = page.locator('#liste details.fiche', { hasText: 'Chef d\'état-major des armées' }).first();
  await fiche.locator(':scope > summary').click();
  const schema = fiche.locator('.schema');
  await schema.waitFor();
  assert.equal(await schema.locator('.schema-col').count(), 2);
  assert.match(await texte(page, '#liste details[open] .schema-tete'), /^Conseil de défense et de sécurité nationale/);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, 'rien ne déborde sur téléphone');
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('fiches : une fiche datée sans carte ni schéma montre sa mini-frise, sans déborder sur téléphone', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  await page.evaluate(() => { window.location.hash = '#fiches'; });
  await page.click('.onglets.themes button:has-text("Histoire")');
  await page.click('[data-a="fpack"][data-p="fr"]');
  const fiche = page.locator('#liste details.fiche').filter({ has: page.locator(':scope > summary', { hasText: 'Prise de la Bastille' }) });
  await fiche.locator(':scope > summary').click();
  const frise = fiche.locator('.frise-mini');
  await frise.waitFor();
  assert.equal(await frise.locator('li').count(), 5);
  assert.match(await frise.locator('li.ici').innerText(), /1789\s+Prise de la Bastille/);
  assert.equal(await fiche.locator('.situation, .schema').count(), 0);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, 'rien ne déborde sur téléphone');
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('carte de l\'Atlas : la relation avec la France et le calque des forces françaises', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url, ORDI);
  await versAtlas(page);
  await page.fill('#carte-q', 'Djibouti');
  await panneau(page, /Avec la France.*Environ 1\s500 militaires français/);
  await page.fill('#carte-q', 'Grèce');
  await panneau(page, /Alliée de la France au sein de l'OTAN et de l'Union européenne\.Client du Rafale\./);
  await page.selectOption('#carte-calque', 'presence');
  const presents = await page.evaluate(() => [...new Set([...document.querySelectorAll('#carte .membre')].map((e) => e.getAttribute('data-p')))].sort());
  assert.deepEqual(presents, ['AE', 'DJ', 'EE', 'GF', 'GP', 'IQ', 'LB', 'MQ', 'NC', 'PF', 'RE', 'RO', 'YT']);
  await page.selectOption('#carte-calque', 'rafale');
  assert.equal(await texte(page, '#carte-legende'), 'En couleur, les 8 clients étrangers du Rafale.');
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('bases aériennes : un clic sur la France les montre, le survol les décrit, la liste et la recherche y mènent', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url, ORDI);
  const vue = (r) => page.waitForFunction((vb) => document.querySelector('#carte .carte-svg').getAttribute('viewBox') === vb, r);
  const cadre = (r) => page.evaluate((x) => window.PDV.cartes.cadre(x).map((v) => v.toFixed(1)).join(' '), r);
  await versAtlas(page);
  assert.equal(await page.locator('#carte circle.base').count(), 0);
  await page.locator('#carte path[data-p="FR"]').click();
  await vue(await cadre('france'));
  await page.mouse.move(2, 2);   // après le recadrage, la souris pourrait se trouver sur une base
  assert.equal(await page.locator('#carte [data-carte-region="france"]').getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('#carte circle.base').count(), 31);
  assert.equal(await page.locator('#carte [data-carte-bases]').getAttribute('aria-pressed'), 'true');
  await panneau(page, /Bases aériennesEn métropoleBA 101 Toulouse/);
  assert.match(await texte(page, '#carte-legende'), /bases de l'armée de l'Air et de l'Espace/);
  await page.locator('#carte circle.cible-base[data-base="ba133"]').hover();
  await panneau(page, /BA 133 Nancy-Ochey.*EC 1\/3 « Navarre » \(Mirage 2000D\)/);
  assert.equal(await texte(page, '#carte .carte-bulle'), 'BA 133 Nancy-Ochey : Mirage 2000D, Mirage 2000B');
  await page.mouse.move(2, 2);
  await panneau(page, /Bases aériennesEn métropole/);   // la France choisie revient
  await page.click('#carte-pays [data-carte-base="ba188"]');
  await panneau(page, /BA 188 Djibouti.*EC 3\/11 « Corse »/);
  await vue(await cadre(await page.evaluate(() => window.PDV.cartes.regionDe('DJ'))));
  assert.match(await page.locator('#carte circle.base[data-base="ba188"]').getAttribute('class'), /choisie/);
  await page.click('#carte [data-carte-bases]');
  assert.equal(await page.locator('#carte circle.base').count(), 0);
  await panneau(page, /Bases aériennesEn métropole/);
  await page.fill('#carte-q', 'BA 701 Salon-de-Provence');
  await panneau(page, /BA 701 Salon-de-Provence.*Patrouille de France \(Alphajet\)/);
  await vue(await cadre('france'));
  assert.equal(await page.locator('#carte circle.base').count(), 31);
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('Atlas : toucher un onglet n\'ouvre pas la bulle des graphiques, et la case touchée de l\'organigramme ne bouge pas', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  await page.click('#nav a[href="#atlas"]');
  for (const v of ['orga', 'jeux', 'carte']) {
    const onglet = '[data-a="atlas"][data-vue="' + v + '"]';
    await page.dispatchEvent(onglet, 'pointerover');
    await page.dispatchEvent(onglet, 'pointerdown');
    await page.focus(onglet);
    assert.equal(await page.locator('#bulle:not([hidden])').count(), 0, 'pas de bulle sur l\'onglet ' + v);
    await page.click(onglet);
    assert.equal(await page.locator('#bulle:not([hidden])').count(), 0);
  }
  assert.deepEqual(await page.locator('[data-a="atlas"][data-vue]').allTextContents(), ['Carte du monde', 'Organigramme', 'Quiz']);
  const hauts = await page.locator('[data-a="atlas"][data-vue]').evaluateAll((l) => l.map((b) => Math.round(b.getBoundingClientRect().top)));
  assert.equal(new Set(hauts).size, 1, 'les trois onglets tiennent sur une ligne de téléphone');
  await page.click('[data-a="atlas"][data-vue="orga"]');
  for (const id of ['pm', 'min', 'cema', 'aae']) await page.click('[data-orga="' + id + '"]');
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const haut = async (id) => page.locator('[data-orga="' + id + '"]').evaluate((b) => Math.round(b.getBoundingClientRect().top));
  for (const id of ['cdaoa', 'cdaoa', 'aae']) {   // ouvrir le détail, le refermer, puis passer à la case du dessus
    await page.locator('[data-orga="' + id + '"]').scrollIntoViewIfNeeded();   // visible en entier : le clic ne fait pas défiler
    const avant = await haut(id);
    await page.click('[data-orga="' + id + '"]');
    assert.ok(Math.abs((await haut(id)) - avant) <= 1, 'la case ' + id + ' reste sous le doigt');
  }
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('organigramme : une pyramide qui se déplie, du président aux grands commandements, avec chaque titulaire', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  const cases = () => page.locator('#org-pyr [data-orga]').count();
  await page.click('#nav a[href="#atlas"]');
  await page.click('[data-a="atlas"][data-vue="orga"]');
  await page.waitForSelector('#org-pyr');
  assert.equal(await cases(), 3);
  assert.equal(await page.locator('#org-detail').count(), 0);
  for (const id of ['pm', 'min', 'cema', 'aae']) await page.click('[data-orga="' + id + '"]');
  assert.equal(await cases(), 26);
  assert.match(await texte(page, '[data-orga="cema"]'), /CEMA.*Général d'armée aérienne.*Fabien Mandon/s);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, 'rien ne déborde sur téléphone');
  await page.click('[data-orga="ctaae"]');
  assert.match(await texte(page, '#org-detail'), /Cyrille Duvivier.*Bordeaux-Mérignac.*septembre 2023/s);
  assert.equal(await page.locator('[data-orga="ctaae"]').getAttribute('aria-expanded'), 'true');
  await page.click('[data-orga="ctaae"]');
  assert.equal(await page.locator('#org-detail').count(), 0, 'retoucher la case referme son détail');
  await page.click('[data-orga-va="marine"]');
  assert.match(await texte(page, '#org-detail'), /Christophe Cluzel/);
  assert.equal(await page.locator('[data-orga="alfan"]').count(), 1);
  assert.equal(await page.locator('[data-orga="ctaae"]').count(), 0, 'une seule branche dépliée à la fois');
  await page.click('[data-orga-va="pr"]');
  assert.equal(await cases(), 3);
  await page.click('[data-orga-va="aae"]');
  await page.click('[data-orga="cde"]');
  await page.click('#org-detail [data-a="fiche-voir"]');
  await page.waitForSelector('#liste details[open]');
  assert.equal(await page.evaluate(() => window.location.hash), '#fiches');
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('quiz de l\'Atlas : une partie de dix questions, le score, le record gardé, la séance du jour intacte', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  await page.click('#nav a[href="#atlas"]');
  await page.click('[data-a="atlas"][data-vue="jeux"]');
  await page.waitForSelector('#jeux .jeu-choix');
  const avant = await page.evaluate(() => localStorage.getItem('pdv.progression.v1'));
  await page.click('[data-jeu="carte"]');
  for (let i = 0; i < 10; i++) {
    await page.waitForSelector('#jeux [data-jeu-rep]:not([disabled])');
    const bon = await page.evaluate(() => { const p = window.PDV.jeux.etat().p; return p.qs[p.i].bon; });
    await page.click('#jeux [data-jeu-rep="' + (i === 3 ? (bon + 1) % 4 : bon) + '"]');   // une erreur, à la quatrième
    assert.equal(await page.locator('#jeux .opt.juste').count(), 1);
    assert.equal(await page.locator('#jeux .opt.faux').count(), i === 3 ? 1 : 0);
    if (i === 0) assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, 'rien ne déborde sur téléphone');
    await page.click('#jeux [data-jeu-suite]');
  }
  assert.equal(await texte(page, '#jeux .jeu-score'), '9 sur 10');
  assert.match(await texte(page, '#jeux'), /Nouveau record\..*À revoir/);
  assert.equal(await page.locator('#jeux .jeu-rates li').count(), 1);
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('pdv.jeux.v1')).carte), 9);
  assert.equal(await page.evaluate(() => localStorage.getItem('pdv.progression.v1')), avant, 'le suivi des révisions ne bouge pas');
  await page.click('#jeux [data-jeu-menu]');
  assert.match(await texte(page, '#jeux [data-jeu="carte"]'), /Meilleur score : 9 sur 10/);
  await page.click('[data-jeu="orga"]');
  await page.keyboard.press('2');   // au clavier, 1 à 4
  assert.equal(await page.locator('#jeux [data-jeu-suite]').count(), 1);
  await page.click('[data-a="atlas"][data-vue="carte"]');
  await page.click('[data-a="atlas"][data-vue="jeux"]');
  assert.equal(await page.locator('#jeux [data-jeu-suite]').count(), 1, 'la partie en cours attend son joueur');
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('fiches : « Pour aller plus loin » ouvre l\'article Wikipédia vérifié quand la fiche en donne l\'adresse', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  await page.evaluate(() => window.PDV.test.lancer('avance', [{ id: 'af-cfa', fmt: 'decouverte' }, { id: 'ci-hugo', fmt: 'decouverte' }]));
  await page.waitForSelector('.plus-wiki a', { state: 'attached' });
  assert.equal(await page.locator('.plus-wiki a').getAttribute('href'), 'https://fr.wikipedia.org/wiki/Franc_CFA');
  await page.click('[data-a="suite"]');
  await page.waitForFunction(() => /Hugo/.test(document.querySelector('.plus-wiki a').getAttribute('href')));
  assert.match(await page.locator('.plus-wiki a').getAttribute('href'), /^https:\/\/fr\.wikipedia\.org\/w\/index\.php\?search=/);
  assert.deepEqual(erreurs, []);
  await contexte.close();
});
