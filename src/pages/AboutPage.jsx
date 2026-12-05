import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Cpu, Layers, Languages, Target } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { profile } from '../data/profile';
import ProfilePhoto from '../components/ProfilePhoto';
import Reveal from '../components/Reveal';

export default function AboutPage() {
  useDocumentMeta({
    title: 'About Me',
    description:
      'Learn about Farhan A — MCA student at Arignar Anna College, Krishnagiri, journey from school and BCA to software development, AI, IoT, and field technical experience.',
  });

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      {/* Page Title */}
      <div className="border-b border-[var(--border-hairline)] pb-10">
        <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
          About Me
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Background, technical curiosity, and the journey so far.
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
          {profile.currentEducation} student at {profile.college} — combining academic computer
          science with hands-on software building and practical hardware experience.
        </p>
      </div>

      {/* SECTION 1: WHO I AM */}
      <section className="border-b border-[var(--border-hairline)] py-14">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="mx-auto w-full max-w-sm lg:col-span-4 lg:max-w-none">
            <ProfilePhoto />
          </div>

          <div className="lg:col-span-8">
            <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              01 / Who I Am
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold text-[var(--text-primary)]">
              Curious builder focused on practical technology.
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
              {profile.about.whoIAm.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
              <p className="font-mono-meta text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
                Core Areas of Interest
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  'Full-Stack Development',
                  'Artificial Intelligence',
                  'Generative AI',
                  'Cloud Computing',
                  'IoT',
                  'Networking & Hardware',
                ].map((area) => (
                  <span
                    key={area}
                    className="border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 py-1 text-sm text-[var(--text-primary)]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: MY JOURNEY */}
      <section className="border-b border-[var(--border-hairline)] py-14">
        <Reveal>
          <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
            02 / My Journey
          </p>
          <h2 className="font-display mt-2 text-2xl font-semibold text-[var(--text-primary)]">
            Education and technical milestones
          </h2>

          <div className="mt-10 border-l border-[var(--border-hairline)] pl-6 sm:pl-8">
            <div className="space-y-10">
              {profile.about.journey.map((step, index) => (
                <div key={index} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 border border-[var(--accent)] bg-[var(--bg-page)] sm:-left-[37px]"
                  />
                  <span className="font-mono-meta text-xs font-medium text-[var(--accent)]">
                    {step.period}
                  </span>
                  <h3 className="font-display mt-1 text-lg font-semibold text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="text-sm font-medium text-[var(--text-muted)]">
                    {step.organization}
                  </p>
                  <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTION 3: WHAT I DO */}
      <section className="border-b border-[var(--border-hairline)] py-14">
        <Reveal>
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              03 / What I Do
            </p>
          </div>
          <h2 className="font-display mt-2 text-2xl font-semibold text-[var(--text-primary)]">
            Areas where I spend my time learning and building
          </h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {profile.about.whatIDo.map((item) => (
              <div
                key={item.title}
                className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6"
              >
                <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* SECTION 4 & 5: MY APPROACH + FUTURE GOALS */}
      <section className="border-b border-[var(--border-hairline)] py-14">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="h-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono-meta text-xs uppercase tracking-[0.14em]">
                  04 / My Approach
                </span>
              </div>
              <h2 className="font-display mt-2 text-xl font-semibold text-[var(--text-primary)]">
                Learning through experimentation and troubleshooting
              </h2>
              <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {profile.about.approach.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={50}>
            <div className="flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7">
              <div>
                <div className="flex items-center gap-2 text-[var(--accent)]">
                  <Target className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono-meta text-xs uppercase tracking-[0.14em]">
                    05 / Future Goals
                  </span>
                </div>
                <h2 className="font-display mt-2 text-xl font-semibold text-[var(--text-primary)]">
                  Growing into disciplined software engineering
                </h2>
                <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {profile.about.futureGoals.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--border-hairline)] pt-5">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <Cpu className="h-4 w-4" />
                  <span>Explore Projects</span>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border border-[var(--border-hairline)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span>Contact Me</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* LANGUAGES */}
      <section className="pt-14">
        <Reveal>
          <div className="flex items-center gap-2">
            <Languages className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              Languages
            </p>
          </div>
          <h2 className="font-display mt-2 text-xl font-semibold text-[var(--text-primary)]">
            Spoken &amp; Written Communication
          </h2>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {profile.languages.map((lang) => (
              <div
                key={lang.name}
                className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
              >
                <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                  {lang.name}
                </p>
                <p className="font-mono-meta mt-1 text-xs text-[var(--text-muted)]">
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
