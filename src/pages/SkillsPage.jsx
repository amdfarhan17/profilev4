import {
  Brain,
  Code2,
  Cpu,
  Database,
  Globe,
  Languages,
  Monitor,
  Network,
  Server,
  Wrench,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { skillCategories } from '../data/skills';
import { profile } from '../data/profile';
import Reveal from '../components/Reveal';

const categoryIcons = {
  languages: Code2,
  frontend: Globe,
  backend: Server,
  databases: Database,
  'ai-ml': Brain,
  'iot-hardware': Cpu,
  networking: Network,
  os: Monitor,
  tools: Wrench,
};

export default function SkillsPage() {
  useDocumentMeta({
    title: 'Technical Skills',
    description:
      'Technical skills of Farhan A across programming languages, React, Node.js, databases, AI & Gemini API, IoT & CCTV hardware, networking, operating systems, and developer tools.',
  });

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      {/* Header */}
      <div className="border-b border-[var(--border-hairline)] pb-10">
        <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
          Technical Skills
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Tools, languages, and infrastructure I work with.
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
          Organized by domain—covering software development, AI APIs, databases, IoT hardware,
          networking, operating systems, and developer tooling.
        </p>
      </div>

      {/* Categorized Skills Grid */}
      <section className="py-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] || Code2;
            return (
              <Reveal key={category.id} delay={idx * 30}>
                <div className="flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
                  <div>
                    <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                      <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                        {category.title}
                      </h2>
                      <Icon className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                      {category.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {category.skills.map((skill) => (
                        <li
                          key={skill}
                          className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 py-2 text-sm text-[var(--text-primary)]"
                        >
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="font-mono-meta mt-5 pt-3 text-[11px] text-[var(--text-muted)]">
                    {category.skills.length} {category.skills.length === 1 ? 'skill' : 'skills'}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Languages Section */}
      <section className="border-t border-[var(--border-hairline)] pt-12">
        <Reveal>
          <div className="flex items-center gap-2">
            <Languages className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              Languages
            </p>
          </div>
          <h2 className="font-display mt-2 text-2xl font-semibold text-[var(--text-primary)]">
            Spoken Languages
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {profile.languages.map((lang) => (
              <div
                key={lang.name}
                className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
              >
                <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                  {lang.name}
                </p>
                <p className="font-mono-meta mt-1 text-xs text-[var(--accent)]">
                  {lang.proficiency}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
