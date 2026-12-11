export const metadata = { title: 'Page not found | 3 Monkeys Lembongan' };

export default function NotFound() {
  return (
    <main className="nf">
      <div className="nf-bg" aria-hidden="true" />
      <div className="nf-card">
        <img src="/images/logo-monkeys-aqua.png" width="600" height="160" alt="" className="nf-mark" />
        <h1>This page has wandered off</h1>
        <p>The page you were looking for isn’t here any more. Everything now lives on one page.</p>
        <a href="/" className="btn btn-aqua">
          Back to the beach
        </a>
      </div>
    </main>
  );
}
