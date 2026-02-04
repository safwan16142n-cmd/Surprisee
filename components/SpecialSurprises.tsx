
import React, { useState } from 'react';

const SpecialSurprises: React.FC = () => {
  const [openSurprises, setOpenSurprises] = useState<Record<number, boolean>>({});

  const toggle = (id: number) => {
    setOpenSurprises(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const surprises = [
    "You know what I love most about you? The way you make me smile even on the toughest days. Your positive energy is contagious!",
    "Every time I see your name pop up on my phone, my heart skips a beat. You have no idea how much you brighten my day!",
    "I appreciate all the little things you do - the way you remember my favorite things, your thoughtful gestures, and how you always know how to make me laugh.",
    "Being with you feels like home. Comfortable, safe, and filled with warmth. Thank you for being you!",
    "I'm so grateful for every moment we spend together. You've made my life infinitely better just by being in it.",
    "Looking forward to making many more beautiful memories with you. Here's to our future together! 🥂"
  ];

  return (
    <section className="py-14">
      <h2 className="font-righteous text-4xl md:text-5xl text-soft-red text-center mb-5">Special Messages For You 💌</h2>
      <p className="text-center mb-10 text-lg opacity-80">Click each button to reveal a special message!</p>

      <div className="grid gap-6">
        {surprises.map((msg, idx) => (
          <div key={idx} className="w-full">
            <button 
              onClick={() => toggle(idx)}
              className="w-full p-6 text-xl font-fredoka font-semibold text-white bg-gradient-to-r from-coral to-soft-red rounded-2xl shadow-md transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-95"
            >
              Surprise #{idx + 1} {['💝', '✨', '🌟', '💕', '🎈', '💭'][idx]}
            </button>
            <div className={`overflow-hidden transition-all duration-500 ease-in-out bg-cream rounded-2xl shadow-inner ${openSurprises[idx] ? 'max-h-[500px] mt-4 p-8 border border-soft-pink opacity-100' : 'max-h-0 opacity-0'}`}>
              <p className="text-lg leading-relaxed italic text-text">{msg}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SpecialSurprises;
