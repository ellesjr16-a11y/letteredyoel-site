import Image from 'next/image';
import Link from 'next/link';
import { contact } from '@/lib/site';
import { getEssays, getPieces, getWork, settings } from '@/lib/content';
import { External, More } from '@/components/ui';
import Scroller from '@/components/Scroller';
import dormdropPhone from '@/public/work/dormdrop-mobile.png';
import desk from '@/public/photos/desk.jpg';
import path from '@/public/photos/path.jpg';
import walking from '@/public/photos/walking.jpg';

export default function Home() {
  const latest = getEssays()[0];
  const work = getWork();
  const pieces = getPieces().filter((p) => !latest || p.href !== `/writing/${latest.slug}`).slice(0, 3);
  return (
    <>
      <section className="hero wrap" aria-labelledby="hero-title">
        <h1 id="hero-title" className="display">
          <span className="hero-name reveal">Joel Kwasi</span>
          <span className="hero-name reveal d1">Asare-Apawu</span>
        </h1>
        <p className="lede muted reveal d2">Thinking aloud. Scattered traces gathering into a single home.</p>
        <p className="sub intro reveal d3">
          I build meaning into systems, and systems into meaning, across products, research and stories. My work
          begins with listening: to patterns, to frictions, to the quiet signals inside everyday life.
        </p>
        <div className="links reveal d3">
          <More href="#profiles">See the four profiles</More>
          <More href="#contact">Get in touch</More>
        </div>
      </section>

      <section id="profiles" aria-label="Four profiles, one person">
        <h2 className="vh">Four profiles, one person</h2>
        <div className="tiles">
          <article className="tile">
            <h3 className="h2">The Founder</h3>
            <p className="sub">From zero technical knowledge to a live product with real users.</p>
            <div className="links">
              <More href="/founder">Learn more</More>
              <More href="/work/next-room">Case study</More>
            </div>
            <div className="tile-shot">
              <Image src={dormdropPhone} alt="The DormDrop home page on a phone: Don’t throw it away. Drop it." sizes="(max-width: 834px) 300px, 320px" />
            </div>
          </article>

          <article className="tile dark">
            <h3 className="h2">Business &amp; Product</h3>
            <p className="sub muted">Regional Security Operations Centre for EMEA. People, systems and institutions, at scale.</p>
            <div className="links">
              <More href="/business">Learn more</More>
              <More href={`mailto:${contact.email}`}>Get in touch</More>
            </div>
            <div className="tile-art" aria-hidden="true">
              <div className="giant">EMEA</div>
              <p className="giant-cap">Incident response · Multi-site coordination · Full Czech labour market access</p>
            </div>
          </article>

          <article className="tile">
            <h3 className="h2">Academic &amp; Research</h3>
            <p className="sub muted">Epistemic identity and agency in AI-mediated environments. Prospective doctoral research.</p>
            <div className="links">
              <More href="/academic">Learn more</More>
              <More href={`mailto:${contact.email}?subject=Supervision%20enquiry`}>Supervision enquiries</More>
            </div>
            <div className="tile-photo">
              <Image src={desk} alt="A writing desk: a laptop, a tablet, a cup of pens, a book on Foucault, and a shelf of books above." sizes="(max-width: 834px) 100vw, 50vw" placeholder="blur" />
            </div>
          </article>

          <article className="tile dark">
            <h3 className="h2">The Creative</h3>
            <p className="sub muted">Documentary film, poetry and fiction. Work that pays attention to ordinary things.</p>
            <div className="links">
              <More href="/creative">Learn more</More>
              <More href="/poems">Read the poems</More>
            </div>

            <div className="tile-photo night-photo">
              <Image src={path} alt="A wet path through trees at night, lit by a single street lamp." sizes="(max-width: 834px) 100vw, 50vw" placeholder="blur" />
            </div>
          </article>
        </div>
      </section>

      <section className="section gray-bg" aria-labelledby="now-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="now-title" className="h2">Now.</h2>
            <p className="sub muted">Prague, 2026. Currently in security operations and building DormDrop, and developing doctoral research.</p>
          </div>
          <div className="now">
            {latest && (
              <article className="card">
                <h3 className="h3" style={{ marginTop: 0 }}>{latest.title}</h3>
                <p className="meta-line">Latest {latest.kind.toLowerCase()} · {latest.date}</p>
                <p className="sub muted" style={{ marginTop: 12 }}>{latest.card}</p>
                <div className="links left" style={{ marginTop: 24, fontSize: 17 }}>
                  <More href={`/writing/${latest.slug}`}>Read the {latest.kind.toLowerCase()}</More>
                  {latest.substack && <More href={latest.substack}>Read on Substack</More>}
                </div>
              </article>
            )}
            {settings.talks.length > 0 && (
              <article className="card">
                <h3 className="h3" style={{ marginTop: 0 }}>Talks</h3>
                <ul className="events" style={{ marginTop: 18 }}>
                  {settings.talks.map((e) => (
                    <li key={e.title} className="event">
                      <span className="event-date num">{e.date}</span>
                      <div>
                        <p className="event-title">{e.title}</p>
                        <p className="event-place muted">{e.place}</p>
                        <span className="kind">{e.kind}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            )}
          </div>
        </div>
      </section>

      <section className="section gray-bg" style={{ paddingTop: 0 }} aria-labelledby="work-title">
        <div className="wrap section-head">
          <h2 id="work-title" className="h2">What I have built and studied.</h2>
        </div>
        <Scroller label="Selected work">
          {work.map((w) => (
            <Link key={w.slug} href={w.href} className="wcard">
              <h3 className="h4">{w.title}</h3>
              <span className="meta-line num">{[w.area, w.years].filter(Boolean).join(' · ')}</span>
              <p>{w.summary}</p>
              <span className="more">{w.cta}<svg viewBox="0 0 10 16" aria-hidden="true"><path d="M2 1.5 8.5 8 2 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
            </Link>
          ))}
        </Scroller>
      </section>

      <section className="section" aria-labelledby="writing-title">
        <div className="wrap">
          <div className="section-head split">
            <div>
              <h2 id="writing-title" className="h2">Writing &amp; the newsletter.</h2>
              <p className="sub muted" style={{ marginTop: 14, maxWidth: 640 }}>
                Public thinking at the intersection of research, building and creative observation. Essays,
                reflections and dispatches from inside the work.
              </p>
            </div>
            <More href="/writing">All writing</More>
          </div>
          <div className="pieces">
            {pieces.map((p) => (
              <Link key={p.title} href={p.href} className="piece">
                <h3 className="h4" style={{ marginTop: 0 }}>{p.title}</h3>
                <span className="meta-line num">{p.kind} · {p.date}</span>
                <p>{p.text}</p>
                <span className="more">{p.status}<svg viewBox="0 0 10 16" aria-hidden="true"><path d="M2 1.5 8.5 8 2 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="tiles" aria-label="Newsletter and studio">
        <article className="tile full dark newsletter" style={{ minHeight: 440, justifyContent: 'center', paddingBottom: 56 }}>
          <h2 className="h2">Yoel Lettered.</h2>
          <p className="sub muted">No schedule. No noise. Just thinking, when it&rsquo;s ready.</p>
          <p className="muted" style={{ marginTop: 14, maxWidth: 560 }}>
            Expect philosophy, product thinking, observations about student life in Prague, and occasional fiction.
          </p>
          <a className="btn" href={contact.subscribe} target="_blank" rel="noopener noreferrer" style={{ color: '#fff' }}>
            Subscribe on Substack
          </a>
        </article>
        <article className="tile compact">
          <h2 className="h2">Studio.</h2>
          <p className="sub">Websites, app interfaces, brand identities and AI workshops, mostly for people doing meaningful work.</p>
          <div className="links"><More href="/studio">See the studio</More><More href="/studio#brief">Start a brief</More></div>
        </article>
        <article className="tile dark compact">
          <h2 className="h2">Next Room.</h2>
          <p className="sub">Designing for the room next door. A case study in removing complexity.</p>
          <div className="links"><More href="/work/next-room">Read the case study</More></div>
        </article>
      </section>

      <section id="about" className="section" aria-labelledby="about-title">
        <div className="wrap">
          <div className="about-split">
          <figure className="portrait">
            <Image src={walking} alt="A figure under an umbrella walking a lamplit path at night." sizes="(max-width: 834px) 100vw, 420px" placeholder="blur" />
            <figcaption className="photo-credit">Photograph: Lettered Studios</figcaption>
          </figure>
          <div className="about-text">
            <h2 id="about-title" className="h2">A practice of thinking, making and noticing.</h2>
            <p className="sub muted" style={{ marginTop: 24 }}>
              I work at the intersection of systems, language and lived experience. My work, whether a product, a
              research inquiry or a piece of writing, begins with the same impulse: to understand how people make
              sense of the worlds they inhabit, and how technology reshapes that sense-making.
            </p>
            <p className="sub muted">
              My practice is integrative, not multidisciplinary. Product gives me structure. Research gives me depth.
              Writing gives me voice. Creative work gives me breath.
            </p>
            <p className="links left" style={{ marginTop: 22, fontSize: 19 }}><More href="/about">More about me</More></p>
          </div>
          </div>
          <dl className="facts">
            <div className="fact"><dt>Based in</dt><dd>Prague, Czech Republic</dd></div>
            <div className="fact"><dt>Originally</dt><dd>Ghana</dd></div>
            <div className="fact"><dt>Labour market</dt><dd>Full Czech access<span>No sponsorship needed</span></dd></div>
            <div className="fact"><dt>Education</dt><dd>MA, Charles University<span>BA, Ghana Institute of Journalism</span></dd></div>
            <div className="fact"><dt>Day role</dt><dd>RSOC Operator<span>International corporate security, EMEA</span></dd></div>
            <div className="fact"><dt>Open to</dt><dd>Operations and leadership roles<span>AI and technology · Research · Collaboration</span></dd></div>
          </dl>
        </div>
      </section>

      <section id="contact" className="section night" aria-labelledby="contact-title">
        <div className="wrap">
          <div className="center">
            <h2 id="contact-title" className="h1">Let&rsquo;s be in touch.</h2>
            <p className="sub muted" style={{ margin: '18px auto 0', maxWidth: 720 }}>
              Whether you&rsquo;re a recruiter, a potential PhD supervisor, a collaborator, or someone who wants to talk
              about circular economies, epistemology or film, reach out.
            </p>
          </div>
          <ul className="contact-list">
            <li><a className="contact-item" href={`mailto:${contact.email}`}><span className="small muted">Email</span><span className="v">hello@<wbr />letteredyoel.com</span></a></li>
            <li><a className="contact-item" href={contact.linkedin} target="_blank" rel="noopener noreferrer"><span className="small muted">LinkedIn</span><span className="v">Joel Kwasi Asare-Apawu<External /></span></a></li>
            <li><a className="contact-item" href={contact.substack} target="_blank" rel="noopener noreferrer"><span className="small muted">Newsletter</span><span className="v">Yoel Lettered on Substack<External /></span></a></li>
            <li><a className="contact-item" href={contact.dormdrop} target="_blank" rel="noopener noreferrer"><span className="small muted">DormDrop</span><span className="v">dormdrop.cz<External /></span></a></li>
          </ul>
        </div>
      </section>
    </>
  );
}
