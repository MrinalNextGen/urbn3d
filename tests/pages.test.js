import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { CITIES, cityPage, homePage, siteMap } from '../src/home/pages.js';

const SITE = 'https://example.org',
  india = JSON.parse(readFileSync('src/home/india.json', 'utf8')),
  home = homePage(readFileSync('index.html', 'utf8'), SITE),
  page = readFileSync('city.html', 'utf8');

test('the first page links to every city, and every Indian city has a pin on the map', () => {
  for (const { id, isIndian, lat, lon } of CITIES) {
    const links = home.split(`href="./${id}"`).length - 1;
    assert.equal(links, isIndian ? 2 : 1, id);
    if (!isIndian) continue;
    const x = (lon - india.west) * india.perLon,
      y = (india.north - lat) * india.perLat;
    assert.ok(x > 0 && x < india.size[0] && y > 0 && y < india.size[1], `${id} is on the map`);
  }
});
test('every city has a page of its own', () => {
  for (const { id, name } of CITIES) {
    const html = cityPage(page, id, SITE);
    assert.ok(html.includes(`<title>${name.en} in 3D</title>`), id);
    assert.ok(html.includes(`<link rel="canonical" href="${SITE}/${id}" />`), id);
    assert.ok(siteMap(SITE).includes(`<loc>${SITE}/${id}</loc>`), id);
  }
});
test('the first page is complete in Hindi', () => {
  const missing = CITIES.filter(({ isIndian, name }) => isIndian && !name.hi).map(({ id }) => id);
  assert.deepEqual(missing, []);
});
test('a shared link has its picture', () => {
  const pages = [home, ...CITIES.filter(({ isIndian }) => isIndian).map(({ id }) => cityPage(page, id, SITE))];
  for (const html of pages) {
    const [, picture] = html.match(/og:image" content="[^"]*\/share\/(\w+)\.jpg"/) ?? [];
    assert.ok(picture && existsSync(`public/share/${picture}.jpg`), html.match(/<title>.*<\/title>/)[0]);
  }
});
