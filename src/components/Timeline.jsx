import { Briefcase, GraduationCap } from 'lucide-react';
import { TIMELINE } from '../data/portfolioData';

export default function Timeline({ darkMode }) {
  return (
    <section
      id="trayectoria"
      className={`border-b py-16 sm:py-20 ${
        darkMode ? 'border-zinc-800/80' : 'border-zinc-200'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-500">
            // 04. Experiencia & Formación
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Trayectoria profesional
          </h2>
        </div>

        <div className="mt-10 space-y-6">
          {TIMELINE.map((item) => {
            const isEdu = item.type === 'Formación';
            const Icon = isEdu ? GraduationCap : Briefcase;

            return (
              <div
                key={`${item.period}-${item.org}`}
                className={`rounded-xl border p-6 transition-colors ${
                  darkMode
                    ? 'border-zinc-800 bg-zinc-900/40 hover:border-zinc-700'
                    : 'border-zinc-200 bg-white hover:border-zinc-300'
                }`}
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                        isEdu
                          ? 'border-sky-500/30 bg-sky-500/10 text-sky-400'
                          : 'border-amber-500/30 bg-amber-500/10 text-amber-500'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold tracking-tight">
                        {item.title}
                      </h3>
                      <p className="font-mono text-xs text-amber-500">
                        {item.org}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`self-start rounded-md border px-2.5 py-1 font-mono text-xs sm:self-auto ${
                      darkMode
                        ? 'border-zinc-800 bg-zinc-950 text-zinc-400'
                        : 'border-zinc-200 bg-zinc-100 text-zinc-600'
                    }`}
                  >
                    {item.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 border-t border-zinc-800/40 pt-4">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                        darkMode ? 'text-zinc-300' : 'text-zinc-600'
                      }`}
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
