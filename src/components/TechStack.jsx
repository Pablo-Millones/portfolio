import { motion } from 'motion/react';
import { Sparkles, Code2, Wrench } from 'lucide-react';
import TiltCard from './TiltCard';
import { TECH_STACK } from '../data/portfolioData';

const GROUP_ICONS = [Sparkles, Code2, Wrench];
const EASE_OUT = [0.23, 1, 0.32, 1];
const GROUP_DELAYS = [0, 0.06, 0.11];

const ACCENT_STYLES = {
  amber: 'border-amber-500/30 bg-amber-500/10 text-amber-500',
  emerald: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
  sky: 'border-sky-500/30 bg-sky-500/10 text-sky-400',
};

export default function TechStack({ darkMode }) {
  return (
    <section
      id="tecnologias"
      className={`border-b py-16 sm:py-20 ${
        darkMode ? 'border-zinc-800/80' : 'border-zinc-200'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.48, ease: EASE_OUT }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-500">
            // 03. Stack Tecnológico
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Herramientas y tecnologías que utilizo
          </h2>
          <p
            className={`mt-3 text-base ${
              darkMode ? 'text-zinc-400' : 'text-zinc-600'
            }`}
          >
            Combinación orientada a resultados: automatización con IA, desarrollo web
            fullstack y prototipado de audio/hardware.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TECH_STACK.map((group, idx) => {
            const Icon = GROUP_ICONS[idx] || Code2;
            const badgeStyle = ACCENT_STYLES[group.accent] || ACCENT_STYLES.amber;

            return (
              <motion.div
                key={group.group}
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: GROUP_DELAYS[idx] ?? 0.12,
                  ease: EASE_OUT,
                }}
              >
                <TiltCard
                  darkMode={darkMode}
                  maxTilt={5}
                  className={`group rounded-xl border p-6 ${
                    darkMode
                      ? 'border-zinc-800 bg-zinc-900/50'
                      : 'border-zinc-200 bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-lg border ${badgeStyle}`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-bold">{group.group}</h3>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className={`rounded-md border px-2.5 py-1.5 font-mono text-xs transition-colors duration-150 ${
                            darkMode
                              ? 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-700'
                              : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300'
                          }`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
