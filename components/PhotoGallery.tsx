import React, { useState } from 'react';

const PhotoGallery: React.FC = () => {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [sparkles, setSparkles] = useState<{ id: number; left: string; top: string; cardId: number }[]>([]);

  const handleReveal = (id: number) => {
    if (revealed[id]) return;
    
    setRevealed(prev => ({ ...prev, [id]: true }));
    
    // Add temporary sparkles
    const newSparkles = Array.from({ length: 15 }).map((_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 100 + '%',
      top: Math.random() * 100 + '%',
      cardId: id
    }));
    setSparkles(prev => [...prev, ...newSparkles]);
    setTimeout(() => {
      setSparkles(prev => prev.filter(s => s.cardId !== id));
    }, 1500);
  };

  /**
   * INSTRUCTIONS:
   * Since your folder is "components/images/", and this file is in "components/",
   * you should use the path: "./images/your-filename.jpg"
   * Example: img: "./images/myphoto.jpg"
   */
  const memories = [
    { emoji: '🎭', img: 'components/images/my 3.jpg', caption: 'Our first picture together - what a day!' },
    { emoji: '🎨', img: 'components/images/my', caption: 'That time we laughed until our stomachs hurt' },
    { emoji: '🌟', img: 'components/images/my 3.jpg', caption: 'The moment I knew you were special' },
    { emoji: '💫', img: 'components/images/my 2.jpg', caption: 'Creating beautiful memories together' },
  ];

  return (
    <section className="py-14">
      <h2 className="font-righteous text-4xl md:text-5xl text-soft-red text-center mb-5">Our Special Moments 📸</h2>
      <p className="text-center mb-12 text-lg opacity-80">Click on each photo to reveal our memories together!</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {memories.map((m, idx) => (
          <div 
            key={idx}
            onClick={() => handleReveal(idx)}
            className="photo-card bg-white rounded-3xl p-5 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer relative overflow-hidden min-h-[300px]"
          >
            {!revealed[idx] ? (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-soft-pink to-pink rounded-2xl text-6xl min-h-[256px]">
                {m.emoji}
              </div>
            ) : (
              <div className="animate-fade-in h-full flex flex-col">
                {m.img ? (
                  <img src={m.img} alt={`Memory ${idx + 1}`} className="w-full h-64 object-cover rounded-2xl mb-5 shadow-sm" />
                ) : (
                  <div className="w-full h-64 flex items-center justify-center bg-gray-100 border-2 border-dashed border-pink rounded-2xl mb-5 text-gray-400 font-fredoka text-center px-4">
                    Photo placeholder<br/>(Link your local image in the code) 📸
                  </div>
                )}
                <p className="text-center font-medium text-text mt-auto">{m.caption}</p>
              </div>
            )}
            
            {/* Sparkles overlay */}
            {sparkles.filter(s => s.cardId === idx).map(s => (
              <div 
                key={s.id}
                className="absolute pointer-events-none text-2xl animate-fade-in"
                style={{ left: s.left, top: s.top }}
              >
                ✨
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default PhotoGallery;