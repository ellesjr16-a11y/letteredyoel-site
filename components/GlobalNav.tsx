'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { nav, contact } from '@/lib/site';

export default function GlobalNav() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (open && headerRef.current) {
      document.documentElement.style.setProperty('--menu-top', `${Math.max(0, headerRef.current.getBoundingClientRect().bottom)}px`);
    }
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  const on = (p: string) => path === p || path.startsWith(p + '/');
  const current = (n: (typeof nav)[number]) => (n.href !== '/#contact' && [n.href, ...(n.also ?? [])].some(on) ? 'page' : undefined);
  return (
    <>
      <header ref={headerRef} className="gnav" data-open={open}>
        <nav className="wide gnav-in" aria-label="Main">
          <Link href="/" className="wordmark" aria-label="Lettered Yoel, home">
            Lettered Yoel
          </Link>
          <ul className="gnav-list">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={current(n)}>{n.label}</Link>
              </li>
            ))}
          </ul>
          <button className="gnav-toggle" aria-expanded={open} aria-controls="gmenu" onClick={() => setOpen((o) => !o)}>
            <span className="vh">{open ? 'Close menu' : 'Open menu'}</span>
            <i aria-hidden="true"><span /><span /></i>
          </button>
        </nav>
      </header>
      <div id="gmenu" className="gmenu" data-open={open} aria-hidden={!open} inert={!open}>
        <ul>
          <li><Link href="/">Home</Link></li>
          {nav.map((n) => (
            <li key={n.href}><Link href={n.href} onClick={() => setOpen(false)}>{n.label}</Link></li>
          ))}
        </ul>
        <p className="small muted"><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
      </div>
    </>
  );
}
