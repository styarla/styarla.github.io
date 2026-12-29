import assert from 'node:assert/strict';
import { readFileSync, statSync, readdirSync } from 'node:fs';
import { test } from 'node:test';

const dist = new URL('../dist/', import.meta.url);
const pages = new Map(readdirSync(dist)
  .filter(name => name.endsWith('.html'))
  .map(name => [name, readFileSync(new URL(name, dist), 'utf8')]));

test('GitHub Pages keeps the custom domain and all existing entry points', () => {
  assert.equal(readFileSync(new URL('CNAME', dist), 'utf8').trim(), 'shrinatyarla.com');
  for (const slug of ['index', 'projects', 'about', 'contact', '404', 'mastery-project',
    'ai-dashboard-for-b2h', 'issho', 'bloom', 'project-buddy', 'peer-study-app', 'dearborn-project']) {
    assert.ok(pages.has(slug + '.html'), 'Missing page ' + slug);
  }
});

test('Project Buddy has its own case study, app link and next project', () => {
  for (const page of ['projects.html', 'about.html']) {
    assert.match(pages.get(page), /href="\/project-buddy\.html"/);
  }
  const study = pages.get('project-buddy.html');
  const screens = Array.from(study.matchAll(/<a class="screen-frame" href="([^"]+)"/g), match => match[1]);
  assert.equal(new Set(screens).size, 11);
  assert.match(study, /href="https:\/\/projectbuddyy\.lovable\.app\/"/);
  assert.match(study, /href="\/mastery-project\.html"/);
  assert.match(pages.get('projects.html'), /href="\/peer-study-app\.html"/);
});

test('AI side quests groups Issho and Project Buddy once each on Work', () => {
  const work = pages.get('projects.html');
  assert.match(work, /href="#ai-side-quests"/);
  const quests = work.match(/<section[^>]+aria-labelledby="ai-side-quests"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.match(quests, /<h2[^>]*>AI side quests<\/h2>/);
  const links = html => Array.from(html.matchAll(/class="card-link" href="([^"]+)"/g), m => m[1]);
  assert.deepEqual(links(quests).sort(), ['/issho.html', '/project-buddy.html']);
  assert.equal(new Set(links(work)).size, links(work).length);
});

test('Bloom is reachable from Work and links to the Figma prototype', () => {
  assert.match(pages.get('projects.html'), /href="\/bloom\.html"/);
  assert.match(pages.get('bloom.html'), /href="https:\/\/www\.figma\.com\/make\/BRjZT6iXgeKXj9SKRisxZ0\//);
});

test('Navigation uses the supplied wordmark and only the four current destinations', () => {
  assert.ok(!pages.has('coffee-table.html'));
  for (const [name, html] of pages) {
    assert.match(html, /<a class="logo"[^>]*>\s*<img src="[^"]*shrina\.ux\.[^"]*\.svg"/, name);
    assert.doesNotMatch(html, /id="tagline"|aria-describedby="tagline"/, name);
    const nav = html.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    assert.deepEqual(Array.from(nav.matchAll(/<a href="([^"]+)"/g), m => m[1]),
      ['/index.html', '/projects.html', '/about.html', '/contact.html'], name);
    assert.doesNotMatch(html, /coffee-table\.html/);
  }
});

test('Compact navigation keeps accessible names and an active destination on each page', () => {
  for (const [name, html] of pages) {
    const nav = html.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)[1];
    const links = [...nav.matchAll(/<a href="[^"]+" aria-label="([^"]+)"([^>]*)>[\s\S]*?<span>([^<]+)<\/span>/g)];
    assert.deepEqual(links.map(m => m[1]), ['Home', 'Work', 'About', 'Contact'], name);
    for (const match of links) assert.equal(match[1], match[3], name);
    const fallback = links.filter(m => m[2].includes('data-fallback')).map(m => m[1]);
    assert.deepEqual(fallback, name === '404.html' ? ['Home'] : [], name);
    const active = links.filter(m => m[2].includes('aria-current')).map(m => m[1]);
    const page = { 'index.html': 'Home', 'about.html': 'About', 'contact.html': 'Contact' }[name];
    assert.deepEqual(active, name === '404.html' ? [] : [page ?? 'Work'], name);
  }
});

test('About has a dedicated navigation link and the homepage keeps its original anchor', () => {
  assert.match(pages.get('index.html'), /id="about"/);
  for (const [name, html] of pages) {
    const nav = html.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    const about = nav?.match(/<a href="\/about\.html"[^>]*>/)?.[0];
    assert.ok(about, name);
    assert.equal(about.includes('aria-current="page"'), name === 'about.html', name);
  }
});

for (const [name, markup] of pages) {
  const html = markup.replace(/<!--[\s\S]*?-->/g, '');
  test(name + ' has working local links, images and styles', () => {
    const source = new URL(name, dist);
    const links = Array.from(html.matchAll(/\s(?:href|src)="([^"]+)"/g), match => match[1]);
    for (const [, srcset] of html.matchAll(/\ssrcset="([^"]+)"/g)) {
      for (const item of srcset.split(',')) links.push(item.trim().split(/\s/)[0]);
    }
    assert.ok(links.length > 0);
    for (const link of links) {
      if (/^(?:[a-z]+:|\/\/)/i.test(link)) continue;
      const target = new URL(link.replace(/^\//, ''), source);
      const file = target.href.split(/[?#]/)[0];
      assert.ok(file.startsWith(dist.href) && statSync(new URL(file), { throwIfNoEntry: false })?.isFile(), link);
      if (target.hash) {
        const text = readFileSync(new URL(file), 'utf8');
        assert.ok(text.includes('id="' + decodeURIComponent(target.hash.slice(1)) + '"'), link);
      }
    }
  });
}

test('The postcard collects a message and reply details', () => {
  const form = pages.get('contact.html').match(/<form\b[\s\S]*?<\/form>/)?.[0];
  assert.ok(form);
  assert.match(form, /<textarea[^>]*name="message"[^>]*required/);
  assert.match(form, /<input[^>]*name="name"[^>]*required/);
  assert.match(form, /<input[^>]*type="email"[^>]*name="email"[^>]*required/);
  assert.match(form, /<button[^>]*type="submit"/);
});

test('Home, About and Contact share the single PDF résumé', () => {
  for (const page of ['index.html', 'about.html', 'contact.html']) {
    const html = pages.get(page);
    assert.equal(html.match(/href="\/assets\/ShrinaTyarla_Resume\.pdf"/g)?.length, 1, page);
    assert.doesNotMatch(html, /résumés|\.docx/i);
  }
  const resumes = readdirSync(new URL('assets/', dist)).filter(file => file.startsWith('ShrinaTyarla_Resume'));
  assert.deepEqual(resumes, ['ShrinaTyarla_Resume.pdf']);
});
