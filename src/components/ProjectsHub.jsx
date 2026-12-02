import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, X, ArrowUpRight, FolderGit2 } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import TiltCard from './TiltCard';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/portfolioData';

const EASE_OUT = [0.23, 1, 0.32, 1];

export default function ProjectsHub({ darkMode }) {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    selectedCategory === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section
      id="proyectos"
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
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-500">
              // 02. Hub de Proyectos
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Todos mis proyectos en un solo lugar
            </h2>
          </div>

          {/* Filter Pills with shared layoutId indicator */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar proyectos por categoría">
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`pressable relative rounded-md border px-3 py-1.5 font-mono text-xs font-medium cursor-pointer ${
                    active
                      ? 'border-amber-500 text-zinc-950'
                      : darkMode
                      ? 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                      : 'border-zinc-300 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-900'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-[5px] bg-amber-500"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Projects Grid with popLayout so siblings slide smoothly */}
        <motion.div layout className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.32,
                  delay: Math.min(idx * 0.04, 0.16),
                  ease: EASE_OUT,
                }}
              >
                <TiltCard
                  darkMode={darkMode}
                  maxTilt={7}
                  onClick={() => setActiveProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  className={`pressable group rounded-xl border p-6 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                    darkMode
                      ? 'border-zinc-800 bg-zinc-900/60 hover:border-amber-500/50 hover:bg-zinc-900'
                      : 'border-zinc-200 bg-white hover:border-amber-500 hover:shadow-md'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-amber-500">
                        <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {project.category}
                      </span>
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[10px] ${
                          darkMode
                            ? 'bg-zinc-800 text-zinc-300'
                            : 'bg-zinc-100 text-zinc-700'
                        }`}
                      >
                        {project.year}
                      </span>
                    </div>

                    <h3 className="mt-4 flex items-center justify-between text-xl font-bold tracking-tight transition-colors duration-150 group-hover:text-amber-500">
                      <span>{project.title}</span>
                      <ArrowUpRight
                        className="h-4 w-4 opacity-50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </h3>

                    <p className="mt-1 font-mono text-xs text-zinc-500">
                      {project.subtitle}
                    </p>

                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        darkMode ? 'text-zinc-400' : 'text-zinc-600'
                      }`}
                    >
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-zinc-800/40 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className={`rounded border px-2 py-0.5 font-mono text-[11px] ${
                            darkMode
                              ? 'border-zinc-800 bg-zinc-950 text-zinc-300'
                              : 'border-zinc-200 bg-zinc-50 text-zinc-700'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <motion.div
              key="modal-panel"
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className={`relative w-full max-w-2xl rounded-xl border p-6 shadow-2xl sm:p-8 ${
                darkMode
                  ? 'border-zinc-800 bg-zinc-950 text-zinc-100'
                  : 'border-zinc-300 bg-white text-zinc-900'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Cerrar detalle del proyecto"
                className={`pressable absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-md border cursor-pointer ${
                  darkMode
                    ? 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white'
                    : 'border-zinc-200 bg-zinc-100 text-zinc-600 hover:text-zinc-950'
                }`}
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="rounded bg-amber-500/15 px-2.5 py-0.5 text-amber-500">
                  {activeProject.category}
                </span>
                <span className="text-zinc-500">·</span>
                <span className="text-emerald-400">{activeProject.status}</span>
                <span className="text-zinc-500">·</span>
                <span className="text-zinc-400">{activeProject.year}</span>
              </div>

              <h3 id="modal-project-title" className="mt-3 text-2xl font-bold sm:text-3xl">
                {activeProject.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-zinc-500">
                {activeProject.subtitle}
              </p>

              <div className="mt-6 space-y-4">
                <div
                  className={`rounded-lg border p-4 ${
                    darkMode ? 'border-zinc-800 bg-zinc-900/60' : 'border-zinc-200 bg-zinc-50'
                  }`}
                >
                  <div className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-500">
                    Desafío
                  </div>
                  <p className={`mt-1.5 text-sm leading-relaxed ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                    {activeProject.problem}
                  </p>
                </div>

                <div
                  className={`rounded-lg border p-4 ${
                    darkMode ? 'border-zinc-800 bg-zinc-900/60' : 'border-zinc-200 bg-zinc-50'
                  }`}
                >
                  <div className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    Arquitectura y Solución
                  </div>
                  <p className={`mt-1.5 text-sm leading-relaxed ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                    {activeProject.solution}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <div className="font-mono text-xs text-zinc-500">TECNOLOGÍAS UTILIZADAS</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs ${
                        darkMode
                          ? 'border-zinc-800 bg-zinc-900 text-zinc-200'
                          : 'border-zinc-300 bg-zinc-100 text-zinc-800'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-zinc-800/50 pt-5">
                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pressable inline-flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-amber-400 cursor-pointer"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>Ver en GitHub</span>
                  </a>
                )}
                {activeProject.demoUrl && (
                  <a
                    href={activeProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`pressable inline-flex items-center gap-2 rounded-md border px-4 py-2 text-xs font-semibold cursor-pointer ${
                      darkMode
                        ? 'border-zinc-700 text-zinc-200 hover:border-zinc-500'
                        : 'border-zinc-300 text-zinc-800 hover:border-zinc-500'
                    }`}
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Demo en vivo</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
