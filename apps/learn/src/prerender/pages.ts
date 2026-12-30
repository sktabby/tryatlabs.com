import { universes } from '../data/content';
import { seoForPath, SITE_NAME, SITE_URL, OG_IMAGE } from '../lib/seo';
import type { Block, Task } from '../data/types';
import { taskPreviewBlocks } from '../components/TaskPreview';
import { privacyIntro, privacySections } from '../lib/privacyContent';

// ---------------------------------------------------------------------------
// Build-time only: turn the content tree into a flat list of pages, each with
// real, crawlable HTML (headings, lesson text, internal links) plus JSON-LD
// (Course / LearningResource + BreadcrumbList). scripts/prerender.mjs injects
// each page's bodyHtml into #root and its head tags into the built index.html.
// The client app then boots and replaces #root with the interactive UI.
// ---------------------------------------------------------------------------

export interface PrerenderPage {
  path: string;
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  bodyHtml: string;
  jsonLd: string[];
}

type Crumb = { href?: string; label: string };

const esc = (s: string): string =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const link = (href: string, text: string): string => `<a href="${href}">${esc(text)}</a>`;

const listItem = (inner: string, blurb: string): string => `<li>${inner} — ${esc(blurb)}</li>`;

function breadcrumbHtml(trail: Crumb[]): string {
  return `<nav>${trail.map((c) => (c.href ? link(c.href, c.label) : esc(c.label))).join(' › ')}</nav>`;
}

function breadcrumbLd(trail: Crumb[]): object {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: SITE_URL + (c.href === '/' ? '/' : c.href) } : {}),
    })),
  };
}

// Lesson text marks inline code with backticks, as in LessonBody.tsx.
const rich = (s: string): string => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');

/** Exercises as plain HTML: the questions only, matching what locked planets show. */
function renderTasks(tasks: Task[]): string {
  if (tasks.length === 0) return '';
  return `<h2>Practice exercises</h2>${tasks
    .map((t, i) => `<h3>${esc(t.title ?? `Exercise ${i + 1}`)}</h3>${renderBlocks(taskPreviewBlocks(t))}`)
    .join('')}`;
}

function renderBlocks(blocks: Block[]): string {
  return blocks
    .map((b) => {
      switch (b.kind) {
        case 'p':
        case 'callout':
          return `<p>${rich(b.text)}</p>`;
        case 'h':
          return `<h2>${esc(b.text)}</h2>`;
        case 'code':
          return `<pre><code>${esc(b.code)}</code></pre>`;
        case 'list':
          return `<ul>${b.items.map((i) => `<li>${rich(i)}</li>`).join('')}</ul>`;
        default:
          return '';
      }
    })
    .join('');
}

