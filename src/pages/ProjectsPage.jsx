import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Filter } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { featuredProjects, otherProjects, projectCategories } from '../data/projects';
import ProjectPreview from '../components/ProjectPreview';
import Reveal from '../components/Reveal';

export default function ProjectsPage() {
  useDocumentMeta({
    title: 'Projects',
    description:
      'Software, AI, IoT, and full-stack projects built by Farhan A including AI Teacher, Smart IoT CNC Machine Monitoring System, Intruder IQ, Spend Coach, and IoT Device Security Monitor.',
  });

  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredFeatured = useMemo(() => {
    if (selectedCategory === 'All') return featuredProjects;
    return featuredProjects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const filteredOther = useMemo(() => {
    if (selectedCategory === 'All') return otherProjects;
    return otherProjects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const totalMatches = filteredFeatured.length + filteredOther.length;

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      {/* Header */}
      <div className="border-b border-[var(--border-hairline)] pb-10">
        <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
          Projects
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Selected development work and prototypes.
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
          Real applications and prototypes developed across full-stack web development, AI API
          integrations, IoT hardware monitoring, and foundational coursework.
        </p>

        {/* Category Filter */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
            <Filter className="h-3.5 w-3.5" aria-hidden="true" />
            Filter:
          </span>
          {projectCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]'
                }`}
              >
                {category}
              </button>
            );
          })}
          <span className="font-mono-meta ml-auto text-xs text-[var(--text-muted)]">
            {totalMatches} {totalMatches === 1 ? 'project' : 'projects'}
          </span>
        </div>
      </div>

      {/* Main / Featured Projects */}
      {filteredFeatured.length > 0 && (
        <section className="py-12">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            Primary Projects
          </h2>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            {filteredFeatured.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 35}>
                <article className="flex h-full flex-col border border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-colors hover:border-[var(--accent)]/60">
                  <Link to={`/projects/${project.slug}`} className="block p-4 pb-0">
                    <ProjectPreview project={project} />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-meta text-[11px] uppercase tracking-wider text-[var(--accent)]">
                          {project.category}
                        </span>
                        {project.status && (
                          <span className="font-mono-meta border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]">
                            {project.status}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display mt-2.5 text-xl font-semibold text-[var(--text-primary)]">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="transition-colors hover:text-[var(--accent)]"
                        >
                          {project.title}
                        </Link>
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.description}
                      </p>

                      {project.features && project.features.length > 0 && (
                        <ul className="mt-4 space-y-1 text-xs text-[var(--text-muted)]">
                          {project.features.slice(0, 4).map((feat) => (
                            <li key={feat} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1 w-1 shrink-0 bg-[var(--accent)]" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-meta border border-[var(--border-hairline)] bg-[var(--bg-page)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                      >
                        <span>Project Details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>

                      <div className="flex items-center gap-3 text-xs">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent)]"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent)]"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Other Projects */}
      {filteredOther.length > 0 && (
        <section className="border-t border-[var(--border-hairline)] pt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                Other Projects
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Additional web, mobile, and Flask/Gemini utility applications.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredOther.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 30}>
                <article className="flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--accent)]/60">
                  <div>
                    <Link to={`/projects/${project.slug}`} className="mb-4 block">
                      <ProjectPreview project={project} compact />
                    </Link>

                    <span className="font-mono-meta text-[11px] uppercase tracking-wider text-[var(--accent)]">
                      {project.category}
                    </span>
                    <h3 className="font-display mt-1.5 text-lg font-semibold text-[var(--text-primary)]">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="transition-colors hover:text-[var(--accent)]"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-meta border border-[var(--border-hairline)] bg-[var(--bg-page)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 border-t border-[var(--border-hairline)] pt-3.5">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent)]"
                    >
                      <span>View Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {totalMatches === 0 && (
        <div className="my-16 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-10 text-center">
          <p className="text-base text-[var(--text-secondary)]">
            No projects match this filter.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className="mt-4 border border-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent)]"
          >
            Reset Filter
          </button>
        </div>
      )}
    </div>
  );
}
