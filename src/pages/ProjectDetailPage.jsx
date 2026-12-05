import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Layers } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { allProjects } from '../data/projects';
import { profile } from '../data/profile';
import ProjectPreview from '../components/ProjectPreview';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? allProjects[currentIndex] : null;

  useDocumentMeta({
    title: project ? project.title : 'Project Not Found',
    description: project
      ? project.description
      : 'Requested project detail page could not be found.',
  });

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8">
        <p className="font-mono-meta text-xs uppercase tracking-widest text-[var(--accent)]">
          Not Found
        </p>
        <h1 className="font-display mt-3 text-3xl font-semibold text-[var(--text-primary)]">
          Project not found
        </h1>
        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          The project you requested does not exist or may have moved.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-contrast)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>
      </div>
    );
  }

  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  return (
    <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
      {/* Breadcrumb */}
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to All Projects</span>
      </Link>

      {/* Title Header */}
      <header className="mt-8 border-b border-[var(--border-hairline)] pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
            {project.category}
          </span>
          {project.status && (
            <span className="font-mono-meta border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs text-[var(--text-secondary)]">
              Status: {project.status}
            </span>
          )}
        </div>

        <h1 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          {project.title}
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {project.overview || project.description}
        </p>
      </header>

      {/* Preview / Screenshot */}
      <div className="mt-8">
        <ProjectPreview project={project} />
        {!project.screenshot && (
          <p className="font-mono-meta mt-2.5 text-xs text-[var(--text-muted)]">
            Interface preview representation based on project architecture (add screenshot path in
            src/data/projects.js when available).
          </p>
        )}
      </div>

      {/* Details Grid */}
      <div className="mt-12 grid gap-10 border-b border-[var(--border-hairline)] pb-12 md:grid-cols-12">
        {/* Features */}
        <div className="md:col-span-7">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            Key Features &amp; Scope
          </h2>
          <ul className="mt-5 space-y-3">
            {(project.features || []).map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-sm text-[var(--text-secondary)]"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stack & Links */}
        <div className="space-y-6 md:col-span-5">
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
            <div className="flex items-center gap-2 border-b border-[var(--border-hairline)] pb-3">
              <Layers className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <h2 className="font-display text-base font-semibold text-[var(--text-primary)]">
                Technology Stack
              </h2>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-meta border border-[var(--border-hairline)] bg-[var(--bg-page)] px-2.5 py-1 text-xs text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
            <h2 className="font-display border-b border-[var(--border-hairline)] pb-3 text-base font-semibold text-[var(--text-primary)]">
              Project Links
            </h2>
            <div className="mt-4 space-y-3 text-sm">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-[var(--border-hairline)] px-4 py-2.5 font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span>Source Repository</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : null}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-[var(--accent)] px-4 py-2.5 font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)]"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : null}

              {!project.githubUrl && !project.liveUrl && (
                <div className="space-y-3">
                  <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                    Direct repository or live demo link has not been attached to this entry. You can
                    view published repositories on my GitHub profile.
                  </p>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <span>github.com/amdfarhan17</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Previous / Next Navigation */}
      <nav
        aria-label="Project pagination"
        className="mt-10 grid gap-4 sm:grid-cols-2"
      >
        <div>
          {prevProject && (
            <Link
              to={`/projects/${prevProject.slug}`}
              className="flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--accent)]"
            >
              <span className="font-mono-meta inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous Project
              </span>
              <span className="font-display mt-2 text-base font-semibold text-[var(--text-primary)]">
                {prevProject.title}
              </span>
            </Link>
          )}
        </div>

        <div>
          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 text-right transition-colors hover:border-[var(--accent)]"
            >
              <span className="font-mono-meta inline-flex items-center justify-end gap-1.5 text-xs text-[var(--text-muted)]">
                Next Project
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="font-display mt-2 text-base font-semibold text-[var(--text-primary)]">
                {nextProject.title}
              </span>
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
