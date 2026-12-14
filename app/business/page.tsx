import type { Metadata } from 'next';
import LocalNav from '@/components/LocalNav';
import { More, Tags } from '@/components/ui';
import { contact } from '@/lib/site';

export const metadata: Metadata = { title: 'Business & Product', description: 'Regional security operations across EMEA, and product ownership.' };

const competencies = [
  ['Product ownership', 'Backlog management, sprint planning, stakeholder alignment and roadmap ownership. Practised both inside enterprise structures and as a solo founder building from zero.'],
  ['AI interaction design', 'Prompt architecture, response evaluation and interaction pattern refinement. Designing for how people actually use AI, not how they ideally would.'],
  ['Stakeholder management', 'Managing complex, multi-geography stakeholder environments, from dormitory authorities and university offices to EMEA-scale enterprise leadership.'],
  ['Systems thinking', 'Approaching product problems as system problems: mapping constraints, incentives and failure modes before reaching for solutions. Informed by a research background in STS and post-phenomenology.'],
  ['Agile / Scrum', 'Sprint ceremonies, backlog grooming, velocity tracking and retrospective facilitation. Applied in both enterprise and solo-founder contexts.'],
  ['Research-led decisions', 'User research, qualitative analysis and evidence-based prioritisation. Product decisions grounded in what people actually do, not what they say they do.'],
];

