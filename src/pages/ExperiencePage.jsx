import { Briefcase, Calendar, Check, MapPin } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { experiences } from '../data/experience';
import Reveal from '../components/Reveal';

export default function ExperiencePage() {
  useDocumentMeta({
    title: 'Experience',
    description:
      'Professional and internship experience of Farhan A at Grand Security Systems (Krishnagiri) and YBI Foundation (AI & Generative AI Internship).',
  });

  return (
    <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
      {/* Header */}
      <div className="border-b border-[var(--border-hairline)] pb-10">
        <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
          Experience
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Field engineering &amp; AI internship experience.
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
          Practical technical experience in networking, hardware troubleshooting, and CCTV systems
          alongside formal training in AI and Generative AI workflows.
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="mt-12 border-l border-[var(--border-hairline)] pl-6 sm:pl-9">
        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 60}>
              <article className="relative border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8">
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-8 h-2.5 w-2.5 border border-[var(--accent)] bg-[var(--bg-page)] sm:-left-[41px]"
                />

                <div className="flex flex-col gap-3 border-b border-[var(--border-hairline)] pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)]">
                        <Briefcase className="h-4 w-4" aria-hidden="true" />
                        {exp.organization}
                      </span>
                      <span className="font-mono-meta border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]">
                        {exp.workType}
                      </span>
                    </div>
                    <h2 className="font-display mt-2 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                      {exp.position}
                    </h2>
                  </div>

                  <div className="flex flex-col gap-1 text-xs text-[var(--text-muted)] sm:text-right">
                    <span className="font-mono-meta inline-flex items-center gap-1.5 sm:justify-end">
                      <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 sm:justify-end">
                      <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {exp.summary}
                </p>

                <div className="mt-6">
                  <h3 className="font-mono-meta text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Key Responsibilities &amp; Focus
                  </h3>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 border border-[var(--border-hairline)] bg-[var(--bg-page)] p-3 text-sm text-[var(--text-secondary)]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
