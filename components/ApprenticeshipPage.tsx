
import React from 'react';
import { CheckCircle2, Award, Briefcase, Zap } from 'lucide-react';

interface ApprenticeshipPageProps {
  onBack: () => void;
}

const ApprenticeshipPage: React.FC<ApprenticeshipPageProps> = () => {
  return (
    <div className="p-8 pb-24 space-y-12">
      <section className="text-center space-y-6">
        <div className="inline-block bg-emerald-100 text-emerald-700 px-6 py-3 rounded-full text-sm font-black uppercase tracking-widest">
          Apprendre & Travailler
        </div>
        <h2 className="text-5xl font-black text-[#003366] leading-tight">L'Alternance chez AFTRAL</h2>
        <p className="text-2xl text-slate-500 font-medium max-w-xl mx-auto">Une voie d'excellence pour votre carrière dans le transport et la logistique.</p>
      </section>

      <div className="grid grid-cols-1 gap-8">
        <BenefitCard 
          icon={<Zap className="text-amber-500" size={40} />}
          title="Gratuité Totale"
          description="Votre formation est intégralement financée par l'entreprise d'accueil."
        />
        <BenefitCard 
          icon={<Award className="text-blue-500" size={40} />}
          title="Diplôme Reconnu"
          description="Obtenez un diplôme d'État tout en acquérant de l'expérience réelle."
        />
        <BenefitCard 
          icon={<Briefcase className="text-indigo-500" size={40} />}
          title="Salaire Mensuel"
          description="Percevez une rémunération calculée sur un pourcentage du SMIC."
        />
      </div>

      <section className="bg-white rounded-[3rem] p-10 shadow-sm border border-slate-100">
        <h3 className="text-3xl font-black mb-10 text-[#003366]">Les 4 étapes clés</h3>
        <div className="space-y-10 relative">
          <div className="absolute left-[31px] top-6 bottom-6 w-1.5 bg-slate-100"></div>
          
          <Step 
            number="1" 
            title="S'informer & Postuler" 
            desc="Consultez nos offres et participez aux sessions d'information." 
          />
          <Step 
            number="2" 
            title="Tests de sélection" 
            desc="Validez vos pré-requis lors d'un entretien et de tests de positionnement." 
          />
          <Step 
            number="3" 
            title="Trouver une entreprise" 
            desc="Nous vous accompagnons grâce à notre réseau de 20 000 entreprises partenaires." 
          />
          <Step 
            number="4" 
            title="Signature du contrat" 
            desc="Démarrez votre nouvelle vie professionnelle avec AFTRAL !" 
          />
        </div>
      </section>

      <div className="bg-[#003366] rounded-[3rem] p-12 text-white flex flex-col items-center text-center space-y-8 shadow-xl">
        <h3 className="text-3xl font-black uppercase tracking-tight">Prêt à franchir le pas ?</h3>
        <p className="text-xl font-medium text-white/90">Nos conseillers sont disponibles pour vous guider dans vos démarches.</p>
        <button className="bg-white text-[#003366] px-12 py-6 rounded-2xl font-black uppercase text-lg tracking-widest shadow-lg active:scale-95 transition-all">
          Parler à un conseiller
        </button>
      </div>
    </div>
  );
};

const BenefitCard: React.FC<{ icon: React.ReactNode, title: string, description: string }> = ({ icon, title, description }) => (
  <div className="bg-white p-8 rounded-[2.5rem] flex items-start space-x-6 shadow-sm border border-slate-100">
    <div className="bg-slate-50 p-5 rounded-2xl shrink-0">
      {icon}
    </div>
    <div>
      <h4 className="text-2xl font-black text-slate-800 mb-2 tracking-tight">{title}</h4>
      <p className="text-xl text-slate-500 leading-relaxed font-medium">{description}</p>
    </div>
  </div>
);

const Step: React.FC<{ number: string, title: string, desc: string }> = ({ number, title, desc }) => (
  <div className="flex items-start space-x-8 relative z-10">
    <div className="w-16 h-16 bg-[#003366] text-white rounded-full flex items-center justify-center font-black text-2xl shadow-xl shrink-0">
      {number}
    </div>
    <div className="pt-3">
      <h5 className="text-2xl font-black text-slate-800 tracking-tight">{title}</h5>
      <p className="text-xl text-slate-500 mt-2 font-medium leading-relaxed">{desc}</p>
    </div>
  </div>
);

export default ApprenticeshipPage;