export default function Business() {
  return (
    <>
      <LocalNav title="Business & Product" href="/business" links={[{ href: '#experience', label: 'Experience' }, { href: '#approach', label: 'Approach' }, { href: '#skills', label: 'Skills' }]} />
      <section className="p-hero wrap">
        <h1 className="h1">Regional operations at EMEA scale.</h1>
        <p className="lede muted">
          I manage regional security operations across EMEA, coordinating operational activity, stakeholder
          relationships and security infrastructure at scale. My work sits at the intersection of people, systems and
          institutional complexity across multiple geographies.
        </p>
        <Tags items={['Product ownership', 'Security operations', 'Agentic systems', 'Stakeholder management', 'EMEA operations', 'Scrum / Agile']} />
        <div className="actions">
          <a className="btn" href={`mailto:${contact.email}?subject=Opportunity`}>Get in touch</a>
          <More href={contact.linkedin}>LinkedIn</More>
        </div>
      </section>

      <section className="section night" aria-labelledby="role-title">
        <div className="wrap">
          <h2 id="role-title" className="h2">Security Operations, Pinkerton CR.</h2>
          <p className="meta-line">Current role · 2025 – present</p>
          <p className="sub muted" style={{ marginTop: 14, maxWidth: 720 }}>
            Regional security operations across EMEA sites. Multi-site coordination, stakeholder management and
            operational continuity across multiple geographies.
          </p>
          <dl className="specs" style={{ marginTop: 'clamp(40px, 5vw, 64px)' }}>
            <div className="spec"><dt className="vh">Scope</dt><dd className="v">EMEA</dd><dd className="k">Regional operational scope</dd></div>
            <div className="spec"><dt className="vh">Sites</dt><dd className="v">Multi</dd><dd className="k">Site coordination</dd></div>
            <div className="spec"><dt className="vh">Focus</dt><dd className="v">Ops</dd><dd className="k">Security operations focus</dd></div>
            <div className="spec"><dt className="vh">Location</dt><dd className="v">CZ</dd><dd className="k">Full labour market access</dd></div>
          </dl>
        </div>
      </section>

      <section id="experience" className="section">
        <div className="wrap">
          <div className="section-head"><h2 className="h2">Experience &amp; roles.</h2></div>
          <div className="timeline">
            <article className="tl">
              <p className="tl-when num">2025 – present<span className="muted">Current</span></p>
              <div>
                <h3 className="h4">Security Operations</h3>
                <p className="muted">Pinkerton CR · EMEA</p>
                <p className="body">Managing regional security operations across EMEA sites. Coordinating operational activity, stakeholder relationships and security infrastructure across multiple geographies and organisational layers. Responsible for regional operational continuity and cross-site coordination.</p>
                <Tags items={['Security operations', 'Regional management', 'EMEA', 'Stakeholder management', 'Operational coordination']} />
              </div>
            </article>
            <article className="tl">
              <p className="tl-when num">2025 – present<span className="muted">Independent</span></p>
              <div>
                <h3 className="h4">Founder</h3>
                <p className="muted">DormDrop</p>
                <p className="body">Sole founder and product owner of DormDrop, a peer-to-peer circular marketplace PWA for Charles University dormitory students. Full product lifecycle from concept to live deployment: backlog ownership, sprint planning, stakeholder management with dormitory authorities and the university, and technical delivery across a vanilla JS / Supabase / WEDOS stack.</p>
                <Tags items={['Founding PO', 'PWA', 'Circular economy', 'Supabase', 'User research']} />
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="approach" className="section gray-bg">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2">The complexity is not technical. It is human and institutional.</h2>
          </div>
          <p className="sub muted" style={{ maxWidth: 780 }}>
            Security operations at regional scale require more than technical competence. They require the ability to
            coordinate across geographies, cultures and organisational layers simultaneously. My work at Pinkerton CR
            involves managing operational continuity, stakeholder relationships and security infrastructure across
            multiple EMEA sites.
          </p>
          <div className="duo" style={{ marginTop: 'clamp(40px, 5vw, 64px)' }}>
            <article className="panel">
              <h3 className="h3" style={{ marginTop: 0 }}>Operational complexity is a people problem.</h3>
              <p className="body muted">At regional scale, the hardest operational challenges are not logistical; they are relational. Aligning stakeholders across geographies, maintaining trust across cultural contexts, and sustaining operational clarity under pressure: these are the real competencies that regional security management demands.</p>
            </article>
            <article className="panel">
              <h3 className="h3" style={{ marginTop: 0 }}>Systems thinking applied to security.</h3>
              <p className="body muted">Security operations are systems problems. Understanding how failure propagates, where redundancy matters, and how human behaviour interacts with institutional structures is as important as any technical security knowledge. My research background in post-phenomenology and STS informs how I read and respond to operational complexity.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2 className="h2">Core competencies.</h2></div>
          <div className="grid3">
            {competencies.map(([t, b]) => (<div key={t}><h3 className="h4">{t}</h3><p className="muted">{b}</p></div>))}
          </div>
        </div>
      </section>

      <section id="skills" className="section gray-bg">
        <div className="wrap">
          <div className="section-head"><h2 className="h2">Skills &amp; tools.</h2></div>
          <div className="cols2">
            <div>
              <h3 className="h4">Product &amp; strategy</h3>
              <ul>{['Product ownership', 'Agile / Scrum', 'Stakeholder management', 'User research', 'Roadmap planning'].map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
            <div>
              <h3 className="h4">AI &amp; technical</h3>
              <ul>{['AI interaction design', 'Prompt engineering', 'Supabase / databases', 'HTML / CSS / JS', 'Analytics (PostHog)'].map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2">What I&rsquo;m building toward.</h2>
            <p className="sub muted" style={{ maxWidth: 780 }}>
              Research, founding and operational leadership. These are not separate careers. They are one coherent
              intellectual and operational practice.
            </p>
          </div>
          <div className="rows">
            <div className="row"><h3 className="h4">Security operations · Pinkerton CR</h3><p className="muted">Regional security operations across EMEA. Multi-site coordination, stakeholder management and operational continuity at scale. Based in Prague with full regional scope.</p></div>
            <div className="row"><h3 className="h4">DormDrop · Circular economy founder</h3><p className="muted">Live PWA at dormdrop.cz. Peer-to-peer circular marketplace for Charles University dormitory students. Sole founder, from zero technical knowledge to deployed product.</p></div>
            <div className="row"><h3 className="h4">Research</h3><p className="muted">Research interests in epistemic identity, language and AI, at the intersection of philosophy of language and post-phenomenology.</p></div>
          </div>
        </div>
      </section>

      <section className="section gray-bg cta-band">
        <div className="wrap">
          <h2 className="h2">Open to new opportunities.</h2>
          <p className="sub muted">Open to conversations about operational leadership, research collaboration and founding opportunities. Full Czech labour market access, no sponsorship required.</p>
          <div className="actions">
            <a className="btn" href={`mailto:${contact.email}?subject=Opportunity`}>Get in touch</a>
            <More href="/">Back to all profiles</More>
          </div>
        </div>
      </section>
    </>
  );
}
