import type { Metadata } from 'next';
import Image from 'next/image';
import desk from '@/public/photos/writing-desk.jpg';
import WritingList from '@/components/WritingList';
import { contact } from '@/lib/site';
import { getPieces } from '@/lib/content';

export const metadata: Metadata = { title: 'Writing', description: 'Essays, prologues and poems: Yoel Lettered, a living publication.' };

export default function Writing() {
  return (
    <>
      <section className="hero wrap">
        <h1 className="display">Writing &amp; the archive.</h1>
        <p className="sub intro muted">
          A living publication. Essays, prologues and poems, written at the intersection of philosophy, decolonial
          thought, language and personal observation.
        </p>
      </section>
      <figure className="wrap writing-photo">
        <Image src={desk} alt="A writing desk in lamplight: an open notebook and pen, coffee and croissants, books, a laptop and a tablet." sizes="(max-width: 1100px) 100vw, 1040px" placeholder="blur" priority />
        <figcaption className="photo-credit">Photograph: Lettered Studios</figcaption>
      </figure>
      <section className="wrap" style={{ paddingBottom: 'clamp(72px, 9vw, 112px)' }}>
        <WritingList items={getPieces()} />
      </section>
      <section className="tiles">
        <article className="tile full dark newsletter" style={{ minHeight: 400, justifyContent: 'center', paddingBottom: 56 }}>
          <h2 className="h2">Subscribe to the writing.</h2>
          <p className="sub muted">No schedule. No noise. Writing, when it is ready.</p>
          <a className="btn" href={contact.subscribe} target="_blank" rel="noopener noreferrer" style={{ color: '#fff' }}>Subscribe on Substack</a>
        </article>
      </section>
    </>
  );
}
