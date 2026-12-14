import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Chevron } from '@/components/ui';
import { getPoems } from '@/lib/content';

const poems = getPoems();

export const dynamicParams = false;

export function generateStaticParams() {
  return poems.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = poems.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.subtitle } : {};
}

export default async function PoemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = poems.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = poems[i];
  const prev = poems[(i - 1 + poems.length) % poems.length];
  const next = poems[(i + 1) % poems.length];
  return (
    <article>
      <header className="read-head wrap">
        <Link href="/poems" className="back"><Chevron />The Poems</Link>
        <h1 className="h1">{p.title}</h1>
        <p className="lede muted">{p.subtitle}</p>
        <p className="meta"><strong>Lettered O&rsquo;el</strong><span>{p.date}</span><span>{p.themes}</span></p>
      </header>
      <div className="prose" style={{ paddingTop: 16 }}>
        <p className="poem">{p.text}</p>
      </div>
      {poems.length > 1 && (
        <nav className="section gray-bg" aria-label="More poems">
          <div className="wrap pager">
            <Link href={`/poems/${prev.slug}`}><span>Previous</span><strong>{prev.title}</strong></Link>
            <Link href={`/poems/${next.slug}`}><span>Next</span><strong>{next.title}</strong></Link>
          </div>
        </nav>
      )}
    </article>
  );
}
