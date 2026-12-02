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

test('carte de l\'accueil : le survol montre le pays, le clic le garde, les régions et les organisations se choisissent', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url, ORDI);
  await page.waitForSelector('#carte .carte-svg');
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

  // l'état de la carte survit à un nouvel affichage de l'accueil
  await page.click('#nav a[href="#fiches"]');
  await page.click('#nav a[href="#accueil"]');
  await page.waitForSelector('#carte .carte-svg');
  assert.equal(await page.locator('#carte-calque').inputValue(), 'otan');
  assert.match(await texte(page, '#carte-pays'), /Sanae Takaichi/);
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('carte de l\'accueil : les titres d\'actualité qui citent le pays, et ses fiches, qui s\'ouvrent', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url, ORDI);
  const il = (h) => new Date(Date.now() - h * 3600000).toISOString();
  const a = (t, u, h) => ({ t, u, s: 'Média', th: 'int', d: il(h) });
  await contexte.route('**/data/news.json', (route) => route.fulfill({ contentType: 'application/json', body: JSON.stringify({
    maj: il(1), articles: [a('Sommet à Tokyo sur la sécurité en Asie', 'https://exemple.fr/1', 5)],
    fil: [a('Le Japon commande de nouveaux missiles', 'https://exemple.fr/2', 2), a('La Corée du Sud renforce sa défense', 'https://exemple.fr/3', 1)],
  }) }));
  await page.reload();
  await page.waitForSelector('.news-carte');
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

test('carte de l\'accueil sur téléphone : un pays se touche, la bulle reste cachée', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url, { hasTouch: true });
  await page.waitForSelector('#carte .carte-svg');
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
  await page.waitForSelector('#carte');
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
