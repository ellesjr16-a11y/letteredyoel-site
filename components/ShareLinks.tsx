'use client';
import { useState } from 'react';

// Quiet share row at the end of an essay: copy the link, or open a share page. No trackers, no scripts.
export default function ShareLinks({ path, title }: { path: string; title: string }) {
  const url = `https://letteredyoel.com${path}`;
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy this link', url);
    }
  };
  return (
    <div className="share" aria-label="Share this essay">
      <span>Share</span>
      <button type="button" onClick={copy}>{copied ? 'Link copied' : 'Copy link'}</button>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a href={`https://x.com/intent/post?url=${u}&text=${t}`} target="_blank" rel="noopener noreferrer">X</a>
      <a href={`mailto:?subject=${t}&body=${u}`}>Email</a>
      <span className="sr-only" aria-live="polite">{copied ? 'Link copied' : ''}</span>
    </div>
  );
}
