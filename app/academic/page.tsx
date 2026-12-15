import type { Metadata } from 'next';
import LocalNav from '@/components/LocalNav';
import { More, Tags } from '@/components/ui';
import { contact } from '@/lib/site';

export const metadata: Metadata = { title: 'Academic & Research', description: 'Epistemic identity and agency in AI-mediated environments; resonance and conceptual mediation.' };

const supervise = `mailto:${contact.email}?subject=Supervision%20enquiry`;

const areas = [
  {
    n: 'Area one', title: 'Epistemic Identity in AI-Mediated Environments', subtitle: 'Agency, Authorship, and Lived Experience',
    body: 'How do people construct, maintain and negotiate epistemic identity and agency when AI tools increasingly mediate intellectual work? The inquiry asks what happens to the felt sense of authorship, the experience of thinking, when the process is increasingly co-produced by a system that has no stake in the outcome. Post-phenomenological framework. Qualitative phenomenological methodology.',
    tags: ['Epistemic identity', 'Agency', 'AI-mediation', 'Authorship', 'Lived experience'], fw: 'Post-phenomenology · IPA · STS',
  },
  {
    n: 'Area two', title: 'Resonance and Conceptual Mediation', subtitle: 'Language, Lifeworld, and the Limits of Cross-Cultural Philosophy',
    body: 'What happens to conceptual meaning when it moves across different lifeworlds? Three distinctions anchor the framework: resonance (concepts embedded in their originating lifeworld), parlance (concepts that circulate with reduced depth), and conceptual mediation (the process of reconfiguration across linguistic environments).',
    tags: ['Resonance', 'Parlance', 'Semblance', 'Cross-cultural philosophy', 'Lifeworld'], fw: 'Husserl · Heidegger · Fanon · Ngũgĩ wa Thiong’o',
  },
];

