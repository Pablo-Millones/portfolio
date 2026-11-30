import { Cpu, Workflow, Layers } from 'lucide-react';
import { PILLARS } from '../data/portfolioData';

const ICONS = {
  automation: Workflow,
  fullstack: Layers,
  hardware: Cpu,
};

export default function AboutPillars({ darkMode }) {
  return (
    <section
      id="quien-soy"
      className={`border-b py-16 sm:py-20 ${
        darkMode ? 'border-zinc-800/80' : 'border-zinc-200'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-500">
            // 01. Quién soy y qué hago
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Ingeniería práctica entre el software, la IA y el sonido
          </h2>
          <p
            className={`mt-4 text-base leading-relaxed ${
              darkMode ? 'text-zinc-400' : 'text-zinc-600'
            }`}
          >
            Soy Analista de Sistemas y Desarrollador Full Stack con enfoque en{' '}
            <strong className={darkMode ? 'text-zinc-200' : 'text-zinc-900'}>
              AI-Augmented Software Engineering
            </strong>
            . Utilizo herramientas de IA como multiplicador de productividad manteniendo
            control riguroso sobre la arquitectura, la seguridad, las pruebas y la
            mantenibilidad — resolviendo problemas reales desde licitaciones y ERP hasta
            instrumentos virtuales VST y electrónica aplicada.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = ICONS[pillar.id] || Workflow;
            return (
              <article
                key={pillar.id}
                className={`group rounded-xl border p-6 transition-colors ${
                  darkMode
                    ? 'border-zinc-800 bg-zinc-900/50 hover:border-amber-500/40'
                    : 'border-zinc-200 bg-white hover:border-amber-500/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-500">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    [{pillar.code}]
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold tracking-tight">
                  {pillar.title}
                </h3>

                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    darkMode ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                >
                  {pillar.description}
                </p>

                <ul className="mt-5 space-y-1.5 border-t border-zinc-800/40 pt-4">
                  {pillar.highlights.map((item) => (
                    <li
                      key={item}
                      className={`flex items-center gap-2 font-mono text-xs ${
                        darkMode ? 'text-zinc-300' : 'text-zinc-700'
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
