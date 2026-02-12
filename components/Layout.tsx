
import React, { useState, useRef, useEffect } from 'react';
import { ViewType } from '../types';
import { Home, BookOpen, GraduationCap, Calendar, Info, ArrowLeft, Lock, Newspaper } from 'lucide-react';
import { useData } from '../App';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, onNavigate }) => {
  const { data, isPmrMode } = useData();
  const [showPinOverlay, setShowPinOverlay] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const pressTimer = useRef<number | null>(null);

  const handleLogoPressStart = () => {
    pressTimer.current = window.setTimeout(() => {
      setShowPinOverlay(true);
    }, 3000);
  };

  const handleLogoPressEnd = () => {
    if (pressTimer.current) {
      clearTimeout(pressTimer.current);
      pressTimer.current = null;
    }
  };

  const handlePinKeyPress = (val: string) => {
    if (pinInput.length < 4) {
      const nextPin = pinInput + val;
      setPinInput(nextPin);
      if (nextPin === data.pin) {
        setShowPinOverlay(false);
        setPinInput('');
        onNavigate('admin');
      } else if (nextPin.length === 4) {
        setTimeout(() => setPinInput(''), 500);
      }
    }
  };

  if (currentView === 'admin') return <>{children}</>;

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Admin PIN Overlay */}
      {showPinOverlay && (
        <div className="absolute inset-0 z-[1000] bg-slate-900/95 flex flex-col items-center justify-center p-10 text-white animate-in fade-in duration-300">
          <button 
            onClick={() => { setShowPinOverlay(false); setPinInput(''); }}
            className="absolute top-10 left-10 p-4 bg-white/10 rounded-full"
          >
            <ArrowLeft size={32} />
          </button>
          
          <Lock size={64} className="mb-8 text-[#FF3B30]" />
          <h2 className="text-3xl font-bold mb-2">Accès Administrateur</h2>
          <p className="text-slate-400 mb-10">Saisissez votre code PIN pour continuer</p>
          
          <div className="flex space-x-4 mb-12">
            {[0, 1, 2, 3].map(i => (
              <div key={i} className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center text-3xl font-bold ${pinInput.length > i ? 'border-white bg-white text-slate-900' : 'border-white/20'}`}>
                {pinInput.length > i ? '•' : ''}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-sm w-full">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
              <button 
                key={num} 
                onClick={() => handlePinKeyPress(num.toString())}
                className="h-20 bg-white/10 rounded-2xl text-2xl font-bold active:bg-white/30 transition-colors"
              >
                {num}
              </button>
            ))}
            <div />
            <button 
              onClick={() => handlePinKeyPress('0')}
              className="h-20 bg-white/10 rounded-2xl text-2xl font-bold active:bg-white/30 transition-colors"
            >
              0
            </button>
            <button 
              onClick={() => setPinInput('')}
              className="h-20 bg-white/10 rounded-2xl text-lg font-bold active:bg-white/30 transition-colors text-red-400"
            >
              Effacer
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className={`${isPmrMode ? 'p-4' : 'p-8'} bg-[#003366] text-white shadow-lg flex justify-between items-center z-10 transition-all`}>
        <div className="flex items-center space-x-6">
          {currentView !== 'home' && (
            <button 
              onClick={() => onNavigate('home')}
              className={`${isPmrMode ? 'p-3' : 'p-4'} bg-white/10 rounded-full active:bg-white/20 transition-colors shadow-inner`}
            >
              <ArrowLeft size={isPmrMode ? 28 : 36} />
            </button>
          )}
          <div className="text-left flex flex-col justify-center">
            <p className={`${isPmrMode ? 'text-2xl' : 'text-4xl'} font-black leading-none tracking-tighter mb-1`}>
              {new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
            </p>
            <p className={`${isPmrMode ? 'text-xs' : 'text-sm'} opacity-90 font-bold uppercase tracking-widest`}>
              {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
            </p>
          </div>
        </div>
        
        <div 
          className="flex flex-col items-end cursor-pointer"
          onTouchStart={handleLogoPressStart}
          onTouchEnd={handleLogoPressEnd}
          onMouseDown={handleLogoPressStart}
          onMouseUp={handleLogoPressEnd}
        >
          <div className={`${isPmrMode ? 'p-1.5' : 'p-2.5'} bg-white rounded-xl shadow-inner mb-1 select-none pointer-events-none`}>
            <img 
              src="https://i.ibb.co/xZRZLxD/images-Photoroom.png" 
              alt="AFTRAL Logo" 
              className={`${isPmrMode ? 'h-8' : 'h-12'} w-auto`}
            />
          </div>
          <p className="text-[10px] uppercase tracking-[0.2em] opacity-80 font-black">Transport & Logistique</p>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden">
        {children}
      </main>

      {/* Navigation Footer (Quick Access) */}
      <nav className={`${isPmrMode ? 'h-24' : 'h-28'} bg-white border-t border-slate-200 grid grid-cols-6 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] transition-all z-10`}>
        <NavButton 
          active={currentView === 'home'} 
          icon={<Home size={isPmrMode ? 24 : 28} />} 
          label="Accueil" 
          onClick={() => onNavigate('home')} 
          isPmrMode={isPmrMode}
        />
        <NavButton 
          active={currentView === 'news'} 
          icon={<Newspaper size={isPmrMode ? 24 : 28} />} 
          label="News" 
          onClick={() => onNavigate('news')} 
          isPmrMode={isPmrMode}
        />
        <NavButton 
          active={currentView === 'catalog'} 
          icon={<BookOpen size={isPmrMode ? 24 : 28} />} 
          label="Catalog" 
          onClick={() => onNavigate('catalog')} 
          isPmrMode={isPmrMode}
        />
        <NavButton 
          active={currentView === 'apprenticeship'} 
          icon={<GraduationCap size={isPmrMode ? 24 : 28} />} 
          label="Alternance" 
          onClick={() => onNavigate('apprenticeship')} 
          isPmrMode={isPmrMode}
        />
        <NavButton 
          active={currentView === 'agenda'} 
          icon={<Calendar size={isPmrMode ? 24 : 28} />} 
          label="Agenda" 
          onClick={() => onNavigate('agenda')} 
          isPmrMode={isPmrMode}
        />
        <NavButton 
          active={currentView === 'info'} 
          icon={<Info size={isPmrMode ? 24 : 28} />} 
          label="Infos" 
          onClick={() => onNavigate('info')} 
          isPmrMode={isPmrMode}
        />
      </nav>
    </div>
  );
};

const NavButton: React.FC<{ active: boolean, icon: React.ReactNode, label: string, onClick: () => void, isPmrMode: boolean }> = ({ active, icon, label, onClick, isPmrMode }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center space-y-1 transition-all active:scale-95 ${active ? 'text-[#003366] font-bold' : 'text-slate-400'}`}
  >
    <div className={`${isPmrMode ? 'p-1' : 'p-2'} rounded-xl ${active ? 'bg-[#003366]/10' : ''}`}>
      {icon}
    </div>
    <span className={`${isPmrMode ? 'text-[8px]' : 'text-[10px]'} font-black uppercase tracking-wider`}>{label}</span>
  </button>
);

export default Layout;
