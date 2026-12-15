// Reads the content the admin page edits (content/*). Server-only: used at build time.
import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { Marked, type Tokens } from 'marked';
import settingsData from '@/content/settings.json';
import type { Piece } from './site';

const dir = (name: string) => path.join(process.cwd(), 'content', name);

function readFolder(name: string) {
  const d = dir(name);
  if (!fs.existsSync(d)) return [];
  return fs
    .readdirSync(d)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(d, f), 'utf8'));
      return { slug: f.replace(/\.md$/, ''), data: data as Record<string, unknown>, body: content.trim() };
    });
}

const str = (v: unknown, fallback = '') => (v === undefined || v === null ? fallback : String(v));
const list = (v: unknown) => (Array.isArray(v) ? v.map((x) => String(x)) : []);

function toDate(v: unknown): Date | null {
  if (v instanceof Date) return v;
  if (typeof v === 'string' && v) {
    const d = new Date(v);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  return null;
}
const monthYear = (d: Date | null) =>
  d ? d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }) : '';
const fullDate = (d: Date | null) =>
  d ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : '';

// Markdown: a quote that starts with a bold line on its own is shown as a definition card.
const md = new Marked({
  gfm: true,
  renderer: {
    blockquote(this: { parser: { parse(t: Tokens.Generic[]): string; parseInline(t: Tokens.Generic[]): string } }, token: Tokens.Blockquote) {
      const [first, ...rest] = token.tokens as Tokens.Generic[];
      const inner = first?.type === 'paragraph' ? (first.tokens as Tokens.Generic[]) : [];
      if (inner.length === 1 && inner[0].type === 'strong' && rest.length) {
        return `<dl class="def"><dt>${this.parser.parseInline(inner[0].tokens as Tokens.Generic[])}</dt><dd>${this.parser.parse(rest)}</dd></dl>\n`;
      }
      return `<blockquote>${this.parser.parse(token.tokens as Tokens.Generic[])}</blockquote>\n`;
    },
  },
});
export const renderMarkdown = (s: string) => md.parse(s, { async: false }) as string;

/* Essays */
export type Essay = {
  slug: string;
  kind: 'Essay' | 'Prologue';
  title: string;
  dek: string;
  summary?: string;
  card: string;
  date: string;
  sortDate: number;
  length: string;
  concepts: { term: string; text: string }[];
  substack?: string;
  tags: string[];
  html: string;
  // Optional publication details (used by newer essays).
  isoDate?: string;
  category?: string;
  reference?: string;
  quote?: string;
  seoTitle?: string;
  metaDescription?: string;
  share: boolean;
};

export function getEssays(): Essay[] {
  return readFolder('essays')
    .filter((e) => e.data.draft !== true)
    .map(({ slug, data, body }) => {
      const d = toDate(data.date);
      return {
        slug,
        kind: data.kind === 'Prologue' ? 'Prologue' : 'Essay',
        title: str(data.title, slug),
        dek: str(data.dek),
        summary: data.summary ? str(data.summary) : undefined,
        card: str(data.card) || [str(data.dek), str(data.summary)].filter(Boolean).join(' '),
        date: data.exact_date === true ? fullDate(d) : monthYear(d),
        sortDate: d?.getTime() ?? 0,
        length: str(data.length),
        concepts: Array.isArray(data.concepts)
          ? (data.concepts as { term?: unknown; text?: unknown }[]).map((c) => ({ term: str(c.term), text: str(c.text) }))
          : [],
        substack: data.substack ? str(data.substack) : undefined,
        tags: list(data.tags),
        html: renderMarkdown(body),
        isoDate: d ? d.toISOString().slice(0, 10) : undefined,
        category: data.category ? str(data.category) : undefined,
        reference: data.reference ? str(data.reference) : undefined,
        quote: data.quote ? str(data.quote) : undefined,
        seoTitle: data.seo_title ? str(data.seo_title) : undefined,
        metaDescription: data.meta_description ? str(data.meta_description) : undefined,
        share: data.share === true || Boolean(data.quote),
      } satisfies Essay;
    })
    .sort((a, b) => b.sortDate - a.sortDate);
}

/* Poems */
export type Poem = {
  number: number;
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  city: string;
  themes: string;
  excerpt: string;
  text: string;
};

export function getPoems(): Poem[] {
  return readFolder('poems')
    .filter((p) => p.data.draft !== true)
    .map(({ slug, data, body }) => ({
      number: Number(data.number) || 999,
      slug,
      title: str(data.title, slug),
      subtitle: str(data.subtitle),
      date: str(data.date),
      city: str(data.city),
      themes: str(data.themes),
      excerpt: str(data.excerpt) || body.split(/\n\s*\n/)[0],
      text: body,
    }))
    .sort((a, b) => a.number - b.number);
}

/* Work & projects */
export type Work = {
  slug: string;
  title: string;
  area: string;
  years: string;
  order: number;
  summary: string;
  cover?: string;
  video?: string;
  poster?: string;
  captions?: string;
  link?: string;
  cta: string;
  href: string; // where the card goes
  ownPage: boolean;
  html: string;
};

export function getWork(): Work[] {
  return readFolder('work')
    .filter((w) => w.data.draft !== true)
    .map(({ slug, data, body }) => {
      const page = str(data.page).trim();
      const opt = (k: string) => (data[k] ? str(data[k]) : undefined);
      return {
        slug,
        title: str(data.title, slug),
        area: str(data.area, 'Work'),
        years: str(data.years),
        order: Number(data.order) || 99,
        summary: str(data.summary),
        cover: opt('cover'),
        video: opt('video'),
        poster: opt('poster'),
        captions: opt('captions'),
        link: opt('link'),
        cta: str(data.cta) || (data.video ? 'Watch' : 'View the project'),
        href: page || `/work/${slug}`,
        ownPage: !page,
        html: renderMarkdown(body),
      };
    })
    .sort((a, b) => a.order - b.order);
}

/* Site settings: announcement bar and talks */
export type Talk = { date: string; title: string; place: string; kind: string };
export const settings = settingsData as {
  announcement: { show: boolean; text: string; linkText?: string; link?: string };
  talks: Talk[];
};

/* The writing index: built from the essays and poems, plus the research proposal. */
export function getPieces(): Piece[] {
  const poems = getPoems();
  const essays: Piece[] = getEssays().map((e) => ({
    kind: e.kind,
    date: e.date,
    title: e.title,
    text: e.card,
    tags: e.tags,
    href: `/writing/${e.slug}`,
    status: 'Read',
  }));
  return [
    ...essays,
    {
      kind: 'Poems',
      date: '2023–2026',
      title: 'The Poems: A Collection',
      text: `${poems.length} poems so far. On belonging, observation, the threshold of living, and the textures of ordinary life seen from the outside in.`,
      tags: ['Belonging', 'Semblance', 'Prague', 'Observation'],
      href: '/poems',
      status: 'Browse',
    },
    {
      kind: 'Research',
      date: 'Prospective',
      title: 'PhD Proposal: Epistemic Identity in AI-Mediated Environments',
      text: 'Submission-ready qualitative longitudinal study. Post-phenomenological framework. Interpretive Phenomenological Analysis across 15 participants over 18 months.',
      tags: ['IPA', 'Post-phenomenology', 'STS', 'Prospective PhD'],
      href: '/academic',
      status: 'View',
    },
  ];
}
