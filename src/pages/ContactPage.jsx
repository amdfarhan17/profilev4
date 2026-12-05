import { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { profile } from '../data/profile';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactPage() {
  useDocumentMeta({
    title: 'Contact',
    description:
      'Contact Farhan A in Krishnagiri, Tamil Nadu via email, LinkedIn, GitHub, or the validated contact form.',
  });

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '', code: null });

  const validate = (values) => {
    const next = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      next.subject = 'Please provide a brief subject (at least 3 characters).';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus({ type: 'submitting', message: '', code: null });

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const payload = contentType.includes('application/json') ? await response.json() : {};

      if (!response.ok) {
        setStatus({
          type: 'error',
          code: payload.code || null,
          message:
            payload.error ||
            'Unable to send message through the server at the moment. Please email directly.',
        });
        return;
      }

      setStatus({
        type: 'success',
        code: null,
        message:
          payload.message ||
          `Thank you, ${form.name.trim()}. Your message has been delivered to ${profile.email}.`,
      });
      setForm(INITIAL_FORM);
      setErrors({});
    } catch {
      setStatus({
        type: 'error',
        code: 'NETWORK_ERROR',
        message:
          'Could not reach the contact backend server. You can send your message directly using your email client below.',
      });
    }
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    form.subject.trim() || 'Inquiry from Personal Website'
  )}&body=${encodeURIComponent(
    `${form.message.trim()}${form.name.trim() ? `\n\n— ${form.name.trim()} (${form.email.trim()})` : ''}`
  )}`;

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      {/* Header */}
      <div className="border-b border-[var(--border-hairline)] pb-10">
        <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
          Contact
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Get in touch.
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
          For project discussions, collaboration, internships, or technical inquiries, reach out via
          the form or through the direct channels listed below.
        </p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        {/* Direct Contact Information */}
        <div className="space-y-6 lg:col-span-5">
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-7">
            <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
              Direct Details
            </h2>

            <dl className="mt-5 space-y-4 text-sm">
              <div className="border-b border-[var(--border-hairline)] pb-3.5">
                <dt className="font-mono-meta text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Name
                </dt>
                <dd className="mt-1 font-medium text-[var(--text-primary)]">{profile.fullName}</dd>
              </div>

              <div className="border-b border-[var(--border-hairline)] pb-3.5">
                <dt className="font-mono-meta text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Email
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 font-medium text-[var(--accent)] hover:underline"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{profile.email}</span>
                  </a>
                </dd>
              </div>

              <div className="border-b border-[var(--border-hairline)] pb-3.5">
                <dt className="font-mono-meta text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Phone
                </dt>
                <dd className="mt-1">
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--accent)]"
                  >
                    <Phone className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    <span>{profile.phone}</span>
                  </a>
                </dd>
              </div>

              <div className="border-b border-[var(--border-hairline)] pb-3.5">
                <dt className="font-mono-meta text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Location
                </dt>
                <dd className="mt-1 inline-flex items-center gap-2 text-[var(--text-secondary)]">
                  <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>{profile.location}</span>
                </dd>
              </div>

              <div>
                <dt className="font-mono-meta text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Profiles &amp; Website
                </dt>
                <dd className="mt-2.5 flex flex-col gap-2">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3.5 py-2 text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3.5 py-2 text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={profile.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3.5 py-2 text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Globe className="h-3.5 w-3.5 text-[var(--accent)]" />
                      amdfarhan.netlify.app
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8">
            <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
              Send a Message
            </h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Messages are submitted through the configured Express mail API.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-1.5 w-full border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 w-full border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry, collaboration, or question"
                  aria-invalid={Boolean(errors.subject)}
                  className="mt-1.5 w-full border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  className="mt-1.5 w-full resize-y border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.message}</p>
                )}
              </div>

              {/* Honest Submission Status Feedback */}
              {status.type === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 border border-[var(--accent)] bg-[var(--accent-soft)] p-4 text-sm text-[var(--text-primary)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="space-y-3 border border-red-400/50 bg-red-500/10 p-4 text-sm text-[var(--text-primary)]"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                    <span>{status.message}</span>
                  </div>
                  <div>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open in Email Client ({profile.email})</span>
                    </a>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="inline-flex items-center gap-2 bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status.type === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
