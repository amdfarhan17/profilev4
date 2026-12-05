import {
  Activity,
  BookOpen,
  CheckCircle2,
  Cpu,
  Database,
  FileText,
  Lock,
  Mic,
  Network,
  Radio,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
  Video,
} from 'lucide-react';

/**
 * Renders the real project screenshot if available; otherwise displays a clean
 * architectural UI preview tailored to the project's actual functionality.
 */
export default function ProjectPreview({ project, compact = false }) {
  if (project.screenshot) {
    return (
      <div className="aspect-[16/10] w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
        <img
          src={project.screenshot}
          alt={`${project.title} screenshot`}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-subtle)] ${
        compact ? 'aspect-[16/10]' : 'aspect-[16/10]'
      }`}
    >
      {/* Top browser/window bar */}
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[var(--border-hairline)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--border-hairline)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--border-hairline)]" />
        </div>
        <span className="font-mono-meta truncate text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
          {project.category} · Interface Preview
        </span>
      </div>

      {/* Tailored UI Wireframe Body */}
      <div className="h-[calc(100%-33px)] p-3.5 sm:p-4">
        <PreviewContent type={project.previewType} project={project} />
      </div>
    </div>
  );
}

function PreviewContent({ type, project }) {
  switch (type) {
    case 'ai-teacher':
      return (
        <div className="grid h-full grid-cols-12 gap-2.5">
          <div className="col-span-4 flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--text-primary)]">
                <BookOpen className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Study Planner</span>
              </div>
              <div className="mt-2.5 space-y-1.5">
                {['AI Tutor', '30+ Subjects Quiz', 'YouTube Recs', 'Motivation List'].map(
                  (item) => (
                    <div
                      key={item}
                      className="flex items-center gap-1.5 border border-[var(--border-hairline)] px-2 py-1 text-[10px] text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="h-2.5 w-2.5 shrink-0 text-[var(--accent)]" />
                      <span className="truncate">{item}</span>
                    </div>
                  )
                )}
              </div>
            </div>
            <div className="font-mono-meta text-[9px] text-[var(--text-muted)]">
              JWT · MongoDB History
            </div>
          </div>
          <div className="col-span-8 flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--text-primary)]">
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Gemini AI Tutor &amp; Quiz Generator</span>
              </div>
              <Mic className="h-3.5 w-3.5 text-[var(--text-muted)]" />
            </div>
            <div className="my-auto space-y-2 py-2">
              <div className="w-4/5 border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-2 text-[10px] text-[var(--text-secondary)]">
                Dynamic subject assessment &amp; study streak tracking
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <div className="border border-[var(--border-hairline)] px-2 py-1.5 text-[10px] text-[var(--text-muted)]">
                  Quiz Mode
                </div>
                <div className="border border-[var(--accent)] bg-[var(--accent-soft)] px-2 py-1.5 text-[10px] font-medium text-[var(--accent)]">
                  Voice Assistant
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[9px] text-[var(--text-muted)]">
              <span>Personalized Learning Flow</span>
              <span className="font-mono-meta">Gemini API</span>
            </div>
          </div>
        </div>
      );

    case 'cnc-iot':
      return (
        <div className="flex h-full flex-col justify-between gap-2.5">
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Firmware', value: 'ESP32', icon: Cpu },
              { label: 'Sync', value: 'HTTP Polling', icon: Radio },
              { label: 'Stream', value: 'Realtime DB', icon: Database },
            ].map((cell) => {
              const Icon = cell.icon;
              return (
                <div
                  key={cell.label}
                  className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2"
                >
                  <div className="flex items-center justify-between text-[9px] text-[var(--text-muted)]">
                    <span>{cell.label}</span>
                    <Icon className="h-3 w-3 text-[var(--accent)]" />
                  </div>
                  <div className="font-mono-meta mt-1 truncate text-[10px] font-medium text-[var(--text-primary)]">
                    {cell.value}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-1.5 text-[10px]">
              <span className="font-medium text-[var(--text-primary)]">
                Production &amp; Machine Control
              </span>
              <span className="font-mono-meta text-[9px] text-[var(--accent)]">CSV Export</span>
            </div>
            <div className="mt-2 space-y-1.5">
              {['Operator Management', 'Event Filtering & History', 'Mock Data Fallback'].map(
                (row) => (
                  <div
                    key={row}
                    className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-1 text-[10px] text-[var(--text-secondary)]"
                  >
                    <span>{row}</span>
                    <span className="font-mono-meta text-[9px] text-[var(--text-muted)]">
                      Supabase
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      );

    case 'intruder-iq':
      return (
        <div className="grid h-full grid-cols-12 gap-2.5">
          <div className="col-span-7 flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
            <div className="flex items-center justify-between text-[10px]">
              <span className="flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
                <Video className="h-3.5 w-3.5 text-[var(--accent)]" />
                CCTV Feed Frame
              </span>
              <span className="font-mono-meta text-[9px] text-[var(--accent)]">PROTOTYPE</span>
            </div>
            <div className="relative my-2 flex flex-1 items-center justify-center border border-dashed border-[var(--accent)] bg-[var(--bg-subtle)]">
              <div className="text-center">
                <Activity className="mx-auto h-5 w-5 text-[var(--accent)]" />
                <p className="font-mono-meta mt-1 text-[9px] uppercase tracking-wider text-[var(--text-muted)]">
                  Behavior Analysis Zone
                </p>
              </div>
            </div>
            <div className="font-mono-meta text-[9px] text-[var(--text-muted)]">
              Computer Vision API
            </div>
          </div>
          <div className="col-span-5 flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
            <span className="text-[10px] font-medium text-[var(--text-primary)]">
              Detection Pipeline
            </span>
            <div className="space-y-1.5">
              {['Frame Capture', 'Movement Analysis', 'Anomaly Alert'].map((step) => (
                <div
                  key={step}
                  className="border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-1.5 text-[10px] text-[var(--text-secondary)]"
                >
                  {step}
                </div>
              ))}
            </div>
            <span className="font-mono-meta text-[9px] text-[var(--text-muted)]">
              React + Node.js
            </span>
          </div>
        </div>
      );

    case 'spend-coach':
      return (
        <div className="flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
          <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2">
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--text-primary)]">
              <FileText className="h-3.5 w-3.5 text-[var(--accent)]" />
              UPI SMS NLP Analyzer
            </span>
            <span className="font-mono-meta text-[9px] text-[var(--text-muted)]">NLP</span>
          </div>
          <div className="my-auto space-y-2 py-2">
            <div className="border border-dashed border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-2 font-mono-meta text-[10px] text-[var(--text-secondary)]">
              Input: UPI transaction SMS text
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="border border-[var(--border-hairline)] p-2 text-[10px] text-[var(--text-secondary)]">
                Natural Language Parsing
              </div>
              <div className="border border-[var(--border-hairline)] p-2 text-[10px] text-[var(--text-secondary)]">
                Spending Classification
              </div>
            </div>
          </div>
          <div className="font-mono-meta text-[9px] text-[var(--text-muted)]">
            React · Node.js · NLP
          </div>
        </div>
      );

    case 'iot-security':
      return (
        <div className="flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
          <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2">
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--text-primary)]">
              <ShieldAlert className="h-3.5 w-3.5 text-[var(--accent)]" />
              Cloud IoT Security Monitor
            </span>
            <span className="font-mono-meta border border-[var(--accent)] px-1.5 py-0.5 text-[9px] text-[var(--accent)]">
              In Development
            </span>
          </div>
          <div className="my-auto grid grid-cols-2 gap-2 py-2">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-2">
              <Network className="mb-1 h-3.5 w-3.5 text-[var(--accent)]" />
              <div className="text-[10px] font-medium text-[var(--text-primary)]">
                Network Anomaly Alerts
              </div>
            </div>
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-2">
              <ShieldAlert className="mb-1 h-3.5 w-3.5 text-[var(--accent)]" />
              <div className="text-[10px] font-medium text-[var(--text-primary)]">
                Device Threat Detection
              </div>
            </div>
          </div>
          <div className="font-mono-meta text-[9px] text-[var(--text-muted)]">
            React · Node.js · Cloud IoT Platform
          </div>
        </div>
      );

    default:
      return (
        <div className="flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
          <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2">
            <span className="truncate text-[11px] font-medium text-[var(--text-primary)]">
              {project.title}
            </span>
            {type === 'auth-system' ? (
              <Lock className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
            ) : type === 'ecommerce' ? (
              <ShoppingBag className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
            ) : (
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
            )}
          </div>
          <div className="my-auto flex flex-wrap gap-1.5 py-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="font-mono-meta border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="text-[10px] text-[var(--text-muted)] line-clamp-1">
            {project.description}
          </div>
        </div>
      );
  }
}
