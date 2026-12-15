import Link from 'next/link';
import { contact } from '@/lib/site';
import { Chevron } from './ui';

export default function Footer({ crumb }: { crumb?: string }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-crumb">
          <Link href="/">Lettered Yoel</Link>
          {crumb && (<><Chevron /><span>{crumb}</span></>)}
        </div>
        <div className="footer-cols">
          <div>
            <h3>Profiles</h3>
            <ul>
              <li><Link href="/founder">The Founder</Link></li>
              <li><Link href="/business">Business &amp; Product</Link></li>
              <li><Link href="/academic">Academic &amp; Research</Link></li>
              <li><Link href="/creative">The Creative</Link></li>
            </ul>
          </div>
          <div>
            <h3>Writing</h3>
            <ul>
              <li><Link href="/writing">All writing</Link></li>
              <li><Link href="/writing/prologue">Prologue</Link></li>
              <li><Link href="/writing/the-colonisers-retina">The Coloniser&rsquo;s Retina</Link></li>
              <li><Link href="/poems">The Poems</Link></li>
            </ul>
          </div>
          <div>
            <h3>Work</h3>
            <ul>
              <li><Link href="/work">All work</Link></li>
              <li><Link href="/work/next-room">Next Room case study</Link></li>
              <li><Link href="/studio">Studio</Link></li>
              <li><a href={contact.dormdrop} target="_blank" rel="noopener noreferrer">dormdrop.cz</a></li>
            </ul>
          </div>
          <div>
            <h3>Connect</h3>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href={contact.philpeople} target="_blank" rel="noopener noreferrer">PhilPeople</a></li>
              <li><a href={contact.substack} target="_blank" rel="noopener noreferrer">Yoel Lettered on Substack</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-base">
          <span>Home of Yoel Lettered · Joel Kwasi Asare-Apawu · Prague · 2026 · Photographs by Lettered Studios</span>
          <span>letteredyoel.com</span>
        </div>
      </div>
    </footer>
  );
}
