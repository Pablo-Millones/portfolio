import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, MapPin, Copy, Check, AudioWaveform } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import TiltCard from './TiltCard';
import { PROFILE } from '../data/portfolioData';

const EASE_OUT = [0.23, 1, 0.32, 1];

const SIGNAL_MODES = [
  { id: 'auto', label: 'AUTOMATION', metric: 'Python · Scraping · DOCX/PDF', activeBars: [0.45, 0.8, 0.6, 0.95, 0.7, 0.85, 0.5, 0.9] },
  { id: 'ai', label: 'AI ENGINEERING', metric: 'NVIDIA NIM · DALL·E · LLMs', activeBars: [0.75, 0.55, 0.9, 0.65, 0.95, 0.6, 0.8, 0.7] },
  { id: 'dsp', label: 'AUDIO & HARDWARE', metric: 'C++ VST/DSP · MIDI · MCU', activeBars: [0.6, 0.95, 0.4, 0.85, 0.55, 0.9, 0.75, 0.65] },
];

export default function Hero({ darkMode }) {
  const [copied, setCopied] = useState(false);
  const [activeSignal, setActiveSignal] = useState(SIGNAL_MODES[0]);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-driven depth (GPU-composited transform & opacity only)
  const studioCardY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const studioCardScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 22]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className={`relative overflow-hidden border-b ${
        darkMode
          ? 'border-zinc-800/80 studio-grid'
          : 'border-zinc-200 studio-grid-light'
      }`}
    >
      {/* Ambient radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[46rem] -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl"
      />

      <motion.div
        style={{ opacity: heroOpacity }}
        className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:items-center"
      >
        {/* Left Column: Choreographed entrance (Lead -> Support -> Decoration) */}
        <motion.div style={{ y: textY }} className="lg:col-span-7">
          {/* Decoration: fades in place */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-400"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{PROFILE.availability}</span>
          </motion.div>

          {/* Lead: moves first, travels the most */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            {PROFILE.name}
          </motion.h1>

          {/* Support: overlaps lead */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.07, ease: EASE_OUT }}
            className="mt-3 font-mono text-sm font-medium text-amber-500 sm:text-base"
          >
            {PROFILE.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.12, ease: EASE_OUT }}
            className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${
              darkMode ? 'text-zinc-300' : 'text-zinc-600'
            }`}
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.16, ease: EASE_OUT }}
            className={`mt-4 flex items-center gap-2 text-xs font-mono ${
              darkMode ? 'text-zinc-400' : 'text-zinc-500'
            }`}
          >
            <MapPin className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
            <span>{PROFILE.location}</span>
          </motion.div>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.18, ease: EASE_OUT }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#proyectos"
              className="pressable inline-flex items-center gap-2 rounded-md bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-amber-400 cursor-pointer"
            >
              <span>Explorar Proyectos</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`pressable inline-flex items-center gap-2 rounded-md border px-4 py-2.5 font-mono text-xs font-medium cursor-pointer ${
                darkMode
                  ? 'border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-amber-500/50 hover:text-amber-400'
                  : 'border-zinc-300 bg-white text-zinc-800 hover:border-amber-500 hover:text-amber-600'
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span>¡Correo copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub de Pablo Millones"
              className={`pressable inline-flex h-10 w-10 items-center justify-center rounded-md border cursor-pointer ${
                darkMode
                  ? 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700 hover:text-white'
                  : 'border-zinc-300 bg-white text-zinc-700 hover:border-zinc-400 hover:text-zinc-950'
              }`}
            >
              <GithubIcon className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de Pablo Millones"
              className={`pressable inline-flex h-10 w-10 items-center justify-center rounded-md border cursor-pointer ${
                darkMode
                  ? 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700 hover:text-white'
                  : 'border-zinc-300 bg-white text-zinc-700 hover:border-zinc-400 hover:text-zinc-950'
              }`}
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column: Scroll-driven Studio / Hardware-Synth Module */}
        <motion.div
          style={{ y: studioCardY, scale: studioCardScale }}
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT }}
          className="lg:col-span-5"
        >
          <TiltCard
            darkMode={darkMode}
            maxTilt={5}
            className={`group rounded-xl border p-5 shadow-2xl ${
              darkMode
                ? 'border-zinc-800 bg-zinc-900/90'
                : 'border-zinc-300 bg-white/95'
            }`}
          >
            <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3">
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                <AudioWaveform className="h-4 w-4 text-amber-500" aria-hidden="true" />
                <span>STUDIO_SIGNAL // PATCH_01</span>
              </div>
              <span className="rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-400">
                LIVE
              </span>
            </div>

            {/* Interactive Mode Selector Pads */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              {SIGNAL_MODES.map((mode) => {
                const isActive = activeSignal.id === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setActiveSignal(mode)}
                    className={`pressable rounded-md border px-2.5 py-2 text-left font-mono text-[11px] font-semibold cursor-pointer ${
                      isActive
                        ? 'border-amber-500 bg-amber-500/15 text-amber-400'
                        : darkMode
                        ? 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                        : 'border-zinc-200 bg-zinc-100 text-zinc-600 hover:border-zinc-300 hover:text-zinc-900'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>

            {/* GPU-composited Signal Bars (scaleY instead of height) */}
            <div
              className={`mt-4 flex h-24 items-end justify-between gap-2 rounded-lg border p-3 ${
                darkMode ? 'border-zinc-800 bg-zinc-950' : 'border-zinc-200 bg-zinc-100'
              }`}
              aria-hidden="true"
            >
              {activeSignal.activeBars.map((scaleVal, idx) => (
                <div key={idx} className="flex h-full flex-1 items-end">
                  <motion.div
                    initial={false}
                    animate={{ scaleY: scaleVal }}
                    transition={{
                      duration: 0.35,
                      delay: idx * 0.025,
                      ease: EASE_OUT,
                    }}
                    style={{ originY: 1 }}
                    className={`h-full w-full rounded-sm ${
                      idx % 3 === 0
                        ? 'bg-amber-500'
                        : idx % 2 === 0
                        ? 'bg-emerald-400/80'
                        : darkMode
                        ? 'bg-zinc-600'
                        : 'bg-zinc-400'
                    }`}
                  />
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between font-mono text-xs">
              <span className={darkMode ? 'text-zinc-400' : 'text-zinc-600'}>
                {activeSignal.metric}
              </span>
              <span className="text-emerald-400">SYS_OK</span>
            </div>

            {/* Quick Stats Grid */}
            <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-zinc-800/60 pt-4">
              {PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className={`rounded-lg border p-2.5 ${
                    darkMode ? 'border-zinc-800/80 bg-zinc-950/60' : 'border-zinc-200 bg-zinc-50'
                  }`}
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    {stat.label}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold">{stat.value}</div>
                </div>
              ))}
            </div>
          </TiltCard>
        </motion.div>
      </motion.div>
    </section>
  );
}
