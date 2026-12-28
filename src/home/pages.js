/* The first page with the map of India, and a page of its own for every city. Only for the build and the local site: see vite.config.js */
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const readJson = (path) => JSON.parse(readFileSync(path, 'utf8')),
  INDIA = readJson('src/home/india.json'),
  LABEL_LEFT = ['jaipur', 'bangalore', 'mumbai'], // the others have their name on the right
  ASIDE = { mumbai: [-0.26, -0.2], pune: [0, 0.3], hyderabad: [0.25, 0.12] }; // so close that their pins stand a little aside: in sizes of a pin

/** [{ id, name: { en, hi }, lat, lon, isIndian }] */
export const CITIES = readdirSync('cities')
  .filter((id) => existsSync(`cities/${id}/city.json`))
  .sort()
  .map((id) => {
    const { name, lat, lon, country = 'IN' } = readJson(`cities/${id}/city.json`);
    return { id, name, lat, lon, isIndian: country == 'IN' };
  });
export const isCity = (id) => CITIES.some((city) => city.id == id);

const safe = (text) => text.replace(/[&<>"]/g, (sign) => `&#${sign.charCodeAt()};`),
  named = ({ name }, tag = 'span') => `<${tag}${name.hi ? ` data-hi="${safe(name.hi)}"` : ''}>${safe(name.en)}</${tag}>`;

/** For search engines, and for a link that somebody shares. site: where it is online, or nothing */
const headOf = ({ title, text, path, picture, site }) =>
  [
    `<title>${safe(title)}</title>`,
    `<meta name="description" content="${safe(text)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="urbn3d" />`,
    `<meta property="og:title" content="${safe(title)}" />`,
    `<meta property="og:description" content="${safe(text)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...(site ? [`<link rel="canonical" href="${site}/${path}" />`, `<meta property="og:url" content="${site}/${path}" />`] : []),
    ...(site && existsSync(`public/share/${picture}.jpg`)
      ? [`<meta property="og:image" content="${site}/share/${picture}.jpg" />`]
      : []),
  ].join('\n    ');
const withHead = (html, head) => html.replace(/<!-- title and description[^>]*-->/, () => head);

const pictureOf = (id) => {
  const of = (sky) => `cities/${id}/pictures/small-${sky}.webp`;
  if (!existsSync(of('day'))) return '<span class="picture"></span>';
  return `<picture class="picture"><source srcset="/${of('night')}" media="(prefers-color-scheme: dark)" /><img src="/${of('day')}" alt="" width="480" height="300" /></picture>`;
};
const pinOf = (city) => {
  const { west, north, perLon, perLat, size } = INDIA,
    left = ((city.lon - west) * perLon) / size[0],
    top = ((north - city.lat) * perLat) / size[1],
    side = LABEL_LEFT.includes(city.id) ? ' left' : '',
    [right, down] = ASIDE[city.id] ?? [0, 0],
    at = (share, aside) =>
      aside ? `calc(${(share * 100).toFixed(2)}% + var(--size) * ${aside})` : `${(share * 100).toFixed(2)}%`;
  return `<a class="pin${side}" data-city="${city.id}" href="./${city.id}" style="left:${at(left, right)};top:${at(top, down)}">${pictureOf(city.id)}${named(city, 'b')}</a>`;
};
const mapHtml = () => {
  const [wide, high] = INDIA.size,
    islets = INDIA.islets.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" />`).join('');
  return `<nav class="map" aria-label="Map of India" style="aspect-ratio:${wide}/${high}">
        <svg viewBox="0 0 ${wide} ${high}" aria-hidden="true"><defs><g id="india"><path d="${INDIA.line}" />${islets}</g></defs><use href="#india" class="foot" y="16" /><use href="#india" class="side" y="11" /><use href="#india" class="side" y="6" /><use href="#india" class="top" /></svg>
        ${CITIES.filter(({ isIndian }) => isIndian)
          .map(pinOf)
          .join('\n        ')}
      </nav>`;
};
const listHtml = () =>
  `<ul class="cities">
        ${CITIES.map((city) => `<li><a data-city="${city.id}" href="./${city.id}">${pictureOf(city.id)}${named(city, 'b')}</a></li>`).join('\n        ')}
      </ul>`;

export const homePage = (html, site) =>
  withHead(
    html,
    headOf({
      title: 'urbn3d: Indian cities in 3D',
      text: `Fly, walk and ride the metro through ${CITIES.filter(({ isIndian }) => isIndian).length} Indian cities in 3D, in your browser. Built from open map data.`,
      ...{ path: '', picture: 'home', site },
    }),
  )
    .replace('<!-- map -->', mapHtml)
    .replace('<!-- cities -->', listHtml);
/** isFirst: it is the first page itself, on a site for one city */
export const cityPage = (html, id, site, isFirst = false) => {
  const { name } = CITIES.find((city) => city.id == id);
  return withHead(
    html,
    headOf({
      title: `${name.en} in 3D`,
      text: `Fly, walk and drive through ${name.en} in 3D: real streets, landmarks and traffic, day and night, in your browser.`,
      ...{ path: isFirst ? '' : id, picture: id, site },
    }),
  );
};
export const siteMap = (site) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', ...CITIES.map(({ id }) => id)].map((path) => `  <url><loc>${site}/${path}</loc></url>`).join('\n')}\n</urlset>\n`;
