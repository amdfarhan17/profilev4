import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found',
    description: 'The requested page could not be found on Farhan A’s personal website.',
  });

  return (
    <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8 sm:py-32">
      <p className="font-mono-meta text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
        404 — Page Not Found
      </p>
      <h1 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
        This page doesn’t exist.
      </h1>
      <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
        The link you followed may be outdated or mistyped. You can return to the homepage or browse
        my projects directly.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <Compass className="h-4 w-4" />
          <span>Explore Projects</span>
        </Link>
      </div>
    </div>
  );
}
