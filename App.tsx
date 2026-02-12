
import React, { useState, useEffect, useCallback, useRef, createContext, useContext } from 'react';
import { ViewType, AppData, Training, EventItem, NewsItem, LandmarkPosition, OpeningHour, ContactInfo, ServiceInfo, AccessLine, WifiInfo } from './types';
import { INITIAL_DATA } from './constants';
import HomeScreen from './components/HomeScreen';
import TrainingCatalog from './components/TrainingCatalog';
import ApprenticeshipPage from './components/ApprenticeshipPage';
import AgendaPage from './components/AgendaPage';
import PracticalInfo from './components/PracticalInfo';
import Screensaver from './components/Screensaver';
import WifiPage from './components/WifiPage';
import NewsPage from './components/NewsPage';
import Layout from './components/Layout';
import AdminMode from './components/AdminMode';
import { Accessibility } from 'lucide-react';

const INACTIVITY_TIMEOUT = 120000; // 120 seconds

interface DataContextType {
  data: AppData;
  isPmrMode: boolean;
  togglePmrMode: () => void;
  updateTrainings: (trainings: Training[]) => void;
  updateEvents: (events: EventItem[]) => void;
  updateNews: (news: NewsItem[]) => void;
  updatePin: (newPin: string) => void;
  updateMapSettings: (url: string, pos: LandmarkPosition) => void;
  updateOpeningHours: (hours: OpeningHour[]) => void;
  updateHoursNote: (note: string) => void;
  updateContacts: (contacts: ContactInfo[]) => void;
  updateServices: (services: ServiceInfo[]) => void;
  updateAccessLines: (lines: AccessLine[]) => void;
  updateRoadAccess: (text: string) => void;
  updateWifiSettings: (wifi: WifiInfo) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within DataProvider');
  return context;
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [showScreensaver, setShowScreensaver] = useState(false);
  const [isPmrMode, setIsPmrMode] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  // Initialize data from localStorage or constants
  const [appData, setAppData] = useState<AppData>(() => {
    const saved = localStorage.getItem('aftral_kiosk_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return { ...INITIAL_DATA, ...parsed };
      } catch (e) {
        return INITIAL_DATA;
      }
    }
    return INITIAL_DATA;
  });

  // Automatic cleanup logic for news and events
  useEffect(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    
    // Cleanup News
    const validNews = appData.news.filter(item => {
      const endDate = new Date(item.endDate);
      endDate.setHours(23, 59, 59, 999);
      return endDate >= now;
    });

    // Cleanup Events
    const validEvents = appData.events.filter(item => {
      const eventDate = new Date(item.date);
      eventDate.setHours(23, 59, 59, 999);
      return eventDate >= now;
    });

    if (validNews.length !== appData.news.length || validEvents.length !== appData.events.length) {
      setAppData(prev => ({ 
        ...prev, 
        news: validNews,
        events: validEvents 
      }));
    }
  }, [appData.news, appData.events]);

  useEffect(() => {
    localStorage.setItem('aftral_kiosk_data', JSON.stringify(appData));
  }, [appData]);

  const togglePmrMode = () => setIsPmrMode(prev => !prev);
  const updateTrainings = (trainings: Training[]) => setAppData(prev => ({ ...prev, trainings }));
  const updateEvents = (events: EventItem[]) => setAppData(prev => ({ ...prev, events }));
  const updateNews = (news: NewsItem[]) => setAppData(prev => ({ ...prev, news }));
  const updatePin = (pin: string) => setAppData(prev => ({ ...prev, pin }));
  const updateMapSettings = (mapImageUrl: string, landmarkPosition: LandmarkPosition) => 
    setAppData(prev => ({ ...prev, mapImageUrl, landmarkPosition }));
  const updateOpeningHours = (openingHours: OpeningHour[]) => setAppData(prev => ({ ...prev, openingHours }));
  const updateHoursNote = (hoursNote: string) => setAppData(prev => ({ ...prev, hoursNote }));
  const updateContacts = (contacts: ContactInfo[]) => setAppData(prev => ({ ...prev, contacts }));
  const updateServices = (services: ServiceInfo[]) => setAppData(prev => ({ ...prev, services }));
  const updateAccessLines = (accessLines: AccessLine[]) => setAppData(prev => ({ ...prev, accessLines }));
  const updateRoadAccess = (roadAccessText: string) => setAppData(prev => ({ ...prev, roadAccessText }));
  const updateWifiSettings = (wifiInfo: WifiInfo) => setAppData(prev => ({ ...prev, wifiInfo }));

  const resetInactivityTimer = useCallback(() => {
    if (currentView === 'admin') return;

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    
    if (showScreensaver) {
      setShowScreensaver(false);
      setCurrentView('home');
    }

    timeoutRef.current = window.setTimeout(() => {
      setShowScreensaver(true);
      setIsPmrMode(false); // Reset PMR on screensaver
    }, INACTIVITY_TIMEOUT);
  }, [showScreensaver, currentView]);

  useEffect(() => {
    resetInactivityTimer();
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    const handler = () => resetInactivityTimer();
    events.forEach(event => document.addEventListener(event, handler));
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
      events.forEach(event => document.removeEventListener(event, handler));
    };
  }, [resetInactivityTimer]);

  const navigateTo = (view: ViewType) => {
    setCurrentView(view);
    resetInactivityTimer();
  };

  const renderView = () => {
    if (currentView === 'admin') return <AdminMode onExit={() => navigateTo('home')} />;

    switch (currentView) {
      case 'home': return <HomeScreen onNavigate={navigateTo} />;
      case 'catalog': return <TrainingCatalog onBack={() => navigateTo('home')} />;
      case 'apprenticeship': return <ApprenticeshipPage onBack={() => navigateTo('home')} />;
      case 'agenda': return <AgendaPage onBack={() => navigateTo('home')} />;
      case 'info': return <PracticalInfo onBack={() => navigateTo('home')} />;
      case 'wifi': return <WifiPage onBack={() => navigateTo('home')} />;
      case 'news': return <NewsPage onBack={() => navigateTo('home')} />;
      default: return <HomeScreen onNavigate={navigateTo} />;
    }
  };

  return (
    <DataContext.Provider value={{ 
      data: appData, 
      isPmrMode,
      togglePmrMode,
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
    }}>
      <div className="portrait-container bg-slate-100 relative overflow-hidden h-screen w-screen">
        {showScreensaver ? (
          <Screensaver onWakeUp={() => {
            setShowScreensaver(false);
            setCurrentView('home');
            resetInactivityTimer();
          }} />
        ) : (
          <div className={`flex flex-col h-full transition-all duration-700 ease-in-out ${isPmrMode ? 'mt-[50vh] h-[50vh] border-t-8 border-[#003366] shadow-[0_-20px_50px_rgba(0,0,0,0.2)]' : 'h-full'}`}>
            <Layout currentView={currentView} onNavigate={navigateTo}>
              {renderView()}
            </Layout>

            {/* PMR Toggle Button - Floating */}
            {currentView !== 'admin' && (
              <button 
                onClick={togglePmrMode}
                className={`fixed bottom-28 right-6 z-[60] p-5 rounded-full shadow-2xl transition-all active:scale-90 flex items-center justify-center border-4 ${isPmrMode ? 'bg-blue-600 text-white border-white animate-bounce' : 'bg-white text-blue-600 border-blue-600'}`}
                aria-label="Mode PMR"
              >
                <Accessibility size={32} />
              </button>
            )}
          </div>
        )}
        
        {/* Background Visual for PMR Mode (Top Half) */}
        {isPmrMode && !showScreensaver && (
          <div className="absolute top-0 left-0 w-full h-[50vh] bg-[#003366] flex flex-col items-center justify-center p-10 text-white/20 pointer-events-none z-0">
             <img 
              src="https://i.ibb.co/xZRZLxD/images-Photoroom.png" 
              alt="AFTRAL Logo" 
              className="h-32 w-auto mb-4 opacity-10 grayscale"
            />
            <p className="text-4xl font-black uppercase tracking-widest italic text-center">Interface accessible PMR active</p>
          </div>
        )}
      </div>
    </DataContext.Provider>
  );
};

export default App;
