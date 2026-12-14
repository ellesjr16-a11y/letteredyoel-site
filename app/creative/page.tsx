import type { Metadata } from 'next';
import Link from 'next/link';
import LocalNav from '@/components/LocalNav';
import { More } from '@/components/ui';
import { contact } from '@/lib/site';
import { getPoems, getWork } from '@/lib/content';
import VideoPlayer from '@/components/VideoPlayer';

export const metadata: Metadata = { title: 'The Creative', description: 'Documentary film, poetry and fiction by Joel Kwasi Asare-Apawu.' };

export default function Creative() {
  const poems = getPoems();
  const films = getWork().filter((w) => w.video && w.area === 'Creative');
  const featured = poems.find((p) => p.slug === 'charles-bridge-november') ?? poems[0];
  const rest = poems.filter((p) => p.slug !== featured.slug);
  return (
    <>
      <LocalNav title="The Creative" href="/creative" links={[{ href: '#film', label: 'Film' }, { href: '#poetry', label: 'Poetry' }, { href: '#fiction', label: 'Fiction' }]} />
      <section className="p-hero wrap">
        <h1 className="h1">Work that pays attention to ordinary things.</h1>
        <p className="lede muted">
          I make documentary films, write poetry, and write fiction. The sensibility across all three is the same: a
          sustained attention to the textures of ordinary life, and the belief that the most important things are
          usually happening just below the surface of the visible.
        </p>
        <div className="actions">
          <Link className="btn" href="/poems">Read the poems</Link>
          <More href={`mailto:${contact.email}?subject=Creative%20work`}>Get in touch about the work</More>
        </div>
      </section>

      <section className="section night">
        <div className="wrap">
          <figure>
            <blockquote className="bigquote">&ldquo;I am interested in the space between what is said and what is meant, in systems, in people, and in the stories we tell about both.&rdquo;</blockquote>
            <figcaption className="bigquote-cap muted">On the creative practice</figcaption>
          </figure>
          <p className="sub muted" style={{ marginTop: 32, maxWidth: 720 }}>
            The same sensibility that drives the research and the product work drives the creative work. Attention.
            Observation. The refusal to take the surface reading at face value.
          </p>
        </div>
      </section>

      <section id="poetry" className="section gray-bg">
        <div className="wrap">
          <div className="section-head split">
            <div>
              <h2 className="h2">Poetry.</h2>
              <p className="sub muted" style={{ marginTop: 14, maxWidth: 680 }}>
                The poems live at the intersection of observation and argument. They notice something specific and then
                refuse to let it stay small. Themes move across identity, displacement, systems, and the texture of daily
                life in transit.
              </p>
            </div>
            <More href="/poems">The full collection</More>
          </div>
          <div className="duo">
            <article className="panel">
              <h3 className="h3" style={{ marginTop: 0 }}>{featured.title}</h3>
              <p className="poem" style={{ marginTop: 22 }}>{featured.excerpt}</p>
              <p className="small muted" style={{ marginTop: 18 }}>{featured.themes} · {featured.city} · Nov 2023</p>
              <p className="body muted">Written on Charles Bridge at 10pm in November 2023. On tourists standing on stones consecrated by centuries of death and calling it peace. On semblance: feeling something real through a borrowed lens that cannot access what is underneath.</p>
              <div className="links left"><More href={`/poems/${featured.slug}`}>Read the poem</More></div>
            </article>
            <div style={{ display: 'grid', gap: 12 }}>
              {rest.map((p) => (
                <Link key={p.slug} href={`/poems/${p.slug}`} className="panel" style={{ color: 'var(--ink)', textDecoration: 'none' }}>
                  <h3 className="h4">{p.title}</h3>
                  <p className="meta-line">{p.city} · {p.date.split('·')[0].trim()}</p>
                  <p className="poem muted" style={{ marginTop: 14, fontSize: 17 }}>{p.excerpt}</p>
                  <span className="more" style={{ marginTop: 18, color: 'var(--link)' }}>Read<svg viewBox="0 0 10 16" aria-hidden="true"><path d="M2 1.5 8.5 8 2 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="film" className="section">
        <div className="wrap duo">
          <article className="panel">
            <h2 className="h3">Documentary film.</h2>
            <p className="body muted">The camera as a way of caring about something long enough to understand it.</p>
            {films.length === 0 && <p className="body">Film titles, descriptions, stills and screening details are being added. The gallery is being built.</p>}
          </article>
          <article id="fiction" className="panel">
            <h2 className="h3">Fiction &amp; short stories.</h2>
            <p className="body muted">The fiction tends toward the short form: stories that arrive at their meaning sideways. Characters who are inside systems they didn&rsquo;t design, making small decisions with large consequences. The ordinary under pressure.</p>
            <p className="body">Story titles, excerpts and publication details are being added.</p>
          </article>
        </div>
      </section>

      {films.length > 0 && (
        <section className="section night" aria-labelledby="films-title">
          <div className="wrap">
            <div className="section-head"><h2 id="films-title" className="h2">Films.</h2></div>
            <div className="films">
              {films.map((f) => (
                <article key={f.slug} className="film">
                  <VideoPlayer src={f.video!} poster={f.poster ?? f.cover} captions={f.captions} title={f.title} />
                  <h3 className="h4">{f.title}</h3>
                  <p className="meta-line num">{f.years}</p>
                  {f.summary && <p className="body muted">{f.summary}</p>}
                  {f.ownPage && <p className="links left"><More href={f.href}>More about the film</More></p>}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section gray-bg">
        <div className="wrap">
          <div className="section-head"><h2 className="h2">Attention as a creative method.</h2></div>
          <p className="sub muted" style={{ maxWidth: 820 }}>
            Across film, poetry and fiction, the method is the same. Sustained, patient attention to what is actually
            happening, rather than what is supposed to be happening. The gap between those two things is where the work
            lives. It is the same gap that drives the research on AI and epistemic identity. It is the same gap that made
            DormDrop possible.
          </p>
          <div className="grid3" style={{ marginTop: 'clamp(40px, 5vw, 64px)' }}>
            <div><h3 className="h4">Documentary film</h3><p className="muted">The camera as a way of caring about something long enough to understand it.</p></div>
            <div><h3 className="h4">Poetry</h3><p className="muted">Language compressed until only the essential remains.</p></div>
            <div><h3 className="h4">Fiction</h3><p className="muted">Character as a way of understanding what systems do to people.</p></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="rows">
            <div className="row"><h2 className="h4">What the work has been shaped by</h2><p className="muted">Growing up between Ghana and Central Europe. The experience of being inside and outside simultaneously: neither fully a local nor fully a stranger. The way academic training teaches you to read systems. The way documentary film teaches you to listen. These are not separate things.</p></div>
            <div className="row"><h2 className="h4">Why this sits alongside the other work</h2><p className="muted">The creative work is not a hobby alongside the professional and academic work. It is the same sensibility expressed in a different register. The philosopher who makes films. The founder who writes poems. The product owner who writes fiction about people inside systems. One person, many lenses.</p></div>
          </div>
        </div>
      </section>

      <section className="section gray-bg cta-band">
        <div className="wrap">
          <h2 className="h2">Get in touch about the work.</h2>
          <p className="sub muted">Open to conversations about screenings, collaborations, publications or commissions. The gallery is being built; reach out if you want to be part of what comes next.</p>
          <div className="actions"><a className="btn" href={`mailto:${contact.email}?subject=Creative%20work`}>{contact.email}</a></div>
        </div>
      </section>
    </>
  );
}
