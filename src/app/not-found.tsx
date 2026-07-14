import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found__inner">
        <span className="not-found__brand">
          Flavour<span>Haven</span>
        </span>
        <p className="not-found__code">404</p>
        <h1 className="not-found__title">This table is empty</h1>
        <p className="not-found__desc">
          The page you&apos;re looking for has left the kitchen. Let&apos;s get
          you back to something delicious.
        </p>
        <Link href="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
