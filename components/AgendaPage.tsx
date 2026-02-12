
import React from 'react';
import { useData } from '../App';
import { MapPin, Clock, CalendarDays } from 'lucide-react';

interface AgendaPageProps {
  onBack: () => void;
}

const AgendaPage: React.FC<AgendaPageProps> = () => {
  const { data } = useData();

  const formatEventDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      if (!isNaN(d.getTime())) {
        return {
          day: d.getDate().toString().padStart(2, '0'),
          month: d.toLocaleDateString('fr-FR', { month: 'short' }).replace('.', '').toUpperCase()
        };
      }
      return { day: '?', month: '??' };
    } catch {
      return { day: '?', month: '??' };
    }
  };

  // Trier les événements par date
  const sortedEvents = [...data.events].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="p-8 space-y-10 pb-24 h-full overflow-y-auto bg-slate-50">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-5xl font-black text-[#003366] tracking-tight italic">L'Agenda</h2>
          <p className="text-2xl text-slate-500 font-medium mt-2">Événements à ne pas manquer</p>
        </div>
        <div className="bg-blue-50 text-blue-600 p-5 rounded-3xl">
          <CalendarDays size={48} />
        </div>
      </div>

      <div className="space-y-8">
        {sortedEvents.length > 0 ? (
          sortedEvents.map(event => {
            const dateInfo = formatEventDate(event.date);
            
            return (
              <div key={event.id} className="bg-white rounded-[3rem] overflow-hidden shadow-xl border border-slate-100 animate-in fade-in slide-in-from-bottom-8 duration-500">
                <div className={`h-4 w-full ${
                  event.type === 'JPO' ? 'bg-[#003366]' : 
                  event.type === 'JobDating' ? 'bg-[#FF3B30]' : 'bg-[#FF9900]'
                }`}></div>
                
                <div className="p-10">
                  <div className="flex justify-between items-start mb-8">
                    <div className="flex-1 pr-6">
                      <span className={`text-sm font-black uppercase px-4 py-2 rounded-xl mb-4 inline-block tracking-widest ${
                        event.type === 'JPO' ? 'bg-blue-100 text-blue-700' : 
                        event.type === 'JobDating' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                      }`}>
                        {event.type === 'JPO' ? 'Portes Ouvertes' : 
                         event.type === 'JobDating' ? 'Recrutement' : 'Atelier Conseil'}
                      </span>
                      <h3 className="text-4xl font-black text-[#003366] leading-tight tracking-tight">{event.title}</h3>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-[2.5rem] flex flex-col items-center justify-center min-w-[120px] shadow-inner border border-slate-100">
                      <span className="text-5xl font-black text-[#003366]">{dateInfo.day}</span>
                      <span className="text-sm uppercase font-black text-slate-400 mt-1 tracking-widest">{dateInfo.month}</span>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center space-x-6 text-slate-600">
                      <div className="p-4 bg-slate-50 rounded-2xl">
                        <Clock size={32} className="text-[#003366]" />
                      </div>
                      <span className="text-2xl font-black tracking-tight">{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-6 text-slate-600">
                      <div className="p-4 bg-slate-50 rounded-2xl">
                        <MapPin size={32} className="text-[#FF3B30]" />
                      </div>
                      <span className="text-2xl font-black tracking-tight">{event.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="py-24 text-center bg-white rounded-[3rem] border border-slate-100 shadow-sm flex flex-col items-center">
            <div className="bg-slate-50 p-8 rounded-full mb-6">
               <CalendarDays size={80} className="text-slate-200" />
            </div>
            <p className="text-slate-400 text-3xl font-black">Aucun événement prévu.</p>
            <p className="text-slate-400 text-xl font-medium mt-2 italic">Revenez bientôt pour les prochaines dates !</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AgendaPage;
