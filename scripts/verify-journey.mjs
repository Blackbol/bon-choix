// Rejoue le parcours sur le bundle construit (dist/), pas sur les sources.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { JSDOM } from 'jsdom';

const dist = resolve('dist');
const html = readFileSync(resolve(dist, 'index.html'), 'utf8');
const jsName = html.match(/assets\/(index-[^"]+\.js)/)[1];
const cssName = html.match(/assets\/(index-[^"]+\.css)/)[1];
const js = readFileSync(resolve(dist, 'assets', jsName), 'utf8');
const css = readFileSync(resolve(dist, 'assets', cssName), 'utf8');

console.log(`bundle: ${jsName} (${js.length} o), ${cssName} (${css.length} o)`);
console.log('zones cliquables dans le bundle :', (js.match(/hotspot/g) || []).length, 'occurrences');

const dom = new JSDOM(html, { runScripts: 'outside-only', url: 'https://x.test/' });
dom.window.eval(js);

const doc = dom.window.document;
const root = doc.getElementById('app');
const click = (n) => { if (!n) throw new Error('introuvable'); n.click(); };
const spots = () => [...root.querySelectorAll('button.hotspot')];

console.log('titre:', doc.querySelector('h1')?.textContent);
click(root.querySelector('.btn'));
console.log('scene:', root.querySelector('.scene')?.textContent);
console.log('zones sur la premiere question:', spots().length);
console.log('premiere zone aria-label:', spots()[0]?.getAttribute('aria-label'));
console.log('position:', spots()[0]?.style.left, spots()[0]?.style.top);
console.log('legendre:', [...root.querySelectorAll('.legend li')].map((li) => li.textContent).join(' | '));

// Reponse puis question suivante, jusqu'au resultat.
for (let i = 0; i < 8; i += 1) {
  click(spots()[3]);
  if (i === 0) {
    console.log('apres clic zone 4 -> marque correcte :', !!root.querySelector('.hotspot.correct'));
    console.log('zones desactivees :', spots().every((b) => b.disabled));
  }
  click(root.querySelector('.reveal .btn'));
}
console.log('score:', root.querySelector('.score')?.textContent);
console.log('recap lignes:', root.querySelectorAll('.recap li').length);
void css;