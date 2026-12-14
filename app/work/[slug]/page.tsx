import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Chevron, More } from '@/components/ui';
import VideoPlayer from '@/components/VideoPlayer';
import { getWork } from '@/lib/content';

// Projects posted from the admin page get this page, unless they point to a page of their own.
const projects = getWork().filter((w) => w.ownPage);

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const w = projects.find((x) => x.slug === slug);
  return w ? { title: w.title, description: w.summary } : {};
}

export default async function Project({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = projects.find((x) => x.slug === slug);
  if (!w) notFound();
  return (
    <article>
      <header className="read-head wrap">
        <Link href="/work" className="back"><Chevron />All work</Link>
        <h1 className="h1">{w.title}</h1>
        <p className="meta-line">{w.area} · {w.years}</p>
        {w.summary && <p className="lede muted">{w.summary}</p>}
      </header>
      {(w.video || w.cover) && (
        <div className="project-media">
          {w.video ? (
            <VideoPlayer src={w.video} poster={w.poster ?? w.cover} captions={w.captions} title={w.title} />
          ) : (
            <div className="project-img"><Image src={w.cover!} alt="" fill sizes="(max-width: 1100px) 100vw, 1024px" priority /></div>
          )}
        </div>
      )}
      <div className="prose">
        {w.html && <div className="prose-body" dangerouslySetInnerHTML={{ __html: w.html }} />}
        {w.link && <p style={{ marginTop: 32 }}><More href={w.link}>Visit the project</More></p>}
      </div>
    </article>
  );
}
