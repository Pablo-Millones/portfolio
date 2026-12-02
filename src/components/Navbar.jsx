import { useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon, FileDown, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { href: '#quien-soy', label: 'Quién soy' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#tecnologias', label: 'Tecnologías' },
  { href: '#trayectoria', label: 'Trayectoria' },
  { href: '#contacto', label: 'Contacto' },
];

const EASE_OUT = [0.23, 1, 0.32, 1];

export default function Navbar({ darkMode, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-200 ${
        darkMode
          ? 'border-zinc-800/80 bg-zinc-950/85 text-zinc-100'
          : 'border-zinc-200 bg-zinc-50/85 text-zinc-900'
      }`}
    >
      {/* Scroll progress indicator (composited scaleX) */}
      <motion.div
        style={{ scaleX, transformOrigin: 'left' }}
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-amber-500"
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#inicio"
          className="pressable flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight cursor-pointer"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-amber-500/40 bg-amber-500/10 text-amber-400">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>pablo.millones</span>
          <span className="hidden text-xs font-normal text-zinc-500 sm:inline">
            // v2026
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`pressable text-sm font-medium cursor-pointer ${
                darkMode
                  ? 'text-zinc-400 hover:text-amber-400'
                  : 'text-zinc-600 hover:text-amber-600'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={darkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            className={`pressable flex h-9 w-9 items-center justify-center rounded-md border cursor-pointer ${
              darkMode
                ? 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700 hover:text-amber-400'
                : 'border-zinc-300 bg-white text-zinc-700 hover:border-zinc-400 hover:text-amber-600'
            }`}
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pressable hidden items-center gap-1.5 rounded-md bg-amber-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 hover:bg-amber-400 sm:inline-flex cursor-pointer"
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Descargar CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            className={`pressable flex h-9 w-9 items-center justify-center rounded-md border md:hidden cursor-pointer ${
              darkMode
                ? 'border-zinc-800 bg-zinc-900 text-zinc-200'
                : 'border-zinc-300 bg-white text-zinc-800'
            }`}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className={`border-t px-4 py-4 md:hidden ${
              darkMode ? 'border-zinc-800 bg-zinc-950' : 'border-zinc-200 bg-zinc-50'
            }`}
          >
            <nav className="flex flex-col gap-3" aria-label="Navegación móvil">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`pressable rounded-md px-2 py-1.5 text-sm font-medium ${
                    darkMode
                      ? 'text-zinc-300 hover:bg-zinc-900 hover:text-amber-400'
                      : 'text-zinc-700 hover:bg-zinc-200/60 hover:text-amber-600'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="pressable mt-1 inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-zinc-950"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>Descargar CV (PDF)</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
