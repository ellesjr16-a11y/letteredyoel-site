'use client';
import { useRef, useState, type FormEvent } from 'react';
import { contact } from '@/lib/site';

const types = ['Personal or academic website', 'Website for a project or organisation', 'App or platform interface design', 'Brand identity or visual design', 'AI workshop or talk', 'Something else'];
const assets = ['CV or résumé', 'Professional photo', 'Written bio', 'Publications or project list', 'Existing logo or brand colours', 'Nothing yet'];
const feels = ['Minimal: clean, a lot of space, very little decoration', 'Warm and readable: like a good book or journal', 'Confident: strong personality, clear point of view', 'Not sure: guide me based on my field'];

export default function StudioForm() {
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [sent, setSent] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? '').trim();
    const next: typeof errors = {};
    if (!v('name')) next.name = 'Enter your name so I know who the brief is from.';
    if (!v('email')) next.email = 'Enter your email so I can reply.';
    else if (!/^\S+@\S+\.\S+$/.test(v('email'))) next.email = 'That email looks incomplete. Check it and try again.';
    setErrors(next);
    if (next.name) return nameRef.current?.focus();
    if (next.email) return emailRef.current?.focus();
    const list = f.getAll('assets').map(String).join(', ') || '—';
    const body = [
      `Studio brief from ${v('name')}`,
      `Email: ${v('email')}`,
      `Role: ${v('role') || '—'}`,
      '',
      `Project type: ${v('type') || '—'}`,
      'Description:',
      v('desc') || '—',
      '',
      `Assets ready: ${list}`,
      `References: ${v('inspo') || '—'}`,
      `Feel: ${v('feel') || '—'}`,
      '',
      `Deadline: ${v('deadline') || '—'}`,
      `Domain: ${v('domain') || '—'}`,
      `Notes: ${v('notes') || '—'}`,
      '',
      '—',
      'Sent from letteredyoel.com/studio',
    ].join('\n');
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Studio brief — ${v('name')}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="done" role="status">
        <svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M13 22.5l6 6 12-13" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <h3 className="h3">Your brief is ready to send.</h3>
        <p className="sub muted">Your email app should have opened with everything filled in. Press send there, and I&rsquo;ll reply within 48 hours to set up a call.</p>
        <p className="small muted" style={{ marginTop: 18 }}>Nothing opened? Email <a href={`mailto:${contact.email}`}>{contact.email}</a> directly. <button className="filter" style={{ marginLeft: 8 }} onClick={() => setSent(false)}>Edit the brief</button></p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <fieldset className="fieldset">
        <legend>About you</legend>
        <div className="two">
          <div className="field">
            <label htmlFor="f-name">Name</label>
            <input ref={nameRef} id="f-name" name="name" className="input" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} />
            {errors.name && <p id="e-name" className="err">{errors.name}</p>}
          </div>
          <div className="field">
            <label htmlFor="f-email">Email</label>
            <input ref={emailRef} id="f-email" name="email" type="email" className="input" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'e-email' : undefined} />
            {errors.email && <p id="e-email" className="err">{errors.email}</p>}
          </div>
        </div>
        <div className="field">
          <label htmlFor="f-role">What do you do? <span className="hint">Role, field or project context</span></label>
          <input id="f-role" name="role" className="input" />
        </div>
      </fieldset>

      <fieldset className="fieldset">
        <legend>The project</legend>
        <p className="q small" style={{ fontWeight: 600 }}>What do you need?</p>
        <div className="choices">
          {types.map((t) => (<label key={t} className="choice"><input type="radio" name="type" value={t} /><span>{t}</span></label>))}
        </div>
        <div className="field">
          <label htmlFor="f-desc">Describe what this is for and who needs to find it</label>
          <textarea id="f-desc" name="desc" className="textarea" />
        </div>
      </fieldset>

      <fieldset className="fieldset">
        <legend>Content &amp; assets</legend>
        <p className="q small" style={{ fontWeight: 600 }}>What do you have ready to send right now? <span className="hint">Pick all that apply</span></p>
        <div className="choices">
          {assets.map((t) => (<label key={t} className="choice"><input type="checkbox" name="assets" value={t} /><span>{t}</span></label>))}
        </div>
      </fieldset>

      <fieldset className="fieldset">
        <legend>References &amp; feel</legend>
        <div className="field">
          <label htmlFor="f-inspo">Sites you like the look of <span className="hint">Links or descriptions; anything helps</span></label>
          <textarea id="f-inspo" name="inspo" className="textarea" style={{ minHeight: 90 }} />
        </div>
        <p className="q small" style={{ fontWeight: 600 }}>How should it feel?</p>
        <div className="choices">
          {feels.map((t) => (<label key={t} className="choice"><input type="radio" name="feel" value={t} /><span>{t}</span></label>))}
        </div>
      </fieldset>

      <fieldset className="fieldset">
        <legend>Timing &amp; logistics</legend>
        <div className="two">
          <div className="field"><label htmlFor="f-deadline">When do you need this live?</label><input id="f-deadline" name="deadline" className="input" /></div>
          <div className="field"><label htmlFor="f-domain">Do you have a domain?</label><input id="f-domain" name="domain" className="input" /></div>
        </div>
        <div className="field"><label htmlFor="f-notes">Anything else I should know?</label><textarea id="f-notes" name="notes" className="textarea" style={{ minHeight: 90 }} /></div>
      </fieldset>

      <div>
        <button className="btn" type="submit">Send brief</button>
        <p className="small muted" style={{ marginTop: 12 }}>This opens your email app with the brief filled in. I&rsquo;ll read it before we talk. Expect a reply within 48 hours.</p>
      </div>
    </form>
  );
}
