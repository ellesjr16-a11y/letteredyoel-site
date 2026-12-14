import type { Metadata } from 'next';
import LocalNav from '@/components/LocalNav';
import { More, Tags } from '@/components/ui';
import { contact } from '@/lib/site';

export const metadata: Metadata = { title: 'The Founder', description: 'DormDrop and Streaking: built from zero to live.' };

const projects = [
  {
    status: 'Live', concept: false, title: 'DormDrop',
    subtitle: 'Peer-to-peer circular marketplace for student communities',
    body: 'Built from zero technical knowledge to a live PWA with real users at two Charles University dormitories. The product reframes exchange as connection: no payments, no escrow, just proximity and trust. Every feature decision came from observing how students actually pass items on.',
    features: [
      ['Live at Kolej Větrník and Kolej Hvězda', 'Real listings, real students, real exchanges.'],
      ['University email as trust layer', 'CU email verification replaces ratings and profiles entirely.'],
      ['No payments, by design', 'Removing transaction infrastructure was the key product decision.'],
    ],
    tags: ['PWA', 'Supabase', 'Vanilla JS', 'Circular economy', 'Charles University'],
  },
  {
    status: 'Concept', concept: true, title: 'Streaking',
    subtitle: 'Campus social infrastructure built around shared activity',
    body: 'A standalone campus social app built around shared activity streaks, an interest-and-behaviour graph, and session-based community formation. The hypothesis: students don’t need another social network; they need a system that rewards showing up together.',
    features: [
      ['InCircles social graph', 'Outer / InCircle / Inner InCircle, earned through shared activity, not follows or likes.'],
      ['Three session types at launch', 'Study · Pulse · Live Announce. Scoped, low-friction, campus-local.'],
      ['Shared DNA with DormDrop', 'Both built on the same insight: hyperlocal, behaviour-driven infrastructure.'],
    ],
    tags: ['EdTech', 'Social graph', 'Campus', 'Concept stage'],
  },
];

const principles = [
  ['Start with the problem, not the solution', 'DormDrop began as an observation, not a product idea. The marketplace framing came second, and was then discarded when research showed it was the wrong model. The problem always comes first.'],
  ['Learn by shipping, not by studying', 'Every technical skill acquired during DormDrop came from needing it for the product, not from courses or preparation. The build is the curriculum.'],
  ['Remove before adding', 'Payments, escrow, ratings, dispute handling: all removed. Each removal simplified the UX, reduced legal surface area, and increased adoption. Subtraction is product strategy.'],
  ['Constraints are design inputs, not obstacles', 'No budget, no team, no prior experience, institutional approval required: every constraint shaped a better product. The dorm-level scope emerged from the constraint of needing dormitory authority approval.'],
  ['The flywheel is traction, not features', 'The most important metric for DormDrop right now is not code quality, design polish or analytics coverage. It is the first completed transaction between two students. That closes the loop.'],
];

export default function Founder() {
  return (
    <>
      <LocalNav title="The Founder" href="/founder" links={[{ href: '#projects', label: 'Projects' }, { href: '#how', label: 'How I build' }, { href: '/work/next-room', label: 'Case study' }]} />
      <section className="p-hero wrap">
        <h1 className="h1">Built from zero to live.</h1>
        <p className="lede muted">
          I started DormDrop with no technical background: no prior web development, no existing codebase, no team.
          What existed was a problem worth solving and the discipline to learn everything required to solve it. The
          product is now live at two Charles University dormitories.
        </p>
        <div className="actions">
          <a className="btn" href={contact.dormdrop} target="_blank" rel="noopener noreferrer">Visit dormdrop.cz</a>
          <More href="/work/next-room">Read the Next Room case study</More>
        </div>
      </section>

      <section className="wrap" aria-label="DormDrop at a glance" style={{ paddingBottom: 'clamp(64px, 8vw, 104px)' }}>
        <dl className="specs">
          <div className="spec"><dt className="vh">Pilot dorms</dt><dd className="v num">2</dd><dd className="k">Pilot dorms</dd></div>
          <div className="spec"><dt className="vh">Platform type</dt><dd className="v">PWA</dd><dd className="k">Platform type</dd></div>
          <div className="spec"><dt className="vh">Founding team</dt><dd className="v">Solo</dd><dd className="k">Founding team</dd></div>
          <div className="spec"><dt className="vh">Status</dt><dd className="v">Live</dd><dd className="k">2025–26</dd></div>
        </dl>
        <p className="small muted" style={{ marginTop: 20 }}>Stack: Vanilla JS · HTML / CSS · Supabase · WEDOS · PostHog · Resend</p>
      </section>

      <section id="projects" className="section gray-bg">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2">Founded projects.</h2>
            <p className="sub muted">Two so far: one live, one in concept. More will be added as the portfolio grows.</p>
          </div>
          <div className="duo">
            {projects.map((p) => (
              <article key={p.title} className="panel">
                <h3 className="h3" style={{ marginTop: 0 }}>{p.title}</h3>
                <span className="status" style={{ marginTop: 10 }}><i className={`dot${p.concept ? ' amber' : ''}`} />{p.status}</span>
                <p className="sub muted">{p.subtitle}</p>
                <p className="body">{p.body}</p>
                <ul className="features">
                  {p.features.map(([t, b]) => (<li key={t}><strong>{t}</strong><span className="muted">{b}</span></li>))}
                </ul>
                <Tags items={p.tags} />
                {!p.concept && (
                  <div className="links left">
                    <More href={contact.dormdrop}>Visit dormdrop.cz</More>
                    <More href="/work/next-room">Case study</More>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="section">
        <div className="wrap">
          <div className="section-head"><h2 className="h2">How I build.</h2></div>
          <div className="rows">
            {principles.map(([t, b]) => (
              <div key={t} className="row"><h3 className="h4">{t}</h3><p className="muted">{b}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section gray-bg cta-band">
        <div className="wrap">
          <h2 className="h2">Interested in DormDrop?</h2>
          <p className="sub muted">
            Open to conversations with university administrators, impact investors, circular economy advocates and
            potential partners. The May move-out season is the critical window.
          </p>
          <div className="actions">
            <a className="btn" href={`mailto:${contact.email}?subject=DormDrop`}>Get in touch</a>
            <More href={contact.dormdrop}>Visit dormdrop.cz</More>
          </div>
        </div>
      </section>
    </>
  );
}
