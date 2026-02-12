
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useData } from '../App';
import { Training, TrainingCategory, EventItem, NewsItem, LandmarkPosition, OpeningHour, ContactInfo, ServiceInfo, AccessLine, WifiInfo } from '../types';
import { 
  LogOut, 
  Plus, 
  Trash2, 
  Edit2, 
  Save, 
  X, 
  BookOpen, 
  Calendar, 
  Settings,
  ChevronRight,
  ShieldCheck,
  Clock,
  ArrowLeft,
  Lock,
  Check,
  AlertTriangle,
  Map as MapIcon,
  Image as ImageIcon,
  MapPin,
  RefreshCcw,
  Info,
  Phone,
  Bus,
  Zap,
  Coffee,
  Accessibility,
  Car,
  Mail,
  Globe,
  Wifi,
  Newspaper
} from 'lucide-react';

interface AdminModeProps {
  onExit: () => void;
}

type DeletableType = 'training' | 'event' | 'news' | 'contact' | 'service' | 'accessLine';

interface DeleteState {
  id: string;
  title: string;
  type: DeletableType;
}

const AdminMode: React.FC<AdminModeProps> = ({ onExit }) => {
  const { 
    data, 
    updateTrainings, 
    updateEvents, 
    updateNews,
    updatePin, 
    updateMapSettings,
    updateOpeningHours,
    updateHoursNote,
    updateContacts,
    updateServices,
    updateAccessLines,
    updateRoadAccess,
    updateWifiSettings
  } = useData();
  
  const [activeTab, setActiveTab] = useState<'trainings' | 'events' | 'news' | 'info' | 'settings'>('trainings');
  const [activeInfoTab, setActiveInfoTab] = useState<'map' | 'hours' | 'contacts' | 'services' | 'access' | 'wifi'>('map');
  
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [itemToDelete, setItemToDelete] = useState<DeleteState | null>(null);
  const [isChangingPin, setIsChangingPin] = useState(false);
  const [newPinInput, setNewPinInput] = useState('');
  
  // Local state for WiFi
  const [wifiState, setWifiState] = useState<WifiInfo>(data.wifiInfo || { ssid: '', password: '', enabled: true });

  // Local state for map marker
  const [pendingLandmarkPosition, setPendingLandmarkPosition] = useState<LandmarkPosition>(data.landmarkPosition);
  const [hasMapChanges, setHasMapChanges] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mapPreviewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPendingLandmarkPosition(data.landmarkPosition);
    setHasMapChanges(false);
  }, [data.landmarkPosition, activeTab, activeInfoTab]);

  useEffect(() => {
    if (data.wifiInfo) setWifiState(data.wifiInfo);
  }, [data.wifiInfo]);

  const timeOptions = useMemo(() => {
    const options = [];
    for (let hour = 0; hour < 24; hour++) {
      for (let min = 0; min < 60; min += 30) {
        const h = hour.toString().padStart(2, '0');
        const m = min.toString().padStart(2, '0');
        options.push(`${h}:${m}`);
      }
    }
    return options;
  }, []);

  const sortedNews = useMemo(() => {
    return [...data.news].sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
  }, [data.news]);

  const sortedEvents = useMemo(() => {
    return [...data.events].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [data.events]);

  // Map Handlers
  const handleMapImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateMapSettings(reader.result as string, data.landmarkPosition);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMapPreviewClick = (e: React.MouseEvent | React.TouchEvent) => {
    if (!mapPreviewRef.current) return;
    const rect = mapPreviewRef.current.getBoundingClientRect();
    let clientX, clientY;
    if ('touches' in e) {
      clientX = (e as React.TouchEvent).touches[0].clientX;
      clientY = (e as React.TouchEvent).touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    setPendingLandmarkPosition({ x, y });
    setHasMapChanges(true);
  };

  const handleSaveMapLandmark = () => {
    updateMapSettings(data.mapImageUrl, pendingLandmarkPosition);
    setHasMapChanges(false);
  };

  // WiFi Handlers
  const handleWifiUpdate = (field: keyof WifiInfo, value: any) => {
    const newState = { ...wifiState, [field]: value };
    setWifiState(newState);
    updateWifiSettings(newState);
  };

  // Hours Handlers
  const handleSaveHours = (index: number, field: string, value: any) => {
    const newHours = [...data.openingHours];
    let updatedHour = { ...newHours[index], [field]: value };
    
    // Si on décoche "Fermé" et que l'heure est invalide, mettre une valeur par défaut
    if (field === 'isClosed' && value === false) {
      if (!updatedHour.time || updatedHour.time === 'Fermé' || !updatedHour.time.includes(' - ')) {
        updatedHour.time = '08:00 - 18:00';
      }
    } else if (field === 'isClosed' && value === true) {
      updatedHour.time = 'Fermé';
    }

    newHours[index] = updatedHour;
    updateOpeningHours(newHours);
  };

  const handleTimeChange = (index: number, type: 'open' | 'close', newTime: string) => {
    const newHours = [...data.openingHours];
    const currentTimes = newHours[index].time.split(' - ');
    let open = currentTimes[0] || '08:00';
    let close = currentTimes[1] || '18:00';

    if (type === 'open') open = newTime;
    if (type === 'close') close = newTime;

    newHours[index] = { ...newHours[index], time: `${open} - ${close}` };
    updateOpeningHours(newHours);
  };

  const confirmDeletion = () => {
    if (!itemToDelete) return;
    if (itemToDelete.type === 'training') updateTrainings(data.trainings.filter(t => t.id !== itemToDelete.id));
    if (itemToDelete.type === 'event') updateEvents(data.events.filter(e => e.id !== itemToDelete.id));
    if (itemToDelete.type === 'news') updateNews(data.news.filter(n => n.id !== itemToDelete.id));
    if (itemToDelete.type === 'contact') updateContacts(data.contacts.filter(c => c.id !== itemToDelete.id));
    if (itemToDelete.type === 'service') updateServices(data.services.filter(s => s.id !== itemToDelete.id));
    if (itemToDelete.type === 'accessLine') updateAccessLines(data.accessLines.filter(l => l.id !== itemToDelete.id));
    setItemToDelete(null);
  };

  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    const { itemType, isNew, id, ...rest } = editingItem;

    if (itemType === 'training') {
      if (isNew) updateTrainings([...data.trainings, { ...rest, id: Date.now().toString() }]);
      else updateTrainings(data.trainings.map(t => t.id === id ? { ...rest, id } : t));
    } else if (itemType === 'event') {
      if (isNew) updateEvents([...data.events, { ...rest, id: Date.now().toString() }]);
      else updateEvents(data.events.map(ev => ev.id === id ? { ...rest, id } : ev));
    } else if (itemType === 'news') {
      if (isNew) updateNews([...data.news, { ...rest, id: Date.now().toString() }]);
      else updateNews(data.news.map(n => n.id === id ? { ...rest, id } : n));
    } else if (itemType === 'contact') {
      if (isNew) updateContacts([...data.contacts, { ...rest, id: Date.now().toString() }]);
      else updateContacts(data.contacts.map(c => c.id === id ? { ...rest, id } : c));
    } else if (itemType === 'service') {
      if (isNew) updateServices([...data.services, { ...rest, id: Date.now().toString() }]);
      else updateServices(data.services.map(s => s.id === id ? { ...rest, id } : s));
    } else if (itemType === 'accessLine') {
      if (isNew) updateAccessLines([...data.accessLines, { ...rest, id: Date.now().toString() }]);
      else updateAccessLines(data.accessLines.map(l => l.id === id ? { ...rest, id } : l));
    }
    setEditingItem(null);
  };

  return (
    <div className="flex flex-col h-full bg-slate-100">
      <header className="bg-slate-900 text-white p-6 flex justify-between items-center shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="bg-[#FF3B30] p-2 rounded-lg"><ShieldCheck size={24} /></div>
          <h1 className="text-xl font-black uppercase tracking-widest italic text-sm">Mode Admin</h1>
        </div>
        <button onClick={onExit} className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-xl font-bold active:bg-white/20 transition-colors">
          <LogOut size={20} /><span>Quitter</span>
        </button>
      </header>

      <div className="bg-white border-b border-slate-200 flex overflow-x-auto scrollbar-hide">
        <AdminTab active={activeTab === 'trainings'} onClick={() => setActiveTab('trainings')} icon={<BookOpen size={20} />} label="Formations" />
        <AdminTab active={activeTab === 'events'} onClick={() => setActiveTab('events')} icon={<Calendar size={20} />} label="Agenda" />
        <AdminTab active={activeTab === 'news'} onClick={() => setActiveTab('news')} icon={<Newspaper size={20} />} label="News" />
        <AdminTab active={activeTab === 'info'} onClick={() => setActiveTab('info')} icon={<Info size={20} />} label="Infos" />
        <AdminTab active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} icon={<Settings size={20} />} label="Sécurité" />
      </div>

      <div className="flex-1 overflow-y-auto p-6 pb-24">
        {activeTab === 'trainings' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">Gestion des Formations</h2>
              <button onClick={() => setEditingItem({ itemType: 'training', isNew: true, title: '', category: TrainingCategory.TRANSPORT, duration: '', description: '', level: '' })} className="bg-[#003366] text-white px-4 py-3 rounded-xl font-bold flex items-center space-x-2 shadow-lg"><Plus size={20} /><span>Ajouter</span></button>
            </div>
            {data.trainings.map(t => (
              <div key={t.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
                <div className="flex-1 pr-4"><h3 className="font-bold text-slate-900">{t.title}</h3><p className="text-xs text-slate-400 font-bold uppercase">{t.category}</p></div>
                <div className="flex space-x-2">
                  <button onClick={() => setEditingItem({ ...t, itemType: 'training' })} className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Edit2 size={18} /></button>
                  <button onClick={() => setItemToDelete({ id: t.id, title: t.title, type: 'training' })} className="p-3 bg-red-50 text-red-600 rounded-xl"><Trash2 size={18} /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'events' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">Gestion de l'Agenda</h2>
              <button onClick={() => setEditingItem({ itemType: 'event', isNew: true, title: '', date: new Date().toISOString().split('T')[0], time: '09:00', location: '', type: 'JPO' })} className="bg-[#003366] text-white px-4 py-3 rounded-xl font-bold flex items-center space-x-2 shadow-lg"><Plus size={20} /><span>Ajouter</span></button>
            </div>
            {sortedEvents.map(e => (
              <div key={e.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
                <div className="flex-1 pr-4"><h3 className="font-bold text-slate-900">{e.title}</h3><p className="text-xs text-slate-400 font-bold uppercase">{e.date}</p></div>
                <div className="flex space-x-2">
                  <button onClick={() => setEditingItem({ ...e, itemType: 'event' })} className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Edit2 size={18} /></button>
                  <button onClick={() => setItemToDelete({ id: e.id, title: e.title, type: 'event' })} className="p-3 bg-red-50 text-red-600 rounded-xl"><Trash2 size={18} /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'news' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">Gestion des News</h2>
              <button onClick={() => setEditingItem({ itemType: 'news', isNew: true, title: '', content: '', imageUrl: '', startDate: new Date().toISOString().split('T')[0], endDate: new Date().toISOString().split('T')[0] })} className="bg-[#003366] text-white px-4 py-3 rounded-xl font-bold flex items-center space-x-2 shadow-lg"><Plus size={20} /><span>Ajouter</span></button>
            </div>
            {sortedNews.map(n => (
              <div key={n.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
                <div className="flex-1 pr-4">
                   <h3 className="font-bold text-slate-900 line-clamp-1">{n.title}</h3>
                   <p className="text-xs text-slate-400 font-bold uppercase">Du {n.startDate} au {n.endDate}</p>
                </div>
                <div className="flex space-x-2">
                  <button onClick={() => setEditingItem({ ...n, itemType: 'news' })} className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Edit2 size={18} /></button>
                  <button onClick={() => setItemToDelete({ id: n.id, title: n.title, type: 'news' })} className="p-3 bg-red-50 text-red-600 rounded-xl"><Trash2 size={18} /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'info' && (
          <div className="space-y-8">
            <div className="flex overflow-x-auto space-x-2 bg-slate-200/50 p-1 rounded-2xl">
              <SubTab active={activeInfoTab === 'map'} onClick={() => setActiveInfoTab('map')} icon={<MapIcon size={16} />} label="Plan" />
              <SubTab active={activeInfoTab === 'hours'} onClick={() => setActiveInfoTab('hours')} icon={<Clock size={16} />} label="Horaires" />
              <SubTab active={activeInfoTab === 'wifi'} onClick={() => setActiveInfoTab('wifi')} icon={<Wifi size={16} />} label="WiFi" />
              <SubTab active={activeInfoTab === 'contacts'} onClick={() => setActiveInfoTab('contacts')} icon={<Phone size={16} />} label="Contacts" />
              <SubTab active={activeInfoTab === 'services'} onClick={() => setActiveInfoTab('services')} icon={<Zap size={16} />} label="Services" />
              <SubTab active={activeInfoTab === 'access'} onClick={() => setActiveInfoTab('access')} icon={<Bus size={16} />} label="Accès" />
            </div>

            {activeInfoTab === 'wifi' && (
              <div className="bg-white p-8 rounded-[2rem] border border-slate-200 space-y-8 animate-in fade-in duration-300">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold">Configuration WiFi</h3>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={wifiState.enabled}
                      onChange={(e) => handleWifiUpdate('enabled', e.target.checked)}
                    />
                    <div className="w-14 h-7 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-emerald-500"></div>
                    <span className="ms-3 text-sm font-bold text-slate-600 uppercase">Activé</span>
                  </label>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-slate-400 tracking-widest">Nom du réseau (SSID)</label>
                    <input 
                      type="text" 
                      value={wifiState.ssid}
                      onChange={(e) => handleWifiUpdate('ssid', e.target.value)}
                      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl font-bold outline-none focus:ring-2 focus:ring-[#003366]"
                      placeholder="Ex: AFTRAL_GUEST"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-slate-400 tracking-widest">Mot de passe</label>
                    <input 
                      type="text" 
                      value={wifiState.password}
                      onChange={(e) => handleWifiUpdate('password', e.target.value)}
                      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl font-bold outline-none focus:ring-2 focus:ring-[#003366]"
                      placeholder="Ex: Formation2024!"
                    />
                  </div>
                </div>
              </div>
            )}
            
            {activeInfoTab === 'map' && (
              <div className="bg-white p-6 rounded-[2rem] border border-slate-200 space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold">Localisation</h3>
                  <button onClick={() => fileInputRef.current?.click()} className="bg-slate-700 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center space-x-2"><ImageIcon size={16} /><span>Image</span></button>
                  <input type="file" ref={fileInputRef} onChange={handleMapImageUpload} accept="image/*" className="hidden" />
                </div>
                <div ref={mapPreviewRef} onClick={handleMapPreviewClick} onTouchStart={handleMapPreviewClick} className="relative bg-slate-100 rounded-3xl overflow-hidden aspect-[3/4] cursor-crosshair shadow-inner">
                  <img src={data.mapImageUrl} className="w-full h-full object-cover pointer-events-none" />
                  <div className={`absolute w-12 h-12 text-white rounded-full flex items-center justify-center shadow-xl transition-all duration-300 pointer-events-none -translate-x-1/2 -translate-y-1/2 ${hasMapChanges ? 'bg-amber-500 ring-4 ring-amber-200' : 'bg-red-500'}`} style={{ left: `${pendingLandmarkPosition.x}%`, top: `${pendingLandmarkPosition.y}%` }}>
                    <MapPin size={24} fill="currentColor" />
                  </div>
                </div>
                {hasMapChanges && (
                  <button onClick={handleSaveMapLandmark} className="w-full bg-[#003366] text-white py-4 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center space-x-2"><Save size={20} /><span>Enregistrer</span></button>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-md mx-auto bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Paramètres de sécurité</h2>
            <div className="space-y-6">
              <div><label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Code PIN Actuel</label><p className="text-3xl font-black tracking-[0.5em] text-[#003366]">{data.pin}</p></div>
              <hr /><button onClick={() => setIsChangingPin(true)} className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold shadow-lg">Modifier le code PIN</button>
            </div>
          </div>
        )}
      </div>

      {itemToDelete && (
        <div className="absolute inset-0 z-[4000] bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-8">
          <div className="bg-white w-full max-w-sm rounded-[2.5rem] p-8 shadow-2xl">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center"><AlertTriangle size={32} /></div>
              <h3 className="text-xl font-bold">Confirmer suppression</h3>
              <p className="text-slate-500">Voulez-vous supprimer "{itemToDelete.title}" ?</p>
              <div className="flex flex-col w-full space-y-3 pt-4">
                <button onClick={confirmDeletion} className="w-full bg-red-600 text-white py-3 rounded-xl font-bold">Supprimer</button>
                <button onClick={() => setItemToDelete(null)} className="w-full bg-slate-100 text-slate-600 py-3 rounded-xl font-bold">Annuler</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {editingItem && (
        <div className="absolute inset-0 z-[2000] bg-black/50 backdrop-blur-sm flex items-end">
          <div className="bg-white w-full h-[85vh] rounded-t-[3rem] p-8 overflow-y-auto flex flex-col shadow-[0_-20px_50px_rgba(0,0,0,0.3)]">
            <div className="flex justify-between items-center mb-8 sticky top-0 bg-white z-10 pb-4">
              <h2 className="text-2xl font-bold italic uppercase tracking-tighter">{editingItem.isNew ? "Nouvel élément" : "Modifier"}</h2>
              <button onClick={() => setEditingItem(null)} className="p-3 bg-slate-100 rounded-full"><X size={24} /></button>
            </div>
            <form onSubmit={handleSaveModal} className="space-y-6 flex-1 pb-10">
              {editingItem.itemType === 'training' && (
                <>
                  <Input label="Titre" value={editingItem.title} onChange={v => setEditingItem({...editingItem, title: v})} />
                  <Select label="Catégorie" value={editingItem.category} onChange={v => setEditingItem({...editingItem, category: v})}>
                    {Object.values(TrainingCategory).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </Select>
                  <Input label="Durée" value={editingItem.duration} onChange={v => setEditingItem({...editingItem, duration: v})} />
                  <Input label="Niveau" value={editingItem.level} onChange={v => setEditingItem({...editingItem, level: v})} />
                  <TextArea label="Description" value={editingItem.description} onChange={v => setEditingItem({...editingItem, description: v})} />
                </>
              )}
              {editingItem.itemType === 'event' && (
                <>
                  <Input label="Titre" value={editingItem.title} onChange={v => setEditingItem({...editingItem, title: v})} />
                  <Input type="date" label="Date" value={editingItem.date} onChange={v => setEditingItem({...editingItem, date: v})} />
                  <Select label="Heure" value={editingItem.time} onChange={v => setEditingItem({...editingItem, time: v})}>{timeOptions.map(t => <option key={t} value={t}>{t}</option>)}</Select>
                  <Input label="Lieu" value={editingItem.location} onChange={v => setEditingItem({...editingItem, location: v})} />
                  <Select label="Type" value={editingItem.type} onChange={v => setEditingItem({...editingItem, type: v})}>
                    <option value="JPO">Portes Ouvertes</option><option value="JobDating">Recrutement</option><option value="Workshop">Atelier</option>
                  </Select>
                </>
              )}
              {editingItem.itemType === 'news' && (
                <>
                  <Input label="Titre" value={editingItem.title} onChange={v => setEditingItem({...editingItem, title: v})} />
                  <Input label="Image URL" value={editingItem.imageUrl} onChange={v => setEditingItem({...editingItem, imageUrl: v})} />
                  <div className="grid grid-cols-2 gap-4">
                     <Input type="date" label="Date début" value={editingItem.startDate} onChange={v => setEditingItem({...editingItem, startDate: v})} />
                     <Input type="date" label="Date fin" value={editingItem.endDate} onChange={v => setEditingItem({...editingItem, endDate: v})} />
                  </div>
                  <TextArea label="Contenu" value={editingItem.content} onChange={v => setEditingItem({...editingItem, content: v})} />
                </>
              )}
              <button type="submit" className="w-full bg-[#003366] text-white py-5 rounded-2xl font-black uppercase flex items-center justify-center space-x-2 shadow-xl mt-4"><Save size={24} /><span>Enregistrer</span></button>
            </form>
          </div>
        </div>
      )}

      {isChangingPin && (
        <div className="absolute inset-0 z-[3000] bg-slate-900 flex flex-col items-center justify-center p-10 text-white">
          <button onClick={() => { setIsChangingPin(false); setNewPinInput(''); }} className="absolute top-10 left-10 p-4 bg-white/10 rounded-full"><ArrowLeft size={32} /></button>
          <Lock size={64} className="mb-8 text-blue-400" /><h2 className="text-3xl font-bold mb-2">Nouveau Code PIN</h2>
          <div className="flex space-x-4 mb-12">{[0, 1, 2, 3].map(i => (<div key={i} className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center text-3xl font-bold ${newPinInput.length > i ? 'border-white bg-white text-slate-900' : 'border-white/20'}`}>{newPinInput[i] || ''}</div>))}</div>
          <div className="grid grid-cols-3 gap-4 max-w-sm w-full mb-10">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (<button key={num} onClick={() => newPinInput.length < 4 && setNewPinInput(prev => prev + num)} className="h-20 bg-white/10 rounded-2xl text-2xl font-bold">{num}</button>))}
            <button onClick={() => setNewPinInput('')} className="h-20 bg-white/10 rounded-2xl font-bold text-red-400">C</button>
            <button onClick={() => newPinInput.length < 4 && setNewPinInput(prev => prev + '0')} className="h-20 bg-white/10 rounded-2xl text-2xl font-bold">0</button>
            <button onClick={() => setNewPinInput(prev => prev.slice(0, -1))} className="h-20 bg-white/10 rounded-2xl text-2xl font-bold">←</button>
          </div>
          <button disabled={newPinInput.length !== 4} onClick={() => { updatePin(newPinInput); setIsChangingPin(false); setNewPinInput(''); }} className={`w-full max-w-sm py-5 rounded-2xl font-black uppercase tracking-widest ${newPinInput.length === 4 ? 'bg-emerald-600' : 'bg-slate-700 opacity-50'}`}>Confirmer</button>
        </div>
      )}
    </div>
  );
};

const AdminTab: React.FC<{ active: boolean, icon: React.ReactNode, label: string, onClick: () => void }> = ({ active, icon, label, onClick }) => (
  <button onClick={onClick} className={`flex items-center space-x-2 px-8 py-5 font-bold border-b-4 transition-colors whitespace-nowrap ${active ? 'border-[#FF3B30] text-slate-900 bg-slate-50' : 'border-transparent text-slate-400'}`}>
    {icon}<span>{label}</span>
  </button>
);

const SubTab: React.FC<{ active: boolean, icon: React.ReactNode, label: string, onClick: () => void }> = ({ active, icon, label, onClick }) => (
  <button onClick={onClick} className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl transition-all ${active ? 'bg-white text-[#003366] shadow-sm font-bold' : 'text-slate-500 hover:bg-white/50'}`}>
    {icon}<span className="text-xs uppercase tracking-tighter">{label}</span>
  </button>
);

const Input: React.FC<{ label: string, value: string, onChange: (v: string) => void, type?: string }> = ({ label, value, onChange, type = "text" }) => (
  <div className="space-y-1">
    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</label>
    <input type={type} value={value} onChange={e => onChange(e.target.value)} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl font-bold outline-none focus:ring-2 focus:ring-[#003366]" />
  </div>
);

const TextArea: React.FC<{ label: string, value: string, onChange: (v: string) => void }> = ({ label, value, onChange }) => (
  <div className="space-y-1">
    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</label>
    <textarea rows={4} value={value} onChange={e => onChange(e.target.value)} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl font-bold outline-none focus:ring-2 focus:ring-[#003366] resize-none" />
  </div>
);

const Select: React.FC<{ label: string, value: string, onChange: (v: string) => void, children: React.ReactNode }> = ({ label, value, onChange, children }) => (
  <div className="space-y-1">
    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</label>
    <div className="relative">
      <select value={value} onChange={e => onChange(e.target.value)} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl font-bold outline-none appearance-none bg-no-repeat bg-[right_1rem_center]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")` }}>
        {children}
      </select>
    </div>
  </div>
);

export default AdminMode;
