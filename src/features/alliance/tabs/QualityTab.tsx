import React, { useState } from 'react';
import { cn } from '../../../lib/utils';
import { GlassCard } from '../../../components/ui/Layout';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Star, TrendingUp, AlertCircle, CheckCircle2, ShieldAlert, User, ChevronRight, Activity, Filter, BarChart2, X, ChevronLeft, Stethoscope, HeartPulse
} from 'lucide-react';
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, Cell, Area, AreaChart,
  PieChart, Pie, LineChart, Line, CartesianGrid, Legend
} from 'recharts';

// --- MOCK DATA ---

const QUALITY_DATA = [
  { subject: 'Ponctualité', A: 85, fullMark: 100 },
  { subject: 'Accueil', A: 92, fullMark: 100 },
  { subject: 'Pro', A: 95, fullMark: 100 },
  { subject: 'Soins', A: 90, fullMark: 100 },
  { subject: 'Comms', A: 88, fullMark: 100 },
];

const TREND_DATA = [
  { name: 'Jan', score: 85 },
  { name: 'Fév', score: 87 },
  { name: 'Mar', score: 86 },
  { name: 'Avr', score: 89 },
  { name: 'Mai', score: 91 },
  { name: 'Juin', score: 90 },
];

const PRACTITIONER_DATA = [
  { name: 'Dr. Kazadi', note: 4.8 },
  { name: 'Dr. Tshite...', note: 4.5 },
  { name: 'Dr. Mutombo', note: 4.9 },
  { name: 'Dr. Lumpungu', note: 4.2 },
];

const RATING_DISTRIBUTION = [
  { name: '5 Étoiles', value: 150, color: '#10b981' }, 
  { name: '4 Étoiles', value: 80, color: '#3b82f6' },  
  { name: '3 Étoiles', value: 30, color: '#facc15' },  
  { name: '1-2 Étoiles', value: 15, color: '#ef4444' },
];

const ALERTS_DATA = [
  { month: 'Jan', reçues: 5, traitées: 4 },
  { month: 'Fév', reçues: 3, traitées: 3 },
  { month: 'Mar', reçues: 8, traitées: 7 },
  { month: 'Avr', reçues: 2, traitées: 2 },
  { month: 'Mai', reçues: 6, traitées: 5 },
  { month: 'Juin', reçues: 4, traitées: 4 },
];

const DEPARTMENTS_DATA = [
  { name: 'Chirurgie', score: 98 },
  { name: 'Maternité', score: 95 },
  { name: 'Dentaire', score: 88 },
  { name: 'Générale', score: 92 },
  { name: 'Pédiatrie', score: 96 },
];

interface Feedback {
  id: string;
  patient: string;
  practitioner: string;
  rating: number;
  comment: string;
  date: string;
  status: 'REVIEWED' | 'NEEDS_ACTION';
}

const MOCK_FEEDBACKS: Feedback[] = Array.from({ length: 24 }).map((_, i) => ({
  id: `fb-${i}`,
  patient: `Patient ${i + 1}`,
  practitioner: `Dr. ${['Kazadi', 'Tshitenge', 'Mutombo', 'Lumpungu', 'Kabange'][i % 5]}`,
  rating: [5, 4, 3, 5, 2, 5, 4, 1][i % 8],
  comment: [
    'Excellente prise en charge. Le médecin était très à l\'écoute et rassurant.',
    'Bonne prestation globale, mais l\'attente était un peu longue à l\'accueil.',
    'Expérience moyenne. Les explications médicales n\'étaient pas très claires pour moi.',
    'Intervention très rapide et efficace. Je recommande vivement ce cabinet.',
    'Décevant. Le médecin est arrivé avec plus de 45 minutes de retard sans s\'excuser.',
    'Super spécialiste. J\'ai enfin compris mon diagnostic. Très professionnel.',
    'Service de qualité, les locaux sont très propres et le personnel accueillant.',
    'Je suis très mécontent. Aucune empathie lors de l\'annonce des résultats.'
  ][i % 8],
  date: new Date(Date.now() - i * 86400000).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }),
  status: [5, 4, 3, 5, 2, 5, 4, 1][i % 8] <= 2 ? 'NEEDS_ACTION' : 'REVIEWED'
}));

