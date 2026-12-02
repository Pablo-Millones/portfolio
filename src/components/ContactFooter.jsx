import { motion } from 'motion/react';
import { Mail, MessageSquare, FileDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PROFILE } from '../data/portfolioData';

const EASE_OUT = [0.23, 1, 0.32, 1];

export default function ContactFooter({ darkMode }) {
  return (
    <footer id="contacto" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className={`rounded-2xl border p-8 sm:p-10 ${
            darkMode
              ? 'border-zinc-800 bg-zinc-900/60'
              : 'border-zinc-200 bg-white'
          }`}
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-500">
                // 05. Conectemos
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                ¿Automatizamos un proceso o construimos tu próximo proyecto?
              </h2>
              <p
                className={`mt-3 max-w-xl text-sm leading-relaxed sm:text-base ${
                  darkMode ? 'text-zinc-400' : 'text-zinc-600'
                }`}
              >
                Disponible para roles de Automatización, Desarrollo Full Stack y proyectos
                freelance en modalidad remota o híbrida.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="pressable inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-amber-400 cursor-pointer"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Enviar correo ({PROFILE.email})</span>
              </a>

              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`pressable inline-flex items-center justify-center gap-2 rounded-md border px-5 py-3 text-sm font-semibold cursor-pointer ${
                  darkMode
                    ? 'border-zinc-700 bg-zinc-950 text-zinc-200 hover:border-emerald-500/60 hover:text-emerald-400'
                    : 'border-zinc-300 bg-zinc-50 text-zinc-800 hover:border-emerald-600 hover:text-emerald-700'
                }`}
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp ({PROFILE.phone})</span>
              </a>

              <div className="grid grid-cols-3 gap-2.5 pt-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`pressable inline-flex items-center justify-center gap-1.5 rounded-md border py-2.5 font-mono text-xs cursor-pointer ${
                    darkMode
                      ? 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-700 hover:text-white'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-400'
                  }`}
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`pressable inline-flex items-center justify-center gap-1.5 rounded-md border py-2.5 font-mono text-xs cursor-pointer ${
                    darkMode
                      ? 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-700 hover:text-white'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-400'
                  }`}
                >
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`pressable inline-flex items-center justify-center gap-1.5 rounded-md border py-2.5 font-mono text-xs cursor-pointer ${
                    darkMode
                      ? 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-700 hover:text-white'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-400'
                  }`}
                >
                  <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>CV PDF</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 text-center font-mono text-xs text-zinc-500 sm:flex-row">
          <span>© 2026 {PROFILE.name} · San Felipe, Chile</span>
          <span>Construido con React, Tailwind CSS & Arquitectura Modular</span>
        </div>
      </div>
    </footer>
  );
}
