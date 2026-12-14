'use client';
import Link from 'next/link';
import { useState } from 'react';
import type { Piece } from '@/lib/site';
import { Tags } from './ui';

const kinds = ['All', 'Essay', 'Prologue', 'Poems', 'Research'] as const;

export default function WritingList({ items }: { items: Piece[] }) {
  const [kind, setKind] = useState<(typeof kinds)[number]>('All');
  const shown = kind === 'All' ? items : items.filter((i) => i.kind === kind);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter by type">
        {kinds.map((k) => (
          <button key={k} className="filter" aria-pressed={kind === k} onClick={() => setKind(k)}>
            {k === 'Essay' ? 'Essays' : k === 'Prologue' ? 'Prologues' : k}
            <span className="num">{k === 'All' ? items.length : items.filter((i) => i.kind === k).length}</span>
          </button>
        ))}
      </div>
      <p className="vh" aria-live="polite">Showing {shown.length} pieces</p>
      <ul className="list">
        {shown.map((p) => (
          <li key={p.title}>
            <Link href={p.href} className="list-item">
              <p className="list-when muted"><strong>{p.kind}</strong><span className="num">{p.date}</span></p>
              <div>
                <h2 className="h3">{p.title}</h2>
                <p>{p.text}</p>
                <Tags items={p.tags} />
              </div>
              <span className="more">{p.status}<svg viewBox="0 0 10 16" aria-hidden="true"><path d="M2 1.5 8.5 8 2 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
