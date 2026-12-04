import { useCallback, useEffect, useRef, useState } from 'react';
import AmbientCanvas from './components/animations/AmbientCanvas';
import Envelope from './components/invitation/Envelope';
import ScrollProgress from './components/ui/ScrollProgress';
import Hero from './components/sections/Hero';
import Anniversary from './components/sections/Anniversary';
import InvitationMessage from './components/sections/InvitationMessage';
import Countdown from './components/sections/Countdown';
import DateLocation from './components/sections/DateLocation';
import Itinerary from './components/sections/Itinerary';
import Raffle from './components/sections/Raffle';
import ChristmasSpirit from './components/sections/ChristmasSpirit';
import Closing from './components/sections/Closing';
import useInvitationEffects from './hooks/useInvitationEffects';
import { prefersReducedMotion } from './utils/device';

export default function App() {
  const [stage, setStage] = useState('sealed');
  const mainRef = useRef(null);
  const progressRef = useRef(null);
  const headingRef = useRef(null);

  const isMounted = stage !== 'sealed';
  const isRevealing = stage === 'revealing' || stage === 'open';
  const isOpen = stage === 'open';

  useInvitationEffects(mainRef, progressRef, isRevealing);

  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', !isOpen);
  }, [isOpen]);

  const handleOpenStart = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setStage('opening');
  }, []);
  const handleReveal = useCallback(() => setStage('revealing'), []);
  const handleComplete = useCallback(() => {
    setStage('open');
    window.requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }));
  }, []);

  const backToStart = useCallback(() => {
    document.getElementById('portada')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    window.setTimeout(() => headingRef.current?.focus({ preventScroll: true }), 700);
  }, []);

  return (
    <>
      <AmbientCanvas />
      {isOpen && <ScrollProgress ref={progressRef} />}
      {!isOpen && <Envelope onOpenStart={handleOpenStart} onReveal={handleReveal} onComplete={handleComplete} />}
      {isMounted && (
        <main ref={mainRef} className={`invitation ${isRevealing ? 'is-revealing' : ''}`} aria-hidden={!isOpen} inert={!isOpen}>
          <Hero headingRef={headingRef} />
          <Anniversary />
          <InvitationMessage />
          <Countdown />
          <DateLocation />
          <Itinerary />
          <Raffle />
          <ChristmasSpirit />
          <Closing onBack={backToStart} />
        </main>
      )}
    </>
  );
}
