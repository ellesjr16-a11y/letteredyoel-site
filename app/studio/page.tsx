import type { Metadata } from 'next';
import LocalNav from '@/components/LocalNav';
import StudioForm from '@/components/StudioForm';
import { More, Tags } from '@/components/ui';
import { contact } from '@/lib/site';

export const metadata: Metadata = { title: 'Studio', description: 'Websites, app interfaces, brand identities and AI workshops. How to work with Joel.' };

export default function Studio() {
  return (
    <>
      <LocalNav title="Studio" href="/studio" links={[{ href: '#make', label: 'What I make' }, { href: '#built', label: 'Built' }, { href: '#process', label: 'Process' }, { href: '#brief', label: 'Brief' }]} />
      <section className="p-hero wrap">
        <h1 className="h1">Things I make, and how to work with me.</h1>
        <p className="lede muted">
          I design websites, app interfaces and brand identities, mostly for people doing meaningful work. I also run
          workshops on AI for non-technical audiences. If something here sounds useful, fill in the brief at the bottom.
        </p>
        <div className="actions"><a className="btn" href="#brief">Start a brief</a><More href={`mailto:${contact.email}?subject=Studio`}>Or just email me</More></div>
      </section>

      <section id="make" className="section gray-bg">
        <div className="wrap">
          <div className="section-head"><h2 className="h2">What I make.</h2></div>
          <div className="duo">
            {[
              ['Websites', 'Personal sites, academic portfolios, project pages. Clean, fast, and yours to update after handover, with no ongoing dependency on me.'],
              ['App interfaces', 'UI and UX design for web platforms and apps, from early concept through to a clickable prototype ready for development.'],
              ['Brand & identity', 'Visual language for projects and ideas that need to feel coherent: name, mark, type, colour, and the logic that holds them together.'],
              ['AI workshops', 'Introductory sessions on AI for non-technical audiences. Grounded, honest, and built around how people actually work.'],
            ].map(([t, b]) => (<article key={t} className="panel"><h3 className="h3" style={{ marginTop: 0 }}>{t}</h3><p className="body muted">{b}</p></article>))}
          </div>
        </div>
      </section>

      <section id="built" className="section">
        <div className="wrap">
          <div className="section-head"><h2 className="h2">Some of what I&rsquo;ve built.</h2></div>
          <ul className="list">
            {[
              ['2025–26', 'DormDrop', 'Peer-to-peer circular marketplace for Charles University dormitory students. Live PWA with real listings at Kolej Větrník and Kolej Hvězda.', ['Product', 'Web app', 'Circular economy', 'Live'], '/work/next-room', 'Case study'],
              ['2026', 'Moyeni', 'Productivity and presence app rooted in West African philosophy: Mandé concepts of hákili, sabali and bára embedded into interface logic and brand identity.', ['App design', 'Brand identity', 'Philosophy'], contact.moyeni, 'moyeni.app'],
              ['2026', 'This site', 'Designed and built from scratch: four profiles, writing archive, newsletter integration and studio in one place.', ['Website', 'Design'], '/', 'Home'],
            ].map(([y, t, b, tags, href, cta]) => (
              <li key={t as string} className="list-item" style={{ cursor: 'default' }}>
                <p className="list-when muted num"><strong>{y as string}</strong></p>
                <div><h3 className="h3">{t as string}</h3><p>{b as string}</p><Tags items={tags as string[]} /></div>
                <More href={href as string}>{cta as string}</More>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="process" className="section gray-bg">
        <div className="wrap">
          <div className="section-head"><h2 className="h2">How it usually goes.</h2></div>
          <ol className="steps" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            {[
              ['You fill in the brief below', 'Eight minutes. Tells me who you are, what you need and what you already have. Saves the first twenty minutes of any call.'],
              ['We have a short call', '30 to 45 minutes. I’ll have read your brief and come with questions. We agree scope, timeline and what success looks like.'],
              ['I build, you review once', 'You get a draft link to review. One round of feedback. I apply it and we go live.'],
              ['Handover', 'A short document and video showing you how to update the site yourself. No ongoing dependency.'],
            ].map(([t, b], i) => (<li key={t} className="step"><span className="step-n num">{i + 1}</span><h3 className="h4">{t}</h3><p>{b}</p></li>))}
          </ol>
        </div>
      </section>

      <section id="brief" className="section">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <div className="section-head">
            <h2 className="h2">Tell me about your project.</h2>
            <p className="sub muted">Fill this in before we talk. It means I arrive at our call already understanding your context, not starting from scratch.</p>
          </div>
          <StudioForm />
        </div>
      </section>
    </>
  );
}
