import type { Metadata } from 'next';
import LocalNav from '@/components/LocalNav';
import { More, Tags } from '@/components/ui';
import { contact } from '@/lib/site';

export const metadata: Metadata = { title: 'Business & Product', description: 'Regional Security Operations Centre (RSOC) operations for EMEA, AI-enabled enterprise products, and product ownership.' };

const responsibilities = [
  'Security incident identification, assessment, escalation and response',
  'Emergency communication and operational coordination',
  'CCTV surveillance and electronic access control management',
  'Security infrastructure monitoring and troubleshooting',
  'Incident documentation, operational reporting and evidence preservation',
  'Stakeholder support across international corporate environments',
  'Security data handling within established privacy and GDPR requirements',
  'Operational continuity and cross-functional collaboration',
];

const platforms = ['Genetec', 'C•CURE 9000', 'VIM', 'Resolver', 'ServiceNow', 'Siport'];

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
        <h1 className="h1">Security operations, at EMEA scale.</h1>
        <p className="lede muted">
          I work in a Regional Security Operations Centre supporting the EMEA region: monitoring security
          infrastructure, assessing incidents, coordinating responses and keeping stakeholders across distributed sites
          informed. It is daily, practical evidence of how people, technology, procedures and information systems
          interact under pressure.
        </p>
        <Tags items={['Incident management', 'Security operations', 'Stakeholder communication', 'Enterprise security platforms', 'EMEA', 'Product ownership']} />
        <div className="actions">
          <a className="btn" href={`mailto:${contact.email}?subject=Opportunity`}>Get in touch</a>
          <More href={contact.linkedin}>LinkedIn</More>
        </div>
      </section>

      <section className="section night" aria-labelledby="role-title">
        <div className="wrap">
          <h2 id="role-title" className="h2">RSOC Operator, EMEA.</h2>
          <p className="meta-line">Current role · 2025 – present</p>
          <p className="sub muted" style={{ marginTop: 14, maxWidth: 720 }}>
            Regional Security Operations Centre for EMEA, within an international corporate security environment.
            Monitoring, incident assessment, operational response and communication across geographically
            distributed locations.
          </p>
          <dl className="specs" style={{ marginTop: 'clamp(40px, 5vw, 64px)' }}>
            <div className="spec"><dt className="vh">Scope</dt><dd className="v">EMEA</dd><dd className="k">Regional operational scope</dd></div>
            <div className="spec"><dt className="vh">Sites</dt><dd className="v">Multi</dd><dd className="k">Site coordination</dd></div>
            <div className="spec"><dt className="vh">Focus</dt><dd className="v">RSOC</dd><dd className="k">Monitoring, incidents, response</dd></div>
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
                <h3 className="h4">Regional Security Operations Centre (RSOC) Operator</h3>
                <p className="muted">International corporate security · EMEA</p>
                <p className="body">Monitoring security infrastructure, assessing incidents, coordinating operational responses and facilitating communication between stakeholders across geographically distributed EMEA locations.</p>
                <ul className="body">{responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>
                <Tags items={['Incident management', 'Access control', 'CCTV', 'GDPR', 'EMEA', 'Stakeholder communication']} />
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
            communicate clearly across geographies, cultures and organisational layers, often at the same moment. My
            work in the RSOC is a daily study in how people, procedures and information systems hold together, and
            where they come apart.
          </p>
          <div className="duo" style={{ marginTop: 'clamp(40px, 5vw, 64px)' }}>
            <article className="panel">
              <h3 className="h3" style={{ marginTop: 0 }}>Operational complexity is a people problem.</h3>
              <p className="body muted">At regional scale, the hardest operational challenges are not logistical; they are relational. Clear escalation, shared understanding across cultural contexts, and operational clarity under pressure: these are the competencies a security operations centre depends on.</p>
            </article>
            <article className="panel">
              <h3 className="h3" style={{ marginTop: 0 }}>Systems thinking applied to security.</h3>
              <p className="body muted">Security operations are systems problems. Understanding how failure propagates, where redundancy matters, and how human behaviour interacts with institutional structures is as important as any technical security knowledge. My research background in post-phenomenology and STS informs how I read and respond to operational complexity.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section night" aria-labelledby="lead-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="lead-title" className="h2">Leadership, as facilitation.</h2>
            <p className="sub muted" style={{ maxWidth: 780 }}>
              Management, as I understand it, is the work of harnessing people&rsquo;s competence: building conducive
              working environments and providing the resources, coordination and direction that good performance needs.
            </p>
          </div>
          <div className="duo">
            <article>
              <h3 className="h4">What I look for</h3>
              <p className="muted">Communication gaps, operational inefficiencies, unclear divisions of responsibility, and the places where collaboration between management and operational staff could work better.</p>
            </article>
            <article>
              <h3 className="h4">What I practise</h3>
              <p className="muted">Facilitation, accountability, employee development, effective delegation and the recognition of individual competence.</p>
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
          <div className="cols3">
            <div>
              <h3 className="h4">Security platforms</h3>
              <ul>{platforms.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
            <div>
              <h3 className="h4">Product &amp; strategy</h3>
              <ul>{['Product ownership', 'Agile / Scrum', 'Stakeholder management', 'User research', 'Roadmap planning'].map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
            <div>
              <h3 className="h4">AI &amp; technical</h3>
              <ul>{['Python (in progress)', 'AI interaction design', 'Prompt engineering', 'Supabase / databases', 'HTML / CSS / JS', 'Analytics (PostHog)'].map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2">What I&rsquo;m building toward.</h2>
            <p className="sub muted" style={{ maxWidth: 780 }}>
              A globally competitive enterprise technology company, originating from Africa: proprietary software and
              AI-enabled products that help businesses solve operational problems, manage information and perform
              better. Products that scale, not consultancy.
            </p>
          </div>
          <div className="rows">
            <div className="row"><h3 className="h4">Operations, as the starting point</h3><p className="muted">Real organisational problems, seen from inside a regional security operations centre: where information gets lost, where handovers fail, where people and systems misread each other.</p></div>
            <div className="row"><h3 className="h4">AI and enterprise software</h3><p className="muted">AI-enabled enterprise software, business process automation, intelligent operational management, knowledge management, human–AI interaction, and AI evaluation and benchmarking. Building the technical foundation, Python and software engineering, to understand, develop and manage products independently.</p></div>
            <div className="row"><h3 className="h4">DormDrop · the first product</h3><p className="muted">Live PWA at dormdrop.cz. Peer-to-peer circular marketplace for Charles University dormitory students. Sole founder, from zero technical knowledge to deployed product.</p></div>
            <div className="row"><h3 className="h4">Research</h3><p className="muted">Research interests in epistemic identity, language and AI, at the intersection of philosophy of language and post-phenomenology.</p></div>
          </div>
        </div>
      </section>

      <section className="section gray-bg cta-band">
        <div className="wrap">
          <h2 className="h2">Open to new opportunities.</h2>
          <p className="sub muted">Open to conversations about wider operational responsibility, leadership roles, opportunities in the AI economy, research collaboration and founding. Full Czech labour market access, no sponsorship required.</p>
          <div className="actions">
            <a className="btn" href={`mailto:${contact.email}?subject=Opportunity`}>Get in touch</a>
            <More href="/">Back to all profiles</More>
          </div>
        </div>
      </section>
    </>
  );
}
