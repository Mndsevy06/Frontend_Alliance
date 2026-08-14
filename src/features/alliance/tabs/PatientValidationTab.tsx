import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../../lib/utils';
import { 
  CheckCircle2, Star, FileText, User, Calendar, Stethoscope, AlertCircle, ShieldCheck, HeartHandshake
} from 'lucide-react';

const EVALUATION_CRITERIA = [
  { id: 'punctuality', label: 'Ponctualité' },
  { id: 'welcome', label: 'Accueil / Amabilité' },
  { id: 'professionalism', label: 'Professionnalisme' },
  { id: 'care_quality', label: 'Qualité des soins prodigués' },
  { id: 'communication', label: 'Clarté de la communication' },
];

function StarRating({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1.5" onMouseLeave={() => setHovered(0)}>
      {[1, 2, 3, 4, 5].map(star => (
        <button
          key={star}
          onMouseEnter={() => setHovered(star)}
          onClick={() => onChange(star)}
          className={cn(
            "p-1.5 transition-all duration-300 relative group rounded-full",
            (hovered >= star || value >= star) ? "scale-110" : "hover:scale-110 hover:bg-white/10"
          )}
        >
          {/* Glow effect for active stars */}
          {(hovered >= star || value >= star) && (
            <span className="absolute inset-0 bg-amber-500/30 blur-md rounded-full pointer-events-none" />
          )}
          <Star 
            size={24} 
            className={cn(
              "relative z-10 transition-colors duration-300",
              (hovered >= star || value >= star) ? "text-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.6)]" : "text-text-secondary/50 group-hover:text-amber-500/40"
            )}
            fill={(hovered >= star || value >= star) ? "currentColor" : "none"} 
            strokeWidth={(hovered >= star || value >= star) ? 0 : 1.5} 
          />
        </button>
      ))}
    </div>
  );
}

