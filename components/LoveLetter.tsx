
import React, { useState } from 'react';

const LoveLetter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="bg-white rounded-3xl p-10 md:p-14 my-10 shadow-xl relative overflow-hidden">
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`envelope group w-[200px] h-[150px] mx-auto mb-8 relative cursor-pointer transition-transform duration-300 hover:scale-105 perspective-1000 ${isOpen ? 'open' : ''}`}
      >
        <div className="w-full h-full bg-gradient-to-br from-soft-pink to-pink rounded-xl relative overflow-hidden shadow-md">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-br from-coral to-soft-red transition-transform duration-500 origin-top shadow-sm z-20"
               style={{ 
                 clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                 transform: isOpen ? 'rotateX(180deg)' : 'rotateX(0deg)'
               }}
          />
        </div>
      </div>
      
      <p className="text-center text-text text-lg mb-5 font-medium opacity-80">
        📮 Click the envelope to read your letter
      </p>

      <div 
        className={`letter-content transition-all duration-700 ease-in-out overflow-hidden ${isOpen ? 'max-h-[1000px] mt-10 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="letter-text font-sans italic text-lg leading-loose p-8 bg-cream rounded-2xl shadow-inner border border-soft-pink">
          Dear Alveena,
          <br /><br />
          From the moment I met you, my life became more colorful. Every day with you is a gift, and I can't imagine my world without your smile, your laughter, and your presence.
          <br /><br />
          You make the ordinary moments extraordinary. Whether we're sharing a meal, watching movies, or just talking about our day, every second with you is precious to me.
          <br /><br />
          This Valentine's Day, I wanted to do something special to show you just how much you mean to me. You deserve all the love and happiness in the world.
          <br /><br />
          With all my heart,<br />
          <span className="font-righteous text-soft-red text-2xl">Safwan ❤️</span>
        </div>
      </div>
    </section>
  );
};

export default LoveLetter;
