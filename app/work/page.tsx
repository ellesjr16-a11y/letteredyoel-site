import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getWork } from '@/lib/content';
import { More } from '@/components/ui';

export const metadata: Metadata = { title: 'Work', description: 'Products, research, operations and films by Joel Kwasi Asare-Apawu.' };

const chev = (
  <svg viewBox="0 0 10 16" aria-hidden="true"><path d="M2 1.5 8.5 8 2 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export default function WorkIndex() {
  const work = getWork();
  return (
    <>
      <section className="hero wrap">
        <h1 className="display">Work.</h1>
        <p className="sub intro muted">What I have built, run, studied and filmed. Products, research, operations and stories.</p>
        <div className="links">
          <More href="/founder">The Founder</More>
          <More href="/business">Business &amp; Product</More>
          <More href="/academic">Academic &amp; Research</More>
          <More href="/creative">The Creative</More>
        </div>
      </section>
      <section className="wrap" style={{ paddingBottom: 'clamp(72px, 9vw, 112px)' }}>
        <ul className="work-grid">
          {work.map((w) => {
            const img = w.cover ?? w.poster;
            return (
              <li key={w.slug}>
                <Link href={w.href} className="wcard">
                  {img && (
                    <span className="wcard-img">
                      <Image src={img} alt="" fill sizes="(max-width: 834px) 100vw, 33vw" />
                      {w.video && <span className="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg></span>}
                    </span>
                  )}
                  <h2 className="h4">{w.title}</h2>
                  <span className="meta-line num">{[w.area, w.years, w.video ? 'Video' : ''].filter(Boolean).join(' · ')}</span>
                  <p>{w.summary}</p>
                  <span className="more">{w.cta}{chev}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
