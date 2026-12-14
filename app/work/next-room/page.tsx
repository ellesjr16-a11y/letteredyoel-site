import type { Metadata } from 'next';
import Image from 'next/image';
import dormdropDesktop from '@/public/work/dormdrop-desktop.png';
import LocalNav from '@/components/LocalNav';
import { More, Tags } from '@/components/ui';
import { contact } from '@/lib/site';

export const metadata: Metadata = { title: 'Next Room: case study', description: 'Designing for the room next door. A hyperlocal student exchange system built without marketplaces, payments or complexity.' };

const arrow = (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export default function NextRoom() {
  return (
    <>
      <LocalNav title="Next Room" href="/work/next-room" links={[{ href: '#problem', label: 'Problem' }, { href: '#insights', label: 'Insights' }, { href: '#system', label: 'System' }, { href: '#reflection', label: 'Reflection' }]} />
      <section className="p-hero wrap">
        <h1 className="h1">Designing for the room next door.</h1>
        <p className="meta-line">Case study · 2025–2026</p>
        <p className="lede muted">A hyperlocal student exchange system, built without marketplaces, payments or complexity.</p>
        <p className="sub" style={{ marginTop: 22, maxWidth: 760 }}>
          Every semester, usable items are discarded as students move out. Incoming students need exactly those items.
          The exchange already happens, informally, in hallways. This project gave it a home.
        </p>
        <Tags items={['Product design', 'UX research', 'Systems thinking', 'Charles University', 'Prague']} />
        <div className="actions"><a className="btn" href={contact.dormdrop} target="_blank" rel="noopener noreferrer">Visit the live site</a></div>
      </section>

      <figure className="wrap shot-wide">
        <Image src={dormdropDesktop} alt="The live DormDrop home page: Don’t throw it away. Drop it. A student pilot at Kolej Větrník and Hvězda." sizes="(max-width: 1100px) 100vw, 1024px" priority />
        <figcaption className="small muted">dormdrop.cz, the live pilot.</figcaption>
      </figure>

      <section className="wrap" style={{ paddingTop: 'clamp(40px, 5vw, 64px)', paddingBottom: 'clamp(64px, 8vw, 104px)' }}>
        <dl className="facts" style={{ marginTop: 0 }}>
          <div className="fact"><dt>Role</dt><dd>Founder · Product Designer</dd></div>
          <div className="fact"><dt>Scope</dt><dd>End-to-end product design<span>Under legal and institutional constraints</span></dd></div>
          <div className="fact"><dt>Status</dt><dd>Live pilot<span>2 Charles University dormitories</span></dd></div>
        </dl>
        <p className="small muted" style={{ marginTop: 18 }}>Stack: Vanilla JS · Supabase · WEDOS</p>
      </section>

      <section id="problem" className="section gray-bg">
        <div className="wrap">
          <div className="section-head"><h2 className="h2">A system that already exists in the wild.</h2></div>
          <div className="duo">
            <article className="panel">
              <h3 className="h4">What was happening</h3>
              <ul className="features">
                <li>Perfectly usable items discarded every move-out season due to time pressure.</li>
                <li>Incoming students spending money on items available metres away.</li>
                <li>Exchange already happening, informally, in WhatsApp groups and hallways.</li>
              </ul>
            </article>
            <article className="panel">
              <h3 className="h4">Why existing platforms failed</h3>
              <ul className="features">
                <li><strong>City-level scope</strong><span className="muted">Facebook and Bazoš have no dorm context and no proximity trust.</span></li>
                <li><strong>Too slow</strong><span className="muted">Move-out timelines need same-day resolution.</span></li>
                <li><strong>Low trust between strangers</strong><span className="muted">No shared identity or social anchor.</span></li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section id="insights" className="section">
        <div className="wrap">
          <div className="section-head"><h2 className="h2">Four patterns that changed everything.</h2></div>
          <div className="rows">
            {[
              ['Speed over price', 'Students consistently chose fast disposal over maximising value. A kettle passed on today beats a kettle sold next week.'],
              ['Trust is hyperlocal', 'Dorm affiliation mattered far more than profiles or ratings. “They live on floor 3” was enough social signal.'],
              ['Proximity defines UX', 'The room mattered more than the platform. Physical closeness was itself the core affordance, not features.'],
              ['Marketplaces don’t fit', 'Students wanted simplicity, not negotiation mechanics. The exchange ritual is social, not commercial.'],
            ].map(([t, b]) => (<div key={t} className="row"><h3 className="h4">{t}</h3><p className="muted">{b}</p></div>))}
          </div>
        </div>
      </section>

      <section className="section night">
        <div className="wrap">
          <figure>
            <p className="bigquote">Instead of a platform for transactions, I designed a system for connections.</p>
            <figcaption className="bigquote-cap muted">The reframe that drove every decision</figcaption>
          </figure>
          <ol className="rows" style={{ marginTop: 'clamp(40px, 5vw, 64px)' }}>
            {[
              ['Limit scope to the dorm', 'Proximity is the trust layer, not ratings or reviews.'],
              ['Remove platform ownership of transactions', 'Connection is the product.'],
              ['Prioritise speed over completeness', 'A 2-minute listing beats a perfect one next week.'],
              ['Design for real behaviour, not ideal behaviour', 'Students are offline-first by nature.'],
            ].map(([t, b]) => (<li key={t} className="row"><h3 className="h4">{t}</h3><p className="muted">{b}</p></li>))}
          </ol>
        </div>
      </section>

      <section id="system" className="section gray-bg">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2">The platform ends at connection.</h2>
            <p className="sub muted">Steps 2 to 4 are platform-supported. Steps 5 and 6 are intentionally offline. The system stops at connection, not transaction.</p>
          </div>
          <ol className="steps">
            {[
              ['Sign up with university email', 'Dorm affiliation established automatically; no profile-building required.', false],
              ['Browse listings by dorm', 'Platform active.', true],
              ['Select item', 'One tap: photo, description, floor number.', true],
              ['Contact the student', 'Direct connection, no platform intermediary or fee.', true],
              ['Agree on handover offline', 'Students coordinate however works for them.', false],
              ['Exchange item in person', 'Physical, face-to-face. The platform is done.', false],
            ].map(([t, b, on], i) => (
              <li key={t as string} className={`step${on ? ' on' : ''}`}>
                <span className="step-n num">{i + 1}</span>
                <h3 className="h4">{t}</h3>
                <p>{b}</p>
                <p className="where">{on ? 'In the platform' : i === 0 ? 'Entry' : 'Offline'}</p>
              </li>
            ))}
          </ol>
          <div style={{ marginTop: 'clamp(56px, 7vw, 88px)' }}>
            <h3 className="h3">A facilitator, not an intermediary.</h3>
            <div className="model" style={{ marginTop: 28 }}>
              <div><p className="h4" style={{ fontSize: 19 }}>Outgoing student</p><p className="small muted">Has items to pass on</p></div>
              {arrow}
              <div className="mid"><p className="h4" style={{ fontSize: 19 }}>Next Room</p><p className="small muted">Facilitates, does not mediate</p></div>
              {arrow}
              <div><p className="h4" style={{ fontSize: 19 }}>Incoming student</p><p className="small muted">Needs essentials now</p></div>
            </div>
            <div className="cols2" style={{ marginTop: 40 }}>
              <div><h4 className="h4" style={{ fontSize: 19 }}>Inside the platform</h4><ul><li>Listing storage &amp; browse</li><li>University email verification</li><li>Direct contact interface</li></ul></div>
              <div><h4 className="h4" style={{ fontSize: 19 }}>Deliberately excluded</h4><ul><li>Payment processing</li><li>Escrow or fee collection</li><li>Ratings &amp; dispute handling</li></ul></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section night">
        <div className="wrap">
          <div className="section-head"><h2 className="h2">Decisions, not limitations.</h2></div>
          <div className="tradeoffs">
            {[
              ['Ratings & reviews', 'No social proof, no reputation layer', 'Dramatically lower barrier to list', 'Listing takes under 2 minutes with zero history required'],
              ['Platform-mediated transactions', 'No monetisation hook, no data on completed exchanges', 'Zero legal friction & institutional clearance', 'No payment processing means no payment regulation, which means fast dormitory approval'],
              ['City-level network effects', 'Can’t scale beyond the dorm context without losing core value', 'Intrinsic dorm-level trust', 'A shared building is sufficient social signal; no profile needed'],
            ].map(([a, ad, b, bd]) => (
              <div key={a} className="trade">
                <div><p className="k">Given up</p><h3 className="h4">{a}</h3><p>{ad}</p></div>
                <span className="vs">vs</span>
                <div><p className="k">Gained</p><h3 className="h4">{b}</h3><p>{bd}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2">Adoption driven by context, not incentives.</h2>
            <p className="sub muted" style={{ maxWidth: 760 }}>The product required minimal onboarding because it mapped directly to an existing behaviour. The value proposition was immediacy, not discovery.</p>
          </div>
          <dl className="specs">
            <div className="spec"><dt className="vh">Time to first listing</dt><dd className="v num">2 min</dd><dd className="k">From signup to a live item visible to the dorm</dd></div>
            <div className="spec"><dt className="vh">Extra profile steps</dt><dd className="v num">0</dd><dd className="k">Additional profile steps. Email is the entire trust layer</dd></div>
            <div className="spec"><dt className="vh">Platform steps</dt><dd className="v num">4</dd><dd className="k">Sign up · browse · select · contact. Then offline</dd></div>
            <div className="spec"><dt className="vh">Systems removed</dt><dd className="v num">4</dd><dd className="k">Payments, escrow, ratings and dispute resolution</dd></div>
          </dl>
        </div>
      </section>

      <section id="reflection" className="section gray-bg">
        <div className="wrap">
          <div className="section-head"><h2 className="h2">What this signals.</h2></div>
          <p className="bigquote" style={{ fontSize: 'clamp(24px, 2.8vw, 36px)' }}>The best UX solution is often removing complexity, not adding features, especially when designing within real-world constraints.</p>
          <div className="duo" style={{ marginTop: 'clamp(40px, 5vw, 64px)' }}>
            <article className="panel"><p className="body" style={{ marginTop: 0 }}>Designing within real-world constraints, legal, institutional and behavioural, without losing design ambition.</p></article>
            <article className="panel"><p className="body" style={{ marginTop: 0 }}>Reframing problems beyond the obvious solution. The marketplace was the intuitive answer. Rejecting it was the design decision.</p></article>
          </div>
          <h3 className="h3" style={{ marginTop: 'clamp(56px, 7vw, 88px)' }}>The story in 60 seconds.</h3>
          <div className="story" style={{ marginTop: 28 }}>
            {[
              ['Observation', 'I worked on a project called Next Room, which started from observing a recurring problem in student dorms: every semester, items were being thrown away while incoming students needed exactly those items.'],
              ['Complication', 'The obvious solution was to build a marketplace. But through observation and conversations, I realised marketplace thinking imported the wrong constraints. The real drivers were speed, trust and proximity, not pricing or transactions.'],
              ['Insight', 'So instead of designing a marketplace, I designed a system for connection. The key decision was removing platform involvement in transactions entirely, and letting the physical building do the trust work.'],
              ['Learning', 'Good UX often comes from removing assumptions rather than adding features, especially when you’re operating within real institutional constraints.'],
            ].map(([k, v]) => (<div key={k} style={{ background: '#fff' }}><h4 className="h4" style={{ fontSize: 19 }}>{k}</h4><p>{v}</p></div>))}
          </div>
          <div className="links left" style={{ marginTop: 48, fontSize: 19 }}>
            <More href="/founder">The Founder profile</More>
            <More href={contact.dormdrop}>dormdrop.cz</More>
          </div>
        </div>
      </section>
    </>
  );
}
