import { MotionConfig } from 'motion/react';
import { useCallback, useState } from 'react';
import { AgentWorkbench } from './components/AgentWorkbench';
import { ContourGlitchOverlay } from './components/ContourGlitchOverlay';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PilotClosing } from './components/PilotClosing';
import { PilotLaunchOverlay } from './components/PilotLaunchOverlay';
import { ProcessAndCode } from './components/ProcessAndCode';
import { ScrollNumbersSection } from './components/ScrollNumbersSection';

export default function App() {
  const [launchOpen, setLaunchOpen] = useState(false);
  const [launchKey, setLaunchKey] = useState(0);

  const [glitchOpen, setGlitchOpen] = useState(false);
  const [glitchKey, setGlitchKey] = useState(0);

  const triggerLaunch = () => {
    setLaunchKey((k) => k + 1);
    setLaunchOpen(true);
  };

  const triggerContourGlitch = () => {
    setGlitchKey((k) => k + 1);
    setGlitchOpen(true);
  };

  const completeContourGlitch = useCallback(() => {
    setGlitchOpen(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#030406] text-zinc-100">
        <Navbar />

        <main>
          <HeroSection onEnterContour={triggerContourGlitch} />
          <ScrollNumbersSection />
          <AgentWorkbench />
          <ProcessAndCode />
          <PilotClosing onLaunchPilot={triggerLaunch} />
        </main>

        <footer className="border-t border-white/10 bg-[#030406] py-10 text-zinc-500">
          <div className="mx-auto flex max-w-[1160px] flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-6 text-xs">
            <div className="font-medium text-zinc-300">
              Дизайнер · 2027 — 8 невидимых агентов, скорость ×2, детализация ×4
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <a href="#numbers" className="hover:text-zinc-200 transition-colors">
                Цифры
              </a>
              <a href="#agents" className="hover:text-zinc-200 transition-colors">
                8 агентов
              </a>
              <a href="#process" className="hover:text-zinc-200 transition-colors">
                Процесс
              </a>
              <a href="#handoff" className="hover:text-zinc-200 transition-colors">
                В коде
              </a>
              <a href="#pilot" className="hover:text-zinc-200 transition-colors">
                Пилот
              </a>
            </div>
          </div>
        </footer>

        <ContourGlitchOverlay
          open={glitchOpen}
          triggerKey={glitchKey}
          onComplete={completeContourGlitch}
        />

        <PilotLaunchOverlay
          open={launchOpen}
          launchKey={launchKey}
          onClose={() => setLaunchOpen(false)}
          onReplay={triggerLaunch}
        />
      </div>
    </MotionConfig>
  );
}
