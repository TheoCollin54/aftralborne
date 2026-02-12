
import React, { useState } from 'react';
import { useData } from '../App';
import { 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  Wifi, 
  Accessibility, 
  Coffee, 
  Bus, 
  Car, 
  Info, 
  ArrowLeft,
  ChevronRight,
  Map as MapIcon,
  PhoneCall,
  Globe
} from 'lucide-react';

type InfoSubView = 'dashboard' | 'map' | 'hours' | 'contact' | 'services' | 'access';

interface PracticalInfoProps {
  onBack: () => void;
}

const PracticalInfo: React.FC<PracticalInfoProps> = ({ onBack }) => {
  const { data } = useData();
  const [subView, setSubView] = useState<InfoSubView>('dashboard');

  const renderDashboard = () => (
    <div className="p-8 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-4">
        <h2 className="text-5xl font-black text-[#003366] tracking-tight">Infos Pratiques</h2>
        <p className="text-slate-500 font-bold text-2xl">Sélectionnez une catégorie</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <CategoryTile 
          icon={<MapIcon size={40} />} 
          title="Plan du Campus" 
          description="Se repérer dans le centre et les zones de formation."
          color="bg-blue-600"
          onClick={() => setSubView('map')}
        />
        <CategoryTile 
          icon={<Clock size={40} />} 
          title="Horaires d'ouverture" 
          description="Consultez les heures de l'accueil et du centre."
          color="bg-indigo-600"
          onClick={() => setSubView('hours')}
        />
        <CategoryTile 
          icon={<PhoneCall size={40} />} 
          title="Contact & Support" 
          description="Joindre l'administration ou les formateurs."
          color="bg-emerald-600"
          onClick={() => setSubView('contact')}
        />
        <CategoryTile 
          icon={<Wifi size={40} />} 
          title="Services & Commodités" 
          description="WiFi, restauration, accessibilité et parkings."
          color="bg-amber-600"
          onClick={() => setSubView('services')}
        />
        <CategoryTile 
          icon={<Bus size={40} />} 
          title="Accès & Transports" 
          description="Comment venir en bus, train ou voiture."
          color="bg-slate-700"
          onClick={() => setSubView('access')}
        />
      </div>
    </div>
  );

  const renderDetailHeader = (title: string) => (
    <div className="bg-white p-8 border-b border-slate-100 flex items-center space-x-6 sticky top-0 z-10 shadow-sm">
      <button 
        onClick={() => setSubView('dashboard')}
        className="p-4 bg-slate-100 rounded-2xl text-slate-600 active:scale-90 transition-transform"
      >
        <ArrowLeft size={32} />
      </button>
      <h3 className="text-3xl font-black text-[#003366] tracking-tight">{title}</h3>
    </div>
  );

  const renderMapView = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      {renderDetailHeader("Plan du Campus")}
      <div className="p-8 space-y-8">
        <div className="bg-slate-200 aspect-[3/4] rounded-[3rem] overflow-hidden shadow-2xl relative group border-8 border-white">
          <img 
            src={data.mapImageUrl} 
            alt="Plan détaillé" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
          
          <div 
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${data.landmarkPosition.x}%`, top: `${data.landmarkPosition.y}%` }}
          >
             <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center text-white shadow-2xl animate-pulse ring-8 ring-white/50">
                <MapPin size={40} fill="currentColor" />
             </div>
             <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 bg-[#003366] px-5 py-2 rounded-full shadow-2xl whitespace-nowrap">
                <span className="text-sm font-black text-white uppercase tracking-widest italic">Vous êtes ici</span>
             </div>
          </div>
        </div>
        <p className="text-center font-black text-2xl text-[#003366] uppercase tracking-widest opacity-30">Localisez-vous sur le campus</p>
      </div>
    </div>
  );

  const renderHoursView = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      {renderDetailHeader("Horaires d'ouverture")}
      <div className="p-8 space-y-8">
        <div className="bg-white rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-8 bg-blue-50 border-b border-blue-100 flex items-center space-x-4">
             <Clock className="text-blue-600" size={32} />
             <h4 className="text-2xl font-black text-blue-900 tracking-tight">Accueil Principal</h4>
          </div>
          <div className="p-10 space-y-6">
            {data.openingHours.map((h, i) => (
              <HourRow key={i} day={h.day} time={h.time} isClosed={h.isClosed} />
            ))}
          </div>
        </div>
        
        {data.hoursNote && (
          <div className="bg-amber-50 p-10 rounded-[3rem] border border-amber-100 flex items-start space-x-6">
            <Info className="text-amber-600 mt-1 shrink-0" size={32} />
            <p className="text-xl text-amber-900 leading-relaxed font-bold">
              {data.hoursNote}
            </p>
          </div>
        )}
      </div>
    </div>
  );

  const renderContactView = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      {renderDetailHeader("Contact & Support")}
      <div className="p-8 space-y-6">
        {data.contacts.map(c => (
          <ContactAction 
            key={c.id}
            icon={c.type === 'phone' ? <Phone size={32} /> : c.type === 'email' ? <Mail size={32} /> : <Globe size={32} />} 
            title={c.label} 
            value={c.value} 
            color={c.type === 'phone' ? 'bg-emerald-500' : c.type === 'email' ? 'bg-blue-500' : 'bg-indigo-500'}
          />
        ))}
      </div>
    </div>
  );

  const renderServicesView = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      {renderDetailHeader("Services & Commodités")}
      <div className="p-8 grid grid-cols-1 gap-6">
        {data.services.map(s => (
          <ServiceDetail 
            key={s.id}
            icon={
              s.iconType === 'wifi' ? <Wifi size={32} /> : 
              s.iconType === 'coffee' ? <Coffee size={32} /> : 
              s.iconType === 'accessibility' ? <Accessibility size={32} /> : <Car size={32} />
            } 
            title={s.title} 
            desc={s.description}
          />
        ))}
      </div>
    </div>
  );

  const renderAccessView = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      {renderDetailHeader("Accès & Transports")}
      <div className="p-8 space-y-12">
        <div className="space-y-6">
          <h4 className="text-2xl font-black text-slate-800 flex items-center space-x-4">
            <Bus className="text-indigo-600" size={32} />
            <span>Transports en commun</span>
          </h4>
          <div className="bg-white p-8 rounded-[3rem] border border-slate-100 space-y-6 shadow-sm">
            {data.accessLines.map(l => (
              <div key={l.id} className="flex items-center justify-between">
                <span className="bg-indigo-600 text-white px-4 py-2 rounded-xl font-black text-lg">{l.line}</span>
                <span className="font-black text-2xl text-slate-700">{l.stop}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-2xl font-black text-slate-800 flex items-center space-x-4">
            <Car className="text-emerald-600" size={32} />
            <span>Par la route</span>
          </h4>
          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
            <p className="text-2xl text-slate-600 leading-relaxed font-black">
              {data.roadAccessText}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {subView === 'dashboard' && renderDashboard()}
      {subView === 'map' && renderMapView()}
      {subView === 'hours' && renderHoursView()}
      {subView === 'contact' && renderContactView()}
      {subView === 'services' && renderServicesView()}
      {subView === 'access' && renderAccessView()}
    </div>
  );
};

const CategoryTile: React.FC<{ icon: React.ReactNode, title: string, description: string, color: string, onClick: () => void }> = ({ icon, title, description, color, onClick }) => (
  <button 
    onClick={onClick}
    className="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100 flex items-center justify-between active:scale-[0.98] active:bg-slate-50 transition-all text-left"
  >
    <div className="flex items-center space-x-8">
      <div className={`${color} text-white p-6 rounded-[1.5rem] shadow-lg`}>
        {icon}
      </div>
      <div>
        <h4 className="text-2xl font-black text-slate-800 tracking-tight mb-1">{title}</h4>
        <p className="text-slate-500 text-lg font-bold opacity-70 line-clamp-1">{description}</p>
      </div>
    </div>
    <div className="text-slate-200">
      <ChevronRight size={48} />
    </div>
  </button>
);

const HourRow: React.FC<{ day: string, time: string, isClosed?: boolean }> = ({ day, time, isClosed }) => (
  <div className="flex justify-between items-center py-4 border-b border-slate-100 last:border-0">
    <span className="font-black text-2xl text-slate-400 uppercase tracking-widest">{day}</span>
    <span className={`font-black text-3xl ${isClosed ? 'text-red-500 italic' : 'text-[#003366]'}`}>{time}</span>
  </div>
);

const ContactAction: React.FC<{ icon: React.ReactNode, title: string, value: string, color: string }> = ({ icon, title, value, color }) => (
  <button className="w-full bg-white p-8 rounded-[3rem] border-4 border-transparent active:border-[#003366] flex items-center space-x-8 active:bg-slate-50 shadow-sm transition-all">
    <div className={`${color} text-white p-6 rounded-[1.5rem] shadow-xl`}>
      {icon}
    </div>
    <div className="text-left">
      <p className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-1">{title}</p>
      <p className="text-3xl font-black text-slate-800 tracking-tight">{value}</p>
    </div>
  </button>
);

const ServiceDetail: React.FC<{ icon: React.ReactNode, title: string, desc: string }> = ({ icon, title, desc }) => (
  <div className="bg-white p-10 rounded-[3rem] border border-slate-100 flex items-start space-x-8 shadow-sm">
    <div className="bg-slate-100 text-slate-600 p-6 rounded-[1.5rem]">
      {icon}
    </div>
    <div>
      <h4 className="text-2xl font-black text-slate-800 mb-2 tracking-tight">{title}</h4>
      <p className="text-xl text-slate-500 font-bold leading-relaxed">{desc}</p>
    </div>
  </div>
);

export default PracticalInfo;