export default function PatientValidationTab() {
  const [isValidated, setIsValidated] = useState(false);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [comment, setComment] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const allRated = EVALUATION_CRITERIA.every(c => ratings[c.id] && ratings[c.id] > 0);

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="h-full flex flex-col p-4 max-w-4xl mx-auto w-full items-center justify-center relative">
        <div className="absolute inset-0 bg-white/40 dark:bg-black/40 backdrop-blur-2xl rounded-[32px] border border-white/60 dark:border-white/10 shadow-2xl dark:shadow-black/50" />
        
        <div className="relative z-10 flex flex-col items-center justify-center text-center p-12">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-amber-500/20 blur-[120px] rounded-full pointer-events-none" />
          
          <motion.div initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", bounce: 0.5 }} className="w-24 h-24 rounded-3xl bg-gradient-to-br from-amber-400 to-amber-600 shadow-xl shadow-amber-500/30 flex items-center justify-center mb-8 relative z-10">
            <HeartHandshake size={48} className="text-white" />
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-3xl font-bold text-text-primary mb-4 relative z-10">
            Merci pour votre retour !
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-text-secondary max-w-md relative z-10 text-base font-medium">
            Votre évaluation nous aide à maintenir un haut niveau de qualité pour tous nos patients. 
            La facture sera prochainement disponible dans votre espace.
          </motion.p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col p-4 max-w-4xl mx-auto w-full overflow-hidden relative">

      
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6 flex-shrink-0 bg-white/40 dark:bg-black/40 p-5 rounded-[24px] border border-white/60 dark:border-white/10 backdrop-blur-2xl shadow-lg relative z-10">
        <div>
          <h2 className="text-xl font-bold text-text-primary tracking-tight">Clôture de la prestation</h2>
          <p className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mt-0.5 flex items-center gap-2">
            Demande <span className="text-brand-600 dark:text-brand-400">#REQ-2023-089</span>
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar pb-6 space-y-6 relative z-10">
        
        {/* SUMMARY & VALIDATION */}
        <div className="relative overflow-hidden rounded-[32px] border border-white/60 dark:border-white/10 shadow-2xl dark:shadow-black/50 bg-white/40 dark:bg-black/40 backdrop-blur-2xl p-6 sm:p-10">
          
          <h3 className="text-lg font-bold text-text-primary mb-6 flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 rounded-2xl bg-brand-500/10 dark:bg-brand-500/20 border border-brand-500/20 flex items-center justify-center text-brand-600 dark:text-brand-400 shadow-inner">
              <FileText size={20} />
            </div>
            Récapitulatif de l'intervention
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 relative z-10">
            <div className="bg-white/50 dark:bg-black/30 p-5 rounded-2xl border border-white/50 dark:border-white/10 shadow-inner backdrop-blur-sm">
              <div className="text-[11px] font-bold uppercase tracking-widest text-text-secondary mb-2 flex items-center gap-2"><Stethoscope size={14} className="text-emerald-500"/> Prestation</div>
              <div className="text-[15px] font-bold text-text-primary">Médecine Générale</div>
            </div>
            <div className="bg-white/50 dark:bg-black/30 p-5 rounded-2xl border border-white/50 dark:border-white/10 shadow-inner backdrop-blur-sm">
              <div className="text-[11px] font-bold uppercase tracking-widest text-text-secondary mb-2 flex items-center gap-2"><User size={14} className="text-purple-500"/> Praticien</div>
              <div className="text-[15px] font-bold text-text-primary">Dr. Jean Kazadi</div>
            </div>
            <div className="bg-white/50 dark:bg-black/30 p-5 rounded-2xl border border-white/50 dark:border-white/10 shadow-inner backdrop-blur-sm">
              <div className="text-[11px] font-bold uppercase tracking-widest text-text-secondary mb-2 flex items-center gap-2"><Calendar size={14} className="text-brand-600 dark:text-brand-400"/> Date & Heure</div>
              <div className="text-[15px] font-bold text-text-primary">Aujourd'hui, 14:30</div>
            </div>
          </div>

          {!isValidated ? (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 p-6 sm:p-8 rounded-[24px] bg-gradient-to-r from-brand-500/10 to-transparent border border-brand-500/30 shadow-[0_4px_20px_rgba(37,99,235,0.1)]">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-[20px] bg-brand-500/20 flex items-center justify-center text-brand-600 dark:text-brand-400 shrink-0 border border-brand-500/20 shadow-inner">
                    <AlertCircle size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-600 dark:text-brand-400 mb-1.5">Validation requise</h4>
                    <p className="text-sm font-medium text-text-secondary max-w-lg leading-relaxed">
                      Pour procéder à la facturation et rémunérer le praticien, vous devez confirmer que la prestation a bien été réalisée.
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsValidated(true)}
                  className="bg-brand-600 text-white w-full sm:w-auto px-8 py-4 rounded-2xl shadow-lg shadow-brand-600/30 hover:bg-brand-700 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-3 font-bold text-[15px] shrink-0"
                >
                  <ShieldCheck size={20} />
                  Je confirme l'intervention
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-5 p-6 rounded-[24px] bg-gradient-to-r from-emerald-500/20 to-transparent border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 shadow-[0_4px_20px_rgba(16,185,129,0.15)] relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <div className="text-lg font-bold">Prestation validée avec succès</div>
                <div className="text-[13px] font-medium opacity-90 mt-0.5">Merci pour votre confirmation. Vous pouvez maintenant évaluer l'intervention.</div>
              </div>
            </motion.div>
          )}
        </div>

        {/* EVALUATION FORM */}
        <AnimatePresence>
          {isValidated && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="relative overflow-hidden rounded-[32px] border border-white/60 dark:border-white/10 shadow-2xl dark:shadow-black/50 bg-white/40 dark:bg-black/40 backdrop-blur-2xl p-6 sm:p-10">
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />
                
                <h3 className="text-lg font-bold text-text-primary mb-2 flex items-center gap-3 relative z-10">
                  <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shadow-inner">
                    <Star size={20} fill="currentColor" />
                  </div>
                  Évaluez votre expérience
                </h3>
                <p className="text-sm font-medium text-text-secondary mb-8 relative z-10 ml-[52px]">
                  Vos retours sont précieux et nous aident à améliorer nos services.
                </p>

                <div className="space-y-8 relative z-10 ml-[52px]">
                  <div className="grid grid-cols-1 gap-4">
                    {EVALUATION_CRITERIA.map(criteria => (
                      <div key={criteria.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white/50 dark:bg-black/30 border border-white/50 dark:border-white/10 hover:bg-white/70 dark:hover:bg-black/40 transition-colors backdrop-blur-sm">
                        <span className="text-[14px] font-bold text-text-primary">{criteria.label}</span>
                        <StarRating 
                          value={ratings[criteria.id] || 0} 
                          onChange={(v) => setRatings(prev => ({ ...prev, [criteria.id]: v }))}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-text-secondary ml-1">Commentaire (Optionnel)</label>
                    <textarea 
                      rows={4}
                      value={comment}
                      onChange={e => setComment(e.target.value)}
                      className="w-full bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/50 dark:border-white/10 rounded-2xl px-5 py-4 text-sm text-text-primary focus:outline-none focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500/50 custom-scrollbar transition-all placeholder:text-text-secondary/60"
                      placeholder="Partagez votre avis détaillé sur l'intervention..."
                    />
                  </div>

                  <div className="flex justify-end pt-6">
                    <button 
                      onClick={handleSubmit}
                      disabled={!allRated}
                      className={cn(
                        "px-8 py-4 rounded-2xl transition-all font-bold flex items-center gap-3 text-[15px]",
                        allRated ? "bg-amber-500 text-white shadow-lg shadow-amber-500/30 hover:bg-amber-600 hover:-translate-y-0.5" : "bg-white/30 dark:bg-black/20 text-text-secondary border border-white/50 dark:border-white/10 cursor-not-allowed"
                      )}
                    >
                      <CheckCircle2 size={20} />
                      Envoyer l'évaluation
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
