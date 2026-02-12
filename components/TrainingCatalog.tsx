
import React, { useState, useMemo } from 'react';
import { useData } from '../App';
import { TrainingCategory } from '../types';
import { Search, Filter, Clock, GraduationCap, ChevronRight } from 'lucide-react';

interface TrainingCatalogProps {
  onBack: () => void;
}

const TrainingCatalog: React.FC<TrainingCatalogProps> = () => {
  const { data } = useData();
  const [selectedCategory, setSelectedCategory] = useState<TrainingCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTrainings = useMemo(() => {
    return data.trainings.filter(t => {
      const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
      const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           t.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery, data.trainings]);

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Search & Filter Header */}
      <div className="sticky top-0 bg-white p-6 shadow-sm z-20 space-y-6">
        <div className="relative">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={28} />
          <input 
            type="text" 
            placeholder="Rechercher une formation..."
            className="w-full pl-14 pr-6 py-5 bg-slate-100 rounded-2xl border-none focus:ring-2 focus:ring-[#003366] text-xl font-bold outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex overflow-x-auto space-x-4 pb-2 scrollbar-hide">
          <FilterButton 
            active={selectedCategory === 'All'} 
            onClick={() => setSelectedCategory('All')} 
            label="Tout" 
          />
          {Object.values(TrainingCategory).map(cat => (
            <FilterButton 
              key={cat}
              active={selectedCategory === cat} 
              onClick={() => setSelectedCategory(cat)} 
              label={cat} 
            />
          ))}
        </div>
      </div>

      {/* List */}
      <div className="p-6 space-y-6">
        <h3 className="text-2xl font-black text-slate-700 px-2">
          {filteredTrainings.length} formation{filteredTrainings.length > 1 ? 's' : ''} disponible{filteredTrainings.length > 1 ? 's' : ''}
        </h3>
        
        {filteredTrainings.length > 0 ? (
          filteredTrainings.map(training => (
            <div 
              key={training.id}
              className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 active:bg-slate-50 transition-colors flex items-center justify-between group"
            >
              <div className="flex-1 pr-6">
                <div className="flex items-center space-x-3 mb-3">
                  <span className="text-xs uppercase font-black px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg">
                    {training.category}
                  </span>
                  <span className="text-xs uppercase font-black px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg">
                    {training.level}
                  </span>
                </div>
                <h4 className="text-2xl font-black text-[#003366] mb-3 leading-tight">{training.title}</h4>
                <p className="text-slate-500 text-lg font-medium line-clamp-2 mb-6 leading-relaxed">{training.description}</p>
                
                <div className="flex items-center space-x-8 text-slate-400 font-bold">
                  <div className="flex items-center space-x-2">
                    <Clock size={20} />
                    <span className="text-sm">{training.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <GraduationCap size={20} />
                    <span className="text-sm">Titre Pro</span>
                  </div>
                </div>
              </div>
              <div className="bg-slate-100 p-4 rounded-2xl group-active:bg-[#003366] group-active:text-white transition-colors">
                <ChevronRight size={32} />
              </div>
            </div>
          ))
        ) : (
          <div className="py-24 text-center">
            <p className="text-slate-400 text-2xl font-medium">Aucune formation ne correspond à votre recherche.</p>
            <button 
              onClick={() => {setSearchQuery(''); setSelectedCategory('All');}}
              className="mt-6 text-[#003366] text-xl font-black uppercase tracking-widest underline decoration-4 underline-offset-8"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const FilterButton: React.FC<{ active: boolean, label: string, onClick: () => void }> = ({ active, label, onClick }) => (
  <button 
    onClick={onClick}
    className={`px-8 py-4 rounded-full whitespace-nowrap text-lg font-black transition-all ${
      active 
        ? 'bg-[#003366] text-white shadow-lg scale-105' 
        : 'bg-white text-slate-600 border border-slate-200'
    }`}
  >
    {label}
  </button>
);

export default TrainingCatalog;
