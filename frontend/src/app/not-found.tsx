import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="container nf" data-testid="not-found">
      <p className="nf-code" aria-hidden="true">404</p>
      <h1 className="page-title">This table isn't on our floor plan.</h1>
      <p className="lede">The page you're looking for doesn't exist or has moved.</p>
      <div style={{ display: "flex", gap: "var(--s3)", flexWrap: "wrap" }}>
        <Link className="btn btn-primary btn-lg" href="/">Back to home</Link>
        <Link className="btn btn-outline btn-lg" href="/products/">Explore Products</Link>
        <Link className="btn btn-outline btn-lg" href="/support/">Get help</Link>
      </div>
    </section>
  );
}
