import Link from 'next/link';
import { contact } from '@/lib/site';

export default function LocalNav({ title, href, links }: { title: string; href: string; links: { href: string; label: string }[] }) {
  return (
    <nav className="lnav" aria-label={`${title} sections`}>
      <div className="wrap lnav-in">
        <Link href={href} className="lnav-title">{title}</Link>
        <div className="lnav-right">
          <ul className="lnav-links">
            {links.map((l) => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
          <a className="btn small" href={`mailto:${contact.email}`}>Get in touch</a>
        </div>
      </div>
    </nav>
  );
}
