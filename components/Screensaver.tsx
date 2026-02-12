
import React, { useState, useEffect } from 'react';
import { HandMetal, ChevronRight, BookOpen, GraduationCap, Calendar } from 'lucide-react';

interface ScreensaverProps {
  onWakeUp: () => void;
}

const Screensaver: React.FC<ScreensaverProps> = ({ onWakeUp }) => {
  const [slide, setSlide] = useState(0);
  const slides = [
    {
      title: "Trouvez votre métier",
      subtitle: "Devenez conducteur, logisticien ou manager.",
      icon: <BookOpen size={140} />,
      color: "from-blue-800 to-[#003366]"
    },
    {
      title: "L'Alternance : Le bon choix",
      subtitle: "Un diplôme, un salaire, un job.",
      icon: <GraduationCap size={140} />,
      color: "from-red-600 to-red-800"
    },
    {
      title: "Venez nous rencontrer",
      subtitle: "Consultez l'agenda de nos prochaines JPO.",
      icon: <Calendar size={140} />,
      color: "from-orange-500 to-orange-700"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setSlide(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      onClick={onWakeUp}
      className={`absolute inset-0 z-[100] transition-colors duration-1000 flex flex-col items-center justify-center text-white bg-gradient-to-br ${slides[slide].color}`}
    >
      {/* Dynamic Background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute -top-10 -left-10 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 -right-20 w-[40rem] h-[40rem] bg-black rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center space-y-16 px-12 text-center animate-in fade-in duration-700">
        <div className="p-16 bg-white/10 rounded-[4rem] backdrop-blur-md shadow-2xl border border-white/20 scale-110 mb-10 animate-bounce transition-all duration-1000">
          {slides[slide].icon}
        </div>
        
        <div className="space-y-6">
          <h2 className="text-8xl font-black leading-tight drop-shadow-2xl tracking-tighter italic">
            {slides[slide].title}
          </h2>
          <p className="text-4xl font-black opacity-90 drop-shadow-xl tracking-tight">
            {slides[slide].subtitle}
          </p>
        </div>

        <div className="pt-24 flex flex-col items-center space-y-8">
          <div className="bg-white text-[#003366] px-16 py-10 rounded-[3rem] flex items-center space-x-8 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.5)] animate-pulse">
            <HandMetal size={64} className="rotate-90" />
            <span className="text-5xl font-black uppercase tracking-tighter italic">Touchez pour démarrer</span>
          </div>
          <div className="flex items-center space-x-4 text-white/50 animate-pulse delay-700">
            <div className="w-4 h-4 rounded-full bg-white/20"></div>
            <div className="w-4 h-4 rounded-full bg-white/40"></div>
            <div className="w-4 h-4 rounded-full bg-white/60"></div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-16 left-0 right-0 flex justify-center space-x-4">
        {slides.map((_, idx) => (
          <div 
            key={idx} 
            className={`h-3 rounded-full transition-all duration-500 ${idx === slide ? 'w-20 bg-white' : 'w-3 bg-white/30'}`}
          />
        ))}
      </div>
      
      {/* AFTRAL Logo in Top Right */}
      <div className="absolute top-16 right-16 flex flex-col items-end">
        <div className="bg-white p-5 rounded-3xl shadow-2xl">
          <img 
            src="https://i.ibb.co/xZRZLxD/images-Photoroom.png" 
            alt="AFTRAL Logo" 
            className="h-24 w-auto"
          />
        </div>
        <div className="w-full h-2 bg-white/50 mt-6 rounded-full shadow-lg"></div>
      </div>
    </div>
  );
};

export default Screensaver;
