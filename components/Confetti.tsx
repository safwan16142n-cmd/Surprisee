
import React, { useEffect, useState } from 'react';

const Confetti: React.FC = () => {
  const [pieces, setPieces] = useState<{ id: number; left: string; color: string; delay: string; size: string; shape: string }[]>([]);
  const colors = ['#FFB3D9', '#FF8FAB', '#FF6B9D', '#FFE5F1', '#FFD700', '#FFA500'];

  useEffect(() => {
    const newPieces = Array.from({ length: 100 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100 + '%',
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: (Math.random() * 0.8) + 's',
      size: (Math.random() * 10 + 8) + 'px',
      shape: Math.random() > 0.5 ? '50%' : '0%',
    }));
    setPieces(newPieces);
    
    // Auto cleanup
    const timer = setTimeout(() => setPieces([]), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1000] overflow-hidden">
      {pieces.map(p => (
        <div
          key={p.id}
          className="absolute top-[-20px] animate-confetti-fall"
          style={{
            left: p.left,
            backgroundColor: p.color,
            width: p.size,
            height: p.size,
            borderRadius: p.shape,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
};

export default Confetti;
