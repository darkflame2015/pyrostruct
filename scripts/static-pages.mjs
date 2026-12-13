import { readFile, writeFile } from 'node:fs/promises';
import { parse, serialize } from 'parse5';

// Only these routes use plain links, CSS and the shared controls.js.
// Remove a route here before adding interactivity that depends on React.
// Pricing and contact always keep the full Next.js runtime.
const staticRoutes = ['/', '/about/', '/services/'];

function* elements(node) {
  for (const child of node.childNodes ?? []) {
    if (child.tagName) yield child;
    yield* elements(child);
  }
}

function stripRuntime(html) {
  const doc = parse(html);
  const remove = [];
  let hasControls = false;

  for (const node of elements(doc)) {
    const attrs = Object.fromEntries(node.attrs.map(({ name, value }) => [name, value]));
    if (node.tagName === 'template') return null; // Incomplete streamed content.
    if (node.tagName === 'link' && attrs.as === 'script' && attrs.href?.startsWith('/_next/')) {
      remove.push(node);
    }
    if (node.tagName !== 'script' || attrs.type === 'application/ld+json') continue;
    if (attrs.src === '/controls.js') {
      hasControls = true;
      continue;
    }
    const inline = node.childNodes[0]?.value ?? '';
    if (attrs.src?.startsWith('/_next/') || /^\(?self\.__next_f[.=]/.test(inline)) {
      remove.push(node);
    } else {
      // If Next starts emitting a different script, keep the entire working page.
      return null;
    }
  }

  if (!hasControls) return null;
  for (const node of remove) {
    const siblings = node.parentNode.childNodes;
    siblings.splice(siblings.indexOf(node), 1);
  }
  return serialize(doc);
}

for (const route of staticRoutes) {
  const filename = 'out' + route + 'index.html';
  const html = await readFile(filename, 'utf8');
  const optimized = stripRuntime(html);
  if (optimized === null) {
    console.warn('Preserving Next.js runtime for unexpected markup on ' + route);
    continue;
  }
  await writeFile(filename, optimized);
  console.log('Static HTML + native controls: ' + route);
}
