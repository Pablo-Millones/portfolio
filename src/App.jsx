import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import InteractiveParticles from './components/InteractiveParticles';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutPillars from './components/AboutPillars';
import ProjectsHub from './components/ProjectsHub';
import TechStack from './components/TechStack';
import Timeline from './components/Timeline';
import ContactFooter from './components/ContactFooter';

export function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`relative min-h-screen transition-colors duration-200 ${
          darkMode ? 'bg-zinc-950 text-zinc-100' : 'bg-zinc-50 text-zinc-900'
        }`}
      >
        <InteractiveParticles darkMode={darkMode} />
        <div className="relative z-10">
          <Navbar
            darkMode={darkMode}
            onToggleTheme={() => setDarkMode((prev) => !prev)}
          />
          <main>
            <Hero darkMode={darkMode} />
            <AboutPillars darkMode={darkMode} />
            <ProjectsHub darkMode={darkMode} />
            <TechStack darkMode={darkMode} />
            <Timeline darkMode={darkMode} />
          </main>
          <ContactFooter darkMode={darkMode} />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
