import React, { useState, useEffect, useCallback, useRef } from 'react';
import FloatingHearts from './components/FloatingHearts';
import LoveLetter from './components/LoveLetter';
import PhotoGallery from './components/PhotoGallery';
import DatePlans from './components/DatePlans';
import SpecialSurprises from './components/SpecialSurprises';
import FinalQuestion from './components/FinalQuestion';
import Confetti from './components/Confetti';

const App: React.FC = () => {
  const [isAccepted, setIsAccepted] = useState(false);
  const [noBtnAttempts, setNoBtnAttempts] = useState(0);
  const [confettiTriggers, setConfettiTriggers] = useState<number[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const [noBtnPos, setNoBtnPos] = useState<{ x: number; y: number } | null>(null);

  const triggerConfetti = useCallback(() => {
    setConfettiTriggers(prev => [...prev, Date.now()]);
  }, []);

  const handleYes = () => {
    setIsAccepted(true);
    triggerConfetti();
    // Scroll to success section
    setTimeout(() => {
      const successEl = document.getElementById('success-section');
      successEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  const handleNoHover = () => {
    setNoBtnAttempts(prev => prev + 1);
    
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const maxX = rect.width - 100; // rough width of button
      const maxY = rect.height - 60; // rough height of button
      const randomX = Math.random() * maxX;
      const randomY = Math.random() * maxY;
      setNoBtnPos({ x: randomX, y: randomY });
    }
  };

  const yesBtnScale = Math.min(1 + noBtnAttempts * 0.2, 3);
  const yesBtnPadding = 20 + noBtnAttempts * 5;

  return (
    <div className="relative min-h-screen">
      <FloatingHearts />
      
      {/* Decorative Doodles */}
      <div className="fixed pointer-events-none z-10 opacity-60 animate-float-slow top-[10%] left-[5%] text-5xl">💕</div>
      <div className="fixed pointer-events-none z-10 opacity-60 animate-float-slow top-[20%] right-[8%] text-4xl delay-1000">✨</div>
      <div className="fixed pointer-events-none z-10 opacity-60 animate-float-slow top-[50%] left-[3%] text-3xl delay-2000">💖</div>
      <div className="fixed pointer-events-none z-10 opacity-60 animate-float-slow top-[70%] right-[5%] text-6xl delay-500">🌸</div>
      <div className="fixed pointer-events-none z-10 opacity-60 animate-float-slow top-[85%] left-[10%] text-3xl delay-700">💝</div>
      <div className="fixed pointer-events-none z-10 opacity-60 animate-float-slow top-[40%] right-[10%] text-4xl delay-1500">🦋</div>

      <div className="container mx-auto max-w-[900px] px-5 relative z-20 pb-20">
        {/* Hero Section */}
        <section className="text-center py-20 animate-fade-in-down">
          <h1 className="font-righteous text-5xl md:text-8xl text-soft-red mb-5 drop-shadow-md animate-bounce-slow leading-tight">
            Will You Be My Valentine? 💕
          </h1>
          <p className="text-xl md:text-2xl font-medium mb-12 animate-fade-in delay-300">
            Hey Alveena! I have something important to ask you...
          </p>

          {!isAccepted && (
            <div 
              ref={containerRef}
              className="relative min-h-[150px] flex gap-5 justify-center items-center flex-wrap my-10"
            >
              <button 
                onClick={handleYes}
                style={{ 
                  transform: `scale(${yesBtnScale})`,
                  padding: `${yesBtnPadding}px ${yesBtnPadding * 2.5}px`
                }}
                className="btn-yes bg-gradient-to-br from-soft-red to-coral text-white font-fredoka text-2xl rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 z-10 active:scale-95"
              >
                YES! 💖
              </button>

              <button 
                onMouseEnter={handleNoHover}
                style={{
                  position: noBtnAttempts > 0 ? 'absolute' : 'relative',
                  left: noBtnPos ? `${noBtnPos.x}px` : 'auto',
                  top: noBtnPos ? `${noBtnPos.y}px` : 'auto',
                  transform: `scale(${Math.max(0.3, 1 - noBtnAttempts * 0.15)})`,
                  opacity: noBtnAttempts >= 8 ? 0 : 1,
                  pointerEvents: noBtnAttempts >= 8 ? 'none' : 'auto',
                }}
                className="btn-no bg-gradient-to-br from-[#E8E8E8] to-[#D0D0D0] text-text font-fredoka text-2xl px-12 py-5 rounded-full shadow-lg transition-all duration-300 hover:scale-95"
              >
                No 😢
              </button>
            </div>
          )}
        </section>

        {/* Success Section */}
        {isAccepted && (
          <section id="success-section" className="text-center py-14 animate-zoom-in">
            <h2 className="font-righteous text-4xl md:text-6xl text-soft-red mb-8">🎉 Yaaay! You said YES! 🎉</h2>
            <p className="text-xl mb-5 leading-relaxed">I'm so happy right now! 😊 You've made my day absolutely perfect!</p>
            <p className="text-xl mb-10 leading-relaxed">Now let me share all the special things I have planned for us... 💕</p>
          </section>
        )}

        {/* Love Letter Section */}
        <LoveLetter />

        {/* Photo Gallery Section */}
        <PhotoGallery />

        {/* Date Plans Section */}
        <DatePlans />

        {/* Surprises Section */}
        <SpecialSurprises />

        {/* Final Question Section */}
        <FinalQuestion onAccept={triggerConfetti} />

        {/* Footer */}
        <footer className="text-center py-10 text-text text-lg">
          Made with love by<br />
          Safwan <span className="inline-block animate-pulse-fast text-red-500">❤️</span>
          <br /><br />
          <small className="text-sm opacity-80">P.S. You're the best thing that's ever happened to me! 😊</small>
        </footer>
      </div>

      {/* Confetti Spawners */}
      {confettiTriggers.map(id => (
        <Confetti key={id} />
      ))}
    </div>
  );
};

export default App;
