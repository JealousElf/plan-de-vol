#!/usr/bin/env node
// Fond de carte et drapeaux de Plan de vol. Ne sert qu'à régénérer carte/monde.js et carte/drapeaux/ :
//   mkdir /tmp/carte && cd /tmp/carte && npm init -y && npm i world-atlas@2 topojson-client@3 topojson-simplify@3 d3-geo@3 i18n-iso-countries@7 flag-icons@7 polygon-clipping@0.15
//   node <dépôt>/outils/carte.mjs
// Sources : Natural Earth 1:50 m (domaine public, paquet world-atlas), drapeaux flag-icons (licence MIT, voir carte/drapeaux/LICENCE).
// Natural Earth dessine les frontières de fait ; la carte suit les positions de la France et de l'ONU : la Crimée est rendue à l'Ukraine,
// le Sahara occidental est tracé en entier (territoire non autonome), le Somaliland et le nord de Chypre sont fondus dans leur État.
import { createRequire } from 'node:module';
import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const depot = join(dirname(fileURLToPath(import.meta.url)), '..');
const req = createRequire(join(process.env.CARTE_MODULES || join(process.cwd(), 'node_modules'), 'x.js'));
const charger = async (m) => import(pathToFileURL(req.resolve(m)).href);
const topo = await charger('topojson-client');
const simp = await charger('topojson-simplify');
const geo = await charger('d3-geo');
const iso = req('i18n-iso-countries');
const pc = (await charger('polygon-clipping')).default;

