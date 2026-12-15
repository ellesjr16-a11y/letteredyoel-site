import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import walking from '@/public/photos/walking.jpg';
import { More } from '@/components/ui';
import { contact } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description: 'Joel Kwasi Asare-Apawu: security operations professional, social researcher and emerging technology entrepreneur in Prague.',
};

const strands = [
  { word: 'Structure.', from: 'Product', text: 'DormDrop, Next Room, and and a Regional Security Operations Centre for EMEA.', links: [{ href: '/founder', label: 'The Founder' }, { href: '/business', label: 'Business & Product' }] },
  { word: 'Depth.', from: 'Research', text: 'Epistemic identity and agency in AI-mediated environments. Prospective doctoral research.', links: [{ href: '/academic', label: 'Academic & Research' }] },
  { word: 'Voice.', from: 'Writing', text: 'Essays, a prologue and Yoel Lettered, the newsletter.', links: [{ href: '/writing', label: 'Writing' }] },
  { word: 'Breath.', from: 'Creative work', text: 'Documentary film, poetry and fiction.', links: [{ href: '/creative', label: 'The Creative' }, { href: '/poems', label: 'The Poems' }] },
];

export default function About() {
  return (
    <>
      <section className="hero wrap">
        <p className="about-name">Joel Kwasi Asare-Apawu</p>
        <p className="about-roles muted">Security operations · Social research · Emerging technology</p>
        <h1 className="display about-title">A practice of thinking, making and noticing.</h1>
        <p className="sub intro muted">Working at the intersection of systems, language and lived experience.</p>
        <div className="links">
          <More href="/work">Explore my work</More>
          <More href="/writing">Read my writing</More>
        </div>
      </section>

      <section className="wrap about-body about-split">
        <figure className="portrait">
          <Image src={walking} alt="A figure under an umbrella walking a lamplit path at night." sizes="(max-width: 834px) 100vw, 420px" placeholder="blur" priority />
          <figcaption className="photo-credit">Photograph: Lettered Studios</figcaption>
        </figure>
        <div>
        <p className="lede">
          My work, whether a product, a research inquiry or a piece of writing, begins with the same impulse: to
          understand how people make sense of the worlds they inhabit, and how technology reshapes that sense-making.
        </p>
        <p className="sub muted">
          My practice is integrative, not multidisciplinary. It begins with listening: to patterns, to frictions, to the
          quiet signals inside everyday life.
        </p>
        </div>
      </section>

      <section className="section gray-bg" aria-labelledby="strands-title">
        <div className="wrap">
          <div className="section-head center">
            <h2 id="strands-title" className="h2">One practice, four ways in.</h2>
            <p className="sub muted" style={{ marginTop: 14 }}>Product gives me structure. Research gives me depth. Writing gives me voice. Creative work gives me breath.</p>
          </div>
          <ul className="strands">
            {strands.map((s) => (
              <li key={s.word} className="strand">
                <h3 className="strand-word">{s.word}</h3>
                <p className="meta-line">{s.from}</p>
                <p className="strand-text">{s.text}</p>
                <p className="strand-links">
                  {s.links.map((l) => (<More key={l.href} href={l.href}>{l.label}</More>))}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section night">
        <div className="wrap">
          <figure>
            <blockquote className="bigquote">&ldquo;I am interested in the space between what is said and what is meant, in systems, in people, and in the stories we tell about both.&rdquo;</blockquote>
            <figcaption className="bigquote-cap muted">On the practice</figcaption>
          </figure>
        </div>
      </section>

      <section className="section" aria-labelledby="heading-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="heading-title" className="h2">Where this is going.</h2>
            <p className="sub muted" style={{ maxWidth: 780 }}>
              Near term: wider professional responsibility, leadership and management skills, real fluency in software
              development, and a place in the emerging AI economy. Longer term: an enterprise technology company,
              originating from Africa, that brings together operational experience, research into how people work, and
              the technology to build for it.
            </p>
          </div>
          <p className="lede" style={{ maxWidth: 860 }}>
            Technology, knowledge and organisational systems should, in the end, serve human flourishing, meaningful
            participation and better ways of living together.
          </p>
        </div>
      </section>

      <section className="section gray-bg" aria-labelledby="facts-title">
        <div className="wrap">
          <h2 id="facts-title" className="h2">In brief.</h2>
          <dl className="facts">
            <div className="fact"><dt>Based in</dt><dd>Prague, Czech Republic</dd></div>
            <div className="fact"><dt>Originally</dt><dd>Ghana</dd></div>
            <div className="fact"><dt>Labour market</dt><dd>Full Czech access<span>No sponsorship needed</span></dd></div>
            <div className="fact"><dt>Education</dt><dd>MA, Charles University, 2025<span>BA, Ghana Institute of Journalism</span></dd></div>
            <div className="fact"><dt>Day role</dt><dd>RSOC Operator<span>International corporate security, EMEA</span></dd></div>
            <div className="fact"><dt>Open to</dt><dd>Operations and leadership roles<span>AI and technology · Research · Collaboration</span></dd></div>
          </dl>
          <div className="about-actions" style={{ marginTop: 48 }}>
            <a className="btn" href={`mailto:${contact.email}`}>Get in touch</a>
            <Link className="btn ghost" href="/studio">Work with the Studio</Link>
          </div>
        </div>
      </section>
    </>
  );
}
