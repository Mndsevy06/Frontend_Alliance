import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../../lib/utils';
import { Button } from '../../../components/ui/Layout';
import { 
  Stethoscope, Syringe, Baby, HeartPulse, Brain, Bone, Eye, Activity,
  AlertTriangle, MapPin, Building2, Send, CheckCircle2, ArrowRight, Loader2
} from 'lucide-react';

const SPECIALTIES = [
  { id: 'general', label: 'Médecine Générale', icon: Stethoscope, color: 'text-emerald-500', border: 'border-emerald-500/30' },
  { id: 'pediatry', label: 'Pédiatrie', icon: Baby, color: 'text-sky-500', border: 'border-sky-500/30' },
  { id: 'cardio', label: 'Cardiologie', icon: HeartPulse, color: 'text-rose-500', border: 'border-rose-500/30' },
  { id: 'neuro', label: 'Neurologie', icon: Brain, color: 'text-purple-500', border: 'border-purple-500/30' },
  { id: 'ortho', label: 'Orthopédie', icon: Bone, color: 'text-amber-500', border: 'border-amber-500/30' },
  { id: 'ophtalmo', label: 'Ophtalmologie', icon: Eye, color: 'text-cyan-500', border: 'border-cyan-500/30' },
  { id: 'infirmier', label: 'Soins Infirmiers', icon: Syringe, color: 'text-indigo-500', border: 'border-indigo-500/30' },
  { id: 'kine', label: 'Kinésithérapie', icon: Activity, color: 'text-orange-500', border: 'border-orange-500/30' },
];

