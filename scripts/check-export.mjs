import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { parse } from 'parse5';

const routes = ['/', '/services/', '/about/', '/contact/', '/pricing/'];
const sitemap = readFileSync('out/sitemap.xml', 'utf8');
const titles = new Set();
const descriptions = new Set();

function* tags(node) {
  if (node.tagName) {
    yield {
      tag: node.tagName,
      attrs: Object.fromEntries(node.attrs.map(a => [a.name, a.value])),
      text: node.childNodes[0]?.value,
    };
  }
  for (const child of node.childNodes ?? []) yield* tags(child);
}

for (const route of routes) {
  const canonical = 'https://pyrostruct.in' + route;
  const filename = 'out' + route + 'index.html';
  const html = readFileSync(filename, 'utf8');
  const all = [...tags(parse(html))];
  const find = name => all.filter(({ tag }) => tag === name);
  const ids = new Set(all.map(el => el.attrs.id).filter(Boolean));
  const scripts = find('script');
  const sources = scripts.map(el => el.attrs.src).filter(Boolean);

  assert.equal(find('main').length, 1, route);
  assert.equal(find('h1').length, 1, route);
  assert.deepEqual(find('link').filter(el => el.attrs.rel === 'canonical').map(el => el.attrs.href), [canonical]);
  assert.ok(sitemap.includes('<loc>' + canonical + '</loc>'), canonical);
  const graph = scripts.find(el => el.attrs.type === 'application/ld+json');
  assert.ok(JSON.parse(graph.text)['@graph'].length, route);
  titles.add(find('title')[0].text);
  descriptions.add(find('meta').find(el => el.attrs.name === 'description').attrs.content);
  assert.ok(ids.has('nav-menu') && ids.has('terms') && sources.includes('/controls.js'), route);

  for (const { attrs, tag } of all) {
    const url = attrs.src || attrs.href;
    if (!url?.startsWith('/')) continue;
    const { pathname } = new URL(url, canonical);
    const file = 'out' + pathname + (pathname.endsWith('/') ? 'index.html' : '');
    assert.ok(existsSync(file), route + ' missing ' + tag + ' target ' + file);
  }

  const bytes = sources.reduce((size, src) => size + statSync('out' + src).size, 0);
  if (route === '/contact/' || route === '/pricing/') {
    assert.ok(sources.some(src => src.startsWith('/_next/')), route + ' needs hydration');
    if (route === '/contact/') assert.ok(ids.has('contact-email'));
    if (route === '/pricing/') assert.ok(find('details').some(el => el.attrs.name === 'pricing'));
  } else {
    assert.deepEqual(sources, ['/controls.js']);
    assert.ok(bytes < 2048 && !html.includes('self.__next_f'), route + ' exceeded the static page budget');
    assert.equal(find('canvas').length, 0);
  }
  console.log(route, Buffer.byteLength(html), 'HTML bytes,', bytes, 'external JS bytes');
}
assert.equal(titles.size, routes.length);
assert.equal(descriptions.size, routes.length);
assert.ok(readFileSync('out/robots.txt', 'utf8').includes('Sitemap: https://pyrostruct.in/sitemap.xml'));
assert.ok(existsSync('out/images/flame.svg'));
