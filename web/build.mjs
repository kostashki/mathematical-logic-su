// The .tex chapters are the editable source. Render their small subset of
// LaTeX to static HTML and MathML so the reader also works offline.
import { readFileSync, writeFileSync } from 'node:fs';
import katex from 'katex';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const contents = [
  ['Въведение', 2],
  ['Език и формули', 2],
  ['Семантика', 13],
  ['Аксиоматика', 26],
  ['Теорема за дедукцията', 30],
  ['Правила за извод', 33],
  ['Теории', 38],
  ['Теорема на Линденбаум', 46],
  ['Пълнота и компактност', 49],
  ['Предикатно смятане', 53],
  ['Теории от първи ред', 58],
  ['Пренексна форма и скулемизация', 59],
  ['Теорема на Льовенхайм–Скулем', 63],
  ['Едноместно предикатно смятане', 64]
];

let formulas = 0;
function math(tex, displayMode = false) {
  formulas++;
  return katex.renderToString(tex, { output: 'mathml', strict: 'error', displayMode });
}

function inline(source) {
  const parts = source.split('$');
  if (parts.length % 2 === 0) throw new Error('Unclosed formula in ' + source);
  return parts.map((part, i) => {
    if (i % 2) return math(part);
    const text = escape(part).replace(/\\textbf\{([^{}]*)\}/g, '<strong>$1</strong>');
    if (/[\\{}]/.test(text)) throw new Error('Unsupported markup in ' + part);
    return text;
  }).join('');
}

function chapter(file, n) {
  const paragraphs = read('latex/' + file + '.tex').trim().split(/\n\s*\n/);
  const title = paragraphs.shift().match(/^\\section\*?\{(.+)\}$/)[1];
  const page = contents[n][1];
  let sub = 0;
  let block = 0;
  const body = paragraphs.map(p => {
    const heading = p.match(/^\\subsection\{(.+)\}$/);
    if (heading) {
      const id = n + '-' + ++sub;
      return '<h3 id="s' + id + '"><a href="#s' + id + '">' +
        n + '.' + sub + ' ' + escape(heading[1]) + '</a></h3>';
    }
    const id = 'p' + n + '-' + ++block;
    if (p.startsWith('\\[') && p.endsWith('\\]')) {
      return '<div class="display" id="' + id + '">' + math(p.slice(2, -2), true) + '</div>';
    }
    const note = p.startsWith('\\textbf{Редакторска бележка.');
    const statement = /^\\textbf\{(Теорема|Лема|Следствие|Метатеорема|Твърдение)\}/.test(p);
    const cls = note ? ' class="note"' : statement ? ' class="statement"' : '';
    return '<p id="' + id + '"' + cls + '>' + inline(p) + '</p>';
  });
  const caption = n ? 'Тема ' + String(n).padStart(2, '0') : 'Начало';
  return [
    '<section id="ch' + n + '" aria-labelledby="title' + n + '">',
    '<div class="eyebrow">' + caption + '<a href="mathematical-logic.pdf#page=' + page +
      '" target="_blank" rel="noopener">PDF · с. ' + page + ' ↗</a></div>',
    '<h2 id="title' + n + '">' + escape(title) + '</h2>', ...body, '</section>'
  ].join('\n');
}

const files = [...read('latex/main.tex').matchAll(/^\\input\{(chapters\/[^}]+)\}/gm)].map(m => m[1]);
if (files.length !== contents.length) throw new Error('Check the chapter list in web/build.mjs');
const links = contents.map(([label], n) => {
  const group = n === 1 ? 'Съждителна логика' : n === 9 ? 'Предикатна логика' : '';
  const number = n === 0 ? '§' : String(n).padStart(2, '0');
  return (group ? '<h3>' + group + '</h3>' : '') +
    '<a href="#ch' + n + '"><span>' + number + '</span>' + escape(label) + '</a>';
});
const html = read('web/template.html')
  .replace('<!-- contents -->', () => links.join('\n'))
  .replace('<!-- chapters -->', () => files.map(chapter).join('\n'));
writeFileSync(new URL('index.html', root), html);
console.log('Rendered ' + files.length + ' sections and ' + formulas + ' formulas.');
