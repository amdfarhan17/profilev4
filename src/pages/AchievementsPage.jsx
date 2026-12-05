import { Trophy } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { achievements } from '../data/achievements';
import Reveal from '../components/Reveal';

export default function AchievementsPage() {
  useDocumentMeta({
    title: 'Achievements',
    description:
      'Academic and technical achievements of Farhan A including 86.4% Top 10 ranking at Arignar Anna College, VIKTORIIN Winner at VIBE 5.0, Debugging Winner at PMC Tech, and Technical Fest Organizer.',
  });

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      {/* Header */}
      <div className="border-b border-[var(--border-hairline)] pb-10">
        <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
          Achievements
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Academic recognition, competitions &amp; campus leadership.
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
          Milestones earned across academic performance, inter-college technical symposiums,
          debugging contests, knowledge-sharing sessions, and annual fest organization.
        </p>
      </div>

      {/* Editorial Grid */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {achievements.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 40}>
            <article className="flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-meta text-xs font-medium text-[var(--text-muted)]">
                      0{idx + 1}
                    </span>
                    <span className="text-[var(--border-hairline)]">/</span>
                    <span className="font-mono-meta text-xs uppercase tracking-wider text-[var(--accent)]">
                      {item.category}
                    </span>
                  </div>
                  <Trophy className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                </div>

                <h2 className="font-display mt-4 text-xl font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                  {item.institution} · {item.period}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-4">
                {item.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[var(--border-hairline)] bg-[var(--bg-page)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
