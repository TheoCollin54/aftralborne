
import React from 'react';
import { useData } from '../App';
import { Wifi, Copy, ShieldCheck, Smartphone, RefreshCw } from 'lucide-react';

interface WifiPageProps {
  onBack: () => void;
}

const WifiPage: React.FC<WifiPageProps> = () => {
  const { data } = useData();
  const { ssid, password } = data.wifiInfo;

  // URL pour générer un QR code de connexion WiFi standard : WIFI:S:<SSID>;T:WPA;P:<PASSWORD>;;
  const qrData = `WIFI:S:${ssid};T:WPA;P:${password};;`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrData)}`;

  return (
    <div className="p-8 flex flex-col h-full bg-slate-50 animate-in fade-in slide-in-from-bottom-6 duration-500">
      <div className="mb-10 text-center space-y-4">
        <div className="inline-block p-6 bg-emerald-100 text-emerald-600 rounded-[2.5rem] mb-4 shadow-inner">
          <Wifi size={64} />
        </div>
        <h2 className="text-5xl font-black text-[#003366] tracking-tight">WiFi Invité</h2>
        <p className="text-2xl text-slate-500 font-medium max-w-md mx-auto">Connectez-vous gratuitement au réseau du centre de formation.</p>
      </div>

      <div className="grid grid-cols-1 gap-10 flex-1">
        {/* QR Code Section */}
        <div className="bg-white p-10 rounded-[3.5rem] shadow-xl border border-slate-100 flex flex-col items-center text-center space-y-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-emerald-500"></div>
          
          <div className="bg-slate-50 p-6 rounded-[2.5rem] shadow-inner">
            <img 
              src={qrUrl} 
              alt="WiFi QR Code" 
              className="w-64 h-64 rounded-xl mix-blend-multiply"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x300?text=QR+Indisponible';
              }}
            />
          </div>
          
          <div className="space-y-3">
            <h3 className="text-3xl font-black text-slate-800 flex items-center justify-center space-x-3">
              <Smartphone className="text-emerald-500" size={32} />
              <span>Scannez pour connecter</span>
            </h3>
            <p className="text-xl text-slate-400 font-bold uppercase tracking-widest italic">Solution la plus rapide</p>
          </div>
        </div>

        {/* Manual Info Section */}
        <div className="bg-[#003366] p-10 rounded-[3.5rem] shadow-xl text-white space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-5 scale-150 rotate-12">
            <Wifi size={120} />
          </div>

          <h3 className="text-2xl font-black uppercase tracking-[0.2em] text-white/40 mb-6">Saisie manuelle</h3>
          
          <div className="space-y-10">
            <div className="space-y-2">
              <p className="text-xs font-black uppercase tracking-widest text-emerald-400">Nom du réseau (SSID)</p>
              <div className="flex items-center justify-between border-b-2 border-white/20 pb-4">
                <p className="text-4xl font-black italic tracking-tight">{ssid}</p>
                <div className="bg-white/10 p-3 rounded-xl"><ShieldCheck size={28} className="text-white/30" /></div>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-black uppercase tracking-widest text-emerald-400">Mot de passe</p>
              <div className="flex items-center justify-between border-b-2 border-white/20 pb-4">
                <p className="text-4xl font-black italic tracking-tight">{password}</p>
                <div className="bg-white/10 p-3 rounded-xl"><RefreshCw size={28} className="text-white/30" /></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 py-10 flex justify-center">
        <div className="flex items-center space-x-4 text-slate-300">
           <div className="w-2 h-2 rounded-full bg-slate-200"></div>
           <div className="w-2 h-2 rounded-full bg-slate-300"></div>
           <div className="w-12 h-1 bg-slate-200 rounded-full"></div>
           <div className="w-2 h-2 rounded-full bg-slate-300"></div>
           <div className="w-2 h-2 rounded-full bg-slate-200"></div>
        </div>
      </div>
    </div>
  );
};

export default WifiPage;
