'use strict';

const search = document.querySelector('.search');
const field = document.querySelector('#query');
const matches = document.querySelector('#matches');
const results = document.querySelector('#results');
const contents = document.querySelector('nav');
const links = [...contents.querySelectorAll('a')];
const chapters = [...document.querySelectorAll('article section')];
const article = document.querySelector('article');
const mobile = window.matchMedia('(max-width: 840px)');

document.documentElement.classList.add('js');
search.hidden = false;

// Keep the project link valid if the owner chooses a different repository name.
const owner = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i)?.[1];
const project = location.pathname.split('/')[1];
if (owner && /^[\w.-]+$/.test(project) && project !== 'index.html') {
  const repository = document.querySelector('#repository');
  repository.href = 'https://github.com/' + owner + '/' + project;
  repository.hidden = false;
}

let current;
function activeChapter() {
  const y = document.querySelector('header').offsetHeight + 65;
  const index = Math.max(0, chapters.findLastIndex(section => section.getBoundingClientRect().top <= y));
  if (current === index) return;
  if (current !== undefined) links[current].removeAttribute('aria-current');
  current = index;
  const link = links[current];
  link.setAttribute('aria-current', 'location');
  if (mobile.matches) return;
  const offset = link.getBoundingClientRect().top - contents.getBoundingClientRect().top;
  if (offset < 0 || offset + link.offsetHeight > contents.clientHeight) {
    contents.scrollTop += offset - contents.clientHeight / 2;
  }
}
window.addEventListener('scroll', activeChapter, { passive: true });
activeChapter();

// Exclude the TeX annotations from snippets. Include them in the index so
// searching for a command such as \forall works alongside Cyrillic prose.
const lower = str => str.toLocaleLowerCase('bg');
const labels = links.map(link => [...link.childNodes].map(node => node.textContent).join(' · '));
const index = [...article.querySelectorAll('section h2, h3, p[id], .display')].map(el => {
  const copy = el.cloneNode(true);
  const tex = [...copy.querySelectorAll('annotation')].map(node => {
    node.remove();
    return node.textContent;
  });
  const text = copy.textContent.replace(/\s+/g, ' ').trim();
  return { el, text, label: labels[chapters.indexOf(el.closest('section'))],
    plain: lower(text), tex: lower(tex.join(' ')) };
});

function showResults() {
  const term = lower(field.value.trim());
  matches.hidden = !term;
  results.replaceChildren();
  if (!term) return;
  const found = index.filter(row => row.plain.includes(term) || row.tex.includes(term));
  const status = found.length ? 'Съвпадения · ' + found.length : 'Няма съвпадения';
  matches.querySelector('[role=status]').textContent = status;
  for (const { el, label, text, plain } of found) {
    const a = document.createElement('a');
    a.href = '#' + el.id;
    const b = document.createElement('b');
    b.textContent = label;
    a.append(b);
    const pos = plain.indexOf(term);
    const start = Math.max(0, pos - 38);
    const end = start + 130;
    if (pos >= 0) {
      const mark = document.createElement('mark');
      mark.textContent = text.slice(pos, pos + term.length);
      a.append(start ? '…' : '', text.slice(start, pos), mark, text.slice(pos + term.length, end));
    } else {
      a.append(text.slice(0, end));
    }
    if (text.length > end) a.append('…');
    results.append(a);
  }
  results.scrollTop = 0;
}
field.addEventListener('input', showResults);
field.addEventListener('focus', showResults);
results.addEventListener('click', () => { matches.hidden = true; field.blur(); });
document.addEventListener('pointerdown', e => { if (!search.contains(e.target)) matches.hidden = true; });
document.addEventListener('focusin', e => { if (!search.contains(e.target)) matches.hidden = true; });
document.addEventListener('keydown', e => {
  if (e.key === '/' && e.target !== field && !e.ctrlKey && !e.metaKey && !e.altKey) {
    e.preventDefault();
    field.focus();
    field.select();
  }
  if (!search.contains(e.target)) return;
  if (e.key === 'Escape') {
    field.focus();
    matches.hidden = true;
    field.blur();
  } else if (e.key === 'Enter' && e.target === field && !matches.hidden) {
    results.firstElementChild?.click();
  } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    const down = e.key === 'ArrowDown';
    const target = e.target === field ? results.firstElementChild :
      down ? e.target.nextElementSibling : e.target.previousElementSibling;
    (target || field).focus();
  }
});
