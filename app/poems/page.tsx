import type { Metadata } from 'next';
import Link from 'next/link';
import { getPoems } from '@/lib/content';

const poems = getPoems();

export const metadata: Metadata = { title: 'The Poems', description: 'A collection by Lettered O’el. Written across cities and years.' };

export default function Poems() {
  const cities = [...new Set(poems.map((p) => p.city))].join(' · ');
  return (
    <>
      <section className="hero wrap">
        <h1 className="display">The Poems.</h1>
        <p className="sub intro muted">
          Written across cities and years. On belonging, observation, the threshold of living, and the textures of
          ordinary life seen from the outside in.
        </p>
        <p className="meta" style={{ justifyContent: 'center' }}><span className="num">{poems.length} poems</span><span>{cities}</span><span>Byline: Lettered O&rsquo;el</span></p>
      </section>
      <section className="wrap" style={{ paddingBottom: 'clamp(72px, 9vw, 112px)' }}>
        <ul className="poem-list">
          {poems.map((p) => (
            <li key={p.slug}>
              <Link href={`/poems/${p.slug}`} className="poem-row">
                <div>
                  <h2 className="h3">{p.title}</h2>
                  <p className="small muted" style={{ marginTop: 8 }}>{p.subtitle}</p>
                  <p className="small muted" style={{ marginTop: 14 }}>{p.date}</p>
                </div>
                <p className="excerpt">{p.excerpt}</p>
                <span className="more">Read<svg viewBox="0 0 10 16" aria-hidden="true"><path d="M2 1.5 8.5 8 2 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="section night">
        <div className="wrap center">
          <blockquote className="bigquote" style={{ margin: '0 auto' }}>&ldquo;The poem arrives when the observation refuses to stay quiet. When the ordinary moment insists on being something more than ordinary.&rdquo;</blockquote>
          <p className="bigquote-cap muted">On the practice</p>
        </div>
      </section>
    </>
  );
}