// --- PAGINATION COMPONENT ---

function Pagination({ currentPage, totalPages, onChange, className }: { currentPage: number, totalPages: number, onChange: (p: number) => void, className?: string }) {
  const pages = [];
  let start = Math.max(1, currentPage - 2);
  let end = Math.min(totalPages, start + 4);
  if (end - start < 4) start = Math.max(1, end - 4);
  for (let i = start; i <= end; i++) pages.push(i);

  if (totalPages <= 1) return null;

  return (
    <div className={cn("flex items-center justify-center gap-1.5 py-2", className)}>
      <button
        disabled={currentPage === 1}
        onClick={() => onChange(currentPage - 1)}
        className="flex items-center justify-center w-7 h-7 rounded-lg border border-border-default bg-bg-secondary text-text-secondary hover:border-rdc-blue hover:text-rdc-blue disabled:opacity-30 transition-all"
      >
        <ChevronLeft size={14} />
      </button>
      {start > 1 && (
        <>
          <button onClick={() => onChange(1)} className="w-7 h-7 rounded-lg text-xs font-black transition-all bg-bg-secondary text-text-secondary hover:bg-rdc-blue/10 hover:text-rdc-blue border border-border-default/50">1</button>
          {start > 2 && <span className="text-text-secondary px-1">...</span>}
        </>
      )}
      {pages.map(p => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={cn(
            'w-7 h-7 rounded-lg text-xs font-black transition-all',
            currentPage === p
              ? 'bg-rdc-blue text-white shadow-sm shadow-rdc-blue/30'
              : 'bg-bg-secondary text-text-secondary hover:bg-rdc-blue/10 hover:text-rdc-blue border border-border-default/50'
          )}
        >
          {p}
        </button>
      ))}
      {end < totalPages && (
        <>
          {end < totalPages - 1 && <span className="text-text-secondary px-1">...</span>}
          <button onClick={() => onChange(totalPages)} className="w-7 h-7 rounded-lg text-xs font-black transition-all bg-bg-secondary text-text-secondary hover:bg-rdc-blue/10 hover:text-rdc-blue border border-border-default/50">{totalPages}</button>
        </>
      )}
      <button
        disabled={currentPage === totalPages}
        onClick={() => onChange(currentPage + 1)}
        className="flex items-center justify-center w-7 h-7 rounded-lg border border-border-default bg-bg-secondary text-text-secondary hover:border-rdc-blue hover:text-rdc-blue disabled:opacity-30 transition-all"
      >
        <ChevronRight size={14} />
      </button>
    </div>
  );
}

// --- COMPONENT ---

