import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../../lib/utils';
import { 
  Send, Search, Car, Stethoscope, CheckCircle2, MapPin, Clock, AlertTriangle, PhoneCall
} from 'lucide-react';

const TRACKING_STEPS = [
  { id: 1, label: 'Demande envoyée', description: 'Votre demande a été reçue avec succès', icon: Send, color: 'text-emerald-500', glow: 'shadow-emerald-500/50' },
  { id: 2, label: 'Recherche de praticien', description: 'Nous contactons les professionnels disponibles', icon: Search, color: 'text-brand-600 dark:text-brand-400', glow: 'shadow-brand-500/50' },
  { id: 3, label: 'Praticien en route', description: 'Le praticien est en chemin vers vous', icon: Car, color: 'text-amber-500', glow: 'shadow-amber-500/50' },
  { id: 4, label: 'Intervention en cours', description: 'Soins prodigués actuellement', icon: Stethoscope, color: 'text-purple-500', glow: 'shadow-purple-500/50' },
];

export default function PatientTrackingTab() {
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    const timer1 = setTimeout(() => setCurrentStep(2), 2000);
    const timer2 = setTimeout(() => setCurrentStep(3), 5000);
    const timer3 = setTimeout(() => setCurrentStep(4), 8000);
    
    return () => { clearTimeout(timer1); clearTimeout(timer2); clearTimeout(timer3); };
  }, []);

  return (
    <div className="h-full flex flex-col p-4 max-w-4xl mx-auto w-full relative overflow-hidden">


      {/* HEADER */}
      <div className="flex items-center justify-between mb-6 flex-shrink-0 bg-white/40 dark:bg-black/40 p-5 rounded-[24px] border border-white/60 dark:border-white/10 backdrop-blur-2xl shadow-lg relative z-10">
        <div>
          <h2 className="text-xl font-bold text-text-primary tracking-tight">Suivi de Demande</h2>
          <p className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mt-0.5 flex items-center gap-2">
            Demande <span className="text-brand-600 dark:text-brand-400">#REQ-2023-089</span>
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-brand-500/10 dark:bg-brand-500/20 rounded-xl border border-brand-500/20 text-brand-600 dark:text-brand-400 shadow-[0_0_15px_rgba(37,99,235,0.15)]">
          <Clock size={16} className="animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-widest">En cours</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar pb-6 space-y-6 relative z-10">
        
        {/* SUMMARY CARD */}
        <div className="relative overflow-hidden rounded-[32px] border border-white/60 dark:border-white/10 shadow-2xl dark:shadow-black/50 bg-white/40 dark:bg-black/40 backdrop-blur-2xl">
          <div className="relative p-6 sm:p-8 flex flex-col sm:flex-row justify-between gap-6">
            <div className="flex gap-4 items-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 shadow-lg shadow-emerald-500/30 text-white">
                <Stethoscope size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-text-primary mb-1.5">Médecine Générale</h3>
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-widest text-text-secondary">
                  <div className="flex items-center gap-1.5 bg-white/50 dark:bg-black/30 px-3 py-1.5 rounded-lg border border-white/50 dark:border-white/10 backdrop-blur-sm">
                    <MapPin size={14} className="text-brand-600 dark:text-brand-400" />
                    <span>À Domicile</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20 text-amber-600 dark:text-amber-400 backdrop-blur-sm">
                    <AlertTriangle size={14} />
                    <span>Urgence Importante</span>
                  </div>
                </div>
              </div>
            </div>
            
            {currentStep >= 3 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-4 p-4 rounded-[20px] bg-white/50 dark:bg-black/30 border border-white/50 dark:border-white/10 shadow-inner backdrop-blur-sm">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-600 to-indigo-600 flex items-center justify-center shadow-lg text-white font-bold text-sm">
                  DR
                </div>
                <div>
                  <div className="text-sm font-bold text-text-primary">Dr. Jean Kazadi</div>
                  <div className="text-[11px] font-medium text-text-secondary mt-0.5">Médecin Généraliste</div>
                </div>
                <button className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center ml-2 shadow-lg shadow-emerald-500/30 hover:scale-105 transition-all">
                  <PhoneCall size={16} />
                </button>
              </motion.div>
            )}
          </div>
        </div>

        {/* TIMELINE */}
        <div className="relative overflow-hidden rounded-[32px] border border-white/60 dark:border-white/10 shadow-2xl dark:shadow-black/50 bg-white/40 dark:bg-black/40 backdrop-blur-2xl p-8 sm:p-12">
          <div className="absolute left-12 sm:left-16 top-14 bottom-14 w-0.5 bg-white/30 dark:bg-white/10 rounded-full" />
          
          <div className="space-y-10 relative z-10">
            {TRACKING_STEPS.map((step, index) => {
              const isActive = currentStep === step.id;
              const isPast = currentStep > step.id;
              const isFuture = currentStep < step.id;
              
              const currentColor = isActive || isPast ? step.color : 'text-text-secondary';
              
              return (
                <div key={step.id} className={cn("flex gap-6 sm:gap-8 items-start transition-all duration-700", isFuture ? "opacity-40 grayscale" : "opacity-100")}>
                  <div className="relative">
                    <motion.div 
                      initial={false}
                      animate={{ scale: isActive ? 1.2 : 1 }}
                      className={cn(
                        "w-10 h-10 sm:w-12 sm:h-12 rounded-[18px] flex items-center justify-center z-10 relative border transition-all duration-500 backdrop-blur-sm",
                        isActive ? cn("border-transparent text-white shadow-lg bg-gradient-to-br from-current to-current/80", step.glow, step.color.replace('text-', 'from-').replace('dark:text-', 'dark:from-')) : 
                        isPast ? cn("border-transparent bg-white/60 dark:bg-white/10", step.color) : "border-white/50 dark:border-white/10 bg-white/30 dark:bg-black/20 text-text-secondary"
                      )}
                    >
                      {isPast ? <CheckCircle2 size={20} className={step.color} /> : <step.icon size={20} className={isActive ? "animate-bounce" : ""} />}
                    </motion.div>
                    
                    {isActive && (
                      <span className={cn("absolute inset-0 rounded-[18px] border-2 animate-ping opacity-50", step.color.replace('text-', 'border-').replace('dark:text-', 'dark:border-'))} />
                    )}
                  </div>
                  
                  <div className="pt-2 sm:pt-3">
                    <h4 className={cn("text-base font-bold mb-1 transition-colors duration-500", isActive ? step.color : isPast ? "text-text-primary" : "text-text-secondary")}>
                      {step.label}
                    </h4>
                    <p className="text-[13px] font-medium text-text-secondary">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