export default function PatientNewRequestTab() {
  const [step, setStep] = useState(1);
  const [specialty, setSpecialty] = useState('');
  const [description, setDescription] = useState('');
  const [urgency, setUrgency] = useState<'low' | 'medium' | 'high' | ''>('');
  const [location, setLocation] = useState<'home' | 'clinic' | ''>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setStep(1);
        setSpecialty('');
        setDescription('');
        setUrgency('');
        setLocation('');
      }, 4000);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="h-full flex flex-col p-4 max-w-4xl mx-auto w-full items-center justify-center relative">
        <div className="absolute inset-0 bg-white/40 dark:bg-black/40 backdrop-blur-2xl rounded-[32px] border border-white/60 dark:border-white/10 shadow-2xl dark:shadow-black/50" />
        
        <div className="relative z-10 flex flex-col items-center justify-center text-center p-12">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-500/20 blur-[100px] rounded-full pointer-events-none" />
          
          <motion.div initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", bounce: 0.5 }} className="w-24 h-24 rounded-3xl bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-xl shadow-emerald-500/30 flex items-center justify-center mb-8 relative z-10">
            <CheckCircle2 size={48} className="text-white" />
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-3xl font-bold text-text-primary mb-4 relative z-10">
            Demande Envoyée !
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-text-secondary max-w-md relative z-10 text-base font-medium">
            Votre demande a bien été transmise à notre système d'affectation intelligent. Vous serez notifié dès qu'un professionnel acceptera votre mission.
          </motion.p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col p-2 sm:p-4 max-w-5xl mx-auto w-full relative overflow-hidden">


      <div className="relative z-10 flex-1 flex flex-col h-full rounded-[32px]">
        {/* Pure Glassmorphism background layer */}
        <div className="absolute inset-0 bg-white/40 dark:bg-black/40 backdrop-blur-2xl rounded-[32px] border border-white/60 dark:border-white/10 shadow-2xl dark:shadow-black/50 pointer-events-none" />

        {/* HEADER */}
        <div className="flex-shrink-0 px-6 py-5 sm:px-8 sm:py-6 bg-gradient-to-br from-brand-600 to-indigo-900 rounded-t-[32px] relative z-10 overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
          
          <div className="flex items-center gap-3 relative z-10">
            <div className="p-2.5 bg-white/20 backdrop-blur-md rounded-xl border border-white/30 shadow-inner">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white tracking-tight">Nouvelle Demande</h1>
              <p className="text-xs text-blue-100/90 font-medium mt-0.5 uppercase tracking-wider">Étape {step} sur 3</p>
            </div>
          </div>

          <div className="flex gap-2 relative z-10">
            {[1, 2, 3].map(i => (
              <div key={i} className="relative flex items-center justify-center">
                <div className={cn(
                  "h-2 rounded-full transition-all duration-500 ease-out",
                  step === i ? "bg-white w-8 shadow-[0_0_10px_rgba(255,255,255,0.8)]" : step > i ? "bg-white/50 w-2" : "bg-white/20 w-2"
                )} />
              </div>
            ))}
          </div>
        </div>

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto custom-scrollbar relative z-10">
          <div className="max-w-3xl mx-auto w-full p-6 sm:p-10 pb-32">
            
            {/* STEP 1: SPECIALTY */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: step === 1 ? 1 : 0, x: step === 1 ? 0 : -20, display: step === 1 ? 'block' : 'none' }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-2xl font-bold text-text-primary mb-2">De quel type de soin avez-vous besoin ?</h3>
              <p className="text-sm text-text-secondary mb-8 font-medium">Sélectionnez la spécialité médicale correspondante.</p>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {SPECIALTIES.map(spec => (
                  <button
                    key={spec.id}
                    onClick={() => { setSpecialty(spec.id); setTimeout(() => setStep(2), 350); }}
                    className={cn(
                      "flex flex-col items-center justify-center gap-4 p-6 rounded-2xl border transition-all duration-300 text-center relative group backdrop-blur-sm",
                      specialty === spec.id 
                        ? cn(spec.border, "bg-white/80 dark:bg-black/60 shadow-lg scale-[1.02]") 
                        : "bg-white/30 dark:bg-black/20 border-white/50 dark:border-white/10 hover:bg-white/50 dark:hover:bg-black/40 hover:border-brand-500/30"
                    )}
                  >
                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300", specialty === spec.id ? "bg-brand-500/10 dark:bg-brand-500/20 shadow-inner" : "bg-white/50 dark:bg-black/30 group-hover:scale-110")}>
                      <spec.icon size={28} className={cn("transition-colors", specialty === spec.id ? spec.color : "text-text-secondary")} />
                    </div>
                    <span className={cn("text-[13px] font-bold", specialty === spec.id ? spec.color : "text-text-primary")}>{spec.label}</span>
                    
                    {specialty === spec.id && (
                      <motion.div layoutId="activeSpecialty" className="absolute top-3 right-3 text-brand-600 dark:text-brand-400">
                        <CheckCircle2 size={18} />
                      </motion.div>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* STEP 2: SYMPTOMS & URGENCY */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: step === 2 ? 1 : 0, x: step === 2 ? 0 : -20, display: step === 2 ? 'block' : 'none' }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-2xl font-bold text-text-primary mb-2">Précisez votre demande</h3>
              <p className="text-sm text-text-secondary mb-8 font-medium">Aidez le professionnel à mieux se préparer.</p>

              <div className="space-y-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-text-secondary ml-1 flex items-center gap-2">
                    <Activity size={14} className="text-brand-500" />
                    Symptômes ou motif (Optionnel)
                  </label>
                  <textarea 
                    rows={4}
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    className="w-full bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/50 dark:border-white/10 rounded-2xl px-5 py-4 text-sm text-text-primary focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500/50 custom-scrollbar transition-all placeholder:text-text-secondary/60"
                    placeholder="Ex: Fièvre persistante depuis 2 jours..."
                  />
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-bold uppercase tracking-widest text-text-secondary ml-1 flex items-center gap-2">
                    <AlertTriangle size={14} className="text-amber-500" />
                    Niveau d'urgence
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <button onClick={() => setUrgency('low')} className={cn("flex flex-col items-center gap-2 p-5 rounded-2xl border transition-all backdrop-blur-sm", urgency === 'low' ? "bg-emerald-500/10 border-emerald-500/50 shadow-[0_4px_15px_rgba(16,185,129,0.15)]" : "bg-white/30 dark:bg-black/20 border-white/50 dark:border-white/10 hover:bg-white/50 dark:hover:bg-black/40")}>
                      <div className={cn("w-10 h-10 rounded-full flex items-center justify-center mb-1", urgency === 'low' ? "bg-emerald-500/20" : "bg-white/50 dark:bg-black/30")}>
                        <div className={cn("w-3 h-3 rounded-full", urgency === 'low' ? "bg-emerald-500" : "bg-text-secondary/50")} />
                      </div>
                      <span className={cn("text-sm font-bold", urgency === 'low' ? "text-emerald-600 dark:text-emerald-400" : "text-text-primary")}>Normale</span>
                      <span className="text-[11px] text-text-secondary text-center">Consultation de routine</span>
                    </button>
                    
                    <button onClick={() => setUrgency('medium')} className={cn("flex flex-col items-center gap-2 p-5 rounded-2xl border transition-all backdrop-blur-sm", urgency === 'medium' ? "bg-amber-500/10 border-amber-500/50 shadow-[0_4px_15px_rgba(245,158,11,0.15)]" : "bg-white/30 dark:bg-black/20 border-white/50 dark:border-white/10 hover:bg-white/50 dark:hover:bg-black/40")}>
                      <div className={cn("w-10 h-10 rounded-full flex items-center justify-center mb-1", urgency === 'medium' ? "bg-amber-500/20" : "bg-white/50 dark:bg-black/30")}>
                        <div className={cn("w-3 h-3 rounded-full", urgency === 'medium' ? "bg-amber-500" : "bg-text-secondary/50")} />
                      </div>
                      <span className={cn("text-sm font-bold", urgency === 'medium' ? "text-amber-600 dark:text-amber-400" : "text-text-primary")}>Importante</span>
                      <span className="text-[11px] text-text-secondary text-center">Besoin dans la journée</span>
                    </button>
                    
                    <button onClick={() => setUrgency('high')} className={cn("flex flex-col items-center gap-2 p-5 rounded-2xl border transition-all backdrop-blur-sm", urgency === 'high' ? "bg-rose-500/10 border-rose-500/50 shadow-[0_4px_15px_rgba(244,63,94,0.15)]" : "bg-white/30 dark:bg-black/20 border-white/50 dark:border-white/10 hover:bg-white/50 dark:hover:bg-black/40")}>
                      <div className={cn("w-10 h-10 rounded-full flex items-center justify-center mb-1", urgency === 'high' ? "bg-rose-500/20 text-rose-500" : "bg-white/50 dark:bg-black/30 text-text-secondary")}>
                        <AlertTriangle size={18} />
                      </div>
                      <span className={cn("text-sm font-bold", urgency === 'high' ? "text-rose-600 dark:text-rose-400" : "text-text-primary")}>Urgente</span>
                      <span className="text-[11px] text-text-secondary text-center">Intervention immédiate</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* STEP 3: LOCATION & SUBMIT */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: step === 3 ? 1 : 0, x: step === 3 ? 0 : -20, display: step === 3 ? 'block' : 'none' }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-2xl font-bold text-text-primary mb-2">Où doit se dérouler la prestation ?</h3>
              <p className="text-sm text-text-secondary mb-8 font-medium">Choisissez le lieu qui vous convient le mieux.</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8">
                <button onClick={() => setLocation('home')} className={cn("flex flex-col items-center justify-center gap-4 p-8 rounded-3xl border transition-all text-center relative overflow-hidden group backdrop-blur-sm", location === 'home' ? "bg-brand-500/10 border-brand-500/50 shadow-[0_8px_30px_rgba(59,130,246,0.15)]" : "bg-white/30 dark:bg-black/20 border-white/50 dark:border-white/10 hover:bg-white/50 dark:hover:bg-black/40")}>
                  <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center transition-transform duration-300", location === 'home' ? "bg-gradient-to-br from-brand-600 to-indigo-600 text-white shadow-lg" : "bg-white/50 dark:bg-black/30 text-text-secondary group-hover:scale-110")}>
                    <MapPin size={28} />
                  </div>
                  <div>
                    <div className={cn("text-lg font-bold mb-1", location === 'home' ? "text-brand-600 dark:text-brand-400" : "text-text-primary")}>À Domicile</div>
                    <div className="text-[13px] font-medium text-text-secondary">Le praticien se déplace chez vous pour votre confort.</div>
                  </div>
                  {location === 'home' && (
                    <motion.div layoutId="activeLocation" className="absolute top-5 right-5 text-brand-600 dark:text-brand-400">
                      <CheckCircle2 size={24} />
                    </motion.div>
                  )}
                </button>
                
                <button onClick={() => setLocation('clinic')} className={cn("flex flex-col items-center justify-center gap-4 p-8 rounded-3xl border transition-all text-center relative overflow-hidden group backdrop-blur-sm", location === 'clinic' ? "bg-brand-500/10 border-brand-500/50 shadow-[0_8px_30px_rgba(59,130,246,0.15)]" : "bg-white/30 dark:bg-black/20 border-white/50 dark:border-white/10 hover:bg-white/50 dark:hover:bg-black/40")}>
                  <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center transition-transform duration-300", location === 'clinic' ? "bg-gradient-to-br from-brand-600 to-cyan-500 text-white shadow-lg" : "bg-white/50 dark:bg-black/30 text-text-secondary group-hover:scale-110")}>
                    <Building2 size={28} />
                  </div>
                  <div>
                    <div className={cn("text-lg font-bold mb-1", location === 'clinic' ? "text-brand-600 dark:text-brand-400" : "text-text-primary")}>À la Polyclinique</div>
                    <div className="text-[13px] font-medium text-text-secondary">Vous vous rendez dans nos locaux équipés.</div>
                  </div>
                  {location === 'clinic' && (
                    <motion.div layoutId="activeLocation" className="absolute top-5 right-5 text-brand-600 dark:text-brand-400">
                      <CheckCircle2 size={24} />
                    </motion.div>
                  )}
                </button>
              </div>

              <AnimatePresence>
                {location && urgency && specialty && (
                  <motion.div initial={{ opacity: 0, y: 10, height: 0 }} animate={{ opacity: 1, y: 0, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="p-5 rounded-2xl border border-white/50 dark:border-white/10 bg-white/40 dark:bg-black/30 backdrop-blur-md shadow-sm">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-text-secondary mb-3 border-b border-white/20 dark:border-white/5 pb-2">Récapitulatif</h4>
                    <div className="grid grid-cols-3 gap-4 text-[13px]">
                      <div>
                        <div className="text-text-secondary mb-0.5">Spécialité</div>
                        <div className="font-bold text-text-primary">{SPECIALTIES.find(s => s.id === specialty)?.label}</div>
                      </div>
                      <div>
                        <div className="text-text-secondary mb-0.5">Urgence</div>
                        <div className={cn("font-bold", urgency === 'low' ? 'text-emerald-500' : urgency === 'medium' ? 'text-amber-500' : 'text-rose-500')}>
                          {urgency === 'low' ? 'Normale' : urgency === 'medium' ? 'Importante' : 'Urgente'}
                        </div>
                      </div>
                      <div>
                        <div className="text-text-secondary mb-0.5">Lieu</div>
                        <div className="font-bold text-text-primary">{location === 'home' ? 'À Domicile' : 'En Polyclinique'}</div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>

          </div>
        </div>

        {/* NAVIGATION BUTTONS */}
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 bg-white/30 dark:bg-black/30 backdrop-blur-xl border-t border-white/50 dark:border-white/10 rounded-b-[32px] z-20">
          <div className="max-w-3xl mx-auto flex justify-between items-center">
            <button 
              onClick={() => setStep(p => Math.max(1, p - 1))}
              disabled={step === 1 || isSubmitting}
              className="px-6 py-2.5 rounded-xl border border-white/50 dark:border-white/10 font-semibold text-text-primary bg-white/40 dark:bg-black/40 hover:bg-white/60 dark:hover:bg-black/60 transition-colors disabled:opacity-50 backdrop-blur-sm"
            >
              Retour
            </button>
            
            {step < 3 ? (
              <button 
                onClick={() => setStep(p => Math.min(3, p + 1))}
                disabled={(step === 1 && !specialty) || (step === 2 && !urgency)}
                className="bg-brand-600 text-white px-8 py-2.5 rounded-xl shadow-lg shadow-brand-600/30 hover:bg-brand-700 hover:-translate-y-0.5 transition-all font-semibold flex items-center gap-2 disabled:opacity-50 disabled:hover:translate-y-0"
              >
                Continuer <ArrowRight size={16} />
              </button>
            ) : (
              <button 
                onClick={handleSubmit}
                disabled={!location || isSubmitting}
                className="bg-emerald-500 text-white px-8 py-2.5 rounded-xl shadow-lg shadow-emerald-500/30 hover:bg-emerald-600 hover:-translate-y-0.5 transition-all font-semibold flex items-center gap-2 disabled:opacity-50 disabled:hover:translate-y-0"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2"><Loader2 size={16} className="animate-spin" /> Envoi en cours...</span>
                ) : (
                  <>
                    <Send size={16} />
                    Confirmer
                  </>
                )}
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
