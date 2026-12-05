import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';

const primaryNav = [
  { label: 'Home', to: '/' },
  { label: 'About Me', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Technical Skills', to: '/skills' },
  { label: 'Contact', to: '/contact' },
];

const credentialNav = [
  { label: 'Experience', to: '/experience' },
  { label: 'Education', to: '/education' },
  { label: 'Achievements', to: '/achievements' },
  { label: 'Certifications', to: '/certifications' },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)]/50">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Identity column */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)]"
            >
              {profile.fullName}
            </Link>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              {profile.currentEducation} student at {profile.college}. Exploring software
              development, AI, IoT, cloud computing, and practical digital solutions.
            </p>
            <div className="mt-4 flex flex-col gap-1.5 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                {profile.location}
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent)]"
              >
                <Mail className="h-3.5 w-3.5 text-[var(--accent)]" />
                {profile.email}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h3 className="font-mono-meta text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
              Pages
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {primaryNav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Background */}
          <div className="md:col-span-2">
            <h3 className="font-mono-meta text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
              Background
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {credentialNav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* External profiles */}
          <div className="md:col-span-3">
            <h3 className="font-mono-meta text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
              Connect
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={profile.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                >
                  <span>amdfarhan.netlify.app</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                >
                  {profile.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {profile.fullName}. Built with React, Vite, and Tailwind CSS.</p>
          <p className="font-mono-meta">Krishnagiri, Tamil Nadu</p>
        </div>
      </div>
    </footer>
  );
}
