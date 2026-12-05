import { useState } from 'react';
import { Calendar, CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { educationList } from '../data/education';
import Reveal from '../components/Reveal';

export default function EducationPage() {
  useDocumentMeta({
    title: 'Education',
    description:
      'Academic timeline of Farhan A: MCA (2026–2028) and BCA (2023–2026, 8.1 CGPA) at Arignar Anna College, and Class 10 & 12 at Government Boys Higher Secondary School, Krishnagiri.',
  });

  const [selectedId, setSelectedId] = useState(educationList[0].id);
  const selectedEdu = educationList.find((e) => e.id === selectedId) || educationList[0];

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      {/* Header */}
      <div className="border-b border-[var(--border-hairline)] pb-10">
        <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
          Education
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Academic progression &amp; qualifications.
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
          Interactive academic timeline from secondary school in Krishnagiri through Bachelor and
          Master of Computer Applications at Arignar Anna College.
        </p>
      </div>

      {/* Interactive Timeline Selector + Detail Panel */}
      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        {/* Left: Interactive Timeline List */}
        <div className="lg:col-span-5">
          <p className="font-mono-meta mb-4 text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Select a Milestone
          </p>
          <div className="border-l border-[var(--border-hairline)] pl-5">
            <div className="space-y-4">
              {educationList.map((edu) => {
                const isActive = edu.id === selectedId;
                return (
                  <button
                    key={edu.id}
                    type="button"
                    onClick={() => setSelectedId(edu.id)}
                    aria-pressed={isActive}
                    className={`relative w-full border p-4 text-left transition-colors ${
                      isActive
                        ? 'border-[var(--accent)] bg-[var(--bg-surface)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/60 hover:border-[var(--accent)]/50'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[25px] top-6 h-2.5 w-2.5 border ${
                        isActive
                          ? 'border-[var(--accent)] bg-[var(--accent)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-page)]'
                      }`}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-meta text-xs font-medium text-[var(--accent)]">
                        {edu.duration}
                      </span>
                      <span className="font-mono-meta text-[11px] text-[var(--text-muted)]">
                        {edu.status}
                      </span>
                    </div>
                    <h2 className="font-display mt-1.5 text-base font-semibold text-[var(--text-primary)]">
                      {edu.degree}
                    </h2>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">{edu.institution}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Active Milestone Detail Panel */}
        <div className="lg:col-span-7">
          <div className="sticky top-24 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-5">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--accent)]">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                {selectedEdu.status}
              </span>
              {selectedEdu.grade && (
                <span className="font-mono-meta border border-[var(--accent)] bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-medium text-[var(--accent)]">
                  {selectedEdu.grade}
                </span>
              )}
            </div>

            <h2 className="font-display mt-5 text-2xl font-semibold text-[var(--text-primary)]">
              {selectedEdu.degree}
            </h2>

            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                {selectedEdu.institution}, {selectedEdu.location}
              </span>
              <span className="font-mono-meta inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                <Calendar className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                {selectedEdu.duration}
              </span>
            </div>

            <div className="mt-7 border-t border-[var(--border-hairline)] pt-6">
              <h3 className="font-mono-meta text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
                Academic Notes
              </h3>
              <ul className="mt-4 space-y-3">
                {selectedEdu.highlights.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Complete Overview Table for Quick Scanning */}
      <section className="mt-16 border-t border-[var(--border-hairline)] pt-12">
        <Reveal>
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            Complete Academic Record
          </h2>
          <div className="mt-5 overflow-x-auto border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70">
                  <th className="px-4 py-3 font-medium text-[var(--text-primary)]">Qualification</th>
                  <th className="px-4 py-3 font-medium text-[var(--text-primary)]">Institution</th>
                  <th className="px-4 py-3 font-medium text-[var(--text-primary)]">Duration</th>
                  <th className="px-4 py-3 font-medium text-[var(--text-primary)]">Status / Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {educationList.map((edu) => (
                  <tr key={edu.id} className="hover:bg-[var(--bg-subtle)]/35">
                    <td className="px-4 py-3.5 font-medium text-[var(--text-primary)]">
                      {edu.degree}
                    </td>
                    <td className="px-4 py-3.5 text-[var(--text-secondary)]">
                      {edu.institution}, {edu.location}
                    </td>
                    <td className="font-mono-meta whitespace-nowrap px-4 py-3.5 text-xs text-[var(--text-muted)]">
                      {edu.duration}
                    </td>
                    <td className="px-4 py-3.5 text-[var(--text-secondary)]">
                      {edu.grade ? `${edu.status} (${edu.grade})` : edu.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
