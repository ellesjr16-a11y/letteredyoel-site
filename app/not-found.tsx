import Link from 'next/link';
export default function NotFound() {
  return (
    <section className="hero wrap" style={{ minHeight: '60vh' }}>
      <h1 className="h1">This page has moved or doesn&rsquo;t exist.</h1>
      <p className="sub intro muted">The site was rebuilt. Everything is still here, just organised a little differently.</p>
      <div className="links"><Link className="more" href="/">Go to the home page</Link><Link className="more" href="/writing">Browse the writing</Link></div>
    </section>
  );
}