const L = 1000, GARDER = 0.15, PETIT = 9;   // largeur, part des points gardés, aire (px²) sous laquelle un pays reçoit un point cliquable
const t0 = JSON.parse(readFileSync(req.resolve('world-atlas/countries-50m.json'), 'utf8'));
const pre = simp.presimplify(t0);
const t = simp.simplify(pre, simp.quantile(pre, GARDER));
const fc = topo.feature(t, t.objects.countries);
// Rattachements : territoires sans code ISO dans Natural Earth.
const RATTACHE = { 'Somaliland': 'SO', 'N. Cyprus': 'CY', 'Kosovo': 'XK' };
const ECARTE = new Set(['010', 'Siachen Glacier', 'Indian Ocean Ter.']);   // Antarctique, glacier disputé, minuscules territoires australiens
const code = (f) => RATTACHE[f.properties.name] || (f.id ? iso.numericToAlpha2(f.id) : null);
const garde = fc.features.filter((f) => !ECARTE.has(f.id) && !ECARTE.has(f.properties.name) && code(f));
// Les polygones de chaque code, en longitude et latitude.
const polys = {};
for (const f of garde) { const g = f.geometry, c = code(f); (polys[c] = polys[c] || []).push(...(g.type === 'Polygon' ? [g.coordinates] : g.coordinates)); }
const contient = (p, pt) => geo.geoContains({ type: 'Polygon', coordinates: p }, pt);
const centreDe = (p) => geo.geoCentroid({ type: 'Polygon', coordinates: p });
// d3 veut l'anneau extérieur dans le sens des aiguilles d'une montre, polygon-clipping rend l'inverse.
const pourD3 = (mp) => mp.map((p) => { const q = p.map((r) => r.slice().reverse()); return geo.geoArea({ type: 'Polygon', coordinates: q }) > 2 * Math.PI ? p : q; });
// Crimée : rendue à l'Ukraine (Natural Earth la rattache à la Russie).
const iC = polys.RU.findIndex((p) => contient(p, [34.1, 44.95]));
if (iC < 0) throw new Error('Crimée introuvable');
polys.UA.push(...polys.RU.splice(iC, 1));
// Sahara occidental : Natural Earth ne garde à part que l'est du mur de sable ; on y rend la partie tenue par le Maroc, au sud de 27° 40' N.
const BANDE = [[[-20, 20], [-8.5, 20], [-8.5, 27 + 2 / 3], [-20, 27 + 2 / 3], [-20, 20]]];
polys.EH = pc.union(polys.EH, pc.intersection(polys.MA, BANDE));
polys.MA = pc.difference(polys.MA, BANDE);
// Les rattachements sans frontière intérieure.
for (const c of ['UA', 'SO', 'CY']) polys[c] = pc.union(polys[c]);
for (const c of ['UA', 'SO', 'CY', 'EH', 'MA']) polys[c] = pourD3(polys[c]);
// Outre-mer français : chaque département ou région à part, pour le nommer au survol.
const DROM = { GF: [-56, -51, 1, 6], GP: [-62, -60.9, 15.8, 16.6], MQ: [-61.3, -60.7, 14.3, 15], RE: [55, 56, -21.5, -20.8], YT: [44.9, 45.4, -13.1, -12.5] };
for (const p of polys.FR.splice(0)) {
  const [lon, lat] = centreDe(p), c = Object.keys(DROM).find((k) => { const b = DROM[k]; return lon >= b[0] && lon <= b[1] && lat >= b[2] && lat <= b[3]; });
  (polys[c || 'FR'] = polys[c || 'FR'] || []).push(p);
}
const proj = geo.geoNaturalEarth1().fitWidth(L, { type: 'Sphere' });
const chemin = geo.geoPath(proj).digits(1);
const forme = (c) => ({ type: 'Feature', geometry: { type: 'MultiPolygon', coordinates: polys[c] } });
let y0 = Infinity, y1 = -Infinity;
for (const c of Object.keys(polys)) { const b = chemin.bounds(forme(c)); y0 = Math.min(y0, b[0][1]); y1 = Math.max(y1, b[1][1]); }
y0 = Math.floor(y0) - 4; y1 = Math.ceil(y1) + 4;
const decale = (d) => d.replace(/(-?\d+(?:\.\d)?),(-?\d+(?:\.\d)?)/g, (m, x, y) => x + ',' + (Math.round((+y - y0) * 10) / 10));
const d = {}, aire = {}, centre = {};
for (const c of Object.keys(polys).sort()) {
  for (const p of polys[c]) {
    const f = { type: 'Polygon', coordinates: p }, chem = chemin(f);
    if (!chem) continue;
    d[c] = (d[c] || '') + decale(chem);
    const a = chemin.area(f);
    if (!aire[c] || a > aire[c]) { aire[c] = a; const k = chemin.centroid(f); centre[c] = [Math.round(k[0] * 10) / 10, Math.round((k[1] - y0) * 10) / 10]; }
  }
}
// Centre géographique de chaque code (longitude, latitude) : cartes.js s'en sert pour choisir la région à montrer.
const cg = {};
for (const c of Object.keys(d)) { const g = geo.geoCentroid(forme(c)); cg[c] = [Math.round(g[0] * 10) / 10, Math.round(g[1] * 10) / 10]; }
const pts = {};
for (const c of Object.keys(d)) if (aire[c] < PETIT) pts[c] = centre[c];
// États absents du 1:50 m : un point à leur capitale.
const MANUELS = { TV: [179.19, -8.52] };   // Tuvalu, Funafuti
if (!d.YT) MANUELS.YT = [45.17, -12.82];   // Mayotte, si son contour a disparu à la simplification
for (const [c, [lon, lat]] of Object.entries(MANUELS)) { const p = proj([lon, lat]); pts[c] = [Math.round(p[0] * 10) / 10, Math.round((p[1] - y0) * 10) / 10]; cg[c] = [lon, lat]; }
// Contrôle de la projection refaite dans cartes.js : quelques points de référence.
const essais = [[2.35, 48.86], [-74, 40.7], [116.4, 39.9], [151.2, -33.9], [-43.2, -22.9], [37.6, 55.75]].map(([lon, lat]) => {
  const p = proj([lon, lat]); return [lon, lat, Math.round(p[0] * 10) / 10, Math.round((p[1] - y0) * 10) / 10];
});
const sortie = { l: L, h: y1 - y0, k: proj.scale(), tx: proj.translate()[0], ty: proj.translate()[1] - y0, d, pts, c: cg, essais };
writeFileSync(join(depot, 'carte', 'monde.js'),
  '/* Fond de carte : Natural Earth 1:50 m (domaine public), simplifié, projection Natural Earth. Fichier produit par outils/carte.mjs. */\n' +
  'window.PDV = window.PDV || { packs: [], sujets: [] };\nwindow.PDV.monde = ' + JSON.stringify(sortie) + ';\n');
// Drapeaux : un fichier par code, chargé seulement quand on le montre.
const dossier = join(depot, 'carte', 'drapeaux');
rmSync(dossier, { recursive: true, force: true }); mkdirSync(dossier, { recursive: true });
const source = join(dirname(req.resolve('flag-icons/package.json')), 'flags', '4x3');
let octets = 0, manquants = [];
for (const c of new Set([...Object.keys(d), ...Object.keys(pts)])) {
  if (c === 'EH') continue;   // Sahara occidental : territoire non autonome, l'appli ne montre pas de drapeau
  const f = join(source, c.toLowerCase() + '.svg');
  if (existsSync(f)) { copyFileSync(f, join(dossier, c.toLowerCase() + '.svg')); octets += readFileSync(f).length; } else manquants.push(c);
}
copyFileSync(join(dirname(req.resolve('flag-icons/package.json')), 'LICENSE'), join(dossier, 'LICENCE'));
console.log('pays', Object.keys(d).length, 'points', Object.keys(pts).length, 'monde.js', readFileSync(join(depot, 'carte', 'monde.js')).length, 'octets ; drapeaux', octets, 'octets ; sans drapeau :', manquants.join(' '));
console.log('petits :', Object.keys(pts).join(' '));
