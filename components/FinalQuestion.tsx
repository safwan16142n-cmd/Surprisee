
import React, { useState, useRef } from 'react';

interface Props {
  onAccept: () => void;
}

const FinalQuestion: React.FC<Props> = ({ onAccept }) => {
  const [showConsequence, setShowConsequence] = useState(false);
  const [noAttempts, setNoAttempts] = useState(0);
  const [noBtnPos, setNoBtnPos] = useState<{ x: number; y: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleNoHover = () => {
    setNoAttempts(prev => prev + 1);
    if (noAttempts >= 2) {
      setShowConsequence(true);
      onAccept();
      return;
    }

    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const randomX = Math.random() * (rect.width - 150) - (rect.width / 2 - 75);
      const randomY = Math.random() * 100 - 50;
      setNoBtnPos({ x: randomX, y: randomY });
    }
  };

  const handleYes = () => {
    setShowConsequence(true);
    onAccept();
  };

  return (
    <section className="bg-white rounded-3xl p-10 md:p-14 my-10 shadow-xl text-center overflow-hidden">
      <h2 className="font-righteous text-3xl md:text-5xl text-soft-red mb-5">So... are you ready for the best Valentine's Day ever? 💖</h2>
      <p className="text-xl mb-10 opacity-80">One last question before we celebrate...</p>

      {!showConsequence ? (
        <div ref={containerRef} className="relative min-h-[120px] flex gap-5 justify-center items-center flex-wrap">
          <button 
            onClick={handleYes}
            className="bg-gradient-to-r from-soft-red to-coral text-white font-fredoka text-2xl px-12 py-5 rounded-full shadow-lg hover:scale-110 hover:shadow-xl transition-all active:scale-95"
          >
            Absolutely! 🎉
          </button>
          
          <button 
            onMouseEnter={handleNoHover}
            onClick={handleNoHover}
            style={noBtnPos ? { 
              position: 'absolute', 
              left: `calc(50% + ${noBtnPos.x}px)`, 
              top: `calc(50% + ${noBtnPos.y}px)`,
              transform: `translate(-50%, -50%) scale(${1 - noAttempts * 0.2}) rotate(${noAttempts * 10}deg)`
            } : {
              transform: 'scale(1)'
            }}
            className="bg-[#E8E8E8] text-text font-fredoka text-xl px-10 py-5 rounded-full shadow-md transition-all duration-200"
          >
            Maybe not...
          </button>
        </div>
      ) : (
        <div className="animate-zoom-in bg-gradient-to-r from-soft-red to-coral text-white p-10 rounded-3xl shadow-xl">
          <p className="text-2xl md:text-3xl font-bold">
            Perfect! Get ready for an amazing day filled with love, laughter, and unforgettable moments! 🎊💕
          </p>
        </div>
      )}
    </section>
  );
};

export default FinalQuestion;
