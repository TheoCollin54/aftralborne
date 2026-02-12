
import React, { useMemo, useState } from 'react';
import { useData } from '../App';
import { NewsItem } from '../types';
import { Newspaper, Calendar, ArrowLeft, X } from 'lucide-react';

interface NewsPageProps {
  onBack: () => void;
}

const NewsPage: React.FC<NewsPageProps> = () => {
  const { data } = useData();
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const sortedNews = useMemo(() => {
    return [...data.news].sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
  }, [data.news]);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="relative h-full bg-slate-50">
      {/* Detail View Overlay */}
      {selectedNews && (
        <div className="absolute inset-0 z-50 bg-white animate-in fade-in slide-in-from-right duration-500 overflow-y-auto">
          <div className="relative">
            {/* Header / Close button */}
            <div className="absolute top-8 left-8 z-10">
              <button 
                onClick={() => setSelectedNews(null)}
                className="p-5 bg-[#003366] text-white rounded-full shadow-2xl active:scale-90 transition-transform flex items-center justify-center"
              >
                <ArrowLeft size={36} />
              </button>
            </div>

            {selectedNews.imageUrl && (
              <div className="h-[40vh] w-full overflow-hidden shadow-lg">
                <img 
                  src={selectedNews.imageUrl} 
                  alt={selectedNews.title} 
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-12 space-y-10">
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-emerald-600 font-black uppercase tracking-widest bg-emerald-50 px-5 py-3 rounded-2xl w-fit">
                  <Calendar size={24} />
                  <span>Du {formatDate(selectedNews.startDate)} au {formatDate(selectedNews.endDate)}</span>
                </div>
                <h2 className="text-6xl font-black text-[#003366] leading-tight tracking-tighter italic">
                  {selectedNews.title}
                </h2>
              </div>

              <div className="w-20 h-2 bg-[#FF3B30] rounded-full"></div>

              <p className="text-3xl text-slate-700 leading-relaxed font-medium whitespace-pre-wrap">
                {selectedNews.content}
              </p>

              <div className="pt-20 flex justify-center pb-20">
                <button 
                  onClick={() => setSelectedNews(null)}
                  className="bg-[#003366] text-white px-16 py-8 rounded-[2rem] font-black uppercase tracking-widest text-2xl shadow-xl active:scale-95 active:bg-blue-900 transition-all"
                >
                  Fermer l'article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main List */}
      <div className="p-8 space-y-10 pb-24 h-full overflow-y-auto">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-5xl font-black text-[#003366] tracking-tight italic">Actualités</h2>
            <p className="text-2xl text-slate-500 font-medium mt-2">La vie de votre centre AFTRAL</p>
          </div>
          <div className="bg-blue-50 text-blue-600 p-5 rounded-3xl">
            <Newspaper size={48} />
          </div>
        </div>

        <div className="space-y-12">
          {sortedNews.length > 0 ? (
            sortedNews.map(item => (
              <button 
                key={item.id} 
                onClick={() => setSelectedNews(item)}
                className="w-full text-left bg-white rounded-[3.5rem] overflow-hidden shadow-xl border border-slate-100 flex flex-col animate-in fade-in slide-in-from-bottom-8 duration-700 active:scale-[0.98] active:shadow-md transition-all group"
              >
                {item.imageUrl && (
                  <div className="h-64 overflow-hidden relative w-full">
                     <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-active:scale-105 transition-transform duration-700" />
                     <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl flex items-center space-x-2 shadow-lg">
                        <Calendar size={18} className="text-[#003366]" />
                        <span className="text-sm font-black text-[#003366] uppercase">Du {formatDate(item.startDate)}</span>
                     </div>
                  </div>
                )}
                <div className="p-10 space-y-6 w-full">
                  <div className="space-y-2">
                    <h3 className="text-4xl font-black text-[#003366] leading-tight tracking-tight group-hover:text-[#FF3B30] transition-colors">{item.title}</h3>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                      Cliquez pour lire la suite
                    </p>
                  </div>
                  <p className="text-2xl text-slate-600 leading-relaxed font-medium line-clamp-3 italic">
                    {item.content}
                  </p>
                  <div className="flex justify-end">
                    <div className="bg-[#003366]/5 p-4 rounded-2xl group-active:bg-[#003366] group-active:text-white transition-colors">
                      <span className="text-sm font-black uppercase tracking-widest">Lire l'article</span>
                    </div>
                  </div>
                </div>
              </button>
            ))
          ) : (
            <div className="py-24 text-center bg-white rounded-[3.5rem] border border-slate-100 shadow-sm flex flex-col items-center">
               <div className="bg-slate-50 p-8 rounded-full mb-6 text-slate-200">
                  <Newspaper size={80} />
               </div>
               <p className="text-slate-400 text-3xl font-black">Aucune actualité en ce moment.</p>
               <p className="text-slate-400 text-xl font-medium mt-2 italic">Revenez plus tard pour de nouveaux contenus !</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
