import { useState } from 'react';
import { ArrowRight, MapPin, Copy, Check, AudioWaveform } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PROFILE } from '../data/portfolioData';

const SIGNAL_MODES = [
  { id: 'auto', label: 'AUTOMATION', metric: 'Python · Scraping · DOCX/PDF', activeBars: [45, 80, 60, 95, 70, 85, 50, 90] },
  { id: 'ai', label: 'AI / VIBE CODING', metric: 'NVIDIA NIM · DALL·E · LLMs', activeBars: [75, 55, 90, 65, 95, 60, 80, 70] },
  { id: 'dsp', label: 'AUDIO & HARDWARE', metric: 'C++ VST/DSP · MIDI · MCU', activeBars: [60, 95, 40, 85, 55, 90, 75, 65] },
];

export default function Hero({ darkMode }) {
  const [copied, setCopied] = useState(false);
  const [activeSignal, setActiveSignal] = useState(SIGNAL_MODES[0]);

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
      className={`relative overflow-hidden border-b ${
        darkMode
          ? 'border-zinc-800/80 studio-grid'
          : 'border-zinc-200 studio-grid-light'
      }`}
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:items-center">
        {/* Left Column: Intro & CTAs */}
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {PROFILE.name}
          </h1>

          <p className="mt-3 font-mono text-sm font-medium text-amber-500 sm:text-base">
            {PROFILE.role}
          </p>

          <p
            className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${
              darkMode ? 'text-zinc-300' : 'text-zinc-600'
            }`}
          >
            {PROFILE.tagline}
          </p>

          <div
            className={`mt-4 flex items-center gap-2 text-xs font-mono ${
              darkMode ? 'text-zinc-400' : 'text-zinc-500'
            }`}
          >
            <MapPin className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
            <span>{PROFILE.location}</span>
          </div>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#proyectos"
              className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-400 cursor-pointer"
            >
              <span>Explorar Proyectos</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`inline-flex items-center gap-2 rounded-md border px-4 py-2.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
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
              className={`inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors cursor-pointer ${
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
              className={`inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors cursor-pointer ${
                darkMode
                  ? 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700 hover:text-white'
                  : 'border-zinc-300 bg-white text-zinc-700 hover:border-zinc-400 hover:text-zinc-950'
              }`}
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Studio / Hardware-Synth Module */}
        <div className="lg:col-span-5">
          <div
            className={`rounded-xl border p-5 shadow-2xl ${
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
                    className={`rounded-md border px-2.5 py-2 text-left font-mono text-[11px] font-semibold transition-all cursor-pointer ${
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

            {/* Signal Bars Visualizer */}
            <div
              className={`mt-4 flex h-24 items-end justify-between gap-2 rounded-lg border p-3 ${
                darkMode ? 'border-zinc-800 bg-zinc-950' : 'border-zinc-200 bg-zinc-100'
              }`}
              aria-hidden="true"
            >
              {activeSignal.activeBars.map((height, idx) => (
                <div
                  key={idx}
                  className="flex h-full flex-1 items-end"
                >
                  <div
                    style={{ height: `${height}%` }}
                    className={`w-full rounded-sm transition-all duration-300 ${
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
          </div>
        </div>
      </div>
    </section>
  );
}
