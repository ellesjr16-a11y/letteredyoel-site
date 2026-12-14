import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Chevron, More } from '@/components/ui';
import { contact } from '@/lib/site';
import { getEssays } from '@/lib/content';

const essays = getEssays();

export const dynamicParams = false;

export function generateStaticParams() {
  return essays.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const e = essays.find((x) => x.slug === slug);
  return e ? { title: e.title, description: e.dek } : {};
}

export default async function EssayPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = essays.find((x) => x.slug === slug);
  if (!e) notFound();
  const others = essays.filter((x) => x.slug !== e.slug);
  return (
    <article>
      <header className="read-head wrap">
        <Link href="/writing" className="back"><Chevron />All writing</Link>
        <h1 className="h1">{e.title}</h1>
        <p className="lede muted">{e.dek}</p>
        <p className="meta"><strong>Joel Kwasi Asare-Apawu</strong><span>{e.kind}</span><span>{e.date}</span><span>{e.length}</span></p>
      </header>
      <div className="wrap">
        <dl className="concepts" aria-label="Key concepts">
          {e.concepts.map((c) => (<div key={c.term} className="concept"><dt>{c.term}</dt><dd>{c.text}</dd></div>))}
        </dl>
      </div>
      <div className="prose">
        <div className="prose-body" dangerouslySetInnerHTML={{ __html: e.html }} />
        <div className="byline">
          <h2 className="h4">Joel Kwasi Asare-Apawu</h2>
          <p>Product owner, founder, researcher and writer. Based in Prague. Working at the intersection of systems, language and lived experience.</p>
          {e.substack && <p><More href={e.substack}>Read and comment on Substack</More></p>}
        </div>
      </div>
      <section className="section gray-bg">
        <div className="wrap">
          <h2 className="h3">Continue reading.</h2>
          <div className="pager" style={{ marginTop: 28 }}>
            {others.map((o) => (<Link key={o.slug} href={`/writing/${o.slug}`}><span>{o.kind}</span><strong>{o.title}</strong></Link>))}
            <Link href="/poems"><span>Collection</span><strong>The Poems</strong></Link>
          </div>
          <div className="center" style={{ marginTop: 'clamp(56px, 7vw, 88px)' }}>
            <h2 className="h3">If this found you, the next one will too.</h2>
            <p className="sub muted" style={{ marginTop: 10 }}>No schedule. No noise. Writing, when it is ready.</p>
            <a className="btn" style={{ marginTop: 24 }} href={contact.subscribe} target="_blank" rel="noopener noreferrer">Subscribe on Substack</a>
          </div>
        </div>
      </section>
    </article>
  );
}