export default function QualityTab() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>(MOCK_FEEDBACKS);
  const [isStatsModalOpen, setIsStatsModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [filterStatus, setFilterStatus] = useState<'ALL' | 'NEEDS_ACTION' | 'REVIEWED'>('ALL');
  const averageScore = 90;

  const ITEMS_PER_PAGE = 12;
  
  const filteredFeedbacks = feedbacks.filter(fb => {
    if (filterStatus === 'ALL') return true;
    return fb.status === filterStatus;
  });

  const totalPages = Math.max(1, Math.ceil(filteredFeedbacks.length / ITEMS_PER_PAGE));
  const paginatedFeedbacks = filteredFeedbacks.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleRecadrage = (id: string) => {
    setFeedbacks(prev => prev.map(fb => fb.id === id ? { ...fb, status: 'REVIEWED' } : fb));
  };
  
  return (
    <div className="h-full flex flex-col gap-2 p-1">
      
      {/* ── KPI Stats ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 flex-shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80 shadow-sm hover:border-rdc-blue/50 transition-colors">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-yellow/10 flex items-center justify-center flex-shrink-0">
            <Star size={15} className="text-rdc-yellow fill-rdc-yellow" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-rdc-yellow leading-none">4.5<span className="text-[10px] text-text-tertiary">/5</span></div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Note Moyenne</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80 shadow-sm hover:border-rdc-blue/50 transition-colors">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 size={15} className="text-emerald-500" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-emerald-500 leading-none">95%</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Taux Satisfaction</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80 shadow-sm hover:border-rdc-blue/50 transition-colors">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-blue/10 flex items-center justify-center flex-shrink-0">
            <Activity size={15} className="text-rdc-blue" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-rdc-blue leading-none">342</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Avis Récoltés</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80 shadow-sm hover:border-rdc-blue/50 transition-colors">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-red/10 flex items-center justify-center flex-shrink-0">
            <ShieldAlert size={15} className="text-rdc-red" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-rdc-red leading-none">2</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Alertes Qualité</div>
          </div>
        </div>
      </div>

      {/* ── Controls ── */}
      <div className="flex flex-col flex-shrink-0">
        <div className="flex flex-wrap items-center justify-end">
          
          {/* Carte unifiée avec Icônes (Filtre + Stats) */}
          <div className="flex bg-bg-secondary p-1 rounded-lg border border-border-default items-center shadow-md">
            
            {/* Bouton Filtre (Custom Dropdown) */}
            <div className="relative group">
              <button 
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={cn(
                  "p-1.5 rounded-md transition-colors flex items-center justify-center",
                  isFilterOpen ? "bg-bg-primary text-rdc-blue" : "text-text-secondary hover:bg-bg-primary hover:text-rdc-blue"
                )}
                title="Filtrer les avis"
              >
                <Filter size={14} />
              </button>
              
              <AnimatePresence>
                {isFilterOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full mt-2 right-0 w-40 bg-bg-primary/95 backdrop-blur-xl border border-border-default rounded-xl shadow-2xl z-50 p-1 overflow-hidden"
                  >
                    {[
                      { id: 'ALL', label: 'Tous les avis' },
                      { id: 'NEEDS_ACTION', label: 'Recadrage Requis' },
                      { id: 'REVIEWED', label: 'Traités' },
                    ].map(opt => (
                      <button
                        key={opt.id}
                        onClick={() => { setFilterStatus(opt.id as any); setIsFilterOpen(false); setPage(1); }}
                        className={cn(
                          "w-full text-left px-3 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-colors",
                          filterStatus === opt.id ? "bg-rdc-blue/10 text-rdc-blue" : "text-text-secondary hover:bg-bg-secondary hover:text-text-primary"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="w-px h-4 bg-border-default/50 mx-1" />

            {/* Bouton Statistiques */}
            <button 
              onClick={() => setIsStatsModalOpen(true)}
              title="Voir les Graphiques"
              className="p-1.5 rounded-md text-text-secondary hover:bg-bg-primary hover:text-rdc-blue transition-colors flex items-center justify-center"
            >
              <BarChart2 size={14} />
            </button>
            
          </div>
        </div>
      </div>

      {/* ── Feedbacks List (Main Content) ── */}
      <GlassCard className="flex-1 min-h-0 flex flex-col !p-0 overflow-hidden">
        <div className="p-4 border-b border-border-default/50 flex justify-between items-center bg-bg-secondary/30">
          <h3 className="text-xs font-black uppercase tracking-widest text-text-primary">Avis Patients</h3>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar p-2 sm:p-4 space-y-2">
          {paginatedFeedbacks.map(fb => (
            <div key={fb.id} className={cn(
              "group p-2.5 sm:p-3 rounded-xl border transition-all hover:shadow-md flex flex-col sm:flex-row gap-3 sm:items-center justify-between relative overflow-hidden",
              fb.status === 'NEEDS_ACTION' ? 'bg-rdc-red/5 border-rdc-red/20' : 'bg-bg-secondary/20 border-border-default'
            )}>
              {/* Liseré de couleur à gauche */}
              <div className={cn(
                "absolute left-0 top-0 bottom-0 w-1.5 transition-colors",
                fb.status === 'NEEDS_ACTION' ? 'bg-rdc-red' : 'bg-rdc-blue/30 group-hover:bg-rdc-blue/50'
              )} />
              
              <div className="flex-1 space-y-1.5 pl-2">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 bg-bg-primary px-1.5 py-0.5 rounded-md border border-border-default shadow-sm">
                    {[1,2,3,4,5].map(star => (
                      <Star key={star} size={10} className={star <= fb.rating ? (fb.rating <= 2 ? 'text-rdc-red fill-rdc-red' : 'text-rdc-yellow fill-rdc-yellow') : 'text-text-tertiary/30'} />
                    ))}
                  </div>
                  <span className="text-[9px] font-bold text-text-secondary">{fb.date}</span>
                </div>
                
                <p className={cn(
                  "text-xs font-medium italic", 
                  fb.status === 'NEEDS_ACTION' ? 'text-text-primary font-bold' : 'text-text-secondary'
                )}>
                  "{fb.comment}"
                </p>
                
                <div className="flex items-center gap-2 text-[10px] font-bold">
                  <div className="flex items-center gap-1 text-text-primary bg-bg-primary px-2 py-0.5 rounded border border-border-default">
                    <User size={10} className="text-text-secondary" />
                    <span>{fb.patient}</span>
                  </div>
                  <div className="flex items-center gap-1 text-rdc-blue bg-rdc-blue/10 px-2 py-0.5 rounded">
                    <Activity size={10} />
                    <span>{fb.practitioner}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex-shrink-0 sm:self-center pr-2 mt-2 sm:mt-0">
                {fb.status === 'NEEDS_ACTION' ? (
                  <button 
                    onClick={() => handleRecadrage(fb.id)}
                    className="px-2.5 py-1 rounded-md bg-rdc-red text-white text-[8px] font-black uppercase tracking-widest hover:bg-rdc-red/90 transition-colors flex items-center gap-1 shadow-sm shadow-rdc-red/20"
                  >
                    <AlertCircle size={10} /> Recadrage Requis
                  </button>
                ) : (
                  <span className="px-2.5 py-1 rounded-md text-emerald-500 bg-emerald-500/10 text-[8px] font-black uppercase tracking-widest flex items-center gap-1 border border-emerald-500/20">
                    <CheckCircle2 size={10} /> Traité
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
        
        {/* Pagination Footer */}
        <div className="border-t border-border-default/50 bg-bg-secondary/30 p-2">
          <Pagination currentPage={page} totalPages={totalPages} onChange={setPage} />
        </div>
      </GlassCard>

      {/* ── Statistics Modal ── */}
      <AnimatePresence>
        {isStatsModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setIsStatsModalOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-[95vw] lg:max-w-6xl max-h-[90vh] overflow-y-auto bg-bg-primary/95 backdrop-blur-xl border border-border-default rounded-3xl shadow-2xl p-4 sm:p-6 custom-scrollbar"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-black uppercase tracking-widest text-text-primary flex items-center gap-2">
                  <BarChart2 className="text-rdc-blue" size={20} />
                  Tableau de Bord Qualité Avancé
                </h2>
                <button 
                  onClick={() => setIsStatsModalOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-bg-secondary text-text-secondary hover:text-rdc-red hover:bg-rdc-red/10 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-6">
                {/* KPI Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="flex items-center gap-3 bg-bg-secondary/60 rounded-xl p-3 border-2 border-dashed border-border-default/80">
                    <div className="w-10 h-10 rounded-lg bg-rdc-yellow/10 flex items-center justify-center flex-shrink-0">
                      <Star size={18} className="text-rdc-yellow fill-rdc-yellow" />
                    </div>
                    <div>
                      <div className="text-xl font-black text-rdc-yellow leading-none">4.5<span className="text-[10px] text-text-tertiary">/5</span></div>
                      <div className="text-[9px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Note Moyenne</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-bg-secondary/60 rounded-xl p-3 border-2 border-dashed border-border-default/80">
                    <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 size={18} className="text-emerald-500" />
                    </div>
                    <div>
                      <div className="text-xl font-black text-emerald-500 leading-none">95%</div>
                      <div className="text-[9px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Taux Satisfaction</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-bg-secondary/60 rounded-xl p-3 border-2 border-dashed border-border-default/80">
                    <div className="w-10 h-10 rounded-lg bg-rdc-blue/10 flex items-center justify-center flex-shrink-0">
                      <Activity size={18} className="text-rdc-blue" />
                    </div>
                    <div>
                      <div className="text-xl font-black text-rdc-blue leading-none">342</div>
                      <div className="text-[9px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Avis Récoltés</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-bg-secondary/60 rounded-xl p-3 border-2 border-dashed border-border-default/80">
                    <div className="w-10 h-10 rounded-lg bg-rdc-red/10 flex items-center justify-center flex-shrink-0">
                      <ShieldAlert size={18} className="text-rdc-red" />
                    </div>
                    <div>
                      <div className="text-xl font-black text-rdc-red leading-none">2</div>
                      <div className="text-[9px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Alertes Qualité</div>
                    </div>
                  </div>
                </div>

                {/* 6 Powerful Charts Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  
                  {/* Chart 1: Radar */}
                  <div className="bg-bg-secondary/60 rounded-2xl border border-border-default p-4 flex flex-col items-center justify-center transition-all hover:border-rdc-blue/30 hover:shadow-lg">
                    <div className="w-full flex justify-between items-center mb-4">
                      <h3 className="text-xs font-black uppercase tracking-widest text-text-secondary flex items-center gap-2"><Star size={12}/> Critères Globaux</h3>
                    </div>
                    <div className="w-full h-52">
                      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                        <RadarChart cx="50%" cy="50%" outerRadius="65%" data={QUALITY_DATA} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                          <PolarGrid stroke="rgba(255,255,255,0.05)" />
                          <PolarAngleAxis dataKey="subject" tick={{ fill: '#888', fontSize: 10, fontWeight: 'bold' }} />
                          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                          <Radar name="Score" dataKey="A" stroke="#3b82f6" strokeWidth={2} fill="#3b82f6" fillOpacity={0.3} />
                          <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff', fontSize: '10px' }} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  
                  {/* Chart 2: Area (Evolution) */}
                  <div className="bg-bg-secondary/60 rounded-2xl border border-border-default p-4 flex flex-col justify-between transition-all hover:border-rdc-blue/30 hover:shadow-lg">
                    <div className="w-full flex justify-between items-center mb-4">
                      <h3 className="text-xs font-black uppercase tracking-widest text-text-secondary flex items-center gap-2"><TrendingUp size={12}/> Évolution Satisfaction</h3>
                      <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-lg flex items-center gap-1"><TrendingUp size={10} /> +5%</span>
                    </div>
                    <div className="w-full h-52">
                      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                        <AreaChart data={TREND_DATA} margin={{ top: 5, right: 0, left: -25, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 10 }} />
                          <YAxis domain={[60, 100]} axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 10 }} />
                          <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff', fontSize: '10px' }} />
                          <Area type="monotone" dataKey="score" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Chart 3: Pie (Distribution) */}
                  <div className="bg-bg-secondary/60 rounded-2xl border border-border-default p-4 flex flex-col justify-between transition-all hover:border-rdc-blue/30 hover:shadow-lg">
                    <div className="w-full flex justify-between items-center mb-4">
                      <h3 className="text-xs font-black uppercase tracking-widest text-text-secondary flex items-center gap-2"><Star size={12}/> Répartition des Notes</h3>
                    </div>
                    <div className="w-full h-52">
                      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                        <PieChart>
                          <Pie
                            data={RATING_DISTRIBUTION}
                            cx="50%"
                            cy="45%"
                            innerRadius={45}
                            outerRadius={70}
                            paddingAngle={4}
                            dataKey="value"
                            stroke="none"
                          >
                            {RATING_DISTRIBUTION.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff', fontSize: '10px' }} />
                          <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Chart 4: Bar (Practitioners) */}
                  <div className="bg-bg-secondary/60 rounded-2xl border border-border-default p-4 flex flex-col justify-between transition-all hover:border-rdc-blue/30 hover:shadow-lg">
                    <div className="w-full flex justify-between items-center mb-4">
                      <h3 className="text-xs font-black uppercase tracking-widest text-text-secondary flex items-center gap-2"><User size={12}/> Top Praticiens</h3>
                    </div>
                    <div className="w-full h-52">
                      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                        <BarChart data={PRACTITIONER_DATA} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                          <XAxis dataKey="name" tick={{ fill: '#888', fontSize: 9 }} axisLine={false} tickLine={false} />
                          <YAxis domain={[0, 5]} tick={{ fill: '#888', fontSize: 10 }} axisLine={false} tickLine={false} />
                          <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff', fontSize: '10px' }} />
                          <Bar dataKey="note" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={24} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Chart 5: Line (Alerts) */}
                  <div className="bg-bg-secondary/60 rounded-2xl border border-border-default p-4 flex flex-col justify-between transition-all hover:border-rdc-blue/30 hover:shadow-lg">
                    <div className="w-full flex justify-between items-center mb-4">
                      <h3 className="text-xs font-black uppercase tracking-widest text-text-secondary flex items-center gap-2"><ShieldAlert size={12}/> Suivi des Alertes</h3>
                    </div>
                    <div className="w-full h-52">
                      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                        <LineChart data={ALERTS_DATA} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                          <XAxis dataKey="month" tick={{ fill: '#888', fontSize: 10 }} axisLine={false} tickLine={false} />
                          <YAxis tick={{ fill: '#888', fontSize: 10 }} axisLine={false} tickLine={false} />
                          <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff', fontSize: '10px' }} />
                          <Legend verticalAlign="top" height={20} iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
                          <Line type="monotone" name="Reçues" dataKey="reçues" stroke="#ef4444" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#ef4444' }} activeDot={{ r: 6 }} />
                          <Line type="monotone" name="Traitées" dataKey="traitées" stroke="#10b981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#10b981' }} activeDot={{ r: 6 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Chart 6: Horizontal Bar (Departments) */}
                  <div className="bg-bg-secondary/60 rounded-2xl border border-border-default p-4 flex flex-col justify-between transition-all hover:border-rdc-blue/30 hover:shadow-lg">
                    <div className="w-full flex justify-between items-center mb-4">
                      <h3 className="text-xs font-black uppercase tracking-widest text-text-secondary flex items-center gap-2"><HeartPulse size={12}/> Par Département</h3>
                    </div>
                    <div className="w-full h-52">
                      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                        <BarChart layout="vertical" data={DEPARTMENTS_DATA} margin={{ top: 0, right: 10, left: 0, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                          <XAxis type="number" domain={[0, 100]} hide />
                          <YAxis dataKey="name" type="category" tick={{ fill: '#888', fontSize: 10, fontWeight: 'bold' }} axisLine={false} tickLine={false} width={65} />
                          <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff', fontSize: '10px' }} />
                          <Bar dataKey="score" fill="#facc15" radius={[0, 4, 4, 0]} barSize={14} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