export function collectPages(): PrerenderPage[] {
  const pages: PrerenderPage[] = [];
  const org = { '@type': 'Organization', name: SITE_NAME, url: SITE_URL };

  const add = (path: string, bodyHtml: string, jsonLdObjs: object[]) => {
    const seo = seoForPath(path);
    pages.push({
      path,
      title: seo.title,
      description: seo.description,
      canonical: seo.canonical,
      ogImage: OG_IMAGE,
      bodyHtml,
      jsonLd: jsonLdObjs.map((o) => JSON.stringify({ '@context': 'https://schema.org', ...o })),
    });
  };

  // --- Home ---------------------------------------------------------------
  const homeDesc = seoForPath('/').description;
  add(
    '/',
    `<h1>Explore knowledge as a universe</h1>
     <p>${esc(homeDesc)}</p>
     <h2>Universes</h2>
     <ul>${universes
       .map((u) =>
         listItem(u.active ? link(`/u/${u.id}`, u.name) : `${esc(u.name)} (coming soon)`, u.tagline)
       )
       .join('')}</ul>`,
    [{ '@type': 'WebSite', name: SITE_NAME, url: SITE_URL, description: homeDesc }, org]
  );

  // --- Dashboard ----------------------------------------------------------
  add(
    '/dashboard',
    `<h1>Your progress</h1>
     <p>Your XP, level, badges, streak and completion across every universe. Progress is saved in your browser.</p>
     ${link('/', 'Back to the multiverse')}`,
    [{ '@type': 'WebPage', name: 'Your progress', url: seoForPath('/dashboard').canonical }]
  );

  // --- Privacy policy -----------------------------------------------------
  add(
    '/privacy',
    `<h1>Privacy policy</h1>
     <p>${esc(privacyIntro)}</p>
     ${privacySections
       .map((s) => `<h2>${esc(s.heading)}</h2>${s.body.map((p) => `<p>${esc(p)}</p>`).join('')}`)
       .join('')}
     ${link('/', 'Back to the multiverse')}`,
    [{ '@type': 'WebPage', name: 'Privacy policy', url: seoForPath('/privacy').canonical }]
  );

  // --- Universes → galaxies → systems → planets ---------------------------
  for (const u of universes) {
    if (!u.active) continue;
    const ubase = `/u/${u.id}`;
    const uTrail: Crumb[] = [{ href: '/', label: 'Multiverse' }, { label: u.name }];
    add(
      ubase,
      `${breadcrumbHtml(uTrail)}
       <h1>${esc(u.name)}</h1>
       <p>${esc(u.tagline)}</p>
       <h2>Galaxies</h2>
       <ul>${u.galaxies
         .map((g) =>
           listItem(
             !g.comingSoon && g.systems.length > 0
               ? link(`${ubase}/${g.id}`, g.name)
               : `${esc(g.name)} (coming soon)`,
             g.description
           )
         )
         .join('')}</ul>`,
      [
        { '@type': 'Course', name: u.name, description: u.tagline, provider: org, url: seoForPath(ubase).canonical },
        breadcrumbLd(uTrail),
      ]
    );

    for (const g of u.galaxies) {
      if (g.comingSoon || g.systems.length === 0) continue;
      const gbase = `${ubase}/${g.id}`;
      const gTrail: Crumb[] = [
        { href: '/', label: 'Multiverse' },
        { href: ubase, label: u.name },
        { label: g.name },
      ];
      add(
        gbase,
        `${breadcrumbHtml(gTrail)}
         <h1>${esc(g.name)}</h1>
         <p>${esc(g.description)}</p>
         <h2>Modules</h2>
         <ul>${g.systems.map((s) => listItem(link(`${gbase}/${s.id}`, s.name), s.blurb)).join('')}</ul>`,
        [
          {
            '@type': 'Course',
            name: g.name,
            description: g.description,
            provider: org,
            isPartOf: { '@type': 'Course', name: u.name },
            url: seoForPath(gbase).canonical,
          },
          breadcrumbLd(gTrail),
        ]
      );

      for (const s of g.systems) {
        const sbase = `${gbase}/${s.id}`;
        const sTrail: Crumb[] = [
          { href: '/', label: 'Multiverse' },
          { href: ubase, label: u.name },
          { href: gbase, label: g.name },
          { label: s.name },
        ];
        add(
          sbase,
          `${breadcrumbHtml(sTrail)}
           <h1>${esc(s.name)}</h1>
           <p>${esc(s.blurb)}</p>
           <h2>Lessons</h2>
           <ul>${s.planets.map((p) => listItem(link(`/planet/${p.id}`, p.name), p.intro)).join('')}</ul>`,
          [
            {
              '@type': 'Course',
              name: s.name,
              description: s.blurb,
              provider: org,
              isPartOf: { '@type': 'Course', name: g.name },
              url: seoForPath(sbase).canonical,
            },
            breadcrumbLd(sTrail),
          ]
        );

        for (const p of s.planets) {
          const ppath = `/planet/${p.id}`;
          const pTrail: Crumb[] = [
            { href: '/', label: 'Multiverse' },
            { href: ubase, label: u.name },
            { href: gbase, label: g.name },
            { href: sbase, label: s.name },
            { label: p.name },
          ];
          add(
            ppath,
            `${breadcrumbHtml(pTrail)}
             <article>
               <h1>${esc(p.name)}</h1>
               <p>${rich(p.intro)}</p>
               ${renderBlocks(p.body)}
               ${renderTasks(p.tasks)}
             </article>
             <p>${link(sbase, `More lessons in ${s.name}`)}</p>`,
            [
              {
                '@type': 'LearningResource',
                name: p.name,
                description: p.intro,
                learningResourceType: p.type,
                educationalLevel: 'beginner',
                provider: org,
                isPartOf: { '@type': 'Course', name: g.name },
                url: seoForPath(ppath).canonical,
              },
              breadcrumbLd(pTrail),
            ]
          );
        }
      }
    }
  }

  return pages;
}
