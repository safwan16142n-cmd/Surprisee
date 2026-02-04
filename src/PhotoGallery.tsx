import { useState } from "react";

const PhotoGallery = () => {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [sparkles, setSparkles] = useState<
    { id: number; left: string; top: string; cardId: number }[]
  >([]);

  const handleReveal = (id: number) => {
    if (revealed[id]) return;

    setRevealed((prev) => ({ ...prev, [id]: true }));

    const newSparkles = Array.from({ length: 15 }).map((_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 100 + "%",
      top: Math.random() * 100 + "%",
      cardId: id,
    }));

    setSparkles((prev) => [...prev, ...newSparkles]);

    setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => s.cardId !== id));
    }, 1500);
  };

  const memories = [
    {
      emoji: "🎭",
      img: "/images/my-3.jpg",
      caption: "Our first picture together - what a day!",
    },
    {
      emoji: "🎨",
      img: "/images/my.jpg",
      caption: "That time we laughed until our stomachs hurt",
    },
    {
      emoji: "🌟",
      img: "/images/my-4.jpg",
      caption: "The moment I knew you were special",
    },
    {
      emoji: "💫",
      img: "/images/my-2.jpg",
      caption: "Creating beautiful memories together",
    },
  ];

  return (
    <section className="py-14">
      <h2 className="text-4xl md:text-5xl text-center mb-5">
        Our Special Moments 📸
      </h2>

      <p className="text-center mb-12 text-lg opacity-80">
        Click on each photo to reveal our memories together!
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {memories.map((m, idx) => (
          <div
            key={idx}
            onClick={() => handleReveal(idx)}
            className="cursor-pointer relative overflow-hidden min-h-[300px] p-5 bg-white rounded-3xl shadow-lg"
          >
            {!revealed[idx] ? (
              <div className="w-full h-64 flex items-center justify-center rounded-2xl text-6xl bg-pink-200">
                {m.emoji}
              </div>
            ) : (
              <div className="flex flex-col h-full">
                <img
                  src={m.img}
                  alt={`Memory ${idx + 1}`}
                  className="w-full h-64 object-cover rounded-2xl mb-4"
                />
                <p className="text-center mt-auto">{m.caption}</p>
              </div>
            )}

            {sparkles
              .filter((s) => s.cardId === idx)
              .map((s) => (
                <div
                  key={s.id}
                  className="absolute text-2xl pointer-events-none"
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
