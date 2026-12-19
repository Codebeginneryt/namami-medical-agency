import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-pad">
      <div className="container-site text-center">
        <h1 className="font-display text-3xl text-navy">Page not found</h1>
        <p className="mt-2 text-muted">
          That link does not exist. Try the home page or product gallery.
        </p>
        <Link href="/" className="btn btn-primary mt-4">
          Back home
        </Link>
      </div>
    </section>
  );
}
