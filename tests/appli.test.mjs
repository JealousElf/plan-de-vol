// Parcours principaux de l'application, dans un navigateur réel.
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { SANS_SERVICE, TELEPHONE, demarrer, jusquAuxChoix, ouvrir, preparer, repondre, semer, texte } from './aide.mjs';

let env;
before(async () => { env = await demarrer(); });
after(async () => { await env.arreter(); });

test('l\'accueil présente la séance du jour et les actualités, sans liste de maîtrise (elle est dans le carnet)', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  assert.equal(await page.locator('.check, .bloc .groupe').count(), 0);
  assert.ok(await page.locator('[data-a="jour"]').isVisible());
  assert.equal(await page.locator('#news h2').textContent(), 'Actualités');
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('séance : rien n\'enchaîne tout seul par défaut, « En savoir plus » s\'ouvre, et la séance se reprend', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  await page.click('[data-a="jour"]');
  await jusquAuxChoix(page);

  await repondre(page, false);
  await page.waitForSelector('.feuille.ko');
  assert.match(await texte(page, '.feuille .bonne'), /^Bonne réponse/);
  assert.match(await page.locator('.feuille a[data-a="flag"]').getAttribute('href'), /github\.com\/[^/]+\/[^/]+\/issues\/new\?template=erreur-fiche\.yml&title=/);
  await page.click('.feuille [data-a="suite"]');

  await jusquAuxChoix(page);
  await repondre(page, true);
  await page.waitForSelector('.feuille.ok');
  assert.equal(await page.locator('.btn.rebours').count(), 0, 'par défaut, une bonne réponse attend aussi');
  const plus = page.locator('.feuille details.plus');
  assert.equal(await plus.count(), 1);
  assert.equal(await plus.locator('.plus-corps').isVisible(), false);
  await plus.locator('summary').click();
  assert.ok(await plus.locator('.plus-corps').isVisible());
  assert.match(await plus.locator('.plus-wiki a').getAttribute('href'), /^https:\/\/fr\.wikipedia\.org\/(w\/index\.php\?search=|wiki\/)/);
  assert.equal(await plus.locator('.plus-wiki a').getAttribute('target'), '_blank');
  await page.waitForTimeout(1200);
  assert.equal(await page.locator('.feuille.ok').count(), 1);

  // on quitte en pleine séance : l'accueil propose de reprendre, même après un rechargement
  const [n, total] = (await texte(page, '.compte')).split(' / ').map(Number);
  await page.click('[data-a="quitter"]');
  await page.reload();
  await page.waitForSelector('[data-a="reprendre"]');
  assert.match(await texte(page, '.bloc.seance .chiffres'), new RegExp('question ' + (n + 1) + ' sur ' + total + '\\.$'));
  await page.click('[data-a="reprendre"]');
  await page.waitForSelector('.compte');
  assert.equal(await texte(page, '.compte'), (n + 1) + ' / ' + total);
  await page.click('[data-a="quitter"]');
  await page.click('[data-a="seance-abandon"]');
  assert.equal(await page.locator('[data-a="reprendre"]').count(), 0);
  assert.ok(await page.locator('.bloc.seance').isVisible());
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

async function finirQuiz(page) {
  for (let k = 0; k < 60 && !(await page.locator('.score').count()); k++) {
    if (await page.locator('.opt:not([disabled])').count()) { await repondre(page, true); await page.click('.feuille [data-a="suite"]'); continue; }
    if (await page.locator('[data-a="voir"]').count()) { await page.click('[data-a="voir"]'); await page.click('[data-a="auto"][data-r="ok"]'); continue; }
    await page.waitForTimeout(80);
  }
  await page.waitForSelector('.score');
}

test('séance du jour : d\'abord la lecture des nouvelles fiches, puis le quiz, qu\'on peut garder pour plus tard', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  await semer(page, { vus: 3, jours: 0 });
  assert.match(await texte(page, '.bloc.seance .chiffres'), /^10 nouvelles fiches à lire, puis un quiz de 13 questions \(10 nouvelles, 3 révisions\), \d+ min environ\.$/);
  assert.equal(await texte(page, '[data-a="jour"]'), 'Commencer la lecture');
  await page.click('[data-a="jour"]');
  for (let k = 1; k <= 10; k++) {
    assert.equal(await texte(page, '.compte'), k + ' / 10');
    assert.match(await texte(page, '.contexte'), /^Lecture du jour, /);
    assert.equal(await page.locator('.opt').count(), 0, 'aucune question pendant la lecture');
    assert.equal(await page.locator('details.plus').count(), 1);
    assert.equal(await texte(page, '.bas [data-a="suite"]'), k < 10 ? 'Suivant' : 'Terminer la lecture');
    await page.click('.bas [data-a="suite"]');
  }
  await page.waitForSelector('.pause-quiz');
  assert.match(await texte(page, '.pause-quiz .chiffres'), /^10 fiches lues\. Le quiz : 13 questions, dont 3 révisions, \d+ min environ\.$/);
  await page.click('[data-a="plus-tard"]');
  await page.waitForSelector('[data-a="reprendre"]');
  assert.equal(await texte(page, '.bloc.seance .chiffres'), 'Lecture faite. Ton quiz t\'attend : 13 questions.');
  await page.reload();
  await page.click('[data-a="reprendre"]');
  await page.waitForSelector('.compte');
  assert.equal(await texte(page, '.compte'), '1 / 13');
  assert.match(await texte(page, '.contexte'), /^Quiz du jour, /);
  await finirQuiz(page);
  await page.click('[data-a="accueil"]');
  await page.waitForSelector('.bloc.seance');
  assert.equal(await texte(page, '.bloc.seance .chiffres'), 'Séance du jour terminée.');
  assert.equal(await page.locator('[data-a="revision"]').count(), 0);
  assert.equal(await texte(page, '[data-a="avance"]'), 'Prendre de l\'avance : 10 nouvelles fiches');
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('séance du jour : exactement le nombre de nouvelles fiches réglé, puis un quiz avec toutes les révisions du jour', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  // 20 nouvelles fiches par jour, dont 7 déjà lues aujourd'hui : 13 à lire ; une quarantaine de révisions dues, toutes dans le quiz
  await semer(page, { neu: 20, oral: null });
  const dues = await page.evaluate(() => {
    const d = new Date(), jour = Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);
    const F = window.PDV.test.faits(), P = JSON.parse(localStorage.getItem('pdv.progression.v1'));
    return Object.keys(P.cards).filter((id) => F[id] && P.cards[id].b >= 1 && P.cards[id].due <= jour).length;
  });
  assert.ok(dues > 20, 'plus de révisions que l\'ancien plafond de vingt questions : ' + dues);
  const total = 13 + dues;
  assert.match(await texte(page, '.bloc.seance .chiffres'),
    new RegExp('^13 nouvelles fiches à lire, puis un quiz de ' + total + ' questions \\(13 nouvelles, ' + dues + ' révisions\\), \\d+ min environ\\.$'));
  assert.equal(await page.locator('.bloc.seance .note').count(), 0, 'ni nouvelles fiches retirées, ni révisions en attente');
  await page.click('[data-a="jour"]');
  for (let k = 0; k < 13; k++) await page.click('.bas [data-a="suite"]');
  await page.waitForSelector('.pause-quiz');
  await page.click('.bas [data-a="suite"]');
  await page.waitForSelector('.compte');
  assert.equal(await texte(page, '.compte'), '1 / ' + total);
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('révision libre : le nombre de questions se règle dans Réglages', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  await semer(page);
  await page.click('#vers-reglages');
  assert.equal(await page.locator('#r-vues').inputValue(), '10');
  assert.deepEqual(await page.locator('#r-vues option').allTextContents(), ['5 questions', '10 questions', '15 questions', '20 questions', '30 questions']);
  await page.selectOption('#r-vues', '5');
  await page.click('#nav a[href="#accueil"]');
  assert.equal(await texte(page, '.strip[data-a="vues"] .desc'), '5 questions, les fiches les plus fragiles d\'abord, sans toucher à ton planning');
  await page.click('.strip[data-a="vues"]');
  await page.waitForSelector('.ecran-seance');
  assert.equal(await page.evaluate(() => window.PDV.test.seance().items.length), 5);
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('pdv.progression.v1')).set.vues), 5);
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('test de positionnement : deux questions à choix par pack, et le nombre annoncé est celui du test', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  await page.click('#vers-reglages');
  const annonce = Number((await texte(page, '.bloc:has(h2:text-is("Test de positionnement")) .note')).match(/^(\d+) questions à choix sur toute la base, deux par pack\./)[1]);
  await page.click('[data-a="diag"]');
  await page.waitForSelector('.ecran-seance');
  const items = await page.evaluate(() => window.PDV.test.seance().items.map((it) => ({ ...it, pack: window.PDV.test.faits()[it.id].pack })));
  assert.equal(annonce, 36, 'les 18 packs, deux questions chacun');
  assert.equal(items.length, annonce);
  const parPack = {};
  for (const it of items) parPack[it.pack] = (parPack[it.pack] || 0) + 1;
  assert.equal(Object.keys(parPack).length, 18);
  assert.ok(Object.values(parPack).every((n) => n <= 2), JSON.stringify(parPack));
  assert.ok(items.every((it) => it.fmt !== 'ouverte'), 'que des questions à choix');
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('flèche retour : la fiche précédente pendant la lecture, la question précédente corrigée pendant le quiz', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  await semer(page, { vus: 3, jours: 0 });
  await page.click('[data-a="jour"]');
  assert.equal(await page.locator('[data-a="precedent"]').count(), 0, 'pas de flèche sur la première fiche');
  const premiere = await texte(page, 'h1.enonce');
  await page.click('.bas [data-a="suite"]');
  assert.equal(await texte(page, '.compte'), '2 / 10');
  await page.click('.bas .pas [data-a="precedent"]');   // à côté de « Suivant »
  assert.equal(await texte(page, '.compte'), '1 / 10');
  assert.equal(await texte(page, 'h1.enonce'), premiere);
  for (let k = 0; k < 10; k++) await page.click('.bas [data-a="suite"]');
  await page.waitForSelector('.pause-quiz');
  await page.click('.bas [data-a="precedent"]');
  assert.equal(await texte(page, '.compte'), '10 / 10', 'depuis « Place au quiz », retour à la dernière fiche lue');
  await page.click('.bas [data-a="suite"]');
  await page.click('.pause-quiz ~ .bas [data-a="suite"]');
  await page.waitForSelector('.compte');
  assert.equal(await texte(page, '.compte'), '1 / 13');
  assert.equal(await page.locator('[data-a="precedent"]').count(), 0, 'rien à revoir avant la première réponse');

  await jusquAuxChoix(page);
  await repondre(page, false);
  await page.waitForSelector('.feuille.ko');
  const corrigee = await texte(page, 'h1.enonce');
  await page.click('.feuille [data-a="suite"]');
  await page.waitForSelector('[data-a="precedent"]');
  const enCours = await texte(page, 'h1.enonce'), bas = await page.locator('.bas').innerHTML();
  await page.click('[data-a="precedent"]');
  assert.match(await texte(page, '.contexte'), /^Question précédente/);
  assert.equal(await texte(page, 'h1.enonce'), corrigee);
  assert.equal(await page.locator('.opt:not([disabled])').count(), 0, 'la réponse ne peut plus changer');
  assert.equal(await page.locator('.feuille.ko .bonne').count(), 1);
  assert.equal(await texte(page, '.feuille [data-a="revue-suite"]'), 'Retour à la question');
  await page.click('.feuille [data-a="revue-suite"]');
  assert.equal(await texte(page, 'h1.enonce'), enCours);
  assert.equal(await page.locator('.bas').innerHTML(), bas, 'la question en cours n\'a pas changé');
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('questions à écrire : citation à trous, nom, année et remise en ordre, corrigées avec indulgence', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url, { libres: 1 });
  assert.deepEqual(await page.evaluate(() => window.PDV.test.questions.libres(window.PDV.test.faits()['ci-turenne'])), ['trou', 'nom']);
  await page.evaluate(() => window.PDV.test.lancer('revision', [{ id: 'ci-napoleon-impossible', fmt: 'trou' }, { id: 'ae-guynemer', fmt: 'nom' },
    { id: 'fr-charlemagne', fmt: 'annee' }, { id: 'fr-poitiers', fmt: 'ordre' }]));

  await page.waitForSelector('#reponse');   // citation à trous
  assert.equal(await texte(page, '.auteur'), 'Napoléon Ier');
  assert.equal(await page.locator('h1.enonce .trou').count(), 1);
  await page.fill('#reponse', 'Francais');
  await page.click('.saisie [type="submit"]');
  await page.waitForSelector('.feuille.ok');
  assert.equal(await texte(page, 'h1.enonce .trou.rempli'), 'français');
  await page.click('.feuille [data-a="suite"]');

  await page.waitForSelector('#reponse');   // nom à écrire : une erreur, puis « J'avais bon »
  await page.fill('#reponse', 'Nungesser');
  await page.keyboard.press('Enter');
  await page.waitForSelector('.feuille.ko');
  assert.equal(await texte(page, '.feuille .donne'), 'Ta réponse : Nungesser');
  assert.equal(await texte(page, '.feuille .bonne'), 'Bonne réponse : Georges Guynemer');
  assert.deepEqual(await page.evaluate(() => window.PDV.test.seance().rates), ['ae-guynemer']);
  await page.click('[data-a="avais-bon"]');
  await page.waitForSelector('.feuille.ok');
  const apres = await page.evaluate(() => {
    const s = window.PDV.test.seance();
    return { rates: s.rates, items: s.items.length, ok: s.ok, carte: JSON.parse(localStorage.getItem('pdv.progression.v1')).cards['ae-guynemer'] };
  });
  assert.deepEqual({ rates: apres.rates, items: apres.items, ok: apres.ok, n: apres.carte.n, juste: apres.carte.ok, b: apres.carte.b }, { rates: [], items: 4, ok: 2, n: 1, juste: 1, b: 1 });
  assert.equal(await page.locator('[data-a="avais-bon"]').count(), 0);
  await page.click('.feuille [data-a="suite"]');

  await page.waitForSelector('#reponse');   // année à écrire : à un an près, « Presque »
  assert.equal(await texte(page, '.petit'), 'En quelle année ?');
  await page.fill('#reponse', '801');
  await page.click('.saisie [type="submit"]');
  await page.waitForSelector('.feuille.mid');
  assert.equal(await texte(page, '.feuille .verdict'), 'Presque.');
  assert.equal(await texte(page, '.feuille .bonne'), 'Bonne réponse : 800');
  await page.click('.feuille [data-a="suite"]');

  await page.waitForSelector('button.frise-item');   // remise en ordre
  assert.equal(await page.locator('button.frise-item').count(), 4);
  assert.ok(await page.locator('[data-a="ordre-ok"]').isDisabled());
  const ordre = await page.evaluate(() => { const q = window.PDV.test.seance().q, F = window.PDV.test.faits(); return q.ordre.slice().sort((a, b) => F[a].y - F[b].y); });
  for (const id of ordre) await page.click(`[data-a="ordre-tap"][data-id="${id}"]`);
  await page.click('[data-a="ordre-ok"]');
  await page.waitForSelector('.feuille.ok');
  assert.equal(await page.locator('.feuille .frise-item.juste').count(), 4);
  await page.click('.feuille [data-a="suite"]');
  await page.waitForSelector('.score');
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('réglage : passer à la suite après une bonne réponse, au délai choisi, et le choix est gardé', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url + '#reglages');
  assert.equal(await page.locator('#r-enchaine').inputValue(), '0', 'par défaut : jamais');
  await page.selectOption('#r-enchaine', '3');
  await page.reload();
  assert.equal(await page.locator('#r-enchaine').inputValue(), '3');
  await page.goto(env.url + '#accueil');
  await page.click('[data-a="jour"]');
  await jusquAuxChoix(page);
  const avant = await texte(page, '.compte');
  await repondre(page, true);
  await page.waitForSelector('.feuille.ok .btn.rebours');
  assert.equal(await page.locator('.feuille .btn.rebours').getAttribute('style'), '--rebours:3s');
  await page.waitForTimeout(1500);
  assert.equal(await page.locator('.feuille.ok').count(), 1, 'pas avant trois secondes');
  await page.waitForFunction((a) => !document.querySelector('.feuille') && document.querySelector('.compte').textContent.trim() !== a, avant, { timeout: 4000 });

  await jusquAuxChoix(page);
  await repondre(page, true);
  await page.waitForSelector('.feuille.ok .btn.rebours');
  await page.click('.feuille details.plus summary');
  await page.waitForTimeout(3500);
  assert.equal(await page.locator('.feuille.ok').count(), 1, 'ouvrir « En savoir plus » suspend l\'enchaînement');
  assert.equal(await page.locator('.btn.rebours').count(), 0);
  await page.click('.feuille .fait-r');
  assert.equal(await page.locator('.feuille.ok').count(), 1);
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('actualités : cinq cartes illustrées à faire défiler, qui ouvrent le site du média', async () => {
  const contexte = await env.navigateur.newContext({ ...TELEPHONE, serviceWorkers: 'block' });
  await contexte.route('**/config.js', (route) => route.fulfill(SANS_SERVICE));
  await preparer(contexte);
  const il = (h) => new Date(Date.now() - h * 3600000).toISOString();
  const articles = [
    { t: 'Une histoire suivie par quatre médias', u: 'https://media-a.example/1', s: 'Média A', th: 'int', d: il(2), n: 4, i: 'https://img.example/bonne.png' },
    { t: 'Une histoire de défense', u: 'https://media-b.example/2', s: 'Média B', th: 'def', d: il(5), n: 1, i: 'https://img.example/cassee.png' },
    { t: 'Une histoire sans image', u: 'https://media-c.example/3', s: 'Média C', th: 'pol', d: il(30) },
    { t: 'Une histoire d\'espace', u: 'https://media-d.example/4', s: 'Média D', th: 'aero', d: il(40), n: 2 },
    { t: 'Une cinquième histoire', u: 'https://media-e.example/5', s: 'Média E', th: 'int', d: il(50) },
    { t: 'Une sixième, de trop', u: 'https://media-f.example/6', s: 'Média F', th: 'int', d: il(60) },
  ];
  const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGP4z8DwHwAFAAH/q842iQAAAABJRU5ErkJggg==', 'base64');
  await contexte.route('https://img.example/bonne.png', (route) => route.fulfill({ contentType: 'image/png', body: PNG }));
  await contexte.route('https://img.example/cassee.png', (route) => route.abort());
  let reponse = { contentType: 'application/json', body: JSON.stringify({ maj: il(1), articles }) };
  await contexte.route('**/data/news.json', (route) => route.fulfill(reponse));
  const page = await contexte.newPage();
  const erreurs = [];
  page.on('pageerror', (e) => erreurs.push(e.message));
  await page.goto(env.url);
  await page.waitForSelector('.news-carte');
  assert.equal(await page.locator('.news-carte').count(), 5, 'cinq actualités, pas plus');
  assert.equal(await texte(page, '.news-maj'), 'Mis à jour il y a 1 h');
  const carte = page.locator('.news-carte').first();
  assert.equal(await carte.getAttribute('href'), 'https://media-a.example/1');
  assert.equal(await carte.getAttribute('target'), '_blank');
  assert.equal(await texte(page, '.news-carte .news-meta'), 'Média A, il y a 2 h');
  assert.equal(await texte(page, '.news-carte .news-reprise'), 'Racontée par 4 médias');
  await page.waitForFunction(() => { const i = document.querySelector('.news-carte img'); return i && i.complete && i.naturalWidth > 0; });
  assert.equal(await page.locator('.news-carte').first().locator('img').getAttribute('referrerpolicy'), 'no-referrer');
  await page.waitForFunction(() => document.querySelectorAll('.news-carte')[1].querySelector('.news-img.vide'));
  assert.equal(await page.locator('.news-carte').nth(1).locator('img').count(), 0, 'image introuvable : motif à la place');
  assert.equal(await page.locator('.news-carte').nth(2).locator('.news-img.vide').count(), 1);
  assert.equal(await page.locator('.news-carte').nth(2).locator('.news-reprise').count(), 0);
  assert.equal(await page.locator('#news-rail').evaluate((el) => getComputedStyle(el).overflowX), 'auto');
  assert.ok(await page.locator('#news-rail').evaluate((el) => el.scrollWidth > el.clientWidth), 'la bande défile vers le côté');

  reponse = { status: 404, body: '' };
  await page.reload();
  await page.waitForSelector('#news .note');
  assert.match(await texte(page, '#news .note'), /indisponibles|retour du réseau/);
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('citations : 57 citations, chacune avec son paragraphe « En savoir plus »', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url + '#fiches');
  await page.click('.onglets.themes [data-a="fpack"][data-p="cit"]');
  assert.equal(await page.locator('details.fiche').count(), 57);
  await page.fill('#rech', 'faire face');
  await page.locator('details.fiche summary').first().click();
  await page.locator('details.fiche[open] details.plus summary').first().click();
  assert.match(await texte(page, 'details.fiche[open] .plus-corps p'), /Guynemer/);
  assert.equal(await texte(page, 'details.fiche[open] .plus-wiki a'), 'Pour aller plus loin : Wikipédia');
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('blitz : une bonne réponse enchaîne sans fiche, une erreur montre la bonne réponse', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  await page.click('[data-a="choix"][data-m="blitz"]');
  await page.click('[data-a="go"][data-p="aae"]');
  const avant = await texte(page, '.compte');
  await repondre(page, true);
  await page.waitForFunction((a) => document.querySelector('.compte').textContent.trim() !== a, avant, { timeout: 3000 });
  assert.equal(await page.locator('.feuille').count(), 0);
  await repondre(page, false);
  await page.waitForSelector('.feuille.ko .bonne');
  await page.click('.feuille [data-a="suite"]');
  await page.click('[data-a="quitter"]');
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('frise : cinq événements à ordonner, puis correction', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  await page.click('[data-a="choix"][data-m="frise"]');
  assert.equal(await page.locator('[data-a="go"][data-p="prog"]').count(), 0, 'un pack sans assez de dates n\'est pas proposé');
  await page.click('[data-a="go"][data-p="ops"]');
  assert.equal(await page.locator('button.frise-item').count(), 5);
  for (let i = 0; i < 5; i++) await page.locator('button.frise-item').nth(i).click();
  await page.click('[data-a="frise-ok"]');
  await page.waitForSelector('[data-a="frise-suite"]');
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('fiches : onglets par thème, recherche, fiche à question', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url + '#fiches');
  await page.click('.onglets.themes [data-a="fpack"][data-p="aae"]');
  assert.equal(await page.locator('details.fiche').count(), 33);
  await page.fill('#rech', 'rafale');
  const n = await page.locator('details.fiche').count();
  assert.ok(n > 0 && n < 33);
  await page.locator('details.fiche summary').first().click();
  assert.ok(await page.locator('details.fiche[open] .fait-r').first().isVisible());
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('grand oral : deux sujets au choix, exposé en cinq temps, corrigé au format du cours, bilan enregistré', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url + '#oral');
  assert.equal(await page.locator('.tirage').count(), 2);
  const sujets = await page.locator('.tirage .sujet').allTextContents();
  assert.notEqual(sujets[0], sujets[1]);
  await page.click('[data-a="oral-go"][data-i="1"]');
  await page.waitForSelector('#minuteur');
  assert.equal(await texte(page, 'h1.sujet'), sujets[1].trim());
  await page.click('[data-a="oral-suite"]');   // de la préparation à l'exposé
  assert.equal(await page.locator('#phases i').count(), 5, 'amorce, introduction, deux parties, conclusion');
  await page.waitForFunction(() => /^Amorce/.test(document.getElementById('phase').textContent));
  for (let i = 0; i < 2; i++) await page.click('[data-a="oral-suite"]');
  assert.deepEqual(await page.locator('.corrige h3').allTextContents(), ['Amorce', 'Introduction', 'Développement', 'Conclusion', 'À mobiliser', 'Pièges']);
  assert.deepEqual([await page.locator('.plan-type > li').count(), await page.locator('.plan-type ul li').count()], [2, 4]);
  for (let c = 0; c < 4; c++) await page.click(`[data-a="note"][data-c="${c}"][data-n="3"]`);
  await page.click('[data-a="oral-save"]');
  await page.waitForSelector('.bravo');
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('pack d\'actualité : un fichier valide ajoute le thème Actualité', async () => {
  const contexte = await env.navigateur.newContext({ serviceWorkers: 'block' });
  const fait = (n) => ({ id: 'ac-test-' + n, g: 'Semaine de test', y: 2026, d: n + ' novembre 2026', t: 'Fait ' + n, q: 'Question ' + n + ' ?', a: 'Oui', x: ['Non', 'Peut-être', 'Jamais'], r: 'Résumé du fait de test numéro ' + n + '.', maj: 1 });
  await contexte.route('**/data/actu.json', (route) => route.fulfill({ contentType: 'application/json', body: JSON.stringify({ id: 'actu', theme: 'Actualité', titre: 'Actualité de la semaine', court: 'Actualité', sous: 'Test', maj: '2026-11-16', faits: [1, 2, 3].map(fait) }) }));
  const page = await contexte.newPage();
  await page.goto(env.url);
  await page.waitForFunction(() => window.PDV.packs.some((p) => p.id === 'actu'));
  await page.evaluate(() => { window.location.hash = '#fiches'; });
  await page.waitForSelector('.onglets.themes button');
  assert.deepEqual(await page.locator('.onglets.themes button').allTextContents(), ['Histoire', 'Géopolitique', 'Armées françaises', 'Culture générale', 'Actualité']);
  await contexte.close();
});

test('première ouverture : la date de l\'oral et le rythme se règlent depuis l\'accueil', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  assert.equal(await texte(page, 'h1.page-t'), 'Cap sur l\'oral');
  assert.equal(await texte(page, '.seance h2'), 'Avant le décollage');
  const champ = await page.locator('#a-exam').elementHandle();
  await page.fill('#a-exam', new Date(Date.now() + 40 * 86400000 + 43200000).toISOString().slice(0, 10));
  await page.waitForFunction(() => /^Oral dans (39|40|41) jours$/.test(document.querySelector('h1.page-t').textContent));
  assert.match(await texte(page, '.piste .numero'), /^J-(39|40|41)$/);
  assert.ok(await champ.evaluate((n) => n.isConnected), 'le champ de date ne doit pas être redessiné pendant la saisie');
  await page.selectOption('#a-neu', '15');
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('pdv.progression.v1')).set.neu), 15);
  await page.click('[data-a="jour"]');
  await page.waitForSelector('.ecran-seance');
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('carnet : prévision, calendrier, maîtrise par thème et chiffres en tableau', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  await semer(page);
  assert.match(await texte(page, '.cap-ligne'), /programme vu le \d/);
  await page.click('#nav a[href="#carnet"]');
  await page.waitForSelector('.courbe');
  assert.equal(await texte(page, '.cap .statut.ok'), 'Dans les temps');
  assert.match(await texte(page, '.cap .chiffres'), /tout le programme est vu le .+ jours avant l'oral\.$/);
  assert.match(await page.locator('.cap .g-plot').getAttribute('aria-label'), /^Repères vus au fil des jours : 170 sur \d+ aujourd'hui/);
  const futurs = 6 - ((new Date().getDay() + 6) % 7);
  assert.equal(await page.locator('.cal-grille i[data-v]').count(), 105 - futurs);
  assert.equal(await page.locator('.cal-grille i.auj').count(), 1);
  assert.equal(await page.locator('.mr .seg').count(), await page.evaluate(() => window.PDV.packs.filter((p) => p.faits.length).length));
  assert.equal(await page.locator('.tuile').count(), 7);
  assert.ok(await page.locator('.rates li').count() >= 4, 'repères qui résistent et oraux');

  // les mêmes chiffres en tableau
  await page.click('.cap .releve summary');
  assert.ok(await page.locator('.cap .releve tbody tr').count() >= 8);

  // au clavier : une semaine en arrière dans le calendrier
  await page.mouse.move(2, 2);
  await page.locator('.cal-grille i.auj').focus();
  await page.keyboard.press('ArrowLeft');
  const ilYASeptJours = new Intl.DateTimeFormat('fr-FR', { weekday: 'long' }).format(new Date());
  await page.waitForSelector('#bulle:not([hidden])');
  assert.match(await texte(page, '#bulle'), new RegExp(ilYASeptJours));

  // au pointeur : le viseur lit la courbe
  await page.locator('.cap .g-plot').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);   // le défilement ferme les bulles : on le laisse finir
  const cadre = await page.locator('.cap .g-plot').boundingBox();
  await page.mouse.move(cadre.x + cadre.width * 0.8, cadre.y + cadre.height / 2);
  await page.waitForFunction(() => /repères? vus?/.test(document.getElementById('bulle').textContent));
  assert.match(await texte(page, '#bulle'), /prévision$/);
  assert.equal(await page.locator('.cap .g-fil').isVisible(), true);
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('carnet : en retard sur le plan, le rythme conseillé s\'applique en un geste', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  // un oral assez proche pour qu'il faille passer à 20 nouveautés par jour, quel que soit le nombre de fiches
  const total = await page.evaluate(() => window.PDV.packs.reduce((t, p) => t + p.faits.length, 0));
  await semer(page, { vus: 20, jours: 2, oral: 7 + Math.ceil((total - 20) / 18), neu: 5, oraux: false });
  await page.click('#nav a[href="#carnet"]');
  assert.equal(await texte(page, '.cap .statut.attn'), 'En retard sur le plan');
  assert.equal(await texte(page, '[data-a="rythme"]'), 'Passer à 20 nouveautés par jour');
  await page.click('[data-a="rythme"]');
  assert.equal(await texte(page, '.bravo'), 'Rythme réglé sur 20 nouveautés par jour.');
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('pdv.progression.v1')).set.neu), 20);
  assert.equal(await texte(page, '.cap .statut.ok'), 'Dans les temps');
  assert.equal(await page.locator('[data-a="rythme"]').count(), 0);
  assert.match(await texte(page, '.bloc:has(> h2:text-is("Oraux blancs")) .note'), /Aucun oral blanc/);
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('quiz de séance : une erreur ne rajoute pas de question, le nombre annoncé reste fixe', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  await semer(page);
  await page.evaluate(() => {
    const F = window.PDV.test.faits(), P = JSON.parse(localStorage.getItem('pdv.progression.v1'));
    const ids = Object.keys(P.cards).filter((id) => F[id] && P.cards[id].b > 0).slice(0, 3);
    window.PDV.test.lancer('revision', ids.map((id) => ({ id, fmt: window.PDV.test.questions.qcm(F[id]), dur: false })));
  });
  for (let k = 0; k < 3; k++) {
    await page.waitForSelector('.opt:not([disabled])');
    await repondre(page, false);
    await page.waitForSelector('.feuille.ko');
    assert.equal(await page.evaluate(() => window.PDV.test.seance().items.length), 3);
    await page.click('.feuille [data-a="suite"]');
  }
  await page.waitForSelector('.score');
  assert.equal(await texte(page, '.score'), '0 / 3');
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('révision libre des fiches vues : dix fiches parmi les plus fragiles, sans toucher au planning', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  assert.equal(await page.locator('.strip[data-a="vues"][disabled]').count(), 1, 'rien à réviser avant la première séance');
  assert.match(await texte(page, '.strip[data-a="vues"]'), /Disponible après ta première séance/);
  await semer(page);
  assert.equal(await texte(page, '.strip[data-a="vues"] .desc'), '10 questions, les fiches les plus fragiles d\'abord, sans toucher à ton planning');
  assert.equal(await texte(page, '.strip[data-a="vues"] .meta'), '170 fiches vues');
  const avant = await page.evaluate(() => { const P = JSON.parse(localStorage.getItem('pdv.progression.v1')); return JSON.stringify([P.cards, P.days]); });
  await page.click('.strip[data-a="vues"]');
  await page.waitForSelector('.ecran-seance');
  const s = await page.evaluate(() => {
    const s = window.PDV.test.seance(), P = JSON.parse(localStorage.getItem('pdv.progression.v1'));
    const etapes = Object.values(P.cards).filter((c) => c.b > 0).map((c) => c.b).sort((a, b) => a - b);
    return { kind: s.kind, ids: s.items.map((i) => i.id), b: s.items.map((i) => P.cards[i.id].b), seuil: etapes[19] };
  });
  assert.equal(s.kind, 'vues');
  assert.equal(new Set(s.ids).size, 10);
  assert.ok(s.b.every((b) => b > 0 && b <= s.seuil), 'parmi les vingt fiches vues les plus fragiles : ' + s.b.join(','));
  assert.match(await texte(page, '.contexte'), /^Révision libre, /);
  await page.evaluate((ids) => {   // la même série, en questions à choix, pour y répondre faux partout
    const F = window.PDV.test.faits();
    window.PDV.test.lancer('vues', ids.map((id) => ({ id, fmt: window.PDV.test.questions.qcm(F[id]), dur: false })));
  }, s.ids);
  for (let k = 0; k < 10; k++) {
    await page.waitForSelector('.opt:not([disabled])');
    await repondre(page, false);
    await page.waitForSelector('.feuille.ko');
    await page.click('.feuille [data-a="suite"]');
  }
  await page.waitForSelector('.score');
  assert.equal(await texte(page, '.score'), '0 / 10');
  assert.match(await texte(page, '.bloc .espace'), /^Révision libre : ton planning de révision ne change pas\. Relis les fiches ratées ci-dessous\.$/);
  assert.equal(await page.locator('.rates li').count(), 10);
  const apres = await page.evaluate(() => { const P = JSON.parse(localStorage.getItem('pdv.progression.v1')); return JSON.stringify([P.cards, P.days]); });
  assert.equal(apres, avant, 'ni les fiches ni la journée n\'ont changé');
  await page.click('[data-a="erreurs"]');   // les erreurs se revoient librement aussi
  await page.waitForSelector('.ecran-seance');
  assert.equal(await page.evaluate(() => window.PDV.test.seance().kind), 'vues');
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('carnet : les repères qui résistent se retravaillent en une séance', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  await semer(page);
  await page.click('#nav a[href="#carnet"]');
  await page.waitForSelector('[data-a="faibles"]');
  const nb = await page.locator('.bloc:has(> h2:text-is("Repères qui résistent")) .rates li').count();
  assert.ok(nb >= 2 && nb <= 8);
  await page.click('[data-a="faibles"]');
  await page.waitForSelector('.ecran-seance');
  assert.equal(await page.evaluate(() => window.PDV.test.seance().items.length), nb);
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('apparence : le thème choisi est appliqué tout de suite et gardé au rechargement', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url, { colorScheme: 'light' });
  const theme = () => page.evaluate(() => document.documentElement.getAttribute('data-theme'));
  const fond = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await page.click('#sync');
  const clair = await fond();
  await page.selectOption('#r-theme', 'dark');
  assert.equal(await theme(), 'dark');
  assert.notEqual(await fond(), clair);
  await page.reload();
  await page.waitForSelector('#r-theme');
  assert.equal(await theme(), 'dark');
  assert.equal(await page.inputValue('#r-theme'), 'dark');
  await page.selectOption('#r-theme', '');
  assert.equal(await theme(), null);
  assert.equal(await fond(), clair);
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('écran large : accueil et carnet sur deux colonnes, onglets dans l\'en-tête', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url, { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
  await semer(page);
  const colonnes = () => page.evaluate(() => getComputedStyle(document.querySelector('.cols')).gridTemplateColumns.split(' ').length);
  assert.equal(await colonnes(), 2);
  const marque = await page.locator('.brand').boundingBox(), onglets = await page.locator('#nav').boundingBox();
  assert.ok(Math.abs((marque.y + marque.height / 2) - (onglets.y + onglets.height / 2)) < 8, 'la marque et les onglets partagent une ligne');
  await page.click('#nav a[href="#carnet"]');
  await page.waitForSelector('.courbe');
  assert.equal(await colonnes(), 2);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, 'aucun défilement horizontal');
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('en-tête : un bouton Réglages explicite, à côté de l\'état de synchronisation', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  assert.equal((await texte(page, '#vers-reglages')).trim(), 'Réglages');
  assert.equal(await texte(page, '#sync'), 'Progression sur cet appareil');
  const bouton = await page.locator('#vers-reglages').boundingBox(), etat = await page.locator('#sync').boundingBox();
  assert.ok(bouton.height >= 40 && bouton.x + bouton.width <= 390, 'bouton assez grand pour le doigt, sans déborder');
  assert.ok(etat.x + etat.width <= bouton.x, 'l\'état de synchronisation ne passe pas sous le bouton');
  await page.click('#vers-reglages');
  await page.waitForFunction(() => document.querySelector('h1.page-t').textContent === 'Réglages');
  assert.equal(await page.locator('#vers-reglages').getAttribute('aria-current'), 'page');
  await page.click('#nav a[href="#accueil"]');
  await page.waitForFunction(() => document.querySelector('h1.page-t').textContent !== 'Réglages');
  assert.equal(await page.locator('#vers-reglages').getAttribute('aria-current'), null);
  await page.click('[data-a="jour"]');
  await page.waitForSelector('.ecran-seance');
  assert.equal(await page.locator('#vers-reglages').isVisible(), false, 'pas de sortie accidentelle pendant une séance');
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

test('après une mise à jour, l\'accueil annonce une seule fois la version installée', async () => {
  const { contexte, page, erreurs } = await ouvrir(env.navigateur, env.url);
  assert.equal(await page.locator('.bravo').count(), 0, 'rien à annoncer à la première ouverture');
  const version = await page.evaluate(() => localStorage.getItem('pdv.version'));
  assert.match(version, /^\d+\.\d+\.\d+$/);
  await page.evaluate(() => localStorage.setItem('pdv.version', '0.9.0'));
  await page.reload();
  assert.equal(await texte(page, '.bravo'), 'Application mise à jour : version ' + version + '.');
  await page.reload();
  await page.waitForSelector('h1.page-t');
  assert.equal(await page.locator('.bravo').count(), 0);
  await page.click('#vers-reglages');
  await page.waitForSelector('#version');
  assert.equal(await texte(page, '#version'), version);
  assert.deepEqual(erreurs, []);
  await contexte.close();
});

