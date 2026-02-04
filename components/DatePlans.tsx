
import React from 'react';

const DatePlans: React.FC = () => {
  const plans = [
    { title: '🍕 Dinner Date', desc: "Let's enjoy a romantic dinner at your favorite restaurant. Good food, good company - what more could we ask for?" },
    { title: '🎬 Movie Night', desc: "Cozy movie marathon with all your favorite snacks. We can watch whatever you want - your choice!" },
    { title: '☕ Coffee & Talk', desc: "Simple coffee date where we can talk for hours about everything and nothing. These are my favorite moments." },
  ];

  return (
    <section className="bg-white rounded-3xl p-10 md:p-14 my-10 shadow-xl">
      <h2 className="font-righteous text-4xl md:text-5xl text-soft-red text-center mb-8">Our Valentine's Date Ideas 🌹</h2>
      <p className="text-center text-lg mb-10 opacity-80">Here are some special plans I have for us!</p>

      <div className="grid gap-6">
        {plans.map((p, idx) => (
          <div 
            key={idx}
            className="group p-8 rounded-2xl bg-gradient-to-br from-soft-pink to-beige border-l-[6px] border-soft-red shadow-sm transition-all duration-300 hover:translate-x-3 hover:shadow-md cursor-pointer active:from-coral active:to-soft-red active:text-white"
          >
            <h3 className="text-2xl font-bold text-soft-red mb-3 group-active:text-white transition-colors">{p.title}</h3>
            <p className="text-lg leading-relaxed group-active:text-white/90 transition-colors">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DatePlans;
