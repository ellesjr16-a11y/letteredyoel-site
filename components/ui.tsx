import Link from 'next/link';
import type { ReactNode } from 'react';

export function Chevron({ dir = 'right' }: { dir?: 'right' | 'left' }) {
  return (
    <svg viewBox="0 0 10 16" aria-hidden="true" style={dir === 'left' ? { transform: 'rotate(180deg)' } : undefined}>
      <path d="M2 1.5 8.5 8 2 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function External() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3.5 1.5h7v7M10.5 1.5 1.5 10.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function More({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  const ext = /^(https?:|mailto:)/.test(href);
  const cls = `more${className ? ` ${className}` : ''}`;
  if (ext) {
    return (
      <a className={cls} href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
        <Chevron />
      </a>
    );
  }
  return (
    <Link className={cls} href={href}>
      {children}
      <Chevron />
    </Link>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="taglist" aria-label="Topics">
      {items.map((t) => (
        <li key={t} className="tag">{t}</li>
      ))}
    </ul>
  );
}
