import { useState } from 'react';
import { Camera, MapPin } from 'lucide-react';
import { profile } from '../data/profile';

/**
 * Displays Farhan A's real photograph from /images/farhan-profile.jpg when provided.
 * If no image file is present yet, renders a clean editorial placeholder frame
 * rather than an artificial or AI-generated human avatar.
 */
export default function ProfilePhoto({
  src = '/images/farhan-profile.jpg',
  aspectClass = 'aspect-square',
  compact = false,
}) {
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <figure className="w-full">
      <div
        className={`relative w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-subtle)] ${aspectClass}`}
      >
        {!imageMissing ? (
          <img
            src={src}
            alt={`${profile.fullName} — ${profile.currentEducation}`}
            className="h-full w-full object-cover object-top"
            loading="eager"
            onError={() => setImageMissing(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Portrait Frame
              </span>
              <Camera className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
            </div>

            <div className="my-auto flex flex-col items-start py-6">
              <div className="mb-5 flex h-16 w-16 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                FA
              </div>
              <p className="font-display text-lg font-semibold text-[var(--text-primary)]">
                {profile.fullName}
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {profile.currentEducation}
              </p>
              {!compact && (
                <p className="mt-4 max-w-xs text-xs leading-relaxed text-[var(--text-muted)]">
                  Photo placeholder: place your photograph at{' '}
                  <code className="font-mono-meta rounded-xs bg-[var(--bg-surface)] px-1.5 py-0.5 text-[11px] text-[var(--text-primary)]">
                    public/images/farhan-profile.jpg
                  </code>{' '}
                  to display it automatically.
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--text-muted)]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <span>{profile.locationShort}</span>
            </div>
          </div>
        )}
      </div>
      <figcaption className="mt-2.5 flex items-center justify-between text-xs text-[var(--text-muted)]">
        <span>{profile.fullName}</span>
        <span className="font-mono-meta">{profile.locationShort}</span>
      </figcaption>
    </figure>
  );
}