export default function Academic() {
  return (
    <>
      <LocalNav title="Academic & Research" href="/academic" links={[{ href: '#areas', label: 'Research' }, { href: '#framework', label: 'Framework' }, { href: '#background', label: 'Background' }]} />
      <section className="p-hero wrap">
        <h1 className="h1">Research at the intersection of language and mind.</h1>
        <p className="lede muted">
          I work at the intersection of philosophy of language, post-phenomenology and the study of AI-mediated
          experience. Two areas animate the research: epistemic identity and agency in AI environments, and the limits
          of cross-cultural conceptual translation.
        </p>
        <div className="actions">
          <a className="btn" href={supervise}>Contact for supervision enquiries</a>
          <More href={contact.thesis}>MA thesis</More>
          <More href={contact.philpeople}>PhilPeople profile</More>
        </div>
      </section>

      <section className="section night">
        <div className="wrap">
          <figure>
            <blockquote className="bigquote">&ldquo;How do people maintain, or lose, epistemic identity, agency and authorship when AI systems increasingly mediate the act of thinking?&rdquo;</blockquote>
            <figcaption className="bigquote-cap muted">The research question</figcaption>
          </figure>
          <dl className="facts four" style={{ borderColor: '#333336' }}>
            {[
              ['Stage', 'Prospective PhD', 'Programme and institution not yet decided'],
              ['Method', 'Qualitative phenomenological inquiry', 'Lived experience, authorship and epistemic agency'],
              ['Original concept', 'Phenomenological friction', 'The productive resistance that marks genuine intellectual agency'],
              ['Status', 'In active development', 'Open to supervisory conversations'],
            ].map(([k, v, s]) => (
              <div key={k} className="fact" style={{ borderColor: '#333336' }}>
                <dt style={{ color: 'var(--night-ink-2)' }}>{k}</dt>
                <dd>{v}<span style={{ color: 'var(--night-ink-2)' }}>{s}</span></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="areas" className="section gray-bg">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2">Research interests.</h2>
            <p className="sub muted">Two areas in active development. More will be added as the research grows.</p>
          </div>
          <div className="duo">
            {areas.map((a) => (
              <article key={a.title} className="panel">
                <h3 className="h3" style={{ marginTop: 0 }}>{a.title}</h3>
                <p className="sub muted">{a.subtitle}</p>
                <p className="body">{a.body}</p>
                <Tags items={a.tags} />
                <p className="small muted" style={{ marginTop: 20 }}>{a.fw}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="framework" className="section">
        <div className="wrap">
          <div className="section-head"><h2 className="h2">Theoretical framework.</h2></div>
          <table className="framework">
            <thead><tr><th scope="col">Tradition</th><th scope="col">Key thinkers</th><th scope="col">Contribution to this research</th></tr></thead>
            <tbody>
              {[
                ['Post-phenomenology', 'Ihde, Rosenberger', 'Human-technology relations; how tools reshape perception and experience'],
                ['Science & Technology Studies', 'Suchman, Latour', 'Sociotechnical assemblages; agency distributed across human and non-human actors'],
                ['Academic Literacies', 'Lea & Street, Ivanič', 'Identity in disciplinary writing; literacy as social and identity practice'],
                ['Interpretive Phenomenology', 'Smith, Flowers, Larkin', 'IPA as method; idiographic approach to lived experience'],
              ].map(([a, b, c]) => (<tr key={a}><td>{a}</td><td className="muted">{b}</td><td>{c}</td></tr>))}
            </tbody>
          </table>
          <p className="sub muted" style={{ marginTop: 40, maxWidth: 820 }}>
            &ldquo;The framework is deliberately interdisciplinary. No single tradition can hold the complexity of what
            happens when a student sits down to write with, through or against an AI system.&rdquo;
          </p>
        </div>
      </section>

      <section className="section gray-bg">
        <div className="wrap">
          <div className="section-head"><h2 className="h2">Methodological orientation.</h2></div>
          <p className="sub muted" style={{ maxWidth: 820, marginTop: -8, marginBottom: 40 }}>Trained in ethnomethodology, conversation analysis and membership categorisation analysis: how meaning, identity and status are made, moment by moment, in interaction.</p>
          <div className="grid3">
            <div><h3 className="h4">Interpretive Phenomenological Analysis</h3><p className="muted">Idiographic, phenomenological. Attends to individual sense-making before moving to cross-case themes. Suited to tracing how people construct meaning from lived experience.</p></div>
            <div><h3 className="h4">Comparative Phenomenological Method</h3><p className="muted">For the cross-cultural philosophy area: examining concepts within their original linguistic contexts, then comparing with translated equivalents in Anglophone philosophical discourse.</p></div>
            <div><h3 className="h4">Qualitative inquiry</h3><p className="muted">Both areas are grounded in qualitative, interpretive methods. The aim is depth and precision in understanding lived experience and conceptual structure, not generalisation at scale.</p></div>
          </div>
        </div>
      </section>

      <section id="background" className="section">
        <div className="wrap">
          <div className="section-head"><h2 className="h2">Academic background.</h2></div>
          <div className="timeline">
            <article className="tl">
              <p className="tl-when">Prospective<span className="muted">In development</span></p>
              <div><h3 className="h4">PhD, research in development</h3><p className="muted">Prospective · programme and institution to be decided</p><p className="body">Two research areas in active development: epistemic identity and agency in AI-mediated environments, and conceptual mediation across lifeworlds. Open to supervisory conversations with researchers working in adjacent areas.</p></div>
            </article>
            <article className="tl">
              <p className="tl-when num">2025<span className="muted">Defended · Excellent</span></p>
              <div><h3 className="h4">MA, Society, Communication and Media</h3><p className="muted">Charles University, Faculty of Social Sciences · Department of Sociology</p><p className="body">Graduate study at the intersection of communication, media and social inquiry, with specialised training in ethnomethodology, conversation analysis, membership categorisation analysis, qualitative social research, interactional sociology, discourse analysis, and identity construction and meaning-making.</p><p className="body"><em>Thesis:</em> Identity in Talk: Conversational-analytic Exploration of Status Enactment in Actors Peer Group Conversation. Defended 15 September 2025, graded Výborně (excellent).</p><p className="body muted">Using ethnomethodological conversation analysis and membership categorisation analysis on actors&rsquo; roundtable discussions, the thesis shows professional identity and status as achievements negotiated in talk. It proposes three pathways, communitisation, differentiation and reflexivity, with generational positioning running across them, carried by humour, storytelling and categories such as newcomer and veteran.</p><p className="body"><More href={contact.thesis}>Read the thesis at Charles University</More></p></div>
            </article>
            <article className="tl">
              <p className="tl-when">Earlier<span className="muted">Completed</span></p>
              <div><h3 className="h4">BA, Communication Studies</h3><p className="muted">Ghana Institute of Journalism, Accra</p><p className="body">Foundation in communication theory, journalism and media practice. Formative intellectual grounding for subsequent graduate work.</p></div>
            </article>
          </div>
        </div>
      </section>

      <section className="section gray-bg">
        <div className="wrap cols2">
          <div>
            <h2 className="h4">Core areas</h2>
            <ul>{['Epistemic identity in higher education', 'Human-AI interaction and mediation', 'Post-phenomenology of technology', 'Academic literacies and writing identity', 'Agency in sociotechnical systems'].map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div>
            <h2 className="h4">Adjacent interests</h2>
            <ul>{['Science and technology studies (STS)', 'AI ethics and governance', 'Media theory and communication', 'EdTech and institutional change', 'Philosophy of mind and cognition', 'Hermeneutics and epistemology', 'Conversation analysis and interactional sociology'].map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="wrap">
          <h2 className="h2">Interested in supervising or collaborating?</h2>
          <p className="sub muted">I am developing two research areas at the intersection of post-phenomenology, philosophy of language and AI-mediated experience. Open to conversations with researchers and supervisors working in adjacent fields.</p>
          <div className="actions"><a className="btn" href={supervise}>Send an email</a><More href="/writing">Read the writing</More></div>
        </div>
      </section>
    </>
  );
}
