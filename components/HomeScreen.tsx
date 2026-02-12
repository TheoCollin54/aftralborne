
import React from 'react';
import { ViewType } from '../types';
import { BookOpen, GraduationCap, Calendar, Info, Wifi, Newspaper } from 'lucide-react';
import { useData } from '../App';

interface HomeScreenProps {
  onNavigate: (view: ViewType) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  const { data } = useData();
  const wifiEnabled = data.wifiInfo?.enabled ?? false;

  return (
    <div className="p-8 flex flex-col h-full bg-slate-50">
      <div className="mb-12 text-center">
        <h2 className="text-5xl font-black text-[#003366] mb-3">Bienvenue chez AFTRAL</h2>
        <p className="text-slate-500 text-xl font-medium">Choisissez une rubrique pour commencer votre navigation</p>
      </div>

      <div className="grid grid-cols-2 gap-8 flex-1 max-w-3xl mx-auto w-full">
        <Tile 
          color="bg-[#003366]" 
          icon={<Newspaper size={56} />} 
          title="Actualités" 
          subtitle="Toute la vie du centre" 
          onClick={() => onNavigate('news')}
          className="col-span-2 py-10"
        />

        <Tile 
          color="bg-slate-700" 
          icon={<BookOpen size={48} />} 
          title="Catalogue" 
          subtitle="Formations 2026" 
          onClick={() => onNavigate('catalog')}
        />
        
        <Tile 
          color="bg-[#FF3B30]" 
          icon={<GraduationCap size={48} />} 
          title="Alternance" 
          subtitle="Travailler et apprendre" 
          onClick={() => onNavigate('apprenticeship')}
        />
        
        <Tile 
          color="bg-[#FF9900]" 
          icon={<Calendar size={48} />} 
          title="Agenda" 
          subtitle="JPO et Recrutements" 
          onClick={() => onNavigate('agenda')}
        />

        <Tile 
          color="bg-slate-800" 
          icon={<Info size={48} />} 
          title="Infos Pratiques" 
          subtitle="Plan et Horaires" 
          onClick={() => onNavigate('info')}
          className={wifiEnabled ? "col-span-1" : "col-span-1"}
        />

        {wifiEnabled && (
          <Tile 
            color="bg-emerald-600" 
            icon={<Wifi size={48} />} 
            title="WiFi" 
            subtitle="Accès gratuit" 
            onClick={() => onNavigate('wifi')}
            className="col-span-2"
          />
        )}
      </div>
    </div>
  );
};

const Tile: React.FC<{ color: string, icon: React.ReactNode, title: string, subtitle: string, onClick: () => void, className?: string }> = ({ color, icon, title, subtitle, onClick, className = '' }) => (
  <button 
    onClick={onClick}
    className={`${color} ${className} text-white rounded-[3rem] p-8 flex flex-col justify-between shadow-xl active:scale-[0.98] transition-all overflow-hidden relative group`}
  >
    <div className="absolute top-0 right-0 p-10 opacity-10 scale-150 rotate-12">
      {icon}
    </div>
    <div className="mb-6">
      {icon}
    </div>
    <div className="text-left">
      <h3 className="text-3xl font-black mb-2 leading-tight tracking-tight">{title}</h3>
      <p className="text-white/90 text-lg font-semibold">{subtitle}</p>
    </div>
  </button>
);

export default HomeScreen;
