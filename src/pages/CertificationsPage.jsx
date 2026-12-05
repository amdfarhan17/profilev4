import { useMemo, useState } from 'react';
import { Award, ExternalLink, FileCheck2 } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { certifications } from '../data/certifications';
import Reveal from '../components/Reveal';

export default function CertificationsPage() {
  useDocumentMeta({
    title: 'Certifications',
    description:
      'Completed certifications by Farhan A from Google Cloud Skills Boost, Google Skills, IBM Developer Skills Network, Infosys Springboard, and Lead Coder.',
  });

  const issuers = useMemo(() => {
    const unique = Array.from(new Set(certifications.map((c) => c.issuer)));
    return ['All', ...unique];
  }, []);

  const [selectedIssuer, setSelectedIssuer] = useState('All');

  const visibleCerts = useMemo(() => {
    if (selectedIssuer === 'All') return certifications;
    return certifications.filter((c) => c.issuer === selectedIssuer);
  }, [selectedIssuer]);

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      {/* Header */}
      <div className="border-b border-[var(--border-hairline)] pb-10">
        <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
          Certifications
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Completed courses &amp; technical credentials.
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
          Verified learning tracks across Cloud Architecture, Generative AI, Data Science, Python,
          C++, and Frontend Web Development.
        </p>

        {/* Issuer Filter */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {issuers.map((issuer) => {
            const active = selectedIssuer === issuer;
            return (
              <button
                key={issuer}
                type="button"
                onClick={() => setSelectedIssuer(issuer)}
                className={`border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]'
                }`}
              >
                {issuer}
              </button>
            );
          })}
          <span className="font-mono-meta ml-auto text-xs text-[var(--text-muted)]">
            {visibleCerts.length} {visibleCerts.length === 1 ? 'certificate' : 'certificates'}
          </span>
        </div>
      </div>

      {/* Certifications Grid */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {visibleCerts.map((cert, idx) => (
          <Reveal key={cert.id} delay={idx * 30}>
            <article className="flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
              <div>
                {cert.image ? (
                  <div className="mb-4 aspect-[16/10] overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
                    <img
                      src={cert.image}
                      alt={`${cert.name} certificate`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                ) : null}

                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono-meta text-[11px] uppercase tracking-wider text-[var(--accent)]">
                    {cert.category}
                  </span>
                  <Award className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                </div>

                <h2 className="font-display mt-2.5 text-lg font-semibold leading-snug text-[var(--text-primary)]">
                  {cert.name}
                </h2>

                <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
                  <FileCheck2 className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                  <span>Issued by {cert.issuer}</span>
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4 text-xs">
                {cert.verificationUrl ? (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[var(--accent)] hover:underline"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono-meta text-[11px] text-[var(--text-muted)]">
                    Credential recorded · verification link not attached
                  </span>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
