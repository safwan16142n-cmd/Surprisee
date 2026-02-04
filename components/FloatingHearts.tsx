
import React, { useState, useEffect } from 'react';

const FloatingHearts: React.FC = () => {
  const [hearts, setHearts] = useState<{ id: number; left: string; delay: string; duration: string; emoji: string }[]>([]);
  const emojis = ['💕', '💖', '💗', '💝', '💘', '❤️'];

  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart = {
        id: Date.now(),
        left: Math.random() * 100 + '%',
        delay: Math.random() * 2 + 's',
        duration: (Math.random() * 5 + 10) + 's',
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
      };
      setHearts(prev => [...prev.slice(-20), newHeart]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="heart-float"
          style={{
            left: heart.left,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
          }}
        >
          {heart.emoji}
        </div>
      ))}
    </div>
  );
};

export default FloatingHearts;
