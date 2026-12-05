import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  Cpu,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Trophy,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { profile } from '../data/profile';
import { featuredProjects } from '../data/projects';
import { skillCategories } from '../data/skills';
import { experiences } from '../data/experience';
import { educationList } from '../data/education';
import { achievements } from '../data/achievements';
import { certifications } from '../data/certifications';
import ProfilePhoto from '../components/ProfilePhoto';
import ProjectPreview from '../components/ProjectPreview';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';

export default function HomePage() {
  useDocumentMeta({
    title: 'Home',
    description:
      'Personal website of Farhan A, an MCA student at Arignar Anna College, Krishnagiri, interested in full-stack software development, AI, IoT, cloud computing, and networking.',
  });

  const highlightSkills = skillCategories.slice(0, 6);
  const previewAchievements = achievements.slice(0, 3);
  const previewCertifications = certifications.slice(0, 4);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="border-b border-[var(--border-hairline)]">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Hero Text */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[var(--border-hairline)] pb-4 text-xs text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[var(--accent)]">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  {profile.roleLabel} · {profile.institutionShort}
                </span>
                <span className="text-[var(--border-hairline)]" aria-hidden="true">
                  |
                </span>
                <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {profile.locationShort}
                </span>
              </div>

              <p className="font-mono-meta mt-7 text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                {profile.fullName}
              </p>

              <h1 className="font-display mt-3 text-3xl font-semibold leading-[1.14] tracking-tight text-[var(--text-primary)] sm:text-5xl">
                {profile.hero.headline}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {profile.hero.description}
              </p>

              {/* Primary CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 bg-[var(--accent)] px-5 py-3 text-sm font-medium text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <span>Explore My Projects</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span>About Me</span>
                </Link>
              </div>

              {/* Social & Direct Links */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border-hairline)] pt-6 text-sm">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{profile.email}</span>
                </a>
              </div>
            </div>

            {/* Hero Portrait */}
            <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
              <ProfilePhoto />
            </div>
          </div>
        </div>
      </section>

      {/* SHORT INTRODUCTION */}
      <section className="border-b border-[var(--border-hairline)]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal>
            <div className="grid gap-8 md:grid-cols-12">
              <div className="md:col-span-4">
                <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                  01 / Introduction
                </p>
                <h2 className="font-display mt-2 text-2xl font-semibold text-[var(--text-primary)]">
                  Bridging software, AI, and practical hardware.
                </h2>
              </div>
              <div className="space-y-4 md:col-span-8">
                {profile.introduction.map((para, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-[var(--text-secondary)]">
                    {para}
                  </p>
                ))}
                <div className="pt-2">
                  <Link
                    to="/about"
                    className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]"
                  >
                    <span>Read my full story and journey</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/35">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <SectionHeader
            eyebrow="02 / Selected Work"
            title="Featured Projects"
            subtitle="Practical applications spanning full-stack web engineering, Gemini API integration, IoT telemetry, and security monitoring."
            actionLabel="All Projects & Details"
            actionTo="/projects"
          />

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <Reveal
                key={project.slug}
                delay={index * 40}
                className={index === 0 ? 'md:col-span-2' : ''}
              >
                <article className="group flex h-full flex-col border border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-colors hover:border-[var(--accent)]/60">
                  <div className={index === 0 ? 'grid lg:grid-cols-12' : ''}>
                    <div className={index === 0 ? 'lg:col-span-6' : ''}>
                      <Link to={`/projects/${project.slug}`} className="block p-4 pb-0 lg:p-5">
                        <ProjectPreview project={project} />
                      </Link>
                    </div>

                    <div
                      className={`flex flex-col justify-between p-5 sm:p-6 ${
                        index === 0 ? 'lg:col-span-6' : ''
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
                            {project.category}
                          </span>
                          {project.status !== 'Completed' && (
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

                      <div className="mt-6 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                        >
                          <span>View Project Details</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNICAL EXPERTISE */}
      <section className="border-b border-[var(--border-hairline)]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <SectionHeader
            eyebrow="03 / Capabilities"
            title="Technical Expertise"
            subtitle="Technologies, platforms, and hardware systems I work with across software development and technical field work."
            actionLabel="View All 9 Skill Categories"
            actionTo="/skills"
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {highlightSkills.map((category, idx) => (
              <Reveal key={category.id} delay={idx * 35}>
                <div className="h-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                      {category.title}
                    </h3>
                    <Code2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                    {category.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="border border-[var(--border-hairline)] bg-[var(--bg-page)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE & EDUCATION OVERVIEW */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/35">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Professional Experience */}
            <Reveal>
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                  <div>
                    <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                      04 / Experience
                    </p>
                    <h2 className="font-display mt-1 text-2xl font-semibold text-[var(--text-primary)]">
                      Professional Experience
                    </h2>
                  </div>
                  <Link
                    to="/experience"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline"
                  >
                    <span>Details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="mt-6 space-y-5">
                  {experiences.map((exp) => (
                    <div
                      key={exp.id}
                      className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)]">
                          <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                          {exp.organization}
                        </span>
                        <span className="font-mono-meta text-xs text-[var(--text-muted)]">
                          {exp.duration} · {exp.workType}
                        </span>
                      </div>
                      <h3 className="font-display mt-2 text-base font-semibold text-[var(--text-primary)]">
                        {exp.position}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {exp.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Education Overview */}
            <Reveal delay={60}>
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                  <div>
                    <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                      05 / Education
                    </p>
                    <h2 className="font-display mt-1 text-2xl font-semibold text-[var(--text-primary)]">
                      Academic Background
                    </h2>
                  </div>
                  <Link
                    to="/education"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline"
                  >
                    <span>Timeline</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="mt-6 space-y-4">
                  {educationList.slice(0, 3).map((edu) => (
                    <div
                      key={edu.id}
                      className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-meta text-xs text-[var(--accent)]">
                          {edu.duration}
                        </span>
                        <span className="font-mono-meta text-xs text-[var(--text-muted)]">
                          {edu.grade ? `${edu.status} · ${edu.grade}` : edu.status}
                        </span>
                      </div>
                      <h3 className="font-display mt-1.5 text-base font-semibold text-[var(--text-primary)]">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">
                        {edu.institution}, {edu.location}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS & CERTIFICATIONS PREVIEW */}
      <section className="border-b border-[var(--border-hairline)]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <SectionHeader
            eyebrow="06 / Recognition"
            title="Achievements & Certifications"
            subtitle="Academic performance, inter-college technical competitions, event leadership, and industry credentials."
            actionLabel="All Achievements"
            actionTo="/achievements"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {previewAchievements.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 40}>
                <div className="flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-meta text-[11px] uppercase tracking-wider text-[var(--accent)]">
                        {item.category}
                      </span>
                      <Trophy className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display mt-3 text-lg font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.summary}
                    </p>
                  </div>
                  <p className="font-mono-meta mt-5 border-t border-[var(--border-hairline)] pt-3 text-xs text-[var(--text-muted)]">
                    {item.institution}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Certifications Preview Bar */}
          <Reveal delay={80}>
            <div className="mt-10 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
              <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2.5">
                  <Award className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                      Certifications ({certifications.length} Completed)
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">
                      Credentials from Google Cloud Skills Boost, Google Skills, IBM, Infosys
                      Springboard, and Lead Coder.
                    </p>
                  </div>
                </div>
                <Link
                  to="/certifications"
                  className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
                >
                  <span>View All Certifications</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {previewCertifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="border border-[var(--border-hairline)] bg-[var(--bg-page)] p-3.5"
                  >
                    <p className="text-sm font-medium text-[var(--text-primary)]">{cert.name}</p>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">{cert.issuer}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* LANGUAGES & CONTACT CTA */}
      <section>
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Languages Compact Strip */}
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 lg:col-span-5">
              <div className="flex items-center gap-2 border-b border-[var(--border-hairline)] pb-3">
                <Languages className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <h2 className="font-display text-base font-semibold text-[var(--text-primary)]">
                  Languages
                </h2>
              </div>
              <ul className="mt-4 divide-y divide-[var(--border-hairline)]">
                {profile.languages.map((lang) => (
                  <li key={lang.name} className="flex items-center justify-between py-2.5 text-sm">
                    <span className="font-medium text-[var(--text-primary)]">{lang.name}</span>
                    <span className="font-mono-meta text-xs text-[var(--text-muted)]">
                      {lang.proficiency}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact CTA */}
            <div className="flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-7">
              <div>
                <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                  07 / Get in Touch
                </p>
                <h2 className="font-display mt-2 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                  Let’s connect on software, AI, or technology projects.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  Whether you would like to discuss software development, student collaborations,
                  internships, or technical ideas, feel free to reach out directly.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[var(--border-hairline)] pt-6">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                  <span>Open Contact Form</span>
                </Link>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-sm font-medium text-[var(--text-secondary)] underline decoration-[var(--border-hairline)] underline-offset-4 transition-colors hover:text-[var(--accent)]"
                >
                  {profile.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
